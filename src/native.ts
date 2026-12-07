import "./native.css";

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

const nbw = 9;
const nbh = 6;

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

const plan1a = () => {
  state.forEach((col, x) =>
    col.forEach((e, y) => {
      if (alwaysBlack.find((item) => item.x === x && item.y === y)) return;

      if (Math.random() < 0.001) {
        const newKind = weightedRandom({
          black: 10,
          white: 2,
          teal: 0,
          video: 1,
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
              e.video.src = "/vids/14199827_360_640_30fps.mp4";
              e.video.playbackRate = 0.25;
              break;
          }
          e.kind = newKind;
        }
      }

      if (e.strobing) {
        if (Math.random() < 0.05) {
          e.strobing = false;
          e.cell.classList.remove("strobing");
        }
      } else {
        if (Math.random() < 0.01) {
          e.strobing = true;
          e.cell.classList.add("strobing");
        }
      }
    }),
  );
  requestAnimationFrame(plan1a);
};
plan1a();
