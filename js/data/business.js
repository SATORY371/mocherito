/* ============================================================
   MOCHERITO · datos del negocio (CONFIGURABLES)
   Cambia aquí la dirección, teléfonos, horarios y redes.
   No inventar datos: reemplaza los provisionales por los reales.
   ============================================================ */
window.MOCHERITO = window.MOCHERITO || {};

window.MOCHERITO.business = {
  name: 'MOCHERITO',
  tagline: 'Taberna Criolla',

  /* --- contacto --- */
  address: 'Av. Micaela Bastidas Nº 647 / Wanchaq – Cusco (frente a la puerta de emergencia de EsSalud)',
  phone: '987 668 853',
  phoneHref: '+51987668853',
  email: '',

  /* WhatsApp en formato internacional SIN «+» ni espacios. */
  whatsapp: '51987668853',

  /* --- horarios (texto libre) --- */
  schedule: [
    { label: 'Lunes a domingo', value: '10:00 a 16:00 (10 a 4 p.m.)' }
  ],

  /* --- mapa (búsqueda o coordenadas) --- */
  mapsQuery: 'Av. Micaela Bastidas 647, Wanchaq, Cusco',

  /* --- redes sociales (URLs completas; vacío = oculto) --- */
  social: {
    instagram: 'https://www.instagram.com/mocheritotaberna',
    facebook: 'https://www.facebook.com/profile.php?id=61593840363631&locale=es_LA',
    tiktok: 'https://www.tiktok.com/@mocheritotaberna'
  }
};
