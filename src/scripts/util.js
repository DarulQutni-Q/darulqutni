export const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export function scrollToEl(el, block) {
  if (el) el.scrollIntoView({ block: block || "start", behavior: reduced ? "auto" : "smooth" });
}
// One broken feature must not kill the rest (19 Dec incident).
export function guard(name, fn) {
  try { return fn(); } catch (e) { console.warn(name, e); }
}
