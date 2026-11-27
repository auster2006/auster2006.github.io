const home = document.querySelector(".auster-home");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

if (home && !reducedMotion.matches) {
  const activeAnimations = new Set();
  const reveal = (element, distance) => {
    if (reducedMotion.matches) return;

    const animation = element.animate(
      [{ opacity: 0.86, transform: `translateY(${distance}px)` }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 460, easing: "cubic-bezier(.22,.61,.36,1)", fill: "backwards" }
    );
    activeAnimations.add(animation);
    animation.finished.then(
      () => activeAnimations.delete(animation),
      () => activeAnimations.delete(animation)
    );
  };

  home.querySelectorAll("[data-arrive]").forEach((element) => reveal(element, 6));

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      reveal(target, 5);
    }
  }, { threshold: 0.12 });
  home.querySelectorAll("[data-reveal], .timeline-item, .hbb-section h2").forEach((element) => observer.observe(element));

  home.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion.matches) return;

    const { left, top } = home.getBoundingClientRect();
    home.style.setProperty("--light-x", `${event.clientX - left}px`);
    home.style.setProperty("--light-y", `${event.clientY - top}px`);
    home.setAttribute("data-pointer", "");
  }, { passive: true });
  home.addEventListener("pointerleave", () => home.removeAttribute("data-pointer"));

  reducedMotion.addEventListener("change", (event) => {
    if (!event.matches) return;
    for (const animation of activeAnimations) animation.cancel();
    home.removeAttribute("data-pointer");
  });
}
