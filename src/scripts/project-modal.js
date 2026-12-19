export function initProjectModal() {
  const dlg = document.getElementById("project-dialog");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const title = dlg.querySelector("[data-dlg-title]");
  const body = dlg.querySelector("[data-dlg-body]");
  const tags = dlg.querySelector("[data-dlg-tags]");
  const link = dlg.querySelector("[data-dlg-link]");
  const img = dlg.querySelector("[data-dlg-img]");
  document.querySelectorAll("[data-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = JSON.parse(btn.getAttribute("data-detail"));
      title.textContent = d.title;
      body.textContent = d.detail;
      tags.textContent = d.tags.map((t) => "--" + t.toLowerCase()).join("  ");
      link.href = d.link;
      if (d.image) { img.src = d.image; img.alt = d.title; img.hidden = false; } else { img.hidden = true; }
      dlg.showModal();
    });
  });
  dlg.querySelector("[data-dlg-close]").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
}
