
(function () {
  'use strict';

  var MO = window.MOCHERITO = window.MOCHERITO || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- sonido (música de la casa + efectos WebAudio) ---------------- */
  var base = document.body.getAttribute('data-base') || '';
  var STORE_PREF = 'mocherito_sound';
  var STORE_TIME = 'mocherito_audio_t';

  function readPref() {
    try { return localStorage.getItem(STORE_PREF) !== 'off'; } catch (e) { return true; }
  }
  function savePref(on) {
    try { localStorage.setItem(STORE_PREF, on ? 'on' : 'off'); } catch (e) { }
  }
  function readSavedTime() {
    try {
      var v = parseFloat(sessionStorage.getItem(STORE_TIME) || '0');
      return isFinite(v) && v > 0 ? v : 0;
    } catch (e) { return 0; }
  }
  function saveAudioTime() {
    try {
      if (bgAudio && isFinite(bgAudio.currentTime)) {
        sessionStorage.setItem(STORE_TIME, String(bgAudio.currentTime));
      }
    } catch (e) { }
  }

  var bgAudio = new Audio(base + 'assets/audio/mocherito.mp3');
  bgAudio.loop = true;
  bgAudio.preload = 'auto';
  bgAudio.autoplay = true;
  bgAudio.setAttribute('playsinline', '');
  bgAudio.volume = 0.30;
  var savedT = readSavedTime();
  if (savedT > 0) {
    bgAudio.addEventListener('loadedmetadata', function restoreT() {
      try {
        if (savedT < bgAudio.duration - 1) bgAudio.currentTime = savedT;
      } catch (e) { }
      bgAudio.removeEventListener('loadedmetadata', restoreT);
    });
  }

  var Sound = {
    ctx: null,
    on: readPref(),
    noise: null,
    music: bgAudio,
    blocked: false,

    init: function () {
      if (!this.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        this.ctx = new AC();
        var len = Math.floor(this.ctx.sampleRate * 0.4);
        var buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        var data = buf.getChannelData(0);
        for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
        this.noise = buf;
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    },

    playMusic: function () {
      var self = this;
      if (!bgAudio) return;
      var p;
      try { p = bgAudio.play(); } catch (e) { p = null; }
      if (p && typeof p.then === 'function') {
        p.then(function () {
          self.blocked = false;
          syncSoundUI();
        }).catch(function () {
          self.blocked = true;
          syncSoundUI();
        });
      }
    },

    pauseMusic: function () {
      if (bgAudio) bgAudio.pause();
      this.blocked = false;
    },

    toggle: function () {
      /* Si estaba encendido por defecto pero el navegador lo tenía pausado/bloqueado,
         un solo clic lo reproduce de inmediato en lugar de apagarlo. */
      if (this.on && (bgAudio.paused || this.blocked)) {
        savePref(true);
        this.init();
        this.click(0.14);
        this.playMusic();
        return true;
      }
      this.on = !this.on;
      savePref(this.on);
      if (this.on) {
        this.init();
        this.click(0.14);
        this.playMusic();
      } else {
        this.pauseMusic();
      }
      return this.on;
    },

    click: function (vol) {
      if (!this.on || !this.ctx) return;
      var t = this.ctx.currentTime;
      var src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      var bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 1.1;
      var g = this.ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol || 0.22, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      src.connect(bp).connect(g).connect(this.ctx.destination);
      src.start(t); src.stop(t + 0.14);
    },

    whirr: function (dur) {
      if (!this.on || !this.ctx) return;
      var t = this.ctx.currentTime, d = dur || 1.6;
      var g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.25);
      g.gain.linearRampToValueAtTime(0.02, t + d * 0.75);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      var lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 6;
      var o1 = this.ctx.createOscillator();
      o1.type = 'sawtooth';
      o1.frequency.setValueAtTime(38, t);
      o1.frequency.linearRampToValueAtTime(74, t + d * 0.8);
      var o2 = this.ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.setValueAtTime(57, t);
      o2.frequency.linearRampToValueAtTime(109, t + d * 0.8);
      o1.connect(lp); o2.connect(lp);
      lp.connect(g).connect(this.ctx.destination);
      o1.start(t); o2.start(t); o1.stop(t + d); o2.stop(t + d);
    },

    swell: function () {
      if (!this.on || !this.ctx) return;
      var t = this.ctx.currentTime;
      var src = this.ctx.createBufferSource();
      src.buffer = this.noise; src.loop = true;
      var lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.Q.value = 1.4;
      lp.frequency.setValueAtTime(260, t);
      lp.frequency.exponentialRampToValueAtTime(3200, t + 0.55);
      lp.frequency.exponentialRampToValueAtTime(300, t + 1.3);
      var g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.05, t + 0.5);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);
      src.connect(lp).connect(g).connect(this.ctx.destination);
      src.start(t); src.stop(t + 1.4);
    },

    clunk: function () {
      if (!this.on || !this.ctx) return;
      var t = this.ctx.currentTime, self = this;
      var src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      var lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 3;
      var g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.2, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      src.connect(lp).connect(g).connect(this.ctx.destination);
      src.start(t); src.stop(t + 0.55);
      [186, 279].forEach(function (f, i) {
        var o = self.ctx.createOscillator();
        o.type = 'triangle'; o.frequency.value = f;
        var og = self.ctx.createGain();
        og.gain.setValueAtTime(0.0001, t);
        og.gain.linearRampToValueAtTime(0.06 - i * 0.02, t + 0.01);
        og.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        o.connect(og).connect(self.ctx.destination);
        o.start(t); o.stop(t + 0.95);
      });
    }
  };
  MO.Sound = Sound;

  var soundBtn = $('#soundBtn');
  var bootSoundBtn = $('#bootSound');

  function syncSoundUI() {
    var active = Sound.on && !bgAudio.paused && !Sound.blocked;
    if (soundBtn) {
      soundBtn.setAttribute('aria-pressed', String(active));
      var txt = soundBtn.querySelector('.sound-txt');
      if (txt) txt.textContent = active ? 'Sonido on' : 'Sonido';
    }
    if (bootSoundBtn) {
      bootSoundBtn.setAttribute('aria-pressed', String(active));
      bootSoundBtn.textContent = active ? 'Sonido activado' : 'Activar sonido';
    }
  }
  MO.syncSoundUI = syncSoundUI;

  var UNLOCK_EVENTS = ['click', 'pointerdown', 'pointerup', 'touchend', 'mouseup', 'keydown'];
  function removeUnlockListeners() {
    UNLOCK_EVENTS.forEach(function (ev) {
      window.removeEventListener(ev, unlockOnGesture, true);
    });
  }

  bgAudio.addEventListener('playing', function () {
    Sound.blocked = false;
    removeUnlockListeners();
    syncSoundUI();
  });
  bgAudio.addEventListener('pause', syncSoundUI);

  if (soundBtn) soundBtn.addEventListener('click', function () { Sound.toggle(); syncSoundUI(); });
  if (bootSoundBtn) {
    bootSoundBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      Sound.toggle();
      syncSoundUI();
    });
  }

  /* encendido por defecto: intenta reproducir de inmediato al cargar */
  syncSoundUI();
  if (Sound.on) {
    Sound.playMusic();
    window.addEventListener('load', function () {
      if (Sound.on && bgAudio.paused) Sound.playMusic();
    }, { once: true });
    window.addEventListener('pageshow', function () {
      if (Sound.on && bgAudio.paused) Sound.playMusic();
    });
  }

  /* si el navegador bloqueó el autoplay hasta la primera interacción,
     se desbloquea automáticamente al primer toque/clic/tecla en la página */
  function unlockOnGesture(e) {
    if (e.target && e.target.closest && e.target.closest('#soundBtn, #bootSound')) return;
    if (!Sound.ctx) Sound.init();
    if (Sound.on && bgAudio.paused) {
      Sound.playMusic();
    }
  }
  UNLOCK_EVENTS.forEach(function (ev) {
    window.addEventListener(ev, unlockOnGesture, { capture: true, passive: true });
  });

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && Sound.on && bgAudio.paused && !Sound.blocked) {
      Sound.playMusic();
    }
  });

  /* guarda el minuto actual para continuar la canción entre páginas */
  window.addEventListener('pagehide', saveAudioTime);
  window.addEventListener('beforeunload', saveAudioTime);
  setInterval(function () {
    if (Sound.on && !bgAudio.paused) saveAudioTime();
  }, 1500);

  /* ---------------- navegación: estado al hacer scroll ---------------- */
  var nav = $('#nav'), progress = $('#progress');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 40);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0).toFixed(2) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------------- menú móvil ---------------- */
  (function mobileNav() {
    var toggle = $('#navToggle');
    var links = $('#navLinks');
    if (!toggle || !links) return;
    var setOpen = function (open) {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    };
    toggle.addEventListener('click', function () { setOpen(!links.classList.contains('open')); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1040) setOpen(false); });
  })();

  /* ---------------- reveals + contadores ---------------- */
  function runCount(el) {
    var to = parseFloat(el.dataset.to);
    var dec = parseInt(el.dataset.dec || '0', 10);
    var dur = 1300;
    var t0 = performance.now();
    var fmt = function (v) { return v.toFixed(dec).replace('.', ','); };
    (function step(now) {
      var p = clamp((now - t0) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(to);
    })(t0);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        $$('.count', en.target).forEach(runCount);
        io.unobserve(en.target);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------- carrusel de galería (arrastre) ---------------- */
  (function dragRail() {
    var rail = $('#rail');
    if (!rail) return;
    var down = false, sx = 0, sl = 0;
    rail.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; sx = e.clientX; sl = rail.scrollLeft;
      rail.style.cursor = 'grabbing';
    });
    rail.addEventListener('pointermove', function (e) {
      if (!down) return;
      rail.scrollLeft = sl - (e.clientX - sx) * 1.15;
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      rail.addEventListener(ev, function () { down = false; rail.style.cursor = ''; });
    });
  })();

  /* ---------------- año del pie ---------------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------- transiciones entre páginas ---------------- */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!reduce) {
    document.body.classList.add('page-enter');
    document.body.addEventListener('animationend', function cleanEnter(ev) {
      if (ev.animationName === 'pageEnter') {
        document.body.classList.remove('page-enter');
        document.body.removeEventListener('animationend', cleanEnter);
      }
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    if (href.charAt(0) === '#' || /^(mailto:|tel:|https?:)/i.test(href)) return;
    if (reduce) return;
    e.preventDefault();
    document.body.classList.add('page-leaving');
    setTimeout(function () { window.location.href = href; }, 240);
  });
})();
