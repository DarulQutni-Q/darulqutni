export function initDiff() {
  const btns = document.querySelectorAll("[data-diff]");
  const d12 = document.getElementById("diff-d12");
  const d23 = document.getElementById("diff-d23");
  if (!btns.length || !d12 || !d23) return;
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-diff");
      btns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      d12.hidden = key !== "d12";
      d23.hidden = key !== "d23";
    });
  });
}
