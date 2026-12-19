---
title: "Checking Model Properties in Larastan's chunkById Family — Darul Qutni"
headline: "Checking Model Properties in Larastan's chunkById Family"
description: "Darul Qutni on making Larastan check column names in chunkById and friends in PR #2688, merged 18 December 2026."
datePublished: "2026-12-18"
order: 0
sitemapOrder: 3
day: "18"
monthYear: "Dec 2026"
read: "2 min read"
excerpt: "Larastan checked column names in value() and pluck() but not chunkById. Now the whole family is checked. Merged 18 Dec 2026."
tags: ["PHP", "Open Source"]
notes: "The column argument was a plain string in the stubs, and two methods were missing from them entirely. CI was the first real test run, no PHP on my machine."
llms: "Making Larastan check column names in chunkById and friends in larastan/larastan#2688, merged 18 December 2026."
---

[Larastan](https://github.com/larastan/larastan) is the [PHPStan](https://phpstan.org/) extension that understands [Laravel](https://laravel.com/) models. It already flagged a typo column name in calls like <code>value()</code> and <code>pluck()</code>, but not in the <code>chunkById</code> family: <code>chunkById</code>, <code>chunkByIdDesc</code>, <code>eachById</code>, <code>lazyById</code>, and <code>lazyByIdDesc</code>. There the column argument was a plain string, so a wrong name passed static analysis and only failed at runtime. My pull request, [larastan/larastan#2688](https://github.com/larastan/larastan/pull/2688), fixed that slice of issue #676 and merged on 18 December 2026.

The change marks the <code>$column</code> parameter as a model property in the stubs, so Larastan checks it against the model like it does elsewhere. Two methods, <code>chunkByIdDesc</code> and <code>eachById</code>, were not declared in the Eloquent builder stubs at all, so I added them. The same change went into the BelongsToMany and HasOneOrManyThrough stubs, in both the common and versioned copies. Eight files, 101 lines added and 22 removed.

One side effect is worth knowing: qualified names like <code>'users.id'</code> get flagged now. That matches how <code>where('roles.foo')</code> already behaved, so the family is consistent with the rest instead of being the quiet exception.

The honest part: I could not run the tests locally, there is no PHP on my machine, so the integration expectations were written following the earlier findSole and findOr slice and CI was the first real run. It went green and merged the same week. Small slice, same pattern as the methods before it, and one less typo that survives until production.

More notes: [Notes on CI/CD Pipelines](/blog/notes-on-cicd-pipelines/), on reading checks from the pull request sender side, and Dropping Python 3.10 from python-semver, another merged pull request where the tests did the proving.
