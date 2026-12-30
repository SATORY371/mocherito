/* ============================================================
   MOCHERITO · página RESERVACIONES
   Valida el formulario y prepara el envío por WhatsApp
   (o correo si aún no hay número). NUNCA marca la reserva como
   confirmada: queda "pendiente de validación" por la taberna.
   ============================================================ */
(function () {
  'use strict';

  var MO = window.MOCHERITO = window.MOCHERITO || {};
  var biz = MO.business || {};
  var form = document.getElementById('reserveForm');
  if (!form) return;

  var msg = document.getElementById('reserveMsg');
  var submitBtn = form.querySelector('button[type="submit"]');

  /* fecha mínima = hoy */
  var dateEl = form.querySelector('#rDate');
  if (dateEl) {
    var today = new Date();
    var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateEl.min = iso;
  }

  function val(id) {
    var el = form.querySelector('#' + id);
    return el ? el.value.trim() : '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nombre = val('rName');
    var tel = val('rPhone');
    var fecha = val('rDate');
    var hora = val('rTime');
    var personas = val('rGuests');
    var comentarios = val('rNotes');

    function fail(text, id) {
      if (msg) msg.textContent = text;
      var el = form.querySelector('#' + id);
      if (el) el.focus();
      return;
    }

    if (!nombre) return fail('Nos falta tu nombre', 'rName');
    if (!tel) return fail('Indica un teléfono de contacto', 'rPhone');
    if (!fecha) return fail('Elige una fecha', 'rDate');
    if (!hora) return fail('Elige una hora', 'rTime');
    if (!personas) return fail('Indica cuántos venís', 'rGuests');

    var resumen =
      'Solicitud de reserva — Mocherito\n' +
      'Nombre: ' + nombre + '\n' +
      'Teléfono: ' + tel + '\n' +
      'Fecha: ' + fecha + '\n' +
      'Hora: ' + hora + '\n' +
      'Personas: ' + personas + '\n' +
      (comentarios ? 'Comentarios: ' + comentarios + '\n' : '');

    var target = '';
    if (biz.whatsapp) {
      target = 'https://wa.me/' + biz.whatsapp + '?text=' + encodeURIComponent(resumen);
    } else if (biz.email) {
      target = 'mailto:' + biz.email +
        '?subject=' + encodeURIComponent('Solicitud de reserva — Mocherito') +
        '&body=' + encodeURIComponent(resumen);
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      var span = submitBtn.querySelector('span') || submitBtn;
      span.textContent = 'Enviando…';
      setTimeout(function () { span.textContent = 'Solicitud enviada'; }, 700);
    }

    if (msg) {
      msg.textContent = 'Solicitud enviada · pendiente de confirmación de la taberna';
    }

    if (target) {
      if (biz.whatsapp) window.open(target, '_blank');
      else window.location.href = target;
    }
  });
})();
