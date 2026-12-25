// Scroll animations. Without GSAP (or with reduced motion) everything stays visible.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();

  // The clinic photo grows to full screen (large screens only)
  media.add("(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)", () => {
    const about = document.querySelector(".about");
    about.classList.add("is-expanding");
    gsap.fromTo(".about-frame",
      { clipPath: "inset(240px 32px 32px 32px round 48px)" },
      { clipPath: "inset(0px 0px 0px 0px round 0px)", ease: "none",
        scrollTrigger: { trigger: about, start: "top top", end: "+=100%", pin: true, scrub: true, refreshPriority: 1 } });
    return () => about.classList.remove("is-expanding");
  });

  media.add("(prefers-reduced-motion: no-preference)", () => {
    // Cards slide in: left, right, left...
    [".why-item", ".service"].forEach((selector) => {
      gsap.utils.toArray(selector).forEach((card, index) => {
        gsap.from(card, {
          x: () => (index % 2 ? 1 : -1) * window.innerWidth * 0.35,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none reverse" },
        });
      });
    });

    // Arrows are revealed from their starting point while scrolling
    gsap.utils.toArray(".arrow").forEach((arrow) => {
      gsap.fromTo(arrow,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", ease: "none",
          scrollTrigger: { trigger: arrow, start: "top 85%", end: "top 50%", scrub: true } });
    });
  });

  ScrollTrigger.sort();
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
