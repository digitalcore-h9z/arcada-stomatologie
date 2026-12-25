// Lenis smooth scroll, driven by the GSAP ticker so both share one animation loop
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && window.Lenis) {
  window.lenis = new Lenis({ anchors: true, autoRaf: !window.gsap });
  if (window.gsap) {
    lenis.on("scroll", () => window.ScrollTrigger?.update());
    gsap.ticker.add((time) => lenis.raf(time * 1000)); // GSAP gives seconds, Lenis wants ms
    gsap.ticker.lagSmoothing(0);
  }
}

// Keyboard users: the skip link must also move the focus to the content
document.querySelector(".skip-link").addEventListener("click", () => {
  document.querySelector("#main-content").focus({ preventScroll: true });
});
