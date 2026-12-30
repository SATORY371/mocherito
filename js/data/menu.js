/* ============================================================
   MOCHERITO · datos de la CARTA (CONFIGURABLES)
   La página /carta se genera desde esta estructura: para
   actualizar la carta basta editar este archivo, sin tocar el
   HTML ni los estilos.
   Campos por categoría:
     id     → identificador del filtro
     cat    → nombre visible de la categoría
     intro  → texto corto de presentación de la categoría (opcional)
   Campos por plato:
     name   → nombre del plato
     note   → detalle corto en cursiva junto al nombre (opcional)
     desc   → descripción del plato bajo el nombre (opcional)
     price  → precio con su moneda (texto)
     available → true | false  (false = se muestra como no disponible)
   ============================================================ */
window.MOCHERITO = window.MOCHERITO || {};

window.MOCHERITO.menu = [
  {
    id: 'entradas',
    cat: 'Entradas (toyap)',
    intro: 'Traducido de la lengua muchik o moche, significa inicio o entrada. Para empezar tu experiencia te ofrecemos los siguientes abrebocas.',
    items: [
      { name: 'Pulpo al Olivo', desc: 'Humus de zarandaja / palta trozada / chimichurri de ajíes norteños / algún crocante por ahí.', price: 'S/. 35.00' },
      { name: 'Papa a la huancaína', desc: 'Papita prensada / huevereque / huancaína / y mucho amor.', price: 'S/. 20.00' },
      { name: 'Tortitas de choclo', desc: 'Mayonesa de ajíes con un picor / leche de tigre / tartar de pescado.', price: 'S/. 35.00' },
      { name: 'Chalaquita mixta', desc: 'Tiernas pulpas de choros y mariscos acevichados / cebollas crocantes / choclito.', price: 'S/. 20.00' },
      { name: 'Choclito con chancho', desc: 'Choclito salteado / chicharrón de cerdo / en chalaquita picosa / leche de tigre de ajíes.', price: 'S/. 25.00' },
      { name: 'Causa traviesa', desc: 'Tartar de pescado / chicharrón de mariscos / texturas / palta / leche de tigre de rocoto.', price: 'S/. 40.00' },
      { name: 'Causa engreída', desc: 'Relleno de palta en su punto y mariscos / ceviche en crema de ajíes ahumados / aros de calamar.', price: 'S/. 38.00' },
      { name: 'Piqueo mocherito!!!', desc: 'Ceviche mixto / choclito con chancho / causa atrevida / chicharrón mixto.', price: 'S/. 85.00' }
    ]
  },
  {
    id: 'mar',
    cat: 'Frutos del mar (çénsim)',
    intro: 'Así se le llamaba en el antiguo dialecto moche a los frutos del mar. Te presentamos una variedad de opciones frescas del mar.',
    items: [
      { name: 'Ceviche de CARRETILLA!!!', desc: 'Pesca del día / mix de mariscos / leche de tigre arrocotado / ¡¡gua!! pota / sale picantón / mucho amor.', price: 'S/. 35.00' },
      { name: 'Ceviche mocherito', desc: 'Pesca del día / leche de tigre ahumada / mix de mariscos / zarandaja frita / chicharrón crocante.', price: 'S/. 42.00' },
      { name: 'Cevichito de pota CON CALLE', desc: 'Harta pota y zarandaja / tortitas de choclo / leche de tigre.', price: 'S/. 35.00' },
      { name: 'Ceviche mixto', desc: 'Mix de mariscos / leche de tigre / choclito / camote.', price: 'S/. 38.00' },
      { name: 'Ceviche de conchas negras', desc: 'Pulpo / zarandaja / y unos bivalvos por ahí / purita leche de pantera.', price: 'S/. 50.00' },
      { name: 'Ceviche clásico', desc: 'Pesca del día / leche de tigre / choclito / camote.', price: 'S/. 34.00' },
      { name: 'Dúos marinos', desc: 'Ceviche + Causa · Ceviche + Chaufa c/mariscos · Ceviche + Chicharrón · Ceviche + Arroz c/mariscos.', price: 'S/. 35.00' },
      { name: 'Tríos marinos', desc: 'Ceviche + Chicharrón + Chaufa c/mariscos · Ceviche + Chicharrón + Arroz c/mariscos · Ceviche + Chicharrón + Causa.', price: 'S/. 45.00' }
    ]
  },
  {
    id: 'fuertes',
    cat: 'Fuertes (tarr)',
    intro: 'Para los gustos fuertes y contundentes te ofrecemos un viaje de sabores por costa, sierra y selva.',
    items: [
      { name: 'Jalea maleada de mocherito', desc: 'Filete de pesca del día / harto marisco / panceta de cerdo / yucas fritas / alioli acevichado / mousse de camote / criollada.', price: 'S/. 55.00' },
      { name: 'Chicharrón mixto', desc: 'Pesca del día / mariscos / yuca / criollada / mousse de camote.', price: 'S/. 40.00' },
      { name: 'Chicharrón de calamar', price: 'S/. 35.00' },
      { name: 'Chicharrón de langostino', price: 'S/. 38.00' },
      { name: 'Arroz con mariscales', desc: 'Mix de mariscos / langostinos / chalaquita con palta / alioli de rocoto.', price: 'S/. 38.00' },
      { name: 'Arroz con conchas negras', desc: 'Jugosas conchas negras del norte marinadas con toques del chef, acompañadas de chicharrón de pescado y chalaquita.', price: 'S/. 50.00' },
      { name: 'Chaufa de pescado', desc: 'Pescado salteado al wok / arroces graneaditos / toques orientales con mucho sabor.', price: 'S/. 40.00' },
      { name: 'Sudado marino', desc: 'Full chicha / vongoles / yuca / arroz / y mucha pasión.', price: 'S/. 50.00' },
      { name: 'Pescado a lo macho', desc: 'Filete de pescado bañado por deliciosa salsa a base de tomate, ají picante y diferentes variedades de mariscos.', price: 'S/. 42.00' },
      { name: 'Parihuela de mis recuerdos!!!', desc: 'Medallón de pescado / mariscos de temporada / el crustáceo de siempre / arroz al wok.', price: 'S/. 50.00' },
      { name: 'Chupe de camarón!!!', desc: 'Majes trajo sus camarones / huevera deshidratada ¡recuerdas! / queso / papita amarilla / huevo pochado.', price: 'S/. 50.00' },
      { name: 'Pescado entero', note: 'lenguado / cabrilla', desc: 'Pesca entera.', price: 'S/. 50.00' },
      { name: 'Lomo saltado', desc: 'Papas rotas / su ahumadito y el término tú lo decides.', price: 'S/. 50.00' },
      { name: 'Fetuccinis con lomo', desc: 'La textura de la pasta acompañada de lomo saltado.', price: 'S/. 50.00' },
      { name: 'Tacu tacu montado!!!', desc: 'Mariscos a lo macho / lomo saltado acompañado con tacu tacu de la casa y huevo.', price: 'S/. 50.00' },
      { name: 'Tacu tacu con mariscos', desc: 'Mariscos a lo macho acompañado con tacu tacu de la casa.', price: 'S/. 45.00' }
    ]
  },
  {
    id: 'peques',
    cat: "Pa' los peques",
    items: [
      { name: 'Pasta a lo alfredo y nuggets', desc: 'Dedos de pescado al panko / jamón / queso parmesano / y mucho amor.', price: 'S/. 32.00' },
      { name: 'Milanesa de pollo mocherito', desc: 'Acompañada de spaghetti en salsa rose o arroz y papas rotas.', price: 'S/. 35.00' },
      { name: 'Nuggets de pescado', desc: 'Dedos de pescado al panko / papas fritas.', price: 'S/. 25.00' }
    ]
  },
  {
    id: 'especiales',
    cat: 'Especiales (oanec)',
    intro: 'Nuestras recetas tienen alma y corazón y aquí podrás disfrutar de platillos únicos y especiales con el sello de mocherito.',
    items: [
      { name: 'Arroz meloso', desc: 'El filete de pescado / conchas / pulpo / langostinos / vegetales / alioli de ajo confitado / chalaquita.', price: 'S/. 45.00' },
      { name: 'Pulpo grillado', desc: 'Con el sabor parrillero / papas rotas / choclo salteado / chimichurri de casa / ensalada fresca o vegetales a la parrilla.', price: 'S/. 55.00' },
      { name: 'Arroz con pato', desc: 'Hecho con mucha pasión y chicha / pato o pata tierna / y mucho recuteco.', price: 'S/. 50.00' },
      { name: 'Chaufón', desc: 'Mariscos / plátano / verduras / cecina / tortilla / chutneys cítricos / chicharrón de pescado.', price: 'S/. 40.00' },
      { name: 'Asado de tira con pinta norteña', price: 'S/. 50.00' },
      { name: 'Cabrito en brasas', desc: 'Harto loche y chicha / frijoles al chancho / criollada / arroz arvejado.', price: 'S/. 50.00' }
    ]
  },
  {
    id: 'bebidas',
    cat: 'Bebidas (kotso)',
    intro: 'El kotso fue la bebida más representativa de los moches: un fermento a base de maíz muy parecido a la chicha.',
    items: [
      { name: 'Pisco sour / maracuyá sour', price: 'S/. 17.00' },
      { name: 'Chicha morada', note: '½ jarra / jarra', price: 'S/. 9.00 / 18.00' },
      { name: 'Limonada', note: '½ jarra / jarra', price: 'S/. 9.00 / 18.00' },
      { name: 'Maracuyá', note: '½ jarra / jarra', price: 'S/. 9.00 / 18.00' },
      { name: 'Cerveza cusqueña', note: '620 ml.', price: 'S/. 13.00' },
      { name: 'Cerveza corona', price: 'S/. 7.00' },
      { name: 'Cerveza budweiser', price: 'S/. 7.00' },
      { name: 'Gaseosa personal', price: 'S/. 4.00' },
      { name: 'Gaseosa', note: '½ l.', price: 'S/. 6.00' },
      { name: 'Gaseosa', note: '1 l.', price: 'S/. 12.00' },
      { name: 'Gaseosa', note: '1½ l.', price: 'S/. 14.00' },
      { name: 'Gaseosa', note: '2 l.', price: 'S/. 16.00' },
      { name: 'Agua mineral', price: 'S/. 3.00' }
    ]
  }
];
