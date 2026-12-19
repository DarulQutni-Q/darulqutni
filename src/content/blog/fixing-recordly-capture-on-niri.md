---
title: "Fixing Recordly Screen Capture on niri — Darul Qutni"
headline: "Fixing Recordly Screen Capture on niri"
description: "Darul Qutni on fixing Recordly native portal capture on the niri Wayland compositor in PR #1408, merged 12 December 2026."
datePublished: "2026-12-18"
order: 1
sitemapOrder: 2
day: "18"
monthYear: "Dec 2026"
read: "2 min read"
excerpt: "Recordly failed to capture on niri, my daily compositor. The buffer formats did not overlap. Merged 12 Dec 2026."
tags: ["Linux", "Open Source"]
notes: "The helper only offered SHM formats, niri only offers DMA-BUF with modifiers. Offering both, with the linear modifier, fixed capture."
llms: "Fixing Recordly portal capture on the niri compositor in webadderallorg/Recordly#1408, merged 12 December 2026."
---

[Recordly](https://github.com/webadderallorg/Recordly) is an open-source screen recorder, and its native portal capture failed on [niri](https://github.com/niri-wm/niri), the Wayland compositor I use every day. It died with an "alloc buffers" error. My pull request, [webadderallorg/Recordly#1408](https://github.com/webadderallorg/Recordly/pull/1408), fixed it and merged on 12 December 2026.

The mismatch was in buffer formats. Recordly's capture helper only offered SHM (shared memory) formats, while niri only offers DMA-BUF buffers with modifiers. Neither side was wrong on its own; they just had no format in common, so allocation failed before a single frame arrived.

The fix offers both: SHM, plus DMA-BUF with the linear modifier, and reads DMA-BUF frames when SHM is not available. One file changed, 313 lines added and 55 removed, most of it frame validation and format handling. I tested on niri 26.04: native capture works, cursor positions and clicks show up in the recording, and <code>cargo test</code> passes.

One limitation stayed, and I wrote it in the pull request instead of hiding it: the rendered cursor still trails the screen content by a few milliseconds. That is a separate timing issue. Naming what a fix does not solve is part of the fix.

More notes: [Why I Run Linux Everywhere](/blog/why-i-run-linux-everywhere/), the daily setup where this bug showed up, and Dropping Python 3.10 from python-semver, another merged pull request from the same month.
