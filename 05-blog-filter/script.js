// 1. your sleep helper
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const chips = document.querySelectorAll(".chip");
const posts = document.querySelectorAll(".post");
const statusText = document.querySelector(".status");

const filterPosts = async (tag) => {
  for (const post of posts) {
    post.classList.add("is-out");
  }
  await sleep(250);
  const matches = [];

  for (const post of posts) {
    const isMatch = tag === "all" || post.dataset.tags.split(" ").includes(tag);
    post.hidden = !isMatch;

    if (isMatch) matches.push(post);
  }
  await sleep(20);
  for (const match of matches) {
    match.classList.remove("is-out");
    await sleep(70);
  }
  statusText.textContent = `showing ${matches.length} out of ${posts.length}`;
};

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((otherChip) => {
      otherChip.setAttribute("aria-pressed", "false");
    });
    chip.setAttribute("aria-pressed", "true");
    filterPosts(chip.dataset.tag);
  });
});
