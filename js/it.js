const toggleBtn = document.querySelector('.toggle-btn');
const navbar = document.querySelector('header .navbar');

toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    navbar.classList.toggle('active')
})

const swiper = new Swiper('.slider-wrapper', {
            loop: true,
            grabCursor: true,
            spaceBetween: 30,
      
            autoplay: {
              delay: 2500, 
              disableOnInteraction: false,
            },
            pagination: {
              el: '.swiper-pagination',
              clickable: true,
              dynamicBullets: true
            },
        
            navigation: {
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            },
        
            breakpoints: {
              0: {
                slidesPerView: 1
              },
              768: {
                slidesPerView: 2
              },
              1024: {
                slidesPerView: 3
              }
            }
          });

          const buttons = document.querySelectorAll('.menu button');
  const images = document.querySelectorAll('.image-container img');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
     
      buttons.forEach(btn => btn.classList.remove('active'));
      images.forEach(img => img.classList.remove('active'));

      
      button.classList.add('active');
      document.getElementById('img' + button.dataset.img).classList.add('active');
    });
  });