---
name: jiumaru-ui
description: Build pages with the JIUMARU UI hand-drawn React components. Use when a project depends on @jiumaru-ui/* or the user asks for a hand-drawn interface with it.
---

<!-- Draft: the designer has not reviewed the advice under "Looks". -->

# Building with JIUMARU UI

## Before writing

Read `https://ui.jiumaru.com/llms.txt`: it has usage, examples and prop tables for every component.
Take names and props from it, not from memory.

## Setup

- Install `@jiumaru-ui/react` (and `@jiumaru-ui/chart`, `@jiumaru-ui/icons`, `@jiumaru-ui/mermaid`
  as needed). The components import their own CSS, so a bundler is needed.
- Import `@jiumaru-ui/core/tokens.css` once.
- Fonts are not loaded by the package.

## Looks

- One yellow highlighter on a screen: the current page. Do not add more.
- The primary button is furthest right in its row, cancel to its left. In a confirm dialog a
  destructive button is on the right; on an ordinary page it is on the left.
- An icon that says what a thing is goes before the words; one that says what happens or how it
  stands goes after.
- Show an ordinary error where it happens, not in a toast.
- Keep the default backgrounds (`#f5f5f5` light, `#1a1a1a` dark).
- Charts have one value axis.
- Tape and sticky notes are decoration: one or two on a screen, never over content. They keep their
  size and their corner at every screen width.

## Licence

Free with the credit "JIUMARU UI, drawings by jiumaru, code by maomaru" visible to the people using
the site or app. Do not use the drawings on their own.
