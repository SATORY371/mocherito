/* ============================================================
   MOCHERITO · componentes compartidos (Header y Footer)
   Se inyectan en todas las páginas desde un único lugar.
   Cada página declara:
     <body data-page="carta" data-base="../">
   data-page → marca el enlace activo del menú
   data-base → prefijo de ruta ('' en la raíz, '../' en subcarpetas)
   ============================================================ */
(function () {
  'use strict';

  var MO = window.MOCHERITO = window.MOCHERITO || {};
  var biz = MO.business || {};
  var body = document.body;
  var base = body.getAttribute('data-base') || '';
  var page = body.getAttribute('data-page') || 'inicio';

  /* orden del menú principal definido en el brief */
  var NAV = [
    { id: 'inicio',        label: 'Inicio',         path: '' },
    { id: 'nosotros',      label: 'Nosotros',       path: 'nosotros/' },
    { id: 'carta',         label: 'Carta',          path: 'carta/' },
    { id: 'especialidades',label: 'Especialidades', path: 'especialidades/' },
    { id: 'galeria',       label: 'Galería',        path: 'galeria/' },
    { id: 'experiencia',   label: 'Experiencia',    path: 'experiencia/' },
    { id: 'reservaciones', label: 'Reservaciones',  path: 'reservaciones/' },
    { id: 'contacto',      label: 'Contacto',       path: 'contacto/' }
  ];
  MO.nav = NAV;

  function wordmark(cls) {
    if (cls === 'wm--nav') {
      return '<img class="wm-nav-logo" src="' + base + 'assets/brand/wordmark-hero.png" alt="" width="1183" height="369">';
    }
    return '<span class="wm ' + cls + '" aria-hidden="true">' +
        '<span class="wm-top">' +
          '<span class="wm-lt">M</span>' +
          '<img class="wm-o" src="' + base + 'assets/brand/logo.png" alt="" width="58" height="115">' +
          '<span class="wm-lt">CHERITO</span>' +
        '</span>' +
        '<span class="wm-sub"><i></i>Taberna Criolla<i></i></span>' +
      '</span>';
  }

  function navLinks() {
    return NAV.map(function (n) {
      var cur = n.id === page ? ' aria-current="page"' : '';
      return '<a href="' + base + n.path + '"' + cur + '>' + n.label + '</a>';
    }).join('');
  }

  function headerHTML() {
    return '<div class="progress" id="progress"></div>' +
      '<div class="nav-inner">' +
        '<a class="brand" href="' + base + '" aria-label="Mocherito — ir al inicio">' +
          '<span class="sr-only">Mocherito — Taberna Criolla</span>' +
          wordmark('wm--nav') +
        '</a>' +
        '<nav class="nav-links" id="navLinks" aria-label="Navegación principal">' + navLinks() + '</nav>' +
        '<div class="nav-right">' +
          '<button class="sound" id="soundBtn" type="button" aria-pressed="false">' +
            '<span class="sound-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
            '<span class="sound-txt">Sonido</span>' +
          '</button>' +
          '<a class="btn btn-sm btn-primary" href="https://wa.me/' + encodeURIComponent(biz.whatsapp || '51987668853') + '?text=' + encodeURIComponent('Vengo de la web, quiero más información.') + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>' +
        '</div>' +
        '<button class="nav-toggle" id="navToggle" type="button" aria-expanded="false" aria-controls="navLinks" aria-label="Abrir menú de navegación">' +
          '<i></i><i></i><i></i>' +
        '</button>' +
      '</div>';
  }

  function footerHTML() {
    var explore = NAV.slice(1).map(function (n) {
      return '<a href="' + base + n.path + '">' + n.label + '</a>';
    }).join('');

    var social = '';
    if (biz.social) {
      ['instagram', 'facebook', 'tiktok'].forEach(function (k) {
        if (biz.social[k]) {
          social += '<a href="' + biz.social[k] + '" target="_blank" rel="noopener">' +
            k.charAt(0).toUpperCase() + k.slice(1) + '</a>';
        }
      });
    }

    return '<div class="pat-aji" aria-hidden="true"></div>' +
      '<div class="wrap footer-inner">' +
        '<div class="footer-brand">' +
          '<span class="brand-f">' +
            '<img class="wm-foot-logo" src="' + base + 'assets/brand/wordmark-hero.png" alt="Mocherito — Taberna Criolla" width="1183" height="369">' +
          '</span>' +
          '<span>' + (biz.address || '') + '</span>' +
          '<span>' + (biz.phone || '') + '</span>' +
        '</div>' +
        '<div class="footer-col"><h4>Explora</h4>' + explore + '</div>' +
        '<div class="footer-col">' +
          '<h4>Reservas</h4>' +
          '<a href="' + base + 'reservaciones/">Reservar mesa</a>' +
          '<a href="' + base + 'contacto/">Ubicación y contacto</a>' +
          (social ? '<h4 style="margin-top:14px">Síguenos</h4>' + social : '') +
        '</div>' +
      '</div>' +
      '<div class="wrap footer-bottom">' +
        '<span>© <span id="year">2025</span> Mocherito. Todos los derechos reservados.</span>' +
        '<span class="foot-note">Desarrollado por <a class="foot-dev" href="https://sdkfinix.com" target="_blank" rel="noopener noreferrer">sdk finix.com</a> · Taberna criolla · Wanchaq, Cusco</span>' +
      '</div>';
  }

  /* el header ya viene fijo en el HTML de cada página (funciona sin JS);
     solo se inyecta si el contenedor estuviera vacío */
  var header = document.querySelector('[data-include="header"]');
  if (header && !header.innerHTML.trim()) header.innerHTML = headerHTML();

  var footer = document.querySelector('[data-include="footer"]');
  if (footer) footer.innerHTML = footerHTML();
})();
