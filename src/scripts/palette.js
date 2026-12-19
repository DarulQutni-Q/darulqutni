import { scrollToEl } from "./util.js";

export function initPalette(history) {
  const backdrop = document.getElementById("palette-backdrop");
  const input = document.getElementById("palette-input");
  const list = document.getElementById("palette-list");
  if (!backdrop || !input || !list) return null;
  const sections = [
    ["NAME", "who this is", "#top"], ["OPTIONS", "technologies as flags", "#options"],
    ["PROJECTS", "projects and their repos", "#projects"], ["HISTORY", "git log", "#history"],
    ["BLOGS", "notes", "#blogs"], ["ACTIVITY", "heatmap GitHub", "#activity"],
    ["CHANGELOG", "v0.1 to v0.3", "#changelog"], ["ROADMAP", "unmerged branch", "#roadmap"],
    ["BUGS", "admitted shortcomings", "#bugs"], ["SEE ALSO", "socials and email", "#see-also"],
  ];
  const items = sections.map((x) => ({ label: x[0], sub: x[1], target: x[2], commit: null }))
    .concat((history ? history.commits : []).map((c) => ({
      label: c.querySelector(".commit-title")?.textContent || "",
      sub: "commit · " + c.getAttribute("data-branch"),
      target: "#history", commit: c,
    })));
  let sel = 0, shown = [];
  function renderSel() {
    [...list.querySelectorAll("button")].forEach((b, i) =>
      b.classList.toggle("sel", i === sel));
  }
  function render() {
    const q = input.value.trim().toLowerCase();
    shown = items.filter((it) =>
      !q || (it.label + " " + it.sub).toLowerCase().indexOf(q) !== -1);
    if (sel >= shown.length) sel = Math.max(0, shown.length - 1);
    list.innerHTML = "";
    shown.forEach((it, i) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      if (i === sel) b.className = "sel";
      const l = document.createElement("span"); l.textContent = it.label;
      const sm = document.createElement("small"); sm.textContent = it.sub;
      b.appendChild(l); b.appendChild(sm);
      b.addEventListener("click", () => go(it));
      b.addEventListener("mousemove", () => { sel = i; renderSel(); });
      li.appendChild(b); list.appendChild(li);
    });
    if (!shown.length) {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button"; b.disabled = true; b.textContent = "no matches";
      li.appendChild(b); list.appendChild(li);
    }
  }
  function go(it) {
    close();
    if (it.commit && history) {
      if (it.commit.hidden) history.showAll();
      history.select(it.commit);
      scrollToEl(it.commit, "center");
    } else {
      scrollToEl(document.querySelector(it.target));
    }
  }
  function open() {
    backdrop.classList.add("open");
    input.value = ""; sel = 0; render();
    input.focus();
  }
  function close() { backdrop.classList.remove("open"); }
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
  input.addEventListener("input", () => { sel = 0; render(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); renderSel(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); renderSel(); }
    else if (e.key === "Enter") { e.preventDefault(); if (shown[sel]) go(shown[sel]); }
    else if (e.key === "Escape") close();
  });
  return { open, close, isOpen: () => backdrop.classList.contains("open") };
}

export function initKeys(history, palette) {
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (palette) palette.isOpen() ? palette.close() : palette.open();
      return;
    }
    if (e.key === "Escape" && palette && palette.isOpen()) { palette.close(); return; }
    const t = e.target;
    const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    if (typing || e.ctrlKey || e.metaKey || e.altKey || !history) return;
    if (e.key === "/") {
      e.preventDefault();
      history.focusSearch();
    } else if (e.key === "j" || e.key === "k") {
      const vis = history.visibleCommits();
      if (!vis.length) return;
      let idx = vis.indexOf(history.selected);
      idx = e.key === "j" ? Math.min(idx + 1, vis.length - 1) : Math.max(idx - 1, 0);
      if (idx < 0) idx = 0;
      history.select(vis[idx], { scroll: true });
    }
  });
}
