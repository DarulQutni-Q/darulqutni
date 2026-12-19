---
title: "A GitHub Heatmap on My Desktop — Darul Qutni"
headline: "A GitHub Heatmap on My Desktop"
description: "Darul Qutni on building a Noctalia desktop widget that shows a year of GitHub contributions, now in the community plugin store."
datePublished: "2026-11-29"
order: 6
sitemapOrder: 6
day: "29"
monthYear: "Nov 2026"
read: "2 min read"
excerpt: "Empty days are easier to ignore when you cannot see them. So I put the heatmap where I cannot miss it."
tags: ["Linux", "Open Source"]
notes: "The widget reads contribution data through the GitHub CLI and draws a full year. It lives in the Noctalia community plugin store."
llms: "Building the GitHub Contributions desktop widget for Noctalia, published in the community plugin store."
---

Empty days on a contribution graph are easy to ignore when the graph is one click away. So I built a desktop widget for [Noctalia](https://github.com/noctalia-dev/noctalia), the shell I use on [niri](https://github.com/niri-wm/niri), that draws a full year of GitHub contributions right on my desktop. It is published in the [community plugin store](https://github.com/noctalia-dev/community-plugins/tree/main/github-contributions-desktop), currently at v1.2.0, and other people use it too.

The widget reads contribution data through the GitHub CLI and renders the heatmap as a desktop widget. The interesting problems were not drawing squares. They were the small ones: colours that should follow the desktop theme instead of a hardcoded green, corners that look wrong without the default background, settings that existing users already have.

That last one taught me something I keep relearning. Changing a default does not update people who already installed the thing. Their saved settings win. Shipping to strangers means thinking about the copies already out there, not just the code in front of you.

More notes: [Why I Run Linux Everywhere](/blog/why-i-run-linux-everywhere/), the setup this widget lives in.
