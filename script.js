const loadText = document.querySelector(".loading-text");
const bg = document.querySelector(".bg");
const loader = document.getElementById("loader");
const content = document.getElementById("content");

const DURATION = 3000;
let startTime = null;

function scale(num, inMin, inMax, outMin, outMax) {
  return ((num - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

function animate(timestamp) {
  if (!startTime) startTime = timestamp;

  const elapsed = timestamp - startTime;
  const progress = Math.min(elapsed / DURATION, 1);
  const percent = Math.floor(progress * 100);

  loadText.textContent = `${percent}%`;
  loadText.style.opacity = scale(percent, 0, 100, 1, 0);
  bg.style.filter = `blur(${scale(percent, 0, 100, 30, 0)}px)`;

  if (progress < 1) {
    requestAnimationFrame(animate);
  } else {
    finishLoading();
  }
}

function finishLoading() {
  loader.style.opacity = "0";
  loader.style.pointerEvents = "none";

  setTimeout(() => {
    loader.remove();
    content.hidden = false;
    document.body.style.overflow = "auto";
  }, 600);
}

requestAnimationFrame(animate);
