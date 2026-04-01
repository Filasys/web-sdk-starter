let sCount = 0;
let oCount = 0;
let lCount = 0;

const addSButton = document.querySelector("#add-strawberries");
const sDisplay = document.querySelector("#s-count");

if (addSButton !== null && sDisplay !== null) {
  addSButton.addEventListener("click", () => {
    sDisplay.textContent = `${++sCount}`;
  });
}

const addOButton = document.querySelector("#add-oranges");
const oDisplay = document.querySelector("#o-count");

if (addOButton !== null && oDisplay !== null) {
  addOButton.addEventListener("click", () => {
    oDisplay.textContent = `${++oCount}`;
  });
}

const addLButton = document.querySelector("#add-lemons");
const lDisplay = document.querySelector("#l-count");

if (addLButton !== null && lDisplay !== null) {
  addLButton.addEventListener("click", () => {
    lDisplay.textContent = `${++lCount}`;
  });
}
