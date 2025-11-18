// JavaScript Document
console.log("gsap.js cargado");

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM listo");

  // -------- Carrusel --------
  const tira = document.querySelector("#tira");
  const btnDerecha = document.querySelector("#derecha");
  const btnIzquierda = document.querySelector("#izquierda");

  if (tira && btnDerecha && btnIzquierda) {
    const slides = document.querySelectorAll("#tira > div");
    let index = 0;

    btnDerecha.addEventListener("click", () => {
      index++;
      if (index >= slides.length) index = slides.length - 1;
      tira.style.transform = `translateX(-${index * 100}%)`;
    });

    btnIzquierda.addEventListener("click", () => {
      index--;
      if (index < 0) index = 0;
      tira.style.transform = `translateX(-${index * 100}%)`;
    });
  }

  // -------- Tarjetas --------
  const targets = [
    document.getElementById("img_reno"),
    document.getElementById("img_cerebro"),
    document.getElementById("img_esponja")
  ].filter(Boolean);

  if (targets.length > 0) {
    targets.forEach(el => el.classList.add("fade"));
    let triggered = false;

    function activarConStagger() {
      if (triggered) return;
      triggered = true;
      targets.forEach((el, i) => {
        setTimeout(() => el.classList.add("visible"), i * 150);
      });
    }

    function onScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight;
      if (scrollY >= vh * 2.5) activarConStagger();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // -------- Animación pez 1 --------
  const pez1 = document.getElementById('rayamanta');
  const contenedorAnim = document.querySelector('.animaciones');

  if (pez1 && contenedorAnim) {
    let haciaDerecha = true;
    const duracion = 15000;

    function moverPez() {
      if (haciaDerecha) {
        pez1.animate([
          { transform: 'translate(0, 0) scaleX(1)' },
          { transform: 'translate(110vw, -10vh) scaleX(1)' }
        ], { duration: duracion, fill: 'forwards', easing: 'ease-in-out' }).onfinish = () => {
          haciaDerecha = false;
          pez1.style.transform = 'scaleX(-1)';
          setTimeout(moverPez, 100);
        };
      } else {
        pez1.animate([
          { transform: 'translate(110vw, 0) scaleX(-1)' },
          { transform: 'translate(0, -5vh) scaleX(-1)' }
        ], { duration: duracion, fill: 'forwards', easing: 'ease-in-out' }).onfinish = () => {
          haciaDerecha = true;
          pez1.style.transform = 'scaleX(1)';
          setTimeout(moverPez, 100);
        };
      }
    }
    moverPez();
  }

  // -------- Animación pez 2 --------
  const pez2 = document.getElementById('pez_2');
  if (pez2 && contenedorAnim) {
    let haciaDerecha = true;
    const duracion = 17000;

    function moverPez() {
      if (haciaDerecha) {
        pez2.animate([
          { transform: 'translate(0, 0) scaleX(1)' },
          { transform: 'translate(110vw, 0vh) scaleX(1)' }
        ], { duration: duracion, fill: 'forwards', easing: 'ease-in-out' }).onfinish = () => {
          haciaDerecha = false;
          pez2.style.transform = 'scaleX(-1)';
          setTimeout(moverPez, 100);
        };
      } else {
        pez2.animate([
          { transform: 'translate(110vw, 0) scaleX(-1)' },
          { transform: 'translate(0, 0vh) scaleX(-1)' }
        ], { duration: duracion, fill: 'forwards', easing: 'ease-in-out' }).onfinish = () => {
          haciaDerecha = true;
          pez2.style.transform = 'scaleX(1)';
          setTimeout(moverPez, 100);
        };
      }
    }
    moverPez();
  }

  // -------- Nav scroll --------
  const nav = document.querySelector("#buscar");
  if (nav) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 80) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });
  }

  // -------- Animación buzo 1 --------
  const scope = document.querySelector('#scope');
  const buzo1 = document.querySelector('#buzo_1');

  if (scope && buzo1) {
    window.addEventListener('scroll', () => {
      const desplazamiento = (window.scrollY - scope.offsetTop) * 0.5;
      buzo1.style.transform = `translate(-50%, ${desplazamiento}px)`;
    });
  }

  // -------- Animación buzo 2 --------
  const manual = document.querySelector('#manual');
  const buzo2 = document.querySelector('#buzo_2');

  if (manual && buzo2) {
    window.addEventListener('scroll', () => {
      const desplazamiento = (window.scrollY - manual.offsetTop) * 0.5;
      buzo2.style.transform = `translate(-50%, ${desplazamiento}px)`;
    });
  }

});
