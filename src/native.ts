import "./native.css";
import vids from "./vids.json";

const weightedRandom = <T extends string>(weights: Record<T, number>) => {
  const entries = Object.entries(weights) as [T, number][];
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = Math.random() * total;
  for (const [key, weight] of entries) {
    roll -= weight;
    if (roll < 0) return key;
  }
  return entries[entries.length - 1][0];
};

const randomPick = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const searchParams = new URLSearchParams(window.location.search);
const nbw = Number(searchParams.get("nbw")) || 9;
const nbh = Number(searchParams.get("nbh")) || 6;
const bpm = Number(searchParams.get("bpm")) || 120;
document.documentElement.style.setProperty("--nbw", String(nbw));
document.documentElement.style.setProperty("--nbh", String(nbh));

const bottomMask = document.createElement("div");
bottomMask.classList.add("bottom-mask");
document.body.append(bottomMask);

const state = Array(nbw)
  .fill(null)
  .map(() =>
    Array(nbh)
      .fill(null)
      .map(() => {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        document.body.append(cell);
        const video = document.createElement("video");
        cell.append(video);

        video.muted = true;
        video.loop = true;
        video.autoplay = true;

        return {
          cell,
          video,
          kind: "black" as "black" | "white" | "teal" | "video",
          strobing: false,
        };
      }),
  );

const alwaysBlack = [{ x: 0, y: 0 }];
const waveVids = vids.filter((str) => str.startsWith("/waves"));
console.log({ waveVids });

const updateCell = (e: (typeof state)[number][number]) => {
  const newKind = weightedRandom({
    black: 10,
    white: 1,
    teal: 0,
    video: 3,
  });
  if (newKind !== e.kind) {
    switch (newKind) {
      case "black":
        e.cell.style.background = "black";
        e.video.src = "";
        break;
      case "white":
        e.cell.style.background = "white";
        e.video.src = "";
        break;
      case "teal":
        e.cell.style.background = "var(--teal)";
        e.video.src = "";
        break;
      case "video":
        e.video.src = randomPick(waveVids);
        break;
    }
    e.kind = newKind;
  }
};

state.forEach((col) =>
  col.forEach((e) => {
    updateCell(e);
  }),
);
setInterval(
  () => {
    document.body.style.filter = document.body.style.filter ? "" : "invert(1)";
    state.forEach((col, x) =>
      col.forEach((e, y) => {
        if (alwaysBlack.find((item) => item.x === x && item.y === y)) return;

        if (Math.random() < 0.2) {
          updateCell(e);
        }

        if (e.strobing) {
          if (Math.random() < 0.5) {
            e.strobing = false;
            e.cell.classList.remove("strobing");
          }
        } else {
          if (Math.random() < 0.1) {
            e.strobing = true;
            e.cell.classList.add("strobing");
          }
        }
      }),
    );
  },
  (1000 * 60) / bpm,
);
