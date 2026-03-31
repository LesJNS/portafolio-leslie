// 🌸 SALUDO
function saludo() {
  alert("🍓 Esta web la hizo Leslie 💖");
}

// 🍓 LLUVIA DE FRESAS
document.addEventListener("DOMContentLoaded", () => {

  const contenedor = document.querySelector(".lluvia");

  function crearFresa() {
    const fresa = document.createElement("img");
    fresa.src = "assets/fresa.png";
    fresa.classList.add("fresa");

    // posición random horizontal
    fresa.style.left = Math.random() * 100 + "vw";

    // tamaño random
    const size = Math.random() * 30 + 20;
    fresa.style.width = size + "px";

    // duración random
    fresa.style.animationDuration = (Math.random() * 3 + 3) + "s";

    contenedor.appendChild(fresa);

    // eliminar después de caer
    setTimeout(() => {
      fresa.remove();
    }, 6000);
  }

  // crear fresas constantemente
  setInterval(crearFresa, 300);

});

let imagenActiva = null;

function abrirImagen(img) {
  if (imagenActiva) return;

  const overlay = document.createElement("div");
  overlay.classList.add("overlay");
  document.body.appendChild(overlay);

  img.classList.add("zoomed");
  imagenActiva = img;

  overlay.onclick = cerrarImagen;
  img.onclick = cerrarImagen;
}

function cerrarImagen() {
  document.querySelector(".overlay")?.remove();
  imagenActiva.classList.remove("zoomed");
  imagenActiva = null;
}

let posicion = 0;

function mover(direccion) {
  const slider = document.getElementById("slider");
  const total = slider.children.length;

  posicion += direccion;

  if (posicion < 0) posicion = 0;
  if (posicion > total - 1) posicion = total - 1;

  slider.style.transform = `translateX(-${posicion * 280}px)`;
}