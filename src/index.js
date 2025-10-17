import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css';
import Game from './Game.js';
import Swal from 'sweetalert2';

let player1;
let player2;
let personaje1 = "";
let personaje2 = "";
let turno = 1;

let btn_py1 = document.getElementById("btn_py1");
let btn_py2 = document.getElementById("btn_py2");
let seleccion1 = document.getElementById("seleccion_personaje1");
let seleccion2 = document.getElementById("seleccion_personaje2");
const historial = [];



// --- Acciones y animaciones de cada personaje ---
const accionesPersonaje = {
  "Goku": {
    basico: { msj: "¡Goku lanza un poderoso puño!", img: "Goku/basico.png", color: "rgba(255, 69, 0, 0.5)" }, // rojo-anaranjado
    especial: { msj: "¡Kamehamehaaaaa!", img: "Goku/especial.png", color: "rgba(30, 144, 255, 0.5)" }, // azul intenso
    semilla: { msj: "¡Goku se recupera con una semilla del ermitaño!", img: "Goku/curar.png", color: "rgba(144, 238, 144, 0.5)" }, // verde claro
    ki: { msj: "¡Goku carga su energía!", img: "Goku/energia.png", color: "rgba(255, 215, 0, 0.5)" } // amarillo dorado
  },
  "Veguetta": {
    basico: { msj: "¡Veguita ataca con velocidad brutal!", img: "Veguetta/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Final Flash devastador!", img: "Veguetta/especial.png", color: "rgba(255, 255, 0, 0.5)" }, // amarillo fuerte
    semilla: { msj: "¡Veguita usa una semilla del ermitaño!", img: "Veguetta/curacion.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "¡Veguita concentra su ki!", img: "Veguetta/energia.png", color: "rgba(0, 191, 255, 0.5)" } // azul claro
  },
  "Trunks": {
    basico: { msj: "¡Trunks corta el aire con su espada!", img: "Trunks/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Ataque ardiente de Trunks!", img: "Trunks/especial.png", color: "rgba(255, 140, 0, 0.5)" }, // naranja fuerte
    semilla: { msj: "¡Trunks se cura rápidamente!", img: "Trunks/curar.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "¡Trunks eleva su poder!", img: "Trunks/energia.png", color: "rgba(30, 144, 255, 0.5)" }
  },
  "Gohan": {
    basico: { msj: "¡Gohan ataca con un golpe veloz!", img: "Gohan/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Gohan libera su poder oculto!", img: "Gohan/especial.png", color: "rgba(50, 205, 50, 0.5)" }, // verde brillante
    semilla: { msj: "¡Gohan se cura y recupera energía!", img: "Gohan/curar.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "¡Gohan concentra su ki!", img: "Gohan/energia.png", color: "rgba(255, 215, 0, 0.5)" }
  },
  "Pikoro": {
    basico: { msj: "¡Pikoro lanza una ráfaga de golpes!", img: "Pikoro/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Makankosappo!", img: "Pikoro/especial.png", color: "rgba(0, 128, 0, 0.5)" }, // verde oscuro
    semilla: { msj: "¡Pikoro regenera su cuerpo!", img: "Pikoro/curar.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "¡Pikoro acumula energía demoníaca!", img: "Pikoro/energia.png", color: "rgba(138, 43, 226, 0.5)" } // azul violeta
  },
  "Gogueta": {
    basico: { msj: "¡Gogueta golpea con una patada feroz!", img: "Gogueta/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Big Bang Kamehameha!", img: "Gogueta/especial.png", color: "rgba(30, 144, 255, 0.5)" },
    semilla: { msj: "¡Gogueta se cura rápidamente!", img: "Gogueta/curar.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "¡Gogueta concentra su energía divina!", img: "Gogueta/energia.png", color: "rgba(255, 215, 0, 0.5)" }
  },
  "Cell": {
    basico: { msj: "¡Cell lanza un ataque básico mortal!", img: "Cell/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Kamehameha Solar!", img: "Cell/especial.png", color: "rgba(255, 255, 0, 0.5)" },
    semilla: { msj: "¡Cell se regenera por completo!", img: "Cell/curar.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "¡Cell acumula energía!", img: "Cell/energia.png", color: "rgba(0, 191, 255, 0.5)" }
  },
  "Veguito": {
    basico: { msj: "¡Veguito ataca con su fuerza fusionada!", img: "Veguito/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Espada espiritual brillante!", img: "Veguito/especial.png", color: "rgba(138, 43, 226, 0.5)" },
    semilla: { msj: "¡Veguito se recupera del combate!", img: "Veguito/curar.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "¡Veguito carga su poder infinito!", img: "Veguito/energia.png", color: "rgba(255, 215, 0, 0.5)" }
  },
  "Freezer": {
    basico: { msj: "¡Freezer lanza una ráfaga de rayos!", img: "Freezer/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Death Beam letal!", img: "Freezer/especial.png", color: "rgba(255, 255, 255, 0.5)" }, // blanco/plateado
    semilla: { msj: "¡Freezer se regenera con su poder alienígena!", img: "Freezer/curar.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "¡Freezer carga su ki dorado!", img: "Freezer/energia.png", color: "rgba(255, 215, 0, 0.5)" }
  },
  "MaginBoo": {
    basico: { msj: "¡Magin Boo golpea con locura!", img: "MaginBoo/basico.png", color: "rgba(255, 69, 0, 0.5)" },
    especial: { msj: "¡Explosión de chocolate!", img: "MaginBoo/especial.png", color: "rgba(255, 105, 180, 0.5)" }, // rosa fuerte
    semilla: { msj: "¡Tomate tu medicina !", img: "MaginBoo/curar.png", color: "rgba(144, 238, 144, 0.5)" },
    ki: { msj: "Que paso paps? eso fue todo!!!", img: "MaginBoo/energia.png", color: "rgba(186, 85, 211, 0.5)" } // violeta claro
  },
  "GokuBlack": {
    basico: { msj: "¡La justicia de los mortales es una farsa!", img: "GokuBlack/basico.png", color: "rgba(232, 121, 249, 0.5)" },
    especial: { msj: "¡Rosé Kamehameha!", img: "GokuBlack/especial.png", color: "rgba(192, 38, 211, 0.5)" },
    semilla: { msj: "¡La divinidad no puede ser destruida!", img: "GokuBlack/curar.png", color: "rgba(245, 208, 254, 0.5)" },
    ki: { msj: "¡Siente el poder del dios verdadero!", img: "GokuBlack/energia.png", color: "rgba(134, 25, 143, 0.5)" }
  }
};

const alertaAtk = (personaje, accion) => {
  const nombre = personaje;
  const colorFondo = accionesPersonaje[nombre][accion].color || "rgba(230, 23, 8, 0.47)";

  Swal.fire({
    title: accionesPersonaje[nombre][accion].msj,
    imageUrl: `./public/img/${accionesPersonaje[nombre][accion].img}`,
    imageWidth: 200,
    imageHeight: 200,
    showConfirmButton: false,
    background: "none",
    backdrop: colorFondo,
    timer: 2000
  });
};


// Función para mostrar turno y semillas
const actualizarTurnoYSemillas = () => {
  document.getElementById("semillas1").innerText = player1.getSemillas();
  document.getElementById("semillas2").innerText = player2.getSemillas();

  if (turno === 1) {
    document.getElementById("turno1").classList.remove("d-none");
    document.getElementById("turno2").classList.add("d-none");
  } else {
    document.getElementById("turno2").classList.remove("d-none");
    document.getElementById("turno1").classList.add("d-none");
  }
};

// Detectar ganador
const verificarGameOver = () => {
  if (player1.getVida() <= 0 || player1.getEnergia() <= 0) {
    Swal.fire({
      icon: 'error',
      title: `${player2.getNombre()} gana la batalla 🎉`,
      text: `${player1.getNombre()} no puede continuar`,
      showCancelButton: true,
      confirmButtonText: "Revancha",
      cancelButtonText: "Fin del juego"
    }).then((result) => {
      if (result.isConfirmed) {
        reiniciarValores(); // <-- función que reinicia stats y barras
        window.cambiarFondoAleatorio();
      }
    });
    return true;
  }

  if (player2.getVida() <= 0 || player2.getEnergia() <= 0) {
    Swal.fire({
      icon: 'error',
      title: `${player1.getNombre()} gana la batalla 🎉`,
      text: `${player2.getNombre()} no puede continuar`,
      showCancelButton: true,
      confirmButtonText: "Revancha",
      cancelButtonText: "Fin del juego"
    }).then((result) => {
      if (result.isConfirmed) {
        reiniciarValores();
        window.cambiarFondoAleatorio();
      }
    });
    return true;
  }

  return false;
};


const cambiarSeleccion = (botones, seleccionado, color) => {
  botones.forEach(btn => {
    if (btn.querySelector("img").title === seleccionado) {
      btn.classList.remove(color);
      btn.classList.add("btn-warning");
    } else {
      btn.classList.remove("btn-warning");
      btn.classList.add(color);
    }
  });
};

// Selección de personajes
seleccion1.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", e => {
    cambiarSeleccion(seleccion1.querySelectorAll("button"), e.target.title, "btn-danger");
    personaje1 = e.target.title;
  });
});

seleccion2.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", e => {
    cambiarSeleccion(seleccion2.querySelectorAll("button"), e.target.title, "btn-primary");
    personaje2 = e.target.title;
  });
});

const ocultarSeleccion1 = () => {
  if (player1 && personaje1 !== "") {
    document.getElementById("jugador1").classList.add("d-none");
    document.getElementById("nombre_personaje1").innerText = personaje1;
  }
};

const ocultarSeleccion2 = () => {
  if (player2 && personaje2 !== "") {
    document.getElementById("jugador2").classList.add("d-none");
    document.getElementById("nombre_personaje2").innerText = personaje2;
  }
};

btn_py1.addEventListener("click", () => {
  let user_py1 = document.getElementById("username_py1").value;
  if (user_py1 === "" || personaje1 === "") {
    Swal.fire({ icon: 'error', title: 'Error', text: 'Debe ingresar un nombre y personaje para el jugador 1.' });
    return;
  }
  player1 = new Game(user_py1);
  document.getElementById("username1").innerText = user_py1;
  document.getElementById("img_personaje1").src = `./public/img/${personaje1}/base.png`;
  ocultarSeleccion1();
  batalla();
});

btn_py2.addEventListener("click", () => {
  let user_py2 = document.getElementById("username_py2").value;
  if (user_py2 === "" || personaje2 === "") {
    Swal.fire({ icon: 'error', title: 'Error', text: 'Debe ingresar un nombre y personaje para el jugador 2.' });
    return;
  }
  player2 = new Game(user_py2);
  document.getElementById("username2").innerText = user_py2;
  document.getElementById("img_personaje2").src = `./public/img/${personaje2}/base.png`;
  ocultarSeleccion2();
  batalla();
});

const batalla = () => {
  if (player1 && player2 && personaje1 !== "" && personaje2 !== "") {
    document.getElementById("batalla").classList.remove("d-none");
    document.getElementById("seleccion_jugadores").classList.add("d-none");
    actualizarTurnoYSemillas();
  }
};

const cambiarTurno = () => {
  turno = turno === 1 ? 2 : 1;
  actualizarTurnoYSemillas();
};

const accionPermitida = jugador => {
  return (turno === 1 && jugador === player1) || (turno === 2 && jugador === player2);
};



const actualizarBarras = () => {
  document.getElementById("vida1").style.width = `${player1.getVida() / 10}%`;
  document.getElementById("vida2").style.width = `${player2.getVida() / 10}%`;
  document.getElementById("energia1").style.width = `${player1.getEnergia() / 10}%`;
  document.getElementById("energia2").style.width = `${player2.getEnergia() / 10}%`;
  document.getElementById("ki1").style.width = `${player1.getKi() / 10}%`;
  document.getElementById("ki2").style.width = `${player2.getKi() / 10}%`;

  document.getElementById("vida1").innerText = player1.getVida();
  document.getElementById("vida2").innerText = player2.getVida();
  document.getElementById("energia1").innerText = player1.getEnergia();
  document.getElementById("energia2").innerText = player2.getEnergia();
  document.getElementById("ki1").innerText = player1.getKi();
  document.getElementById("ki2").innerText = player2.getKi();
};

// === BOTONES ===

// 🥊 Ataques básicos
document.getElementById("btn_ak_basico1").addEventListener("click", () => {
  if (!accionPermitida(player1) || verificarGameOver()) return;
  alertaAtk(personaje1, "basico");
  player1.atk_basico(player2);
  actualizarBarras();
  if (!verificarGameOver()) cambiarTurno();
});

document.getElementById("btn_ak_basico2").addEventListener("click", () => {
  if (!accionPermitida(player2) || verificarGameOver()) return;
  alertaAtk(personaje2, "basico");
  player2.atk_basico(player1);
  actualizarBarras();
  if (!verificarGameOver()) cambiarTurno();
});

// 💥 Ataques especiales
document.getElementById("btn_ak_especial1").addEventListener("click", () => {
  if (!accionPermitida(player1) || verificarGameOver()) return;
  alertaAtk(personaje1, "especial");
  player1.atk_especial(player2);
  actualizarBarras();
  if (!verificarGameOver()) cambiarTurno();
});

document.getElementById("btn_ak_especial2").addEventListener("click", () => {
  if (!accionPermitida(player2) || verificarGameOver()) return;
  alertaAtk(personaje2, "especial");
  player2.atk_especial(player1);
  actualizarBarras();
  if (!verificarGameOver()) cambiarTurno();
});

// ⚡ Cargar Ki
document.getElementById("btn_cargar_ki1").addEventListener("click", () => {
  if (!accionPermitida(player1) || verificarGameOver()) return;
  alertaAtk(personaje1, "ki");
  player1.cargarKi();
  actualizarBarras();
  if (!verificarGameOver()) cambiarTurno();
});

document.getElementById("btn_cargar_ki2").addEventListener("click", () => {
  if (!accionPermitida(player2) || verificarGameOver()) return;
  alertaAtk(personaje2, "ki");
  player2.cargarKi();
  actualizarBarras();
  if (!verificarGameOver()) cambiarTurno();
});

// 🌱 Semillas del ermitaño
document.getElementById("semilla1").addEventListener("click", () => {
  if (!accionPermitida(player1) || verificarGameOver()) return;
  alertaAtk(personaje1, "semilla");
  player1.usarSemilla();
  actualizarBarras();
  actualizarTurnoYSemillas();
  if (!verificarGameOver()) cambiarTurno();
});

document.getElementById("semilla2").addEventListener("click", () => {
  if (!accionPermitida(player2) || verificarGameOver()) return;
  alertaAtk(personaje2, "semilla");
  player2.usarSemilla();
  actualizarBarras();
  actualizarTurnoYSemillas();
  if (!verificarGameOver()) cambiarTurno();
});

// Actualizar indicador de turno
const actualizarTurno = () => {
  const jugador1Card = document.getElementById("nombre_personaje1");
  const jugador2Card = document.getElementById("nombre_personaje2");

  if (turno === 1) {
    jugador1Card.textContent = `${personaje1} 🔹`;
    jugador2Card.textContent = personaje2;
  } else {
    jugador1Card.textContent = personaje1;
    jugador2Card.textContent = `${personaje2} 🔹`;
  }
};
function registrarBatalla(ganador, perdedor) {
    const batalla = {
        ganador: ganador.getNombre(),
        perdedor: perdedor.getNombre(),
        fecha: new Date().toLocaleString()
    };

    historial.push(batalla);
    actualizarHistorialUI();
}
function actualizarHistorialUI() {
    const contenedor = document.getElementById('historial_batallas');
    contenedor.innerHTML = ''; // Limpiar

    historial.forEach((batalla, index) => {
        const li = document.createElement('li');
        li.classList.add('list-group-item');
        li.textContent = `${index + 1}. ${batalla.ganador} derrotó a ${batalla.perdedor} el ${batalla.fecha}`;
        contenedor.appendChild(li);
    });
}



const reiniciarValores = () => {
    player1.reiniciarStats();
    player2.reiniciarStats();

    turno = 1;

    actualizarBarras();
    actualizarTurno();
};




