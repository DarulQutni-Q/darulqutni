import { scrollToEl } from "./util.js";

// Git log: select, filter, search, and the SVG lane graph.
// Returns an api for the tech chips and command palette, or null if the
// history markup is not on the page.
export function initHistory() {
  const commits = [...document.querySelectorAll(".commit")];
  const searchInput = document.getElementById("log-search");
  const emptyLog = document.getElementById("empty-log");
  const historyReset = document.getElementById("history-reset");
  const historyToggle = document.getElementById("history-toggle");
  const logCount = document.getElementById("log-count");
  const graphSvg = document.getElementById("graph-svg");
  const commitList = document.getElementById("commit-list");
  if (!commits.length || !searchInput || !commitList) return null;

  let expandedAll = !!document.querySelector("[data-show-all]");
  let activeFlag = null;
  let selected = null;
  const visibleCommits = () => commits.filter((c) => !c.hidden);

  /* Git graph: one lane per branch, drawn as SVG paths, measured from the
     actual dot positions every time the layout changes. */
  let drawQueued = false;
  function scheduleDraw() {
    if (drawQueued) return;
    drawQueued = true;
    requestAnimationFrame(() => { drawQueued = false; drawGraph(); });
  }
  function drawGraph() {
    if (!graphSvg) return;
    const vis = visibleCommits();
    while (graphSvg.firstChild) graphSvg.removeChild(graphSvg.firstChild);
    if (!vis.length) return;
    const listRect = commitList.getBoundingClientRect();
    const W = commitList.clientWidth, H = commitList.clientHeight;
    graphSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const step = parseFloat(getComputedStyle(commitList).getPropertyValue("--lane-step")) || 16;
    const pts = vis.map((c) => {
      const d = c.querySelector(".dot").getBoundingClientRect();
      return {
        el: c,
        branch: c.getAttribute("data-branch"),
        lane: parseInt(getComputedStyle(c).getPropertyValue("--lane"), 10) || 0,
        x: d.left - listRect.left + d.width / 2,
        y: d.top - listRect.top + d.height / 2,
      };
    });
    const mainX = pts[0].x - pts[0].lane * step;
    const colors = {
      main: "var(--muted)", projects: "var(--accent)",
      oss: "var(--branch-oss)", linux: "var(--branch-linux)",
    };
    const r = (n) => Math.round(n * 10) / 10;
    function addPath(d, color, opacity) {
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d);
      p.setAttribute("fill", "none");
      p.setAttribute("stroke", color);
      p.setAttribute("stroke-width", "2");
      p.setAttribute("stroke-linecap", "round");
      p.setAttribute("opacity", opacity);
      graphSvg.appendChild(p);
    }
    addPath(`M ${r(mainX)} 0 L ${r(mainX)} ${r(H)}`, colors.main, .75);
    ["linux", "oss", "projects"].forEach((branch) => {
      const bp = pts.filter((p) => p.branch === branch);
      if (!bp.length) return;
      const top = bp[0], bottom = bp[bp.length - 1], x = top.x;
      const prev = pts[pts.indexOf(top) - 1];
      const next = pts[pts.indexOf(bottom) + 1];
      let forkY = bottom.y + 30;
      if (next) forkY = Math.min(forkY, next.y - 16);
      forkY = Math.min(forkY, H - 6);
      let d;
      if (top.el.hasAttribute("data-open")) {
        d = `M ${r(x)} ${r(top.y)}`;
      } else {
        let mergeY = top.y - 30;
        if (prev) mergeY = Math.max(mergeY, prev.y + 16);
        mergeY = Math.max(mergeY, 6);
        const dm = Math.max(8, (top.y - mergeY) * 0.62);
        d = `M ${r(mainX)} ${r(mergeY)} C ${r(mainX)} ${r(mergeY + dm)}, ${r(x)} ${r(top.y - dm)}, ${r(x)} ${r(top.y)}`;
      }
      d += ` L ${r(x)} ${r(bottom.y)}`;
      const df = Math.max(8, (forkY - bottom.y) * 0.62);
      d += ` C ${r(x)} ${r(bottom.y + df)}, ${r(mainX)} ${r(forkY - df)}, ${r(mainX)} ${r(forkY)}`;
      addPath(d, colors[branch], .9);
    });
  }
  window.addEventListener("resize", scheduleDraw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleDraw);

  function select(commit, opts = {}) {
    if (!commit) return;
    commits.forEach((c) => {
      const on = c === commit;
      c.classList.toggle("selected", on);
      const head = c.querySelector(".commit-head");
      if (head) head.setAttribute("aria-expanded", on ? "true" : "false");
    });
    selected = commit;
    scheduleDraw();
    if (opts.scroll) scrollToEl(commit, "nearest");
  }
  commits.forEach((c) => {
    const head = c.querySelector(".commit-head");
    if (!head) return;
    head.addEventListener("click", () => {
      if (selected === c && c.classList.contains("selected")) {
        c.classList.remove("selected");
        head.setAttribute("aria-expanded", "false");
        selected = null;
        scheduleDraw();
      } else {
        select(c);
      }
    });
  });

  function syncChips() {
    document.querySelectorAll("[data-tech]").forEach((chip) => {
      if (chip.hasAttribute("aria-pressed")) {
        chip.setAttribute("aria-pressed",
          chip.getAttribute("data-tech") === activeFlag ? "true" : "false");
      }
    });
  }
  function applyFilter() {
    const q = searchInput.value.trim().toLowerCase();
    const filtering = !!activeFlag || !!q;
    let shown = 0;
    commits.forEach((c) => {
      const tags = (c.getAttribute("data-tags") || "").split(" ");
      const flagOk = !activeFlag || tags.indexOf(activeFlag) !== -1;
      const textOk = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
      const baseOk = filtering || expandedAll || c.hasAttribute("data-highlight");
      c.hidden = !(baseOk && flagOk && textOk);
      if (!c.hidden) shown++;
      c.querySelectorAll("[data-tag]").forEach((t) => {
        t.classList.toggle("hit", !!activeFlag && t.getAttribute("data-tag") === activeFlag);
      });
    });
    if (emptyLog) emptyLog.classList.toggle("show", shown === 0);
    if (logCount) {
      if (filtering) logCount.textContent = `${shown} of ${commits.length} commits · filtered`;
      else if (expandedAll) logCount.textContent = `${commits.length} of ${commits.length} commits · 4 branches`;
      else logCount.textContent = `${shown} highlights`;
    }
    if (historyReset) historyReset.hidden = !filtering;
    if (historyToggle) {
      historyToggle.hidden = filtering;
      historyToggle.setAttribute("aria-expanded", expandedAll ? "true" : "false");
      historyToggle.textContent = expandedAll
        ? "Show highlights only"
        : `View all history (${commits.length} commits) ›`;
    }
    syncChips();
    if (selected && selected.hidden) {
      const vis = visibleCommits();
      if (vis.length) select(vis[0]);
    }
    scheduleDraw();
  }
  function setFlag(flag, jump) {
    activeFlag = activeFlag === flag ? null : flag;
    applyFilter();
    if (jump) scrollToEl(document.getElementById("history"));
  }
  document.addEventListener("click", (e) => {
    const chip = e.target.closest ? e.target.closest("[data-tech]") : null;
    if (chip) setFlag(chip.getAttribute("data-tech"), true);
  });
  if (historyReset) historyReset.addEventListener("click", () => {
    activeFlag = null;
    searchInput.value = "";
    expandedAll = true;
    applyFilter();
  });
  if (historyToggle) historyToggle.addEventListener("click", () => {
    expandedAll = !expandedAll;
    applyFilter();
  });
  searchInput.addEventListener("input", applyFilter);

  select(commits[0]);
  applyFilter();

  return {
    commits,
    select,
    syncChips,
    visibleCommits,
    get selected() { return selected; },
    showAll() {
      activeFlag = null;
      searchInput.value = "";
      expandedAll = true;
      applyFilter();
    },
    focusSearch() {
      scrollToEl(document.getElementById("history"));
      searchInput.focus({ preventScroll: true });
    },
  };
}
