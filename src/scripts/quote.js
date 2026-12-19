import { reduced } from "./util.js";

export function initQuote() {
  const quoteEl = document.getElementById("quote-text");
  if (!quoteEl || reduced) return;
  const quotes = [
    "“Great things are done by a series of small things brought together.”",
    "“What would life be if we had no courage to attempt anything?”",
    "“I dream my painting and I paint my dream.”",
    "“There is nothing more truly artistic than to love people.”",
    "“If you hear a voice within you say you cannot paint, then by all means paint, and that voice will be silenced.”",
  ];
  let qi = 0;
  function renderQuote(text) {
    quoteEl.innerHTML = "";
    text.split(" ").forEach((word, i, words) => {
      const span = document.createElement("span");
      span.className = "w";
      span.style.setProperty("--d", i * 45 + "ms");
      span.textContent = word;
      quoteEl.appendChild(span);
      if (i < words.length - 1) quoteEl.appendChild(document.createTextNode(" "));
    });
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        quoteEl.querySelectorAll(".w").forEach((w) => w.classList.add("in"))));
  }
  renderQuote(quotes[0]);
  setInterval(() => {
    const fromH = quoteEl.offsetHeight;
    quoteEl.querySelectorAll(".w").forEach((w, i) => {
      w.style.setProperty("--d", i * 28 + "ms");
      w.classList.remove("in");
      w.classList.add("out");
    });
    setTimeout(() => {
      qi = (qi + 1) % quotes.length;
      quoteEl.style.height = fromH + "px";
      renderQuote(quotes[qi]);
      const toH = quoteEl.scrollHeight;
      requestAnimationFrame(() => { quoteEl.style.height = toH + "px"; });
      setTimeout(() => { quoteEl.style.height = ""; }, 600);
    }, 520);
  }, 6500);
}
