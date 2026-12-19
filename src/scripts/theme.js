export function initTheme() {
  const btns = document.querySelectorAll("[data-theme-btn]");
  if (!btns.length) return;
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.documentElement.setAttribute("data-theme", btn.getAttribute("data-theme-btn"));
      btns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    });
  });
}
