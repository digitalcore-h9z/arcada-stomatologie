// Smooth scrolling with Lenis. Native scroll stays if the user prefers reduced motion
// or if the library could not be loaded from the CDN.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && window.Lenis) {
  // Other scripts (menu.js) use window.lenis to stop and start the scroll
  window.lenis = new Lenis({ autoRaf: true, anchors: true });
}

// Keyboard users: the skip link must also move the focus to the content
document.querySelector(".skip-link").addEventListener("click", () => {
  document.querySelector("#main-content").focus({ preventScroll: true });
});
