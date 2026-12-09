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

const catalog = document.querySelector("#procedimentos-section");
const tabList = catalog.querySelector(".catalog-tabs");
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

function selectCatalogTab(selectedIndex) {
  tabs.forEach((tab, index) => {
    const selected = index === selectedIndex;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[index].hidden = !selected;
  });
}

tabs.forEach((tab, index) => {
  panels[index].setAttribute("role", "tabpanel");
  panels[index].setAttribute("aria-labelledby", tab.id);
  panels[index].tabIndex = 0;
  tab.addEventListener("click", () => selectCatalogTab(index));
  tab.addEventListener("keydown", (event) => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;

    event.preventDefault();
    const nextIndex = destinations[event.key];
    selectCatalogTab(nextIndex);
    tabs[nextIndex].focus();
  });
});

selectCatalogTab(0);
tabList.hidden = false;
