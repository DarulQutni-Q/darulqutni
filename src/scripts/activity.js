// Real GitHub contribution data, embedded at build time.
export function initActivity() {
  const heat = document.getElementById("heatgrid");
  const count = document.getElementById("activity-count");
  const dataEl = document.getElementById("contribution-data");
  if (!heat || !count || !dataEl) return;
  const data = JSON.parse(dataEl.textContent);
  function renderYear(year) {
    const y = data.years[year];
    if (!y) return;
    heat.innerHTML = "";
    // Pad to Sunday-first weeks like GitHub: Jan 1 offset, then one cell
    // per day of the year, then pad the last week.
    const offset = new Date(Date.UTC(Number(year), 0, 1)).getUTCDay();
    const cells = [...Array(offset).fill(null), ...y.levels];
    while (cells.length % 7) cells.push(null);
    cells.forEach((lvl) => {
      const cell = document.createElement("i");
      if (lvl) cell.className = "l" + lvl;
      heat.appendChild(cell);
    });
    count.textContent = `${y.total} contributions in ${year}`;
    heat.setAttribute("aria-label", `${year} contribution graph`);
  }
  document.querySelectorAll("[data-year]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-year]").forEach((b) =>
        b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      renderYear(btn.getAttribute("data-year"));
    });
  });
  renderYear(Object.keys(data.years).sort().reverse()[0]);
}
