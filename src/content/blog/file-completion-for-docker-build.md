---
title: "File Completion for docker build Flags — Darul Qutni"
headline: "File Completion for docker build Flags"
description: "Darul Qutni on adding shell file completion for docker build --file and --iidfile in docker/cli#7561, merged 19 December 2026."
datePublished: "2026-12-20"
order: 4
sitemapOrder: 4
day: "20"
monthYear: "Dec 2026"
read: "2 min read"
excerpt: "docker build --file would not complete filenames in my shell. The fix was small, the repo was not. Merged 19 Dec 2026."
tags: ["Docker", "Open Source"]
notes: "Completion definitions live next to the command. Flags that take a file need to say so, or the shell offers nothing."
llms: "Adding shell file completion for docker build --file and --iidfile in docker/cli#7561, merged 19 December 2026."
---

Typing `docker build --file` and pressing tab gave me nothing. The flag takes a path, the shell knows how to complete paths, but [Docker CLI](https://github.com/docker/cli) never told the completion system that these flags want files. My pull request, [docker/cli#7561](https://github.com/docker/cli/pull/7561), added file completion for `--file` and `--iidfile`, and merged on 19 December 2026.

The change itself is small. That is the honest part. What took the time was reading how completion is wired in a repo that size, finding where the command and its flags are declared, and matching how neighbouring flags already ask for files instead of inventing a new way.

That is most of open source at my level so far: the diff is a few lines, the reading is the work. The reward is also small and real. Every `docker build --file` I type now completes like it should have all along.

More notes: [Fixing Recordly Screen Capture on niri](/blog/fixing-recordly-capture-on-niri/), another small fix that started as an annoyance on my own machine.
