const galleryItems = document.querySelectorAll(".gallery__item");
const heroImage = document.querySelector(".case-study__hero-image");
const html = document.documentElement;
const caseStudyClient = document.querySelector(".case-study__client");
const caseStudyIntro = document.querySelector(".case-study__intro");
const caseStudyService = document.querySelector(".case-study__services");
const caseStudyRole = document.querySelector(".case-study__role");
const caseStudyYear = document.querySelector(".case-study__year");
const caseStudyLines = document.querySelectorAll(".case-study__line");
const caseStudyInfos = document.querySelectorAll(".case-study__info");
const caseStudyButton = document.querySelector(".case-study__button");
const caseStudyHeadingTop = document.querySelector(".case-study__line > span");
const caseStudyHeadingBottom = document.querySelector(
  ".case-study__line--muted > span",
);
let openItem = null;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const transitionEnd = (element) => {
  return new Promise((resolve) => {
    element.addEventListener("transitionend", resolve, { once: true });
  });
};

const revealCaseStudy = async () => {
  for (const line of caseStudyLines) {
    line.classList.add("is-visible");
    await sleep(120);
  }

  for (const info of caseStudyInfos) {
    info.classList.add("is-visible");
    await sleep(70);
  }
  caseStudyIntro.classList.add("is-visible");
  await sleep(120);
  caseStudyButton.classList.add("is-visible");
};

const hideCaseStudy = async () => {
  caseStudyButton.classList.remove("is-visible");
  await sleep(40);
  caseStudyIntro.classList.remove("is-visible");

  for (const info of [...caseStudyInfos].reverse()) {
    info.classList.remove("is-visible");
    await sleep(40);
  }

  for (const line of [...caseStudyLines].reverse()) {
    line.classList.remove("is-visible");
    await sleep(40);
  }
};

const flyGhost = async (photo, from, to) => {
  const ghostPhoto = photo.cloneNode();
  ghostPhoto.style.opacity = "1";
  ghostPhoto.classList.add("ghost");
  ghostPhoto.style.top = `${from.top}px`;
  ghostPhoto.style.left = `${from.left}px`;
  ghostPhoto.style.width = `${from.width}px`;
  ghostPhoto.style.height = `${from.height}px`;

  document.body.append(ghostPhoto);
  ghostPhoto.getBoundingClientRect();
  // fly the copy from → to
  ghostPhoto.style.transition = ["top", "left", "width", "height"]
    .map((prop) => `${prop} 900ms cubic-bezier(.76,0,.24,1)`)
    .join(", ");
  ghostPhoto.style.top = `${to.top}px`;
  ghostPhoto.style.left = `${to.left}px`;
  ghostPhoto.style.width = `${to.width}px`;
  ghostPhoto.style.height = `${to.height}px`;
  await transitionEnd(ghostPhoto);
  ghostPhoto.remove();
};

galleryItems.forEach((galleryItem) => {
  galleryItem.addEventListener("click", async (event) => {
    openItem = galleryItem;
    event.preventDefault();
    const others = [...galleryItems].filter((item) => item !== galleryItem);

    await Promise.all(
      others.map(async (card, i) => {
        await sleep(i * 60);
        card.classList.add("is-hidden");
        return transitionEnd(card);
      }),
    );
    const cardImage = galleryItem.querySelector("img");
    heroImage.src = cardImage.src;
    heroImage.alt = cardImage.alt;

    caseStudyHeadingTop.textContent =
      galleryItem.querySelector(".gallery__title").textContent;
    caseStudyHeadingBottom.textContent = `for ${galleryItem.dataset.client}`;
    caseStudyYear.textContent = galleryItem.dataset.year;
    caseStudyIntro.textContent = galleryItem.dataset.intro;
    caseStudyRole.textContent = galleryItem.dataset.role;
    caseStudyClient.textContent = galleryItem.dataset.client;
    caseStudyService.textContent =
      galleryItem.querySelector(".gallery__label").textContent;

    const first = cardImage.getBoundingClientRect();
    html.classList.add("case-open");
    window.scrollTo(0, 0);
    const last = heroImage.getBoundingClientRect();

    heroImage.style.opacity = "0";
    await flyGhost(cardImage, first, last);
    heroImage.style.opacity = "";

    await revealCaseStudy();
  });
});

caseStudyButton.addEventListener("click", async () => {
  // 1. hide the text (button, intro, details, lines)
  await hideCaseStudy();

  // 2. find the pieces of the card we're going back to
  const cardImage = openItem.querySelector("img");
  const caption = openItem.querySelector(".gallery__description");
  const others = [...galleryItems].filter((item) => item !== openItem);

  // 3. FIRST: measure the hero while it's still on screen
  const first = heroImage.getBoundingClientRect();

  // 4. hide the caption, then switch back to the gallery
  caption.style.opacity = "0";
  html.classList.remove("case-open");

  // 5. LAST: measure the card image, now that the gallery is back
  const last = cardImage.getBoundingClientRect();

  // 6. fly the photo back AND fade the other cards in, at the same time
  cardImage.style.opacity = "0";
  await Promise.all([
    flyGhost(cardImage, first, last).then(() => {
      cardImage.style.opacity = ""; // the real photo appears exactly when the copy is removed
      caption.style.opacity = "";
    }),
    ...others.map(async (card, i) => {
      await sleep(200 + i * 60);
      card.classList.remove("is-hidden");
      return transitionEnd(card);
    }),
  ]);
  cardImage.style.opacity = "";
  caption.style.opacity = "";

  // 7. nothing is open anymore
  openItem = null;
});
