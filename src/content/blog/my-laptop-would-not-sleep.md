---
title: "My Laptop Would Not Sleep — Darul Qutni"
headline: "My Laptop Would Not Sleep"
description: "Darul Qutni on debugging a laptop that heated up with the lid closed: suspend was failing because processes were stuck on a cloud drive mount."
datePublished: "2026-12-17"
order: 8
sitemapOrder: 8
day: "17"
monthYear: "Dec 2026"
read: "3 min read"
excerpt: "Closed lid, hot laptop. It was not waking up on its own. It never managed to fall asleep in the first place."
tags: ["Linux", "Debugging"]
notes: "Suspend failed 31 times in three days. Processes stuck in D-state on an rclone mount blocked the kernel freeze. Shorter rclone timeouts fixed that part."
llms: "Debugging failed suspend on CachyOS: stuck processes on an rclone Google Drive mount blocked sleep."
---

My laptop was hot with the lid closed. The obvious guess is that something kept waking it up. The logs said the opposite: it never fell asleep at all. I closed the lid, [systemd](https://systemd.io/) asked the kernel to suspend, the freeze timed out after 20 seconds, and it tried again a minute later. Thirty-one failed attempts in three days, on [CachyOS](https://cachyos.org/) with [niri](https://github.com/niri-wm/niri).

Suspend has a rule people forget: every process has to freeze. Two of mine could not. A desktop service and an `rsync` were stuck in D-state, uninterruptible sleep, waiting on my Google Drive mount served by [rclone](https://rclone.org/). When the network went away, that mount hung, and anything touching it hung with it, including the freeze step of suspend.

The fix was unglamorous. I gave rclone shorter timeouts and fewer retries, so a dead network fails fast instead of hanging forever, restarted the service, and killed the stuck process. The mount came back, and suspend stopped failing for that reason.

I also found the touchpad and USB controllers were allowed to wake the machine, which is its own problem, and prepared a rule to turn that off. That part I will not oversell: the lid test is still mine to run properly, and until it passes a few nights in a row, I do not leave the closed laptop unattended in a bag.

The lesson is the same one as the heatmap widget and the Docker completion. The bug was not where the symptom was. Heat said wakeup. The logs said insomnia.

More notes: [Why I Run Linux Everywhere](/blog/why-i-run-linux-everywhere/), the setup that produces debugging stories like this.
