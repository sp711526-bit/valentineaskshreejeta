const slider = document.querySelector('.slider');
const prevBtn = document.querySelector('.btn.prev');
const nextBtn = document.querySelector('.btn.next');
const counterCurrent = document.querySelector('.slide-counter .current');
const totalSlides = document.querySelectorAll('.item').length;

let currentSlide = 1;

function updateCounter() {
  counterCurrent.textContent = currentSlide;
}

function goNext() {
  const items = document.querySelectorAll('.item');
  slider.append(items[0]);
  currentSlide = currentSlide >= totalSlides ? 1 : currentSlide + 1;
  updateCounter();
}

function goPrev() {
  const items = document.querySelectorAll('.item');
  slider.prepend(items[items.length - 1]);
  currentSlide = currentSlide <= 1 ? totalSlides : currentSlide - 1;
  updateCounter();
}

nextBtn.addEventListener('click', goNext);
prevBtn.addEventListener('click', goPrev);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') goNext();
  if (e.key === 'ArrowLeft') goPrev();
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

slider.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) goNext();
    else goPrev();
  }
}, { passive: true });

// ─── Heart Burst on Click/Touch ───
const heartEmojis = ['💖', '💕', '💗', '✨', '🌸', '💝', '💞', '❤️', '🩷', '⭐'];

function createHeartBurst(x, y) {
  const count = 6;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'click-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';

    // Random direction
    const angle = (360 / count) * i + Math.random() * 30;
    const distance = 40 + Math.random() * 60;
    const dx = Math.cos(angle * Math.PI / 180) * distance;
    const dy = Math.sin(angle * Math.PI / 180) * distance;
    const scale = 0.6 + Math.random() * 0.8;
    const rotation = Math.random() * 360;

    heart.style.setProperty('--dx', dx + 'px');
    heart.style.setProperty('--dy', dy + 'px');
    heart.style.setProperty('--scale', scale);
    heart.style.setProperty('--rotation', rotation + 'deg');
    heart.style.animationDelay = (i * 0.03) + 's';

    document.body.appendChild(heart);

    // Remove after animation
    heart.addEventListener('animationend', () => heart.remove());
  }
}

document.addEventListener('click', (e) => {
  createHeartBurst(e.clientX, e.clientY);
});

document.addEventListener('touchstart', (e) => {
  const touch = e.touches[0];
  createHeartBurst(touch.clientX, touch.clientY);
}, { passive: true });