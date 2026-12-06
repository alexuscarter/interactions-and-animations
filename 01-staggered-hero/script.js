const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const reveals = document.querySelectorAll(".reveal");
const raw = getComputedStyle(document.documentElement).getPropertyValue(
  "--stagger",
);
const number = Number(raw.split("ms")[0]);
const siteThemeToggle = document.querySelector(".site-header__theme");
const themeLabel = document.querySelector(".site-header__theme-label");
const html = document.documentElement;
themeLabel.textContent = html.dataset.mode === "dark" ? "light" : "dark";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function revealAll() {
  for (const reveal of reveals) {
    if (!reduceMotion) {
      await sleep(number);
    }
    reveal.classList.add("is-visible");
  }
}
revealAll();

siteThemeToggle.addEventListener("click", () => {
  const newTheme = html.dataset.mode === "dark" ? "light" : "dark";
  html.dataset.mode = newTheme;
  localStorage.setItem("theme", newTheme);

  themeLabel.textContent = newTheme === "dark" ? "light" : "dark";

  if (themeLabel.textContent === "dark") {
    themeLabel.setAttribute("aria-pressed", "true");
  } else {
    themeLabel.setAttribute("aria-pressed", "false");
  }
});
