
(function () {
  'use strict';

  var MO = window.MOCHERITO = window.MOCHERITO || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var Sound = MO.Sound || { clunk: function () { }, whirr: function () { }, swell: function () { }, click: function () { } };

  var boot = $('#boot');
  var gate = $('#gate');
  var bootHud = $('.boot-hud');
  var hudStatus = $('#hudStatus');
  var hudBar = $('#hudBar');
  var hudPct = $('#hudPct');
  var scene = $('#introScene');
  var stage = $('#introStage');
  if (!scene || !stage || !boot || !gate) return;   // no es la portada

  var pTarget = 0;      // apertura objetivo marcada por el scroll (0 sellada · 1 abierta)
  var pCur = 0;         // apertura suavizada que se pinta
  var lastP = -1;       // último valor pintado (para no repintar en reposo)
  var hasReady = false; // el hero ya se reveló una vez

  document.documentElement.style.setProperty('--hero-blur', '26px');

  var travel = function () { return Math.max(1, scene.offsetHeight - stage.offsetHeight); };

  function readScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    pTarget = clamp(y / travel(), 0, 1);
  }
  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', readScroll);
  readScroll();

  function paint(p) {
    boot.style.setProperty('--p', p.toFixed(4));
    var seam = clamp(p * 6, 0, 1) * (1 - clamp((p - 0.62) / 0.38, 0, 1));
    boot.style.setProperty('--seam', seam.toFixed(3));
    if (hudBar) hudBar.style.width = (p * 100).toFixed(1) + '%';
    if (hudPct) hudPct.textContent = String(Math.round(p * 100)).padStart(2, '0');
    if (bootHud) bootHud.style.opacity = String(clamp(1 - p * 1.7, 0, 1));
    boot.classList.toggle('boot--open', p > 0.985);

    if (!hasReady && p > 0.02) { hasReady = true; document.body.classList.add('ready'); }
    var e = 1 - Math.pow(1 - clamp((p - 0.55) / 0.45, 0, 1), 3);
    document.documentElement.style.setProperty('--hero-blur', (26 * (1 - e)).toFixed(2) + 'px');
  }

  var sClunk = false, sWhirr = false, sSwell = false;
  function cues(p) {
    if (p > 0.04) { if (!sClunk) { sClunk = true; Sound.clunk(); } } else if (p < 0.015) sClunk = false;
    if (p > 0.5) { if (!sWhirr) { sWhirr = true; Sound.whirr(1.6); } } else if (p < 0.4) sWhirr = false;
    if (p > 0.985) { if (!sSwell) { sSwell = true; Sound.swell(); } } else if (p < 0.9) sSwell = false;
  }

  function gateLoop() {
    requestAnimationFrame(gateLoop);
    pCur += (pTarget - pCur) * (reduce ? 1 : 0.12);
    if (Math.abs(pTarget - pCur) < 0.0004) pCur = pTarget;
    if (pCur === lastP) return;
    lastP = pCur;
    paint(pCur);
    cues(pCur);
  }
  requestAnimationFrame(gateLoop);

  function preload(onProgress) {
    var list = document.querySelectorAll('img');
    var total = list.length || 1;
    var done = 0, settled = false;
    return new Promise(function (resolve) {
      var finish = function () { if (!settled) { settled = true; resolve(); } };
      var bump = function () {
        done++;
        onProgress(Math.min(1, done / total));
        if (done >= total) setTimeout(finish, 240);
      };
      Array.prototype.forEach.call(list, function (img) {
        if (img.complete && img.naturalWidth) { bump(); return; }
        img.addEventListener('load', bump, { once: true });
        img.addEventListener('error', bump, { once: true });
      });
      setTimeout(finish, 6000); // nunca bloqueamos la entrada
    });
  }

  function openNow(smooth) {
    boot.classList.add('boot--unlock');
    window.scrollTo({ top: travel(), behavior: (smooth && !reduce) ? 'smooth' : 'auto' });
  }

  var skipBtn = $('#skipBtn');
  if (skipBtn) skipBtn.addEventListener('click', function (e) { e.stopPropagation(); openNow(true); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') openNow(true); });
  gate.addEventListener('click', function () {
    if (pTarget > 0.5) return;
    window.scrollBy({ top: Math.max(240, window.innerHeight * 0.45), behavior: reduce ? 'auto' : 'smooth' });
  });

  if (reduce) {
    pTarget = 1; pCur = 1;
    boot.style.setProperty('--p', '1');
    boot.style.setProperty('--seam', '0');
    boot.classList.add('boot--open');
    document.body.classList.add('ready');
    if (bootHud) bootHud.style.display = 'none';
  } else {
    preload(function () { }).then(function () {
      if (pTarget < 0.5 && hudStatus) hudStatus.textContent = 'PUERTA SELLADA · BAJA PARA ENTRAR';
    });
  }

  /* ---------------- bokeh (luces de la portada) ---------------- */
  (function bokeh() {
    var cv = $('#bokeh');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var w = 0, h = 0, dpr = 1, visible = true;

    function sprite(c1, c2) {
      var s = 128;
      var c = document.createElement('canvas');
      c.width = c.height = s;
      var x = c.getContext('2d');
      var g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      g.addColorStop(0, c1.replace('A', '0.5'));
      g.addColorStop(0.62, c2.replace('A', '0.34'));
      g.addColorStop(0.87, c2.replace('A', '0.62'));
      g.addColorStop(0.97, c2.replace('A', '0.16'));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.beginPath(); x.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); x.fill();
      return c;
    }
    var warmSprite = sprite('rgba(255,240,210,A)', 'rgba(255,210,140,A)');
    var amberSprite = sprite('rgba(255,225,170,A)', 'rgba(250,170,31,A)');

    var parts = Array.from({ length: 40 }, function (_, i) {
      return {
        x: Math.random(), y: Math.random(),
        r: 0.28 + Math.random() * 0.72,
        a: 0.12 + Math.random() * 0.34,
        sp: 0.004 + Math.random() * 0.014,
        ph: Math.random() * Math.PI * 2,
        depth: 0.4 + Math.random() * 0.9,
        amber: i % 5 === 0
      };
    });

    var mx = 0, my = 0;
    window.addEventListener('pointermove', function (e) {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      var r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.floor(w * dpr);
      cv.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(cv);
    }

    var t = 0;
    (function frame() {
      requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      t += 0.006;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      parts.forEach(function (p, i) {
        p.y -= p.sp * 0.03;
        if (p.y < -0.12) { p.y = 1.12; p.x = Math.random(); }
        var px = (p.x + Math.sin(t * 0.7 + p.ph) * 0.012) * w + mx * 22 * p.depth;
        var py = p.y * h + my * 16 * p.depth;
        var rad = 52 * p.r * (0.75 + 0.25 * Math.sin(t + i));
        var alpha = p.a * 0.85;
        if (rad < 1.2) return;
        ctx.globalAlpha = alpha;
        ctx.drawImage(p.amber ? amberSprite : warmSprite, px - rad, py - rad, rad * 2, rad * 2);
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    })();
  })();
})();
