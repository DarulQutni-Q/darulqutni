---
title: "Notes on CI/CD Pipelines — Darul Qutni"
headline: "Notes on CI/CD Pipelines"
description: "Darul Qutni's CI/CD notes from the pull request sender side: small PRs, local tests, readable checks."
datePublished: "2026-11-18"
order: 3
sitemapOrder: 1
day: "18"
monthYear: "Nov 2026"
read: "2 min read"
excerpt: "CI/CD notes from waiting on checks in my own PRs and other people's. Green, red, green again."
tags: ["CI/CD", "DevOps"]
notes: "I have not run a production pipeline. These are notes from the PR sender side: run tests locally before pushing, read the check results, keep PRs small so CI output stays readable."
llms: "CI/CD notes from the pull request sender side: small PRs, local tests, readable checks."
---

I have not run a production pipeline. These notes come from the sender side of pull requests, mine and other people's, waiting on checks to go green, red, and green again.

Run the tests locally before pushing. A red check you could have caught yourself wastes a maintainer's attention, and attention is the scarcest thing in open source.

Keep pull requests small. Small diffs make CI output readable, reviews faster, and failures easier to blame on the right change. One issue per pull request, a failing test first for bug fixes, and a short human description of what changed and why.

More notes: [Why I Run Linux Everywhere](/blog/why-i-run-linux-everywhere/), the CachyOS and niri setup where most of these pull requests get written, and Merging Signed Zeros in featrs MostFrequent Imputation, a small fix where the test suite did the proving.
