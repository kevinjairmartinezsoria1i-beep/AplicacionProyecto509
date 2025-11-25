
const particles = document.getElementById('particles');
for (let i = 0; i < 40; i++) {
  const p = document.createElement('div');
  p.classList.add('particle');
  const size = Math.random() * 6 + 2;
  p.style.width = `${size}px`;
  p.style.height = `${size}px`;
  p.style.left = `${Math.random() * 100}%`;
  p.style.bottom = `${Math.random() * 100}px`;
  p.style.animationDuration = `${5 + Math.random() * 10}s`;
  particles.appendChild(p);
}


let startTime = Date.now();


function obtenerTiempo() {
  const tiempoMs = Date.now() - startTime;
  const segundos = Math.floor(tiempoMs / 1000);
  const minutos = Math.floor(segundos / 60);
  const segRest = segundos % 60;
  return `${minutos}m ${segRest}s`;
}


const preguntas = [
  { q: "¿Cuál es la unidad de medida de la fuerza?", o: ["Joule", "Newton", "Watt", "Pascal"], c: 1 },
  { q: "¿Qué estudia la cinemática?", o: ["El movimiento sin causas", "La energía", "La electricidad", "Las ondas"], c: 0 },
  { q: "¿Qué magnitud mide el voltaje?", o: ["Corriente", "Potencia", "Diferencia de potencial", "Carga"], c: 2 },
  { q: "¿Cuál es la velocidad de la luz en el vacío?", o: ["300 km/s", "300,000 km/s", "3,000 km/s", "30,000 km/s"], c: 1 },
  { q: "¿Quién formuló las leyes del movimiento?", o: ["Einstein", "Newton", "Tesla", "Faraday"], c: 1 },
  { q: "¿Qué es la gravedad?", o: ["Una energía térmica", "Una fuerza de atracción", "Una carga eléctrica", "Una reacción nuclear"], c: 1 },
  { q: "¿Qué instrumento mide la corriente eléctrica?", o: ["Voltímetro", "Amperímetro", "Multímetro", "Ohmímetro"], c: 1 },
  { q: "¿Cuál es la fórmula de la velocidad?", o: ["d/t", "m*a", "f/a", "t/d"], c: 0 },
  { q: "¿Qué tipo de energía se almacena en un resorte estirado?", o: ["Cinética", "Potencial elástica", "Térmica", "Luminosa"], c: 1 },
  { q: "¿Qué es la inercia?", o: ["Cambio de masa", "Resistencia al movimiento", "Atracción de cuerpos", "Fricción"], c: 1 },
  { q: "¿Qué tipo de onda es el sonido?", o: ["Longitudinal", "Transversal", "Electromagnética", "Mecánica"], c: 0 },
  { q: "¿Qué es la masa?", o: ["Cantidad de energía", "Cantidad de materia", "Fuerza aplicada", "Espacio ocupado"], c: 1 },
  { q: "¿Qué ley relaciona corriente, voltaje y resistencia?", o: ["Ley de Faraday", "Ley de Coulomb", "Ley de Ohm", "Ley de Newton"], c: 2 },
  { q: "¿Qué energía usa un foco?", o: ["Térmica", "Luminosa", "Eléctrica", "Mecánica"], c: 2 },
  { q: "¿Qué sucede cuando aumenta la temperatura?", o: ["Las partículas se mueven más rápido", "Las partículas se detienen", "La masa aumenta", "El volumen disminuye"], c: 0 },
  { q: "¿Qué tipo de energía produce un panel solar?", o: ["Eólica", "Eléctrica", "Térmica", "Mecánica"], c: 1 },
  { q: "¿Qué es un circuito eléctrico?", o: ["Camino cerrado por donde fluye corriente", "Campo magnético", "Motor", "Batería"], c: 0 },
  { q: "¿Qué representa 'm' en la fórmula F = m * a?", o: ["Movimiento", "Masa", "Momento", "Magnitud"], c: 1 },
  { q: "¿Qué mide un termómetro?", o: ["Energía", "Presión", "Temperatura", "Calor"], c: 2 },
  { q: "¿Qué sucede con la energía según la ley de conservación?", o: ["Se destruye", "Se crea", "Se transforma", "Desaparece"], c: 2 },
];


const contenedor = document.getElementById('preguntas');
preguntas.forEach((p, i) => {
  const div = document.createElement('div');
  div.classList.add('question');
  div.innerHTML = `
    <p><strong>${i + 1}. ${p.q}</strong></p>
    ${p.o.map((op, j) => `
      <label><input type="radio" name="p${i}" value="${j}"> ${op}</label>
    `).join('')}
  `;
  contenedor.appendChild(div);
});

const form = document.getElementById('quizForm');
const alerta = document.getElementById('alerta');
const resultado = document.getElementById('resultado');
const modal = document.getElementById('nombreModal');
const inputNombre = document.getElementById('nombreUsuario');
const aceptarNombre = document.getElementById('aceptarNombre');
let puntajeFinal = 0;


form.addEventListener('submit', e => {
  e.preventDefault();
  alerta.style.display = 'none';
  resultado.style.display = 'none';

  let respondidas = 0;
  const respuestas = [];

  preguntas.forEach((_, i) => {
    const seleccion = document.querySelector(`input[name="p${i}"]:checked`);
    if (seleccion) {
      respondidas++;
      respuestas.push(parseInt(seleccion.value));
    }
  });

  if (respondidas < preguntas.length) {
    alerta.style.display = 'block';
    return;
  }


  puntajeFinal = 0;
  respuestas.forEach((r, i) => {
    if (r === preguntas[i].c) puntajeFinal++;
  });


  modal.style.display = 'flex';
  inputNombre.focus();
});


aceptarNombre.addEventListener('click', async () => {
  const nombre = inputNombre.value.trim();
  if (nombre === "") {
    inputNombre.style.border = "2px solid #ff4444";
    inputNombre.placeholder = "⚠️ Escribe tu nombre para continuar...";
    return;
  }

  const tiempo = obtenerTiempo();

  
 const respuesta = await fetch('../php/guardar_resultados.php', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nombre, puntaje: puntajeFinal, tiempo })
});
  const data = await respuesta.json();
  console.log(data);

  modal.style.display = 'none';
  form.reset();

  
  resultado.style.display = 'block';
  resultado.innerHTML = `
    🎉 ¡Excelente trabajo, <strong>${nombre}</strong>!<br>
    Has obtenido <strong>${puntajeFinal}</strong> de <strong>${preguntas.length}</strong> respuestas correctas.<br>
    ⏱️ Tiempo total: <strong>${tiempo}</strong>
    <br><br>
    <button id="regresarBtn">🔙 Regresar</button>
  `;

  const regresarBtn = document.getElementById('regresarBtn');
  regresarBtn.addEventListener('click', () => {
    window.location.href = '../index.php';
  });
});
