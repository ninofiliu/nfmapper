import "./whirlpool.css";

const VIDEO_SRC = "/whirlpool/293508100735200609.mp4";
const VIDEO_DURATION = 10; // seconds
const FADE_DURATION = 2; // seconds of overlap between the end of one video and the start of the next

const stage = document.createElement("div");
stage.classList.add("stage");
document.body.append(stage);

const createVideo = () => {
  const video = document.createElement("video");
  video.src = VIDEO_SRC;
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.style.opacity = "0";
  stage.append(video);
  return video;
};

// Two copies of the video take turns: the incoming one fades in on top of the outgoing one
const videos = [createVideo(), createVideo()];
let current = 0;
videos[current].style.opacity = "1";
videos[current].play();

const updateLoop = () => {
  const outgoing = videos[current];
  const incoming = videos[1 - current];

  if (
    outgoing.currentTime >= VIDEO_DURATION - FADE_DURATION &&
    incoming.paused
  ) {
    incoming.currentTime = 0;
    incoming.style.zIndex = "1";
    outgoing.style.zIndex = "0";
    incoming.play();
  }

  if (incoming.paused) return;

  if (incoming.currentTime >= FADE_DURATION) {
    incoming.style.opacity = "1";
    outgoing.style.opacity = "0";
    outgoing.pause();
    outgoing.currentTime = 0;
    current = 1 - current;
  } else {
    incoming.style.opacity = String(incoming.currentTime / FADE_DURATION);
  }
};

// Physical key codes, so the same keys work on QWERTY (WASD/QE) and AZERTY (ZQSD/AE)
const MOVE_SPEED = 100; // px per second
const ZOOM_SPEED = 0.2; // scale factor (log) per second

const STORAGE_KEY = "whirlpool-transform";

const loadTransform = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if ([saved?.x, saved?.y, saved?.scale].every(Number.isFinite)) return saved;
  } catch {
    // ignore corrupted storage and fall back to defaults
  }
  return { x: 0, y: 0, scale: 1 };
};

let { x, y, scale } = loadTransform();
const pressed = new Set<string>();

const render = () => {
  stage.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
};
render();

const save = () =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ x, y, scale }));

addEventListener("keydown", (e) => {
  pressed.add(e.code);
});
addEventListener("keyup", (e) => {
  pressed.delete(e.code);
  save();
});
addEventListener("blur", () => pressed.clear());

let last = performance.now();
const tick = (now: number) => {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;

  updateLoop();

  const dx = Number(pressed.has("KeyD")) - Number(pressed.has("KeyA"));
  const dy = Number(pressed.has("KeyS")) - Number(pressed.has("KeyW"));
  const dz = Number(pressed.has("KeyQ")) - Number(pressed.has("KeyE"));
  if (dx || dy || dz) {
    x += dx * MOVE_SPEED * dt;
    y += dy * MOVE_SPEED * dt;
    scale *= Math.exp(dz * ZOOM_SPEED * dt);
    render();
  }

  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
