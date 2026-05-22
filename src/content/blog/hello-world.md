---
title: Hello, world
description: A demo post showing the Neat Notes theme in action.
date: 2026-01-01
tags: [meta, demo]
---

Welcome to **Neat Notes** — a small, opinionated Astro theme tuned for writing
and reading. This post is here so the build has something to render; delete it
when you're ready to write your own notes.

## What's interesting about this theme

A few touches that are easy to miss until you start reading:

- A serif body type (`Source Serif 4`) and a mono UI chrome (`JetBrains Mono`)
  for dates, tags, and code — a deliberate contrast.
- A subtle animated polygon background that respects `prefers-reduced-motion`.
- Dark / light toggle that picks up your system preference on first visit and
  remembers your choice afterward.
- Tag cloud sized by frequency, year-grouped notes index, RSS, and sitemap.

## A snippet of code

```ts
export function tagSlug(tag: string): string {
  return encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'));
}
```

## A snippet of math

Inline: $e^{i\pi} + 1 = 0$.

Display:

$$
\int_{-\infty}^{\infty} e^{-x^2}\, dx = \sqrt{\pi}
$$

## What to do next

1. Edit `src/constants/site.ts` with your name, URL, and links.
2. Replace this post under `src/content/blog/`.
3. Rewrite `src/pages/about.astro`.
4. `pnpm dev` and you're off.
