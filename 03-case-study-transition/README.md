# 03 · Case-study transition

<!-- ![Clicking a project grows its photo into a case-study page](./preview.gif) -->

**Reference:** Pomelo® "Selected work" design (work grid that opens into a case study)

**What it teaches:** waiting for several animations at once with `Promise.all`, flying an image from one place to another (the FLIP idea), and running a whole sequence in reverse.

## How it works

Clicking a project fades out the other five cards, one after another. Each fade is a
`transitionend` promise, and `Promise.all` waits until every card has finished before
anything else happens.

Then the page switches to the case study by adding a `case-open` class to `<html>`.
To make the photo look like it grows out of its card, I measure the card image and the
hero image with `getBoundingClientRect()`, put a copy of the photo (a "ghost") exactly
on top of the card, and animate it to the hero's size and position. When it lands, the
real hero appears and the copy is removed. After that, the title lines rise out of a
mask and the project details fade in.

There is only one case-study section. Each card carries its own copy in `data-`
attributes (client, year, role, intro), and the click handler copies it in, so the same
HTML shows all six projects.

"All work" runs everything backwards: the text leaves in reverse order, then the photo
flies back to its card while the other cards fade in at the same time. Showing the card
image with `.then()` as soon as the flight lands stopped a brief blank flash at the end.

**Layout:** a 12-column grid, with three cards per row on desktop, two on tablets and one
on phones.

## What I'd do differently

- Add a busy flag so a second click can't start while a transition is running, make the
  hidden case study `inert`, and skip the flight when `prefers-reduced-motion` is on.
- Restore the scroll position when closing, so cards further down the page fly back to
  the right spot.
- The ghost animates `top`, `left`, `width` and `height` instead of only `transform`. That
  is fine for one fixed element and keeps the photo from stretching, but it's a trade-off
  worth knowing.
- This project stacked too many new ideas at once. Next time I'd learn FLIP on its own
  first.
