// --- 1. CORAZONES FLOTANDO EN TODA LA PÁGINA ---
const contenedorCorazones = document.getElementById('corazones-bg');
const simbolos = ['❤', '💖', '💕', '💗'];

function crearCorazon() {
  if (!contenedorCorazones) return;
  const corazon = document.createElement('span');
  corazon.classList.add('corazon-flotante');
  corazon.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];

  const size = Math.random() * 14 + 14; // Entre 14px y 28px
  corazon.style.fontSize = `${size}px`;
  corazon.style.left = `${Math.random() * 100}vw`;

  const duracion = Math.random() * 4 + 5; // Entre 5s y 9s
  corazon.style.animationDuration = `${duracion}s`;

  contenedorCorazones.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, duracion * 1000);
}

// Genera corazones constantemente
setInterval(crearCorazon, 450);

// --- 2. CONFETI AL ENTRAR A PRINCIPAL.HTML ---
const canvas = document.getElementById('confetti-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let piezas = [];
  const colores = ['#e6397a', '#ff85b3', '#ffb3d1', '#ffd166', '#ffffff', '#ff4d8d'];

  function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  ajustarCanvas();
  window.addEventListener('resize', ajustarCanvas);

  function lanzarConfeti() {
    for (let i = 0; i < 110; i++) {
      piezas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height * 0.5 - 20,
        w: Math.random() * 9 + 5,
        h: Math.random() * 6 + 4,
        color: colores[Math.floor(Math.random() * colores.length)],
        velY: Math.random() * 3 + 2.5,
        velX: (Math.random() - 0.5) * 2.5,
        angulo: Math.random() * 360,
        velAngulo: (Math.random() - 0.5) * 8
      });
    }
  }

  function animarConfeti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    piezas.forEach((p, index) => {
      p.y += p.velY;
      p.x += p.velX;
      p.angulo += p.velAngulo;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angulo * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();

      if (p.y > canvas.height + 20) {
        piezas.splice(index, 1);
      }
    });
    requestAnimationFrame(animarConfeti);
  }

  // Lanza confeti automáticamente al cargar y también con el botón
  lanzarConfeti();
  animarConfeti();

  const btnConfeti = document.getElementById('btn-confeti');
  if (btnConfeti) {
    btnConfeti.addEventListener('click', lanzarConfeti);
  }
}

// --- 3. LÓGICA DE PREGUNTA EN INDEX.HTML ---
const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');
const mensajeNo = document.getElementById('mensaje-no');

if (btnNo && btnSi && mensajeNo) {
  let intentosNo = 0;
  const frasesEnojo = [
    '¿Qué dijiste papita? dale click al siii ',
    'Chingadamadre ¿cómo que no?!  te dije que le des al SIII ',
    'Ese botón no funciona papita, pícale al SÍ CARAJOOO'
  ];

  btnNo.addEventListener('click', () => {
    mensajeNo.textContent = frasesEnojo[intentosNo % frasesEnojo.length];
    mensajeNo.classList.remove('oculto');
    // Reinicia animación de sacudida
    mensajeNo.style.animation = 'none';
    mensajeNo.offsetHeight;
    mensajeNo.style.animation = 'sacudir 0.35s ease';

    intentosNo++;
    // Hace el botón de Sí un poco más grande cada vez que toca No
    const escala = Math.min(1 + intentosNo * 0.12, 1.5);
    btnSi.style.transform = `scale(${escala})`;
  });
}

// --- 4. MINIJUEGO DE LOS 3 VASOS EN JUEGO.HTML ---
const vasos = document.querySelectorAll('.vaso-btn');
const resultadoVasos = document.getElementById('resultado-vasos');
const btnEnterFinal = document.getElementById('btn-enter-final');

if (vasos.length > 0 && resultadoVasos && btnEnterFinal) {
  let vasosAbiertos = 0;

  vasos.forEach((vaso) => {
    vaso.addEventListener('click', () => {
      if (vaso.classList.contains('abierto')) return;

      vaso.classList.add('abierto');
      vaso.querySelector('.vaso-icono').textContent = '💨';
      vaso.querySelector('.vaso-texto').textContent = 'Vacío';
      vasosAbiertos++;

      if (vasosAbiertos < 3) {
        resultadoVasos.textContent = `Aquí no está... te quedan ${3 - vasosAbiertos} por revisar 👀`;
        resultadoVasos.classList.remove('oculto');
      } else {
        // Cuando ya abrió los 3 vasos
        resultadoVasos.innerHTML = 'Upsi, no había nada... se me olvidó poner la carta ';
        resultadoVasos.classList.remove('oculto');

        // A los 2.5 segundos sale el mensaje de broma y el botón Enter
        setTimeout(() => {
          resultadoVasos.innerHTML = 'Upsi, no había nada... se me olvidó poner la carta <br><br><strong style="color: #e6397a;">Es broma,  dale Enter </strong>';
          btnEnterFinal.classList.remove('oculto');
        }, 2500);
      }
    });
  });
}