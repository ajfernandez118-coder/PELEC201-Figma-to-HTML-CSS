const modal = document.getElementById('offerModal');
const openBtn = document.getElementById('openOfferModal');
const closeBtn = document.getElementById('closeOfferModal');
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  if (index >= slides.length) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide = index;
  }

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function startAutoPlay() {
  stopAutoPlay();
  slideInterval = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 3500);
}

function stopAutoPlay() {
  if (slideInterval) {
    clearInterval(slideInterval);
  }
}

function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  showSlide(0);
  startAutoPlay();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  stopAutoPlay();
}

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('open')) return;

  if (e.key === 'Escape') {
    closeModal();
  } else if (e.key === 'ArrowRight') {
    showSlide(currentSlide + 1);
    startAutoPlay();
  } else if (e.key === 'ArrowLeft') {
    showSlide(currentSlide - 1);
    startAutoPlay();
  }
});

prevBtn.addEventListener('click', () => {
  showSlide(currentSlide - 1);
  startAutoPlay();
});

nextBtn.addEventListener('click', () => {
  showSlide(currentSlide + 1);
  startAutoPlay();
});

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.index));
    startAutoPlay();
  });
});