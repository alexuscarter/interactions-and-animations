const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const projectRows = document.querySelectorAll(".projects__row");

const showRows = async () => {
  for (const row of [...projectRows]) {
    row.classList.add("is-visible");
    await sleep(80);
  }
};

showRows();
