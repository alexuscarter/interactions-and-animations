# 01 · Staggered hero entrance

![Staggered hero entrance with masked headline reveal](./preview.gif)

**What it teaches:** promises, `async/await`, a `sleep()` helper, delays set from JavaScript.

## How it works

<!-- 2–3 sentences in your own words, written after you build it -->

I predict: there will be forEach method used to give each .reveal element its own delay on adding the class of is-visible.

After build: `forEach` doesn't wait for `await`, so every item
appeared at once. Switching to a `for...of` loop inside an `async` function made
each `await sleep()` pause the loop, so items reveal one at a time. The stagger
time is read from the `--stagger` CSS variable, so the timing is controlled in CSS.

The headline uses a masked reveal: each line is an `overflow: hidden` window, and
the text inside starts below it and slides up. JavaScript only adds an
`is-visible` class; CSS handles all the motion.

The theme toggle switches a `data-mode` attribute on `<html>`, which swaps the
color tokens. The choice is saved in `localStorage` and applied by an inline script
in the `<head>`, so there's no flash of the wrong theme on refresh.

**Accessibility:** with `prefers-reduced-motion`, content shows right away with
no movement or delays.

## What I'd do differently

- Wait for fonts to load (`document.fonts.ready`) before starting the reveal.
- Split the headline into individual words or letters for a finer stagger.
