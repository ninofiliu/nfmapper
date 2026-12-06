import "./native.css";

const nbw = 9;
const nbh = 6;
const sizeBig = 60;
const sizeSmall = 45;
const margin = 2;

const state = Array(nbw)
  .fill(null)
  .map(() =>
    Array(nbh)
      .fill(null)
      .map(() => ({})),
  );

for (let y = 0; y < nbh; y++) {
  for (let x = 0; x < nbw; x++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    document.body.append(cell);
    cell.innerHTML = "cell";
  }
}

const bottomMask = document.createElement("div");
bottomMask.classList.add("bottom-mask");
document.body.append(bottomMask);
