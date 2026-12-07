const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#menu-principal");
const mobile = window.matchMedia("(max-width: 760px)");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  navigation.hidden = mobile.matches && !open;
}

function updateMenuLayout() {
  toggle.hidden = !mobile.matches;
  setMenu(false);
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  if (mobile.matches && event.target.closest("a")) {
    setMenu(false);
    toggle.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

mobile.addEventListener("change", updateMenuLayout);
updateMenuLayout();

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
