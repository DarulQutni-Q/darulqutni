export function initIntro() {
  const el = document.getElementById("intro");
  if (!el) return;
  const nav = performance.getEntriesByType("navigation")[0];
  const isReload = nav && nav.type === "reload";
  const seen = sessionStorage.getItem("darul-intro");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || (seen && !isReload)) {
    el.remove();
    return;
  }
  sessionStorage.setItem("darul-intro", "1");
  const done = () => { el.classList.add("done"); setTimeout(() => el.remove(), 450); };
  el.addEventListener("click", done);
  setTimeout(done, 950);
}
