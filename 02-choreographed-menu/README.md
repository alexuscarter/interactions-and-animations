# 02 · Choreographed menu

<!-- ![Curtain menu opening and closing](./preview.gif) -->

**Reference:** Pomelo® homepage v2 design (curtain menu)

**What it teaches:** wrapping events in promises (`transitionend`), sequencing animations with `async/await`, reversing a sequence on close.

## How it works

Clicking the menu button adds a `menu-open` class to `<html>`, which slides a
full-screen curtain down from the top. The class sits on `<html>` because the
header and the curtain are siblings, and CSS can't style one from inside the other.

The links can't come in until the curtain has landed, so I wrapped the
`transitionend` event in a promise. `await transitionEnd(curtain)` pauses the click
handler until the curtain's transition finishes. Then a `for...of` loop adds
`is-visible` to each link with an `await sleep()` between them, and the meta text
fades in last. The stagger time is read from the `--stagger` CSS variable.

Closing runs the same steps backwards: the meta hides first, then the links leave
in reverse order (`[...links].reverse()`), and the curtain goes up last.

**Accessibility:** the button updates `aria-expanded` and its label (Menu / Close),
and the curtain is `inert` while it's closed, so its links can't be tabbed to.

## What I'd do differently

- Fix reduced motion: with transitions turned off, `transitionend` never fires, so
  the menu waits forever. I'd skip that `await` when `prefers-reduced-motion` is on.
- Add a busy flag so clicking quickly can't start opening and closing at the same time.
