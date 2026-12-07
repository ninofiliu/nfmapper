import "./ocean.css";
import vids from "./vids.json";

const bottomMask = document.createElement("div");
bottomMask.classList.add("bottom-mask");
document.body.append(bottomMask);

const video = document.createElement("video");
document.body.append(video);
video.src = vids[0];
video.autoplay = true;
video.muted = true;
video.loop = true;
