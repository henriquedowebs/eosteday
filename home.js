const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const heroVideo = document.querySelector(".hero-video");

function updateVideoPlayback() {
  if (reducedMotion.matches) heroVideo.pause();
  else heroVideo.play().catch(() => {
    // The poster remains visible when autoplay is blocked.
  });
}
reducedMotion.addEventListener("change", updateVideoPlayback);
updateVideoPlayback();

const carousel = document.querySelector(".architecture-carousel");
const slides = Array.from(carousel.querySelectorAll("img"));
let currentSlide = 0;
let rotationTimer;
let carouselVisible = false;

function advanceCarousel() {
  const previous = slides[currentSlide];
  currentSlide = (currentSlide + 1) % slides.length;
  const next = slides[currentSlide];

  previous.classList.remove("is-current");
  previous.setAttribute("aria-hidden", "true");
  next.classList.add("is-current");
  next.removeAttribute("aria-hidden");
}

function updateCarousel() {
  window.clearInterval(rotationTimer);
  if (!reducedMotion.matches && carouselVisible && !document.hidden) {
    rotationTimer = window.setInterval(advanceCarousel, 4200);
  }
}

const carouselObserver = new IntersectionObserver(([entry]) => {
  carouselVisible = entry.isIntersecting;
  updateCarousel();
});
carouselObserver.observe(carousel);

reducedMotion.addEventListener("change", updateCarousel);
document.addEventListener("visibilitychange", updateCarousel);
