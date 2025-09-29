// Variables para controlar el carrusel de imágenes
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dot');
const totalSlides = slides.length;

// Función para mostrar una diapositiva específica
function showSlide(index) {
  // Remover la clase activa de todas las diapositivas y puntos
  slides.forEach(slide => slide.classList.remove('active'));
  if (dots.length > 0) {
    dots.forEach(dot => dot.classList.remove('active'));
  }

  // Agregar la clase activa a la diapositiva y punto actual
  if (slides[index]) {
    slides[index].classList.add('active');
  }
  if (dots[index]) {
    dots[index].classList.add('active');
  }
}

// Función para avanzar a la siguiente diapositiva
function nextSlide() {
  if (totalSlides > 0) {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }
}

// Función para ir directamente a una diapositiva específica
function goToSlide(index) {
  currentSlide = index;
  showSlide(currentSlide);
}

// Auto-avanzar el carrusel cada 5 segundos (solo si existen diapositivas)
if (totalSlides > 0) {
  setInterval(nextSlide, 5000);
}

// Agregar manejadores de clic a los puntos de navegación
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => goToSlide(index));
});

// Efecto de sombra al hacer scroll en el encabezado
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (header) {
    if (window.scrollY > 100) {
      header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
    } else {
      header.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
    }
  }
});

// Desplazamiento suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Agregar efectos de hover a las tarjetas
document.querySelectorAll('.noticia-card, .evento-card, .conectate-card, .somos-card').forEach(item => {
  item.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
    this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
  });

  item.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 2px 6px rgba(0,0,0,0.1)';
  });
});

// Inicializar animaciones al hacer scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observar todas las secciones para animaciones al hacer scroll
document.querySelectorAll('section, .noticias, .eventos, .conectate, .somos').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});
