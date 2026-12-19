---
title: "Why I Run Linux Everywhere — Darul Qutni"
headline: "Why I Run Linux Everywhere"
description: "Darul Qutni on running CachyOS, niri and Noctalia daily, and fixing upstream what breaks."
datePublished: "2026-12-05"
order: 2
sitemapOrder: 0
day: "05"
monthYear: "Dec 2026"
read: "3 min read"
excerpt: "CachyOS, niri, and Noctalia as a daily setup. What breaks, and what I fix upstream."
tags: ["Linux", "DevOps"]
notes: "Short version: my window manager, shell, and dotfiles are all things I can read and patch myself. A screen recorder broke on my compositor and ended up as a pull request."
llms: "Running CachyOS, niri, and Noctalia daily, and fixing upstream what breaks."
---

My laptop runs [CachyOS](https://cachyos.org/) with [niri](https://github.com/niri-wm/niri) as the window manager and [Noctalia](https://github.com/noctalia-dev/noctalia) as the shell. I write code in [Neovim](https://neovim.io/), my shell is [fish](https://fishshell.com/), and my dotfiles are managed with [chezmoi](https://www.chezmoi.io/) so a reinstall takes one command.

The reason is simple: everything on this machine is something I can read and patch myself. When a screen recorder broke on my compositor, that ended up as a merged pull request to Recordly. When dropped style properties annoyed me in my shell, that became a merged fix in Noctalia.

Linux is also where I learn infrastructure. SSH, [Tailscale](https://tailscale.com/), [Docker](https://www.docker.com/), systemd units, sleep and wakeup debugging on real hardware. None of that is claimed expertise, it is daily practice, and the fixes that hold up get sent upstream.

More notes: [Fixing Recordly Screen Capture on niri](/blog/fixing-recordly-capture-on-niri/), the recorder bug this setup produced, and [Notes on CI/CD Pipelines](/blog/notes-on-cicd-pipelines/).
