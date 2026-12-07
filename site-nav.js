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
