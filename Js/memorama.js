const tablero = document.getElementById("tablero");
const tiempoDisplay = document.getElementById("tiempo");
const nivelDisplay = document.getElementById("nivel");
const paresDisplay = document.getElementById("pares");
const mensajeFinal = document.getElementById("mensajeFinal");

let nivel = 1;
let tiempo = 60;
let paresEncontrados = 0;
let primeraCarta = null;
let bloqueo = false;
let temporizador;

const energias = [
  { emoji: "🔥", nombre: "Relacionada con el movimiento de las moléculas al calentarse." },
  { emoji: "💧", nombre:  "Aprovecha la fuerza del agua en movimiento para generar energía." },
  { emoji: "🌞", nombre: "Convierte la radiación del sol en electricidad o calor." },
  { emoji: "💨", nombre: "Aprovecha el movimiento del aire para generar electricidad." },
  { emoji: "⚡", nombre:  "Proviene del flujo ordenado de electrones." },
  { emoji: "🧪", nombre:  "Liberada en reacciones que transforman la materia." },
  { emoji: "🌋", nombre: "Usa el calor del interior de la Tierra." },
  { emoji: "🌿", nombre: "Generada a partir de restos orgánicos o vegetales." },
  { emoji: "💡", nombre:  "Transporta energía a través de ondas electromagnéticas." },
  { emoji: "⚙️", nombre: "Relacionada con el movimiento o posición de los cuerpos." },
  { emoji: "🌊", nombre: "Usa el movimiento de las mareas y olas." },
  { emoji: "☢️", nombre: "Proviene de la fisión o fusión de núcleos atómicos." }
];

function crearNivel() {
  tablero.innerHTML = "";
  paresEncontrados = 0;
  paresDisplay.textContent = "Pares: 0";

  let cantidadPares = Math.pow(2, nivel + 1); // 4, 8, 16, 32
  let seleccionadas = energias.slice(0, cantidadPares / 2);

  let cartas = [];
  seleccionadas.forEach(e => {
    cartas.push({ tipo: e.nombre, contenido: `<span style="font-size:2.5em">${e.emoji}</span>` });
    cartas.push({ tipo: e.nombre, contenido: `<b>${e.nombre}</b><br><small>${e.desc}</small>` });
  });

  cartas.sort(() => Math.random() - 0.5);

  cartas.forEach(info => {
    const carta = document.createElement("div");
    carta.classList.add("carta");
    carta.innerHTML = `
      <div class="cara frontal"></div>
      <div class="cara trasera">${info.contenido}</div>
    `;
    carta.dataset.tipo = info.tipo;
    carta.addEventListener("click", () => manejarClick(carta));
    tablero.appendChild(carta);
  });

  reiniciarTiempo();
}

function manejarClick(carta) {
  if (bloqueo || carta.classList.contains("volteada")) return;
  carta.classList.add("volteada");

  if (!primeraCarta) {
    primeraCarta = carta;
  } else {
    if (primeraCarta.dataset.tipo === carta.dataset.tipo) {
      carta.classList.add("acertada");
      primeraCarta.classList.add("acertada");
      paresEncontrados++;
      paresDisplay.textContent = `Pares: ${paresEncontrados}`;
      primeraCarta = null;

      if (paresEncontrados === document.querySelectorAll(".carta").length / 2) pasarNivel();
    } else {
      bloqueo = true;
      setTimeout(() => {
        carta.classList.remove("volteada");
        primeraCarta.classList.remove("volteada");
        primeraCarta = null;
        bloqueo = false;
      }, 900);
    }
  }
}

function reiniciarTiempo() {
  clearInterval(temporizador);
  tiempo = 60 - (nivel - 1) * 10;
  tiempoDisplay.textContent = `Tiempo: ${tiempo}`;
  temporizador = setInterval(() => {
    tiempo--;
    tiempoDisplay.textContent = `Tiempo: ${tiempo}`;
    if (tiempo <= 0) gameOver();
  }, 1000);
}

function pasarNivel() {
  clearInterval(temporizador);
  if (nivel < 4) {
    nivel++;
    nivelDisplay.textContent = `Nivel: ${nivel}`;
    setTimeout(crearNivel, 1500);
  } else {
    mostrarMensaje("🎉 ¡Has dominado todas las energías!");
  }
}

function gameOver() {
  clearInterval(temporizador);
  mostrarMensaje("⏰ Tiempo agotado. Intenta nuevamente.");
}

function mostrarMensaje(texto) {
  mensajeFinal.textContent = texto;
  mensajeFinal.classList.add("mostrar");
  setTimeout(() => location.reload(), 4000);
}

crearNivel();
