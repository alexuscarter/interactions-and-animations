// 02 · Choreographed menu
// The JS lesson comes after your HTML and CSS are done.

const menuButton = document.querySelector(".site-header__menu-btn");
const html = document.documentElement;
const buttonText = document.querySelector(".site-header__menu-text");
const curtain = document.querySelector(".curtain");
const curtainLinks = document.querySelectorAll(".curtain__link");
const metaItems = document.querySelector(".curtain__meta");
const reducedMotion = window
  .matchMedia("prefers reduced motion: reduce")
  .matches();
const raw = getComputedStyle(document.documentElement).getPropertyValue(
  "--stagger",
);
const isOpening = !html.classList.contains("menu-open");
const staggerTime = Number(raw.split("ms")[0]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const transitionEnd = (element) => {
  return new Promise((resolve) => {
    element.addEventListener("transitionend", resolve, { once: true });
  });
};

menuButton.addEventListener("click", async () => {
  const isOpening = !html.classList.contains("menu-open");
  menuButton.setAttribute("aria-expanded", isOpening);
  buttonText.textContent = isOpening ? "Close" : "Menu";
  curtain.inert = !isOpening;

  if (isOpening && !reducedMotion) {
    html.classList.add("menu-open");
    await transitionEnd(curtain);
    for (const link of curtainLinks) {
      link.classList.add("is-visible");
      await sleep(staggerTime);
    }
    metaItems.classList.add("is-visible");
  } else {
    // hide the meta
    metaItems.classList.remove("is-visible");

    // loop the reversed links: remove is-visible + a short await sleep

    for (const link of [...curtainLinks].reverse()) {
      link.classList.remove("is-visible");
      await sleep(50);
      // a short await sleep so the last link finishes
    }
    await sleep(25);
    html.classList.remove("menu-open");
  }
});
