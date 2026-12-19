---
title: "Dropping Python 3.10 from python-semver — Darul Qutni"
headline: "Dropping Python 3.10 from python-semver"
description: "Darul Qutni on removing Python 3.10 support from python-semver in PR #540, shipped in release 3.2.2."
datePublished: "2026-12-20"
order: 5
sitemapOrder: 5
day: "20"
monthYear: "Dec 2026"
read: "2 min read"
excerpt: "Removing an old Python version sounds like deleting lines. The lines are the easy part. Shipped in python-semver 3.2.2."
tags: ["Python", "Open Source"]
notes: "Version support lives in packaging metadata, CI matrices, and docs at the same time. Miss one and the release lies."
llms: "Dropping Python 3.10 support in python-semver/python-semver#540, shipped in release 3.2.2."
---

[python-semver](https://github.com/python-semver/python-semver) is a small library that parses and compares semantic versions. My pull request, [python-semver/python-semver#540](https://github.com/python-semver/python-semver/pull/540), dropped support for Python 3.10. It merged and shipped in release 3.2.2.

Dropping a version sounds like deleting lines. In practice the version is written down in several places at once: packaging metadata that tells pip what is supported, the CI matrix that decides what gets tested, and the documentation that tells users the truth. Change one and forget another, and the project starts lying in a way nobody notices until a user on the old version installs it.

The lesson I took from it is boring and useful. Before editing, search the whole repo for the thing you are removing. The grep results are the actual task list, not the one file you opened first.

More notes: [Notes on CI/CD Pipelines](/blog/notes-on-cicd-pipelines/), where most of that version matrix actually runs.
