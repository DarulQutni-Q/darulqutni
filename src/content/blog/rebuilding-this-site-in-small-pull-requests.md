---
title: "Rebuilding This Site in Small Pull Requests — Darul Qutni"
headline: "Rebuilding This Site in Small Pull Requests"
description: "Darul Qutni on migrating darulqutni.me to Astro one small pull request at a time, without breaking the live site."
datePublished: "2026-12-20"
order: 7
sitemapOrder: 7
day: "20"
monthYear: "Dec 2026"
read: "2 min read"
excerpt: "Nobody builds a website in one pull request. This one took dozens, on purpose, and the live site never went down."
tags: ["Web", "Astro"]
notes: "Migrate one to one first, split pages second, redesign last. Two big changes at once is how the earlier attempt broke."
llms: "Migrating darulqutni.me to Astro through small pull requests, one logical change at a time."
---

This site used to be one large HTML file. It is now built with [Astro](https://astro.build/), and the migration happened the way real projects move: one small pull request at a time. Scaffold first, then static files, then blog posts as Markdown, then data files, then styles, then scripts split per feature, then the deploy pipeline. Each one merged to main on its own, and the live site kept working after every step.

The order matters more than the tools. Migrate one to one first, with the design untouched, so any breakage is obviously the migration. Split into dedicated pages second. Redesign last, in small pieces. An earlier attempt here changed the design and the structure together, broke the git graph and the contribution chart, and had to be reverted the same night.

Small pull requests feel slower. They are not. When something breaks, the suspect list is one change long, and reverting costs minutes instead of an evening.

More notes: [Notes on CI/CD Pipelines](/blog/notes-on-cicd-pipelines/), the deploy side of the same habit.
