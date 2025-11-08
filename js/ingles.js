const toggleBtn = document.querySelector('.toggle-btn');
const navbar = document.querySelector('header .navbar');

toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    navbar.classList.toggle('active')
})


  let currentSlide = 0;
  const slides = document.querySelectorAll('.carousel-slide');

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  showSlide(currentSlide);
  setInterval(nextSlide, 3000); 
  
  const pista = document.querySelector('.carrusel-pista');
const slides2 = document.querySelectorAll('.carrusel-item');
let indice = 0;

function mostrarSlide(index) {
  const ancho = slides2[0].clientWidth;
  pista.style.transform = `translateX(-${index * ancho}px)`;
}

function siguienteSlide2() {
  indice = (indice + 1) % slides2.length;
  mostrarSlide(indice);
}

setInterval(siguienteSlide2, 3000);

window.addEventListener('resize', () => mostrarSlide(indice));

