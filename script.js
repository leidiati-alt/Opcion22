// 1. Las 24 sorpresas del calendario: icono, título, mensaje y actividad.
const sorpresas = [
  ['🎄', '¡Bienvenido, diciembre!', 'Comienza el mes de los pequeños milagros y los grandes momentos.', 'Decora un rincón de tu casa con algo navideño.'],
  ['⭐', 'Una luz de esperanza', 'Incluso la luz más pequeña puede iluminar un día oscuro.', 'Escribe tres cosas que te hagan sentir feliz.'],
  ['☕', 'Un momento para ti', 'Los días especiales también se construyen con pequeños descansos.', 'Disfruta una taza de chocolate caliente o tu bebida favorita.'],
  ['🎵', 'Que suene la Navidad', 'La música tiene el poder de despertar recuerdos y sonrisas.', 'Escucha tu canción navideña favorita y cántala.'],
  ['💌', 'Palabras bonitas', 'Un mensaje sincero puede ser el mejor regalo del día.', 'Envía un mensaje cariñoso a una persona especial.'],
  ['🍪', 'Dulces momentos', 'Compartir algo rico convierte un momento sencillo en un recuerdo.', 'Prepara o comparte unas galletas navideñas.'],
  ['🕯️', 'Enciende la ilusión', 'La esperanza crece cuando la compartimos con los demás.', 'Dedica unos minutos a recordar algo bueno de este año.'],
  ['🎁', 'El regalo de dar', 'No todos los regalos necesitan papel ni una cinta.', 'Haz un favor a alguien sin esperar nada a cambio.'],
  ['❄️', 'Un día de calma', 'También es importante disfrutar de las pequeñas pausas.', 'Reserva diez minutos para hacer algo que te relaje.'],
  ['🧸', 'Recuerdos de infancia', 'Hay recuerdos que vuelven a nosotros con cada Navidad.', 'Cuenta o escribe un recuerdo bonito de tu infancia.'],
  ['🤝', 'Compartir es celebrar', 'La generosidad hace que la alegría llegue más lejos.', 'Si puedes, dona algo en buen estado que ya no utilices.'],
  ['🎬', 'Noche de películas', 'A veces, una buena historia es todo lo que necesitamos.', 'Mira una película navideña con tu familia o amigos.'],
  ['🌟', 'Cree en tus sueños', 'Cada pequeño esfuerzo te acerca a aquello que deseas.', 'Escribe una meta que quieras alcanzar el próximo año.'],
  ['🎨', 'Navidad creativa', 'La imaginación convierte lo cotidiano en algo extraordinario.', 'Crea una tarjeta navideña hecha por ti.'],
  ['❤️', 'El valor del cariño', 'Estar presente es una manera de demostrar afecto.', 'Agradece a alguien por estar a tu lado.'],
  ['🔔', 'Que llegue la alegría', 'Una sonrisa compartida puede cambiar el ambiente de un lugar.', 'Cuenta un chiste o comparte algo que haga reír.'],
  ['📷', 'Guarda un recuerdo', 'Las pequeñas cosas también merecen ser recordadas.', 'Toma una fotografía de algo que te guste de diciembre.'],
  ['🍫', 'Un dulce detalle', 'La felicidad puede tener sabor a chocolate.', 'Comparte un dulce o una merienda con alguien.'],
  ['📝', 'Una lista de gratitud', 'Reconocer lo bueno nos ayuda a valorar lo que tenemos.', 'Anota cinco motivos por los que estás agradecido.'],
  ['🏠', 'El calor del hogar', 'El hogar también es donde encontramos compañía y cariño.', 'Comparte un momento sin pantallas con alguien cercano.'],
  ['🦌', 'Una aventura navideña', 'La magia está en descubrir algo nuevo en lo cotidiano.', 'Pasea para observar las luces y decoraciones navideñas.'],
  ['🧑‍🎄', 'Regala una sonrisa', 'Los mejores detalles suelen ser los que nacen del corazón.', 'Prepara una pequeña sorpresa para una persona especial.'],
  ['✨', 'Ya casi es Navidad', 'La espera está llegando a su fin. Disfruta estos momentos.', 'Piensa en un deseo para ti y para tus seres queridos.'],
  ['🎅', '¡Feliz Nochebuena!', 'Que esta Navidad llegue con paz, salud, esperanza y momentos inolvidables.', 'Abraza a quienes quieres, comparte tu alegría y celebra a tu manera. ¡Feliz Navidad!']
];

// 2. Estado del calendario y elementos del documento.
const hoy = new Date();
const esDiciembre = hoy.getMonth() === 11;
const diaDisponible = esDiciembre ? Math.min(hoy.getDate(), 24) : 0;
const claveGuardado = 'adviento-' + hoy.getFullYear();
let modoDemo = false;
let abiertos = new Set();
let abiertosDemo = new Set();
let ultimoBoton = null;
let storageDisponible = true;
try {
  const datos = JSON.parse(localStorage.getItem(claveGuardado) || '[]');
  if (Array.isArray(datos)) abiertos = new Set(datos.filter(dia => Number.isInteger(dia) && dia >= 1 && dia <= 24));
} catch (error) {
  storageDisponible = false;
}
const puertas = document.getElementById('doors');
const progreso = document.getElementById('progress');
const textoProgreso = document.getElementById('progressText');
const mensajeFecha = document.getElementById('dateMessage');
const botonDemo = document.getElementById('demoButton');
const dialogo = document.getElementById('surpriseDialog');
const decoraciones = ['✦', '❄', '✧', '✶'];

// 3. Guardar los días abiertos (solo en el modo normal).
function guardarProgreso() {
  if (modoDemo) return;
  try {
    localStorage.setItem(claveGuardado, JSON.stringify([...abiertos]));
  } catch (error) {
    storageDisponible = false;
  }
}

function diasAbiertos() {
  return modoDemo ? abiertosDemo : abiertos;
}

function estaDisponible(dia) {
  return modoDemo || dia <= diaDisponible || abiertos.has(dia);
}

// 4. Crear las 24 casillas de manera automática utilizando un ciclo.
function crearCalendario() {
  for (let dia = 1; dia <= 24; dia++) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'door';
    if (dia === 24) boton.classList.add('final-day');
    boton.dataset.day = dia;
    boton.innerHTML = '<span class="door-icon" aria-hidden="true"></span>' +
      '<span class="door-mark" aria-hidden="true"></span>' +
      '<span class="door-number">' + dia + '</span>' +
      '<span class="door-status"></span>';
    boton.addEventListener('click', () => abrirSorpresa(dia, boton));
    puertas.appendChild(boton);
  }
  actualizarCalendario();
}

// 5. Actualizar los estados, mensajes y barra de progreso.
function actualizarCalendario() {
  const conjunto = diasAbiertos();
  puertas.querySelectorAll('.door').forEach(boton => {
    const dia = Number(boton.dataset.day);
    const abierto = conjunto.has(dia);
    const disponible = estaDisponible(dia);
    const estado = abierto ? 'opened' : disponible ? 'available' : 'locked';
    boton.classList.remove('opened', 'available', 'locked');
    boton.classList.add(estado);
    boton.querySelector('.door-icon').textContent = abierto ? sorpresas[dia - 1][0] : decoraciones[(dia - 1) % decoraciones.length];
    boton.querySelector('.door-mark').textContent = abierto ? '✓' : disponible ? '·' : '♧';
    const texto = abierto ? 'Descubierto' : disponible ? 'Abrir sorpresa' : 'Por descubrir';
    boton.querySelector('.door-status').textContent = texto;
    boton.setAttribute('aria-label', dia + ' de diciembre: ' + texto);
  });
  progreso.value = conjunto.size;
  progreso.textContent = conjunto.size + ' de 24';
  textoProgreso.textContent = conjunto.size + ' / 24';
  let mensaje = modoDemo ? 'Modo demostración: puedes abrir las 24 sorpresas en cualquier orden.' :
    !esDiciembre ? 'Las sorpresas se desbloquean a partir del 1 de diciembre.' :
    diaDisponible === 24 ? '¡Ya están disponibles todas las sorpresas!' :
    'Hoy es ' + hoy.getDate() + ' de diciembre. Ya puedes abrir los días del 1 al ' + diaDisponible + '.';
  if (!storageDisponible && !modoDemo) mensaje += ' El progreso solo se conservará mientras esta página esté abierta.';
  mensajeFecha.textContent = mensaje;
  botonDemo.setAttribute('aria-pressed', String(modoDemo));
  botonDemo.textContent = modoDemo ? 'Volver al modo calendario' : 'Activar modo demostración';
}

// 6. Abrir una sorpresa o mostrar un aviso si todavía no llega el día.
function abrirSorpresa(dia, boton) {
  ultimoBoton = boton;
  const [icono, titulo, mensaje, actividad] = sorpresas[dia - 1];
  const disponible = estaDisponible(dia);
  document.getElementById('surpriseDate').textContent = dia + ' DE DICIEMBRE';
  document.getElementById('surpriseIcon').textContent = disponible ? icono : '🔒';
  document.getElementById('surpriseTitle').textContent = disponible ? titulo : '¡Todavía no es el día!';
  document.getElementById('surpriseMessage').textContent = disponible ? mensaje : 'Podrás descubrir esta sorpresa a partir del ' + dia + ' de diciembre. ¡La espera también es parte de la magia!';
  document.getElementById('activityBox').hidden = !disponible;
  document.getElementById('surpriseActivity').textContent = disponible ? actividad : '';
  document.getElementById('acceptButton').textContent = disponible ? '¡Me encanta!' : 'Entendido';
  if (disponible) {
    diasAbiertos().add(dia);
    guardarProgreso();
    actualizarCalendario();
  }
  dialogo.showModal();
}

// 7. Eventos para cerrar ventanas y alternar el modo de demostración.
document.getElementById('closeDialog').addEventListener('click', () => dialogo.close());
document.getElementById('acceptButton').addEventListener('click', () => dialogo.close());
dialogo.addEventListener('click', evento => {
  if (evento.target === dialogo) dialogo.close();
});
dialogo.addEventListener('close', () => { if (ultimoBoton) ultimoBoton.focus(); });
botonDemo.addEventListener('click', () => {
  modoDemo = !modoDemo;
  actualizarCalendario();
});

// 8. Ejecutar el calendario al cargar la página.
crearCalendario();
