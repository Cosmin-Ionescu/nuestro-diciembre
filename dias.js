/* ============================================================
   ✏️  AQUÍ SE EDITA TODO. No hace falta tocar index.html.
   ============================================================
   Cada día (1–24) es un objeto con estos campos (todos opcionales):
     emoji   : el emoji que aparece al abrir la puerta
     titulo  : título de la tarjeta
     texto   : el mensaje. Usa \n para saltos de línea.
               Si lo dejas vacío (''), ese día sale un mensaje por defecto
               ("te la doy en persona"), así nunca se ve nada roto.
               FOTOS DENTRO DEL TEXTO: escribe [[fotos/nombre.jpg]] en el punto exacto
               donde quieras que aparezca la foto. Ejemplo: 'Mira esto…[[fotos/italia.jpg]]¿Te acuerdas?'
     foto    : foto(s) arriba del todo, antes del texto: 'fotos/a.jpg' o ['fotos/a.jpg', 'fotos/b.jpg']
     pie     : texto bajo la foto (estilo polaroid)
     enlace  : botón extra, p. ej. { texto: '🎵 Escúchala', url: 'https://open.spotify.com/...' }
               (audios/vídeos: súbelos a Google Drive o YouTube "no listado" y pega el enlace)
     especial: true -> fuegos artificiales al abrir

   El calendario tiene tantas puertas como días haya en esta lista (ahora 24).

   Cada puerta se desbloquea sola el día N de diciembre a las 00:00 hora de España.
   La hora se toma del servidor de la web, no del móvil: cambiar la fecha del móvil no abre nada.
   Si la web está abierta a medianoche, la puerta nueva se abre sola con animación.

   Enlace directo a un día:   tuweb.com/?dia=5
   Vista previa (todo abierto, solo para ti):   tuweb.com/?preview=TU_CLAVE  (la clave de abajo)

   ⚠️ Escribe cada día justo antes de que toque (o la noche anterior) y vuelve a subir la web.
      Lo que ya esté escrito aquí se puede leer mirando el código fuente.
   ============================================================ */

window.CONFIG = {
  anio: 2026,            // año del calendario (aniversario el 19/12 de este año)
  clavePreview: 'cambia-esta-clave',  // ✏️ pon una palabra secreta solo tuya
  nombre: 'Mi amor',     // sale en el sobre: "Para: ..."
  firma: '— Con todo mi amor, tu novio Cosmin'
};

window.DIAS = [
  /* ---------- Semana 1: el principio ---------- */

  /* 1 */ { emoji: '👀', titulo: 'Empieza la cuenta atrás',
    texto: 'De aquí a Nochebuena, cada mañana se abre una puerta nueva con un trocito de nuestra historia. Solo una al día… y sin trampas, mi bombonsito bonito.\n\n' +
      'En este día, hace un año, todavía no nos conocíamos, pero notaba a alguien que me observaba en la oscuridad…' +
      '[[fotos/dia1-homer.webp]]' +
      '…y ahí empecé a sospechar 👀' +
      '[[fotos/dia1-gato2.png]]' +
      'E incluso veces que no lo sabía, como cuando estabas en el laboratorio de al lado centrifugando.' +
      '[[fotos/dia1-gato1.png]]' +
      'Poco a poco fui saliendo de dudas, hasta el día que me seguiste en Instagram, que fue una gran sorpresa jaajaja\n\n' +
      'Mañana sigue la historia. Que tengas un gran día, y recuerda: un día menos para un añito.\n\n' +
      'Te quiero ❤️' },

  /* Días 2–24: vacíos a propósito. El texto de cada día está en ../borradores-calendario/dias-completo.js
     Cada noche copia de ahí el bloque del día siguiente, pégalo aquí sustituyendo su {} y vuelve a subir la web. */
  /* 2 */ { emoji: '🏢', titulo: 'Aquel trabajo',
    texto: 'Y en ese sitio tan horrible llamado UCAM HiTech, los días empezaron a ser más interesantes.\n\n' +
      'Cuando pasabas y te miraba, esas miradas empezaron a ser diferentes… Y en secreto, para que no criticaran, íbamos soltando alguna sonrisa y dándonos piropos por mensajitos jejeje' +
      '[[fotos/dia2-mensajes.jpg]]' +
      'Y no solo eso: por fin alguien empezó a entenderme. Podía abrirme y decir lo que pensaba de ese sitio sin sentir que me juzgarían ni me dirían que tenía que conformarme.\n\n' +
      'Me hiciste esos días más felices con cositas tan pequeñas pero que significaban mucho, como ponerme una notita en el pantalón:' +
      '[[fotos/dia2-notita.jpg]]' +
      'Esas cosas me alegraban mucho. Y es que ahora, viéndolo con perspectiva, no estaba nada mal: estábamos juntitos y nos escapábamos al baño cuando podíamos jajajaja.\n\n' +
      'Pero en su momento estaba en un proceso de transición de una etapa de mi vida a otra, y fueron días muy difíciles. Solo quiero decirte gracias por estar ahí en esos días difíciles.\n\n' +
      'Te quiero mucho ❤️' },
  /* 3 */ { emoji: '🏠', titulo: 'Nuestro nido del amor',
    texto: 'Y es que, sin habernos conocido todavía, algo me dijo que algo iba a pasar entre nosotros, y decidí cambiarme de apartamento.\n\n' +
      'Cuando vi que ese presentimiento era cierto, me fui varios días a IKEA…' +
      '[[fotos/dia3-ikea.jpg]]' +
      'Quería que tuviéramos un sitio donde estar juntitos y a gusto, y compré cojines, sartenes, dos tacitas, dos vasitos, una alfombrita, plantitas y muchas cosas más. Y al final conseguí algo que parecía un hogar.' +
      '[[fotos/dia3-hogar.jpg]]' +
      'Ese hogar nos dio muchas risas…' +
      '[[fotos/dia3-risas.jpg]]' +
      '…momentos juntitos vigilando que no se cayera ninguno de la cama, y también discusiones que, a veces sin saber ni cómo, resolvimos. Y eso nos hizo más fuertes como pareja, porque por muy fea que fuera la pelea, los dos decidíamos arreglarlo para estar juntos.\n\n' +
      'Hoy brindo por todos esos momentos en nuestro nido del amor 🥂' },
  /* 4 */ { emoji: '🎵', titulo: 'Nuestra canción',
    foto: 'https://i.ytimg.com/vi/xD5w5UpKB5Q/mqdefault.jpg', pie: 'Willylancien – Magique ✨',
    texto: 'Hoy toca honrar a la canción que seguramente más hemos escuchado juntos…\n\n' +
      'Mmmmmmmm… magic ✨',
    enlace: { texto: '▶️ Escúchala', url: 'https://www.youtube.com/watch?v=xD5w5UpKB5Q' } },
  /* 5 */ { emoji: '🐾', titulo: 'Días en familia',
    texto: 'Por esos días en familia, con la Dora amasándome la barriga y Otto lamiéndome el pie jajajajaja' +
      '[[fotos/dia5-familia.png]]' +
      'Y qué decir de septiembre, un mes de transición que pasamos en tu casa, y donde salieron las rimas legendarias:\n\n' +
      '«Otto tiene un moto, siempre monta un alboroto…» 🎤' },
  /* 6 */ { emoji: '🚗', titulo: 'El retrovisor',
    texto: 'Por ese día que te robaron el retrovisor jajajaja' +
      '[[fotos/dia6-retrovisor.jpg]]' +
      'Temí por mi vida al hacer la broma jajaja' },
  /* 7 */ { emoji: '🌊', titulo: 'Nuestras escapadas',
    texto: 'Por esas escapadas donde mi niña preciosa bonita me intentaba convencer de que Murcia estaba chula jajajaja' +
      '[[fotos/dia7-murcia.png]]' +
      '¡Qué buen arroz nos comimos! Hay que repetirlo 🥘' },
  /* 8 */ { emoji: '☢️', titulo: 'Días en Chernóbil',
    texto: 'Hoy brindamos por esos días en Chernóbil jajajaja 🥂' +
      '[[fotos/dia8-chernobil.png]]' },
  /* 9 */ { emoji: '🫂', titulo: 'Siempre aquí para ti',
    texto: 'Hoy solo quiero recordarte que hay gente que te quiere mucho y que la tienes cerca de ti: tu familia, Otto, Dora, Baby y tu niño.' +
      '[[fotos/dia9-familia.png]]' +
      'Y que, en cualquier situación en la que lo necesites, sepas que nos tienes aquí para ti ❤️' },
  /* 10 */ { emoji: '🪟', titulo: 'La ventana de control',
    texto: 'Hoy brindo por todos esos momentos de vigilancia desde la ventana de control 👀' +
      '[[fotos/dia10-ventana-noche.png]]' +
      '…hasta que mi niña subía y cruzaba la esquina 🥰' +
      '[[fotos/dia10-ventana-dia.png]]' },
  /* 11 */ { emoji: '📸', titulo: 'Nuestra primera foto',
    texto: 'Esta es la primera foto que recuerdo que nos hicimos.' +
      '[[fotos/dia11-primera-foto.png]]' +
      '¡Qué guapetones estábamos aquí! Me parece que veníamos de una cita, ¿te acuerdas? 🥰' },
  /* 12 */ { emoji: '🌸', titulo: 'Fiestas de Primavera',
    texto: 'Aquí, mi niña, bien elegante y guapa, me llevó a probar la comida de su tierra y a recoger lucecitas por la ciudad ✨' +
      '[[fotos/dia12-primavera.png]]' },
  /* 13 */ { emoji: '🏉', titulo: 'El pase',
    texto: 'Mi niña, en vez de recoger mi pase, me hacía fotos 😭😭😭' +
      '[[fotos/dia13-pase.png]]' },
  /* 14 */ { emoji: '🌧️', titulo: 'El piso de Ohrid',
    texto: 'Esta foto es del piso de Ohrid, y la pongo porque, aunque en principio fue un día malo, creo que no nos dimos cuenta de lo que podía llegar a significar.' +
      '[[fotos/dia14-ohrid.png]]' +
      'Estábamos en otro país, lloviendo, sin alojamiento y con los del Airbnb dándonos largas… y, en vez de frustrarnos el uno con el otro, fuimos a por la solución: sin discutir, sin estresarnos, y lo arreglamos.\n\n' +
      'Y eso dice mucho ❤️' },
  /* 15 */ { emoji: '💍', titulo: '15 de febrero',
    texto: 'Hoy es un día especial.\n\n' +
      'Tras la noche de San Valentín, aunque los dos ya sabíamos que éramos novios, quise pedírtelo.' +
      '[[fotos/dia15-rosa.png]]' +
      'Lo suyo habría sido el día antes, con las flores… pero obviamente había que darle un giro inesperado, y te lo pedí al día siguiente en el piso jajajaja ❤️' },
  /* 16 */ { emoji: '☀️', titulo: 'Mi tierra',
    texto: 'Hoy brindo por esos días enseñándote mi tierra, dando paseítos y tomando el sol ☀️' +
      '[[fotos/dia16-paseos.png]]' },
  /* 17 */ { emoji: '🚗', titulo: 'Nuestros findes',
    texto: 'Hoy brindo porque, aunque para conseguir nuestro objetivo tuvimos que separarnos durante un tiempo, nos las apañamos para vernos lo máximo posible…' +
      '[[fotos/dia17-coche.png]]' +
      '…y de ahí han salido findes muy chulos con mi niña 🥰' +
      '[[fotos/dia17-ascensor.png]]' },
  /* 18 */ { emoji: '😂', titulo: 'Nuestras risas',
    texto: 'Hoy brindo por todas esas risas juntos, que no han sido pocas…' +
      '[[fotos/dia18-risas.png]]' +
      '…y por las muchísimas que nos faltan ❤️' },
  /* 19 */ {},
  /* 20 */ { emoji: '🎂', titulo: 'Nuestros cumples',
    texto: 'Hoy, día 20, me gustaría celebrar un día que me hizo mucha ilusión: mi cumple.\n\n' +
      'Mi niña me hizo una sorpresita muy bonita por la mañana y me puso muy contento. No me lo esperaba y me gustó mucho 🥰' +
      '[[fotos/dia20-cumple-ella.png]]' +
      '[[fotos/dia20-cumple-el.png]]' +
      'Hoy brindo por esos cumples que hemos estado juntos…' +
      '[[fotos/dia20-sorpresa.png]]' +
      '…y por los muchos que nos quedan juntos 🎉' },
  /* 21 */ { emoji: '😎', titulo: 'Guaposh',
    texto: 'Hoy brindo porque los dosh somosh guaposh… y esta foto lo delata 😎' +
      '[[fotos/dia21-guaposh.png]]' },
  /* 22 */ { emoji: '🏛️', titulo: 'Nuestra ciudad favorita',
    texto: '¡Qué maravilloso día en nuestra ciudad favorita, una de las mayores maravillas de España!' +
      '[[fotos/dia22-ciudad.png]]' +
      '(Mi niña, bien expresiva 😂)\n\n' +
      'Por lo menos comimos panecitos ricos 🥖' },
  /* 23 */ { emoji: '🐈', titulo: 'Nuestros amigos de Estambul',
    texto: 'Hoy toca recordar a nuestros amigos de Estambul, fieles amigos que nos esperaban en la puerta 🐾' +
      '[[fotos/dia23-gatos.jpg]]' +
      '¡Por los muchos michilais y firulais que conozcamos en la vida! 🥂' },
  /* 24 */ { emoji: '🎁', titulo: 'Mi mayor regalo', especial: true,
    texto: 'Hoy no hay foto, porque quiero dedicarte unas palabras.\n\n' +
      'No sé qué me vas a regalar estas Navidades, solo quiero que sepas que mi mayor regalo eres tú, por estar ahí apoyándome, queriéndome cada día y preocupándote por mí.\n\n' +
      'Gracias por todo lo que haces. Tienes un gran corazón y me alegra que seas mi pareja. Tú eres mi regalo.\n\n' +
      'Te quiero ❤️\n\n' +
      'Vamos a disfrutar estas Navidades juntitos, mi biscoshito de canelita con almendra 🎄' }
];

// Miniaturas de YouTube (i.ytimg.com/vi/ID/...) usadas como foto: al tocarlas se abre el vídeo.
document.addEventListener('click', e => {
  const img = e.target.closest && e.target.closest('img[src*="ytimg.com/vi/"]');
  if (img) window.open('https://www.youtube.com/watch?v=' + img.src.split('/vi/')[1].split('/')[0], '_blank', 'noopener');
});
document.head.insertAdjacentHTML('beforeend', '<style>img[src*="ytimg.com/vi/"]{cursor:pointer}</style>');
