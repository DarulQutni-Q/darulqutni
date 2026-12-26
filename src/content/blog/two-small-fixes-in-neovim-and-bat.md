---
title: "Two Small Fixes in Neovim and bat — Darul Qutni"
headline: "Two Small Fixes in Neovim and bat"
description: "Darul Qutni on fixing Markdown section motions in Neovim Visual mode and go code fence highlighting in bat, both merged."
datePublished: "2026-12-26"
order: 9
sitemapOrder: 9
day: "26"
monthYear: "Dec 2026"
read: "2 min read"
excerpt: "Markdown motions that jumped to comments in Neovim, and go fences that stayed plain in bat. Both fixed, both merged."
tags: ["Open Source", "Neovim"]
notes: "Short version: two tools I use every day had small Markdown annoyances. Both fixes merged within a day."
llms: "Fixing Markdown section motions in Neovim Visual mode and go code fence highlighting in bat, both merged upstream."
---

I use [Neovim](https://neovim.io/) and [bat](https://github.com/sharkdp/bat) every day, so these two were personal.

In Neovim, `]]` and `[[` jump between Markdown headings. That worked in Normal mode, but in Visual mode the mapping did not exist, so it fell back to an old regex that also matched comments inside fenced code blocks. Selecting text and jumping landed me on a `# comment` inside a code block instead of the next heading. The fix was mapping the same keys in Visual mode too, in [neovim/neovim#43471](https://github.com/neovim/neovim/pull/43471). Two maintainers approved it and it merged the same day. One of them also told me to re-read the contributing guide, which was fair, I had skipped parts of it.

bat had a smaller version of the same annoyance. A Markdown code fence tagged `golang` got highlighted, but `go`, the name everyone actually writes, did not. The syntax definition only listed `golang`. Adding `go` as an alias, the same way `rs` works for Rust, fixed it in [sharkdp/bat#4339](https://github.com/sharkdp/bat/pull/4339). The maintainer asked for a regression test like the one for yaml, so I added that too, and it merged.

Neither fix is big. But both are in tools I open every day, and now they behave the way I expected them to.
