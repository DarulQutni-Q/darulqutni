import { guard } from "./util.js";
import { initTheme } from "./theme.js";
import { initTech, initMiniHeat } from "./tech.js";
import { initHistory } from "./history.js";
import { initDiff } from "./diff.js";
import { initActivity } from "./activity.js";
import { initQuote } from "./quote.js";
import { initCopy } from "./copy.js";
import { initPalette, initKeys } from "./palette.js";
import { initScrollspy } from "./scrollspy.js";
import { initProjectModal } from "./project-modal.js";
import { initReveal } from "./reveal.js";
import { initTitle } from "./title.js";

// Each feature guarded on its own: one dying must not take the rest down.
guard("theme", initTheme);
const history = guard("history", initHistory);
guard("tech", () => initTech(() => history && history.syncChips()));
guard("mini-heat", initMiniHeat);
guard("diff", initDiff);
guard("activity", initActivity);
guard("quote", initQuote);
guard("copy", initCopy);
const palette = guard("palette", () => initPalette(history));
guard("keys", () => initKeys(history, palette));
guard("scrollspy", initScrollspy);
guard("project-modal", initProjectModal);
guard("reveal", initReveal);
guard("title", initTitle);
