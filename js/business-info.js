/* ============================================================
   MOCHERITO · rellena datos de contacto desde /js/data/business.js
   Uso en HTML:  <a data-biz="phone">…</a>   <span data-biz="address"></span>
                 <ul data-biz-schedule></ul>  <div data-biz-social></div>
   Así los datos del negocio se editan en un único archivo.
   ============================================================ */
(function () {
  'use strict';

  var MO = window.MOCHERITO = window.MOCHERITO || {};
  var b = MO.business || {};

  function apply(el) {
    var key = el.getAttribute('data-biz');
    if (key === 'phone') {
      if (b.phone) el.textContent = b.phone;
      if (el.tagName === 'A') el.href = 'tel:' + (b.phoneHref || b.phone);
    } else if (key === 'email') {
      if (b.email) {
        el.textContent = b.email;
        if (el.tagName === 'A') el.href = 'mailto:' + b.email;
      } else {
        var li = el.closest('li');
        if (li) li.style.display = 'none';
      }
    } else if (key === 'address') {
      if (b.address) el.textContent = b.address;
    } else if (key === 'whatsapp') {
      if (b.whatsapp) {
        if (el.tagName === 'A') el.href = 'https://wa.me/' + b.whatsapp;
        if (!el.textContent.trim()) el.textContent = 'WhatsApp';
      } else {
        el.style.display = 'none';
        var li = el.closest('li');
        if (li) li.style.display = 'none';
      }
    }
  }

  document.querySelectorAll('[data-biz]').forEach(apply);

  /* mapa: usa mapsQuery de business.js (búsqueda o lugar) */
  var map = document.querySelector('[data-biz-map]');
  if (map && b.mapsQuery) {
    map.src = 'https://www.google.com/maps?q=' + encodeURIComponent(b.mapsQuery) + '&output=embed';
  }

  var schedule = document.querySelector('[data-biz-schedule]');
  if (schedule && b.schedule) {
    schedule.innerHTML = b.schedule.map(function (s) {
      return '<li><span class="cl-label">' + s.label + '</span><span class="cl-value">' + s.value + '</span></li>';
    }).join('');
  }

  var social = document.querySelector('[data-biz-social]');
  if (social) {
    var keys = ['instagram', 'facebook', 'tiktok'];
    var html = keys.filter(function (k) { return b.social && b.social[k]; })
      .map(function (k) {
        return '<a class="btn btn-ghost btn-sm" href="' + b.social[k] + '" target="_blank" rel="noopener">' +
          k.charAt(0).toUpperCase() + k.slice(1) + '</a>';
      }).join('');
    social.innerHTML = html || '<span class="foot-note">Redes sociales — próximamente</span>';
  }
})();
