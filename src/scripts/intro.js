export function initIntro() {
  const el = document.getElementById("intro");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.remove(); return; }
  const done = () => { el.classList.add("done"); setTimeout(() => el.remove(), 450); };
  el.addEventListener("click", done);
  setTimeout(done, 950);
}
