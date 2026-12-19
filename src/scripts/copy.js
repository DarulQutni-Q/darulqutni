export function initCopy() {
  const btn = document.getElementById("copy-email");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const email = "darulqutni512@gmail.com";
    const done = () => {
      btn.textContent = "copied";
      setTimeout(() => { btn.textContent = "copy"; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, () => { btn.textContent = email; });
    } else {
      const ta = document.createElement("textarea");
      ta.value = email; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch { btn.textContent = email; }
      document.body.removeChild(ta);
    }
  });
}
