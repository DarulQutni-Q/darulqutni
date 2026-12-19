export function initScrollspy() {
  const links = document.querySelectorAll("[data-nav]");
  if (!links.length || !("IntersectionObserver" in window)) return;
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("data-nav") === en.target.id));
      }
    });
  }, { rootMargin: "-25% 0px -65% 0px" });
  ["projects", "blogs", "history", "changelog"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}
