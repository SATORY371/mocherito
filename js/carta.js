/* ============================================================
   MOCHERITO · página CARTA
   Genera la carta desde /js/data/menu.js y añade filtros por
   categoría. Actualizar productos = editar solo los datos.
   ============================================================ */
(function () {
  'use strict';

  var MO = window.MOCHERITO = window.MOCHERITO || {};
  var menu = MO.menu || [];
  var host = document.getElementById('menuBody');
  var filterHost = document.getElementById('menuFilters');
  if (!host) return;

  function itemHTML(it) {
    var out = it.available === false;
    return '<div class="menu-item' + (out ? ' is-out' : '') + '">' +
        '<div class="menu-row">' +
          '<span class="menu-name">' + it.name + (it.note ? ' <i>' + it.note + '</i>' : '') + '</span>' +
          '<span class="menu-dots" aria-hidden="true"></span>' +
          (out ? '<span class="menu-avail">Agotado hoy</span>' : '') +
          '<span class="menu-price">' + it.price + '</span>' +
        '</div>' +
        (it.desc ? '<p class="menu-desc">' + it.desc + '</p>' : '') +
      '</div>';
  }

  function render(filter) {
    var cats = menu.filter(function (c) { return filter === 'all' || c.id === filter; });
    host.innerHTML = cats.map(function (c) {
      return '<div class="menu-group reveal is-in">' +
          '<h3 class="menu-cat">' + c.cat + '</h3>' +
          (c.intro ? '<p class="menu-cat-intro">' + c.intro + '</p>' : '') +
          c.items.map(itemHTML).join('') +
        '</div>';
    }).join('') || '<p class="section-note">No hay platos en esta categoría por ahora.</p>';
  }

  if (filterHost) {
    var btns = [{ id: 'all', cat: 'Todo' }].concat(menu.map(function (c) { return { id: c.id, cat: c.cat }; }));
    filterHost.innerHTML = btns.map(function (b, i) {
      return '<button class="filter' + (i === 0 ? ' is-active' : '') + '" type="button" data-filter="' + b.id + '">' + b.cat + '</button>';
    }).join('');

    filterHost.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn) return;
      Array.prototype.forEach.call(filterHost.querySelectorAll('.filter'), function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      render(btn.dataset.filter);
    });
  }

  render('all');
})();
