// ===== MENÚ HAMBURGUESA =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// ===== ANIMACIÓN DE HABILIDADES =====
const bars = document.querySelectorAll('.bar');
window.addEventListener('scroll', () => {
  const skills = document.getElementById('habilidades');
  const skillsTop = skills.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (skillsTop < windowHeight - 100) {
    bars.forEach(bar => {
      bar.style.width = bar.dataset.percent;
    });
  }
});

// ===== VALIDACIÓN DE FORMULARIO =====
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault(); // evita que se envíe

  let nombre = document.getElementById('nombre').value.trim();
  let email = document.getElementById('email').value.trim();
  let mensaje = document.getElementById('mensaje').value.trim();

  if (nombre === "" || email === "" || mensaje === "") {
    alert("Por favor completa todos los campos 💌");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Por favor ingresa un correo válido 📧");
    return;
  }

  alert("¡Gracias por tu mensaje, " + nombre + "! 💖");
  form.reset();
});
