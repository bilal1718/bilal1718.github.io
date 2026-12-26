// The line on the about page that slowly fades, like a memory.
// All timings and opacities are in _sass/_custom.scss ("Fading line").
// Without this script, or with reduced motion turned on, the line just stays visible.
(function () {
  const memory = document.querySelector(".memory");
  if (!memory || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Start fading once the whole line is comfortably on screen (not right at the bottom edge).
  const observer = new IntersectionObserver(
    function (entries) {
      if (entries.some((entry) => entry.isIntersecting)) {
        memory.classList.add("is-fading");
        observer.disconnect();
      }
    },
    { threshold: 1, rootMargin: "0px 0px -15% 0px" }
  );
  observer.observe(memory.querySelector(".memory-line"));

  // Touch screens have no hover: a tap brings the line back, touching elsewhere lets it fade again.
  memory.addEventListener("pointerup", function (event) {
    if (event.pointerType !== "mouse") memory.classList.add("is-found");
  });
  document.addEventListener("pointerdown", function (event) {
    if (!memory.contains(event.target)) memory.classList.remove("is-found");
  });
})();
