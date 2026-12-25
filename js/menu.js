// Mobile menu: open/close, Escape key and scroll lock
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const content = document.querySelector("#main-content");
const desktop = window.matchMedia("(min-width: 1180px)"); // same value as in styles.css

function setMenu(isOpen) {
  nav.classList.toggle("is-open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "Închide" : "Meniu";
  content.inert = isOpen; // the page behind cannot be focused or clicked
  document.documentElement.style.overflow = isOpen ? "hidden" : ""; // native scroll
  if (isOpen) window.lenis?.stop();
  else window.lenis?.start();
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") === "false");
});

// Close the menu when a link (menu item or logo) is chosen
document.querySelector(".site-header").addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    toggle.focus();
  }
});

desktop.addEventListener("change", () => setMenu(false));

// Demo form: nothing is sent until a real form service is connected
document.querySelector(".form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.target.querySelector(".status").textContent = "Site demonstrativ: formularul nu trimite încă datele.";
});
