/* ============================================================
   MOCHERITO · página GALERÍA
   Filtros por categoría + visor interactivo con efecto de cartas
   (baraja 3D, arrastre/swipe, clic en cartas laterales y teclado).
   ============================================================ */
(function () {
  'use strict';

  var grid = document.getElementById('galleryGrid');
  if (!grid) return;

  var filterHost = document.getElementById('galleryFilters');
  var tiles = Array.prototype.slice.call(grid.querySelectorAll('.gtile'));

  /* ---- crear visor de baraja ---- */
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Visor de imágenes');
  lb.innerHTML =
    '<button class="lb-btn lb-close" type="button" aria-label="Cerrar visor">&times;</button>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="Carta anterior">&#8249;</button>' +
    '<button class="lb-btn lb-next" type="button" aria-label="Carta siguiente">&#8250;</button>' +
    '<div class="lb-stage" id="lbStage"></div>' +
    '<div class="lb-footer">' +
      '<span id="lbCounter">01 / 01</span>' +
      '<span class="lb-hint">· Desliza o usa las flechas ·</span>' +
    '</div>';
  document.body.appendChild(lb);

  var stage = lb.querySelector('#lbStage');
  var counter = lb.querySelector('#lbCounter');
  var cards = [];
  var activeList = [];
  var current = 0;

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function visibleTiles() {
    return tiles.filter(function (t) { return !t.hidden; });
  }

  function buildDeck(list) {
    stage.innerHTML = '';
    cards = list.map(function (tile, idx) {
      var img = tile.querySelector('img');
      var capB = tile.querySelector('figcaption b');
      var capS = tile.querySelector('figcaption span');
      var fullSrc = tile.dataset.full || img.src;
      var title = capB ? capB.textContent : '';
      var cat = capS ? capS.textContent : '';

      var card = document.createElement('figure');
      card.className = 'lb-card';
      card.dataset.index = String(idx);
      card.innerHTML =
        '<div class="lb-card-media">' +
          '<img src="' + fullSrc + '" alt="' + (img.alt || title).replace(/"/g, '&quot;') + '" decoding="async">' +
        '</div>' +
        '<figcaption class="lb-card-meta">' +
          '<div class="lb-card-title">' +
            '<b>' + title + '</b>' +
            '<span>' + cat + '</span>' +
          '</div>' +
          '<div class="lb-card-num">' + pad(idx + 1) + ' / ' + pad(list.length) + '</div>' +
        '</figcaption>';

      var cardImg = card.querySelector('img');
      function markOrientation() {
        if (cardImg.naturalWidth && cardImg.naturalHeight) {
          card.classList.toggle('is-landscape', cardImg.naturalWidth > cardImg.naturalHeight * 1.12);
        }
      }
      if (cardImg.complete) markOrientation();
      else cardImg.addEventListener('load', markOrientation);

      card.addEventListener('click', function () {
        if (!dragMoved && idx !== current) {
          goTo(idx);
        }
      });

      stage.appendChild(card);
      return card;
    });
  }

  function relativeOffset(idx, cur, len) {
    if (len <= 1) return 0;
    var diff = idx - cur;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return diff;
  }

  function layout() {
    var len = cards.length;
    if (!len) return;
    cards.forEach(function (card, idx) {
      card.style.transform = '';
      var off = relativeOffset(idx, current, len);
      if (off === 0) card.setAttribute('data-pos', '0');
      else if (off === -1) card.setAttribute('data-pos', '-1');
      else if (off === 1) card.setAttribute('data-pos', '1');
      else if (off === -2 && len >= 5) card.setAttribute('data-pos', '-2');
      else if (off === 2 && len >= 5) card.setAttribute('data-pos', '2');
      else card.setAttribute('data-pos', off < 0 ? 'far-prev' : 'far-next');
    });
    if (counter) counter.textContent = pad(current + 1) + ' / ' + pad(len);
  }

  function goTo(index) {
    var len = cards.length;
    if (!len) return;
    current = (index % len + len) % len;
    layout();
  }

  function open(tile) {
    activeList = visibleTiles();
    if (!activeList.length) return;
    current = Math.max(0, activeList.indexOf(tile));
    buildDeck(activeList);

    /* primero todas apiladas en el centro para abrirse en abanico */
    cards.forEach(function (c, i) {
      c.setAttribute('data-pos', i === current ? '0' : 'stacked');
    });
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(function () {
      requestAnimationFrame(layout);
    });
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---- arrastre / swipe sobre la carta activa ---- */
  var dragging = false;
  var dragMoved = false;
  var startX = 0;
  var deltaX = 0;
  var activeCard = null;

  stage.addEventListener('pointerdown', function (e) {
    var top = e.target.closest('.lb-card[data-pos="0"]');
    if (!top || cards.length <= 1) return;
    dragging = true;
    dragMoved = false;
    startX = e.clientX;
    deltaX = 0;
    activeCard = top;
    activeCard.classList.add('is-dragging');
    try { activeCard.setPointerCapture(e.pointerId); } catch (err) {}
  });

  stage.addEventListener('pointermove', function (e) {
    if (!dragging || !activeCard) return;
    deltaX = e.clientX - startX;
    if (Math.abs(deltaX) > 6) dragMoved = true;
    var rot = Math.max(-18, Math.min(18, deltaX / 16));
    activeCard.style.transform =
      'translate(calc(-50% + ' + deltaX + 'px), -50%) scale(1) rotate(' + rot + 'deg)';
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    if (activeCard) {
      activeCard.classList.remove('is-dragging');
      activeCard.style.transform = '';
    }
    var dx = deltaX;
    deltaX = 0;
    activeCard = null;
    if (Math.abs(dx) > 75) {
      if (dx < 0) goTo(current + 1);
      else goTo(current - 1);
    } else {
      layout();
    }
    setTimeout(function () { dragMoved = false; }, 30);
  }

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  /* ---- filtros por categoría ---- */
  if (filterHost) {
    filterHost.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn) return;
      Array.prototype.forEach.call(filterHost.querySelectorAll('.filter'), function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      var f = btn.dataset.filter;
      tiles.forEach(function (t) {
        t.hidden = !(f === 'all' || t.dataset.cat === f);
      });
    });
  }

  /* ---- eventos del visor ---- */
  tiles.forEach(function (t) {
    t.addEventListener('click', function () { open(t); });
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function (e) {
    e.stopPropagation();
    goTo(current - 1);
  });
  lb.querySelector('.lb-next').addEventListener('click', function (e) {
    e.stopPropagation();
    goTo(current + 1);
  });
  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target === stage) close();
  });
  window.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });
})();
