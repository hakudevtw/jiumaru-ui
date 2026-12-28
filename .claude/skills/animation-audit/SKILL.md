---
name: animation-audit
description: Audit jiumaru-ui's animation and interaction feel. Use when reviewing component animation, after adding or changing one, or when something feels stuck, slow, jumpy, too much or too little.
---

# Animation audit

Scope: `packages/core/src/*.css` and `packages/react/src/`; the docs site only where the user asks.
Audit and report; change code only when the user says so. Write the report in Traditional Chinese,
in plain words.

## Two kinds of animation, two standards

- **Interface feedback** (switches, popups, disclosure, toasts): fast and responsive, judged by the
  rules below.
- **Feel** (made from the designer's lines: the three hover sparks in `spark.css`, the focus frame
  sweep in `focus.css`, progress and loading): this is the library's character.
  Where a rule below conflicts, write it as a question for her with both sides.
  Ideas needing more frames are listed as drawings to ask her for.

## Steps

1. **Inventory**: search `transition`, `animation`, `@keyframes`, `:hover`, `:active`,
   `data-starting-style`. One row per moving thing: component, property, trigger, how often. Finish
   the list first.
2. **Judge** every row against every rule.
3. **Interrupt for real**: close popups, Drawer, Dialog, toast and Accordion halfway, click five
   times fast, press Esc mid-way. Run the docs site in a browser; if not, say "code reading only".
4. **Report**.

## Rules

- **A reason**: feedback, state, where it came from and goes, avoiding a sudden pop. Actions done
  hundreds of times a day, and keyboard actions, should be instant.
- **Duration**: press 100–160ms, tooltip and small popup 125–200ms, menu 150–250ms, Dialog, Drawer
  and toast up to 500ms. Other interface motion under 300ms.
- **Easing**: `ease-out` or stronger to enter and exit, `ease-in-out` to move on screen, `ease` for
  colour, `linear` for continuous rotation.
- **Properties**: list each in `transition`; prefer `transform` and `opacity`. `width`, `left` and
  `height` are performance items (measured-height disclosure excepted). Animating `mask` or custom
  properties repaints: mark "measure on a phone".
- **Origin**: popups grow from their button (Base UI's `var(--transform-origin)`), centred dialogs
  from the middle. Scale from 0.9–0.97 with opacity.
- **Interruption**: things toggled quickly use `transition` so they reverse from where they are;
  `@keyframes` is for spinners and one-off entrances. A closing backdrop must not block clicks.
- **Touch**: hover-only _actions_ go inside `@media (hover: hover)`. Pure colour or opacity changes
  may stay outside, low priority.
- **Reduced motion**: under `prefers-reduced-motion` remove movement and scaling, keep fades; loading
  must still look alive.

Before removing an animation, remove its starting state (such as `opacity: 0`) too, and update code
that waits for the animation to end.

## Report format

| Location (file:line) | Now | Suggestion (exact values) | Why | How to confirm |
| -------------------- | --- | ------------------------- | --- | -------------- |

Order by impact: broken feel, should be removed, performance, interruption, origin, accessibility.
Then three sections:

- **For her to decide**: conflicts about feel.
- **Looked at and left alone**: five at most, one reason each.
- **Not verified**: needs a real device or eyes.

If nothing is wrong, say so.

## Reference

Rules adapted for a hand-drawn style from [emilkowalski/skills](https://github.com/emilkowalski/skills)
(MIT): `review-animations`, `animation-performance`, `interrupt-ui`, `find-animation-opportunities`,
`remove-animations`. Read the originals when adding animation or looking up curves and gestures.
