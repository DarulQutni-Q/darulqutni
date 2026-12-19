import tech from "../data/tech.json";

// Marquee chips are display-only; in inline mode the flag chips become
// buttons that filter HISTORY (handled by history.js via [data-tech]).
export function initTech(onRebuild) {
  const tracks = document.querySelectorAll(".marquee-track");
  const rowsEl = document.getElementById("tech-rows");
  const toggle = document.getElementById("tech-toggle");
  if (!tracks.length) return;
  const rows = [[], [], []];
  tech.techs.forEach((t, i) => rows[i % 3].push(t));
  function buildTech(asButtons) {
    tracks.forEach((track) => {
      track.innerHTML = "";
      const list = rows[Number(track.getAttribute("data-row")) - 1] || [];
      [false, true].forEach((dup) => {
        list.forEach((t) => {
          let el;
          if (asButtons && t.flag && !dup) {
            el = document.createElement("button");
            el.type = "button";
            el.setAttribute("data-tech", t.flag);
            el.setAttribute("aria-pressed", "false");
          } else {
            el = document.createElement("span");
          }
          el.className = "chip tech-chip" + (dup ? " dup" : "");
          if (dup) el.setAttribute("aria-hidden", "true");
          const logo = document.createElement("img");
          logo.className = "tech-logo";
          logo.src = `https://cdn.simpleicons.org/${t.slug}/${t.color}`;
          logo.alt = "";
          logo.setAttribute("aria-hidden", "true");
          logo.width = 16;
          logo.height = 16;
          logo.loading = "lazy";
          el.appendChild(logo);
          el.appendChild(document.createTextNode(t.name));
          track.appendChild(el);
        });
      });
    });
  }
  buildTech(false);
  if (toggle && rowsEl) {
    toggle.addEventListener("click", () => {
      const inline = rowsEl.classList.toggle("inline");
      toggle.setAttribute("aria-pressed", inline ? "true" : "false");
      buildTech(inline);
      if (onRebuild) onRebuild();
    });
  }
}

// Decorative mini heatmap on the widget project card.
export function initMiniHeat() {
  const mini = document.querySelector("[data-heat]");
  if (!mini) return;
  let seed = 7;
  for (let i = 0; i < 56; i++) {
    seed = (seed * 37 + 11) % 97;
    const cell = document.createElement("i");
    const v = seed / 97 + i / 90;
    if (v > 1.15) cell.className = "c";
    else if (v > 0.9) cell.className = "b";
    else if (v > 0.68) cell.className = "a";
    mini.appendChild(cell);
  }
}
