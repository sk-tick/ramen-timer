const timeDisplay = document.getElementById("time");
const statusDisplay = document.getElementById("status");
const startButton = document.getElementById("start");
const startIcon = document.getElementById("start-icon");
const startLabel = document.getElementById("start-label");
const resetButton = document.getElementById("reset");
const presetButtons = document.querySelectorAll(".preset");

let selectedSeconds = 240;
let remainingSeconds = selectedSeconds;
let intervalId = null;
let endTime = null;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function render() {
  timeDisplay.textContent = formatTime(remainingSeconds);
  document.title = intervalId
    ? `${formatTime(remainingSeconds)} - ラーメンタイマー`
    : "ラーメンタイマー";
}

function stopTimer() {
  window.clearInterval(intervalId);
  intervalId = null;
  endTime = null;
  startButton.classList.remove("running");
  startIcon.textContent = "▶";
  startLabel.textContent = "スタート";
}

function finishTimer() {
  stopTimer();
  remainingSeconds = 0;
  statusDisplay.textContent = "できあがり！麺を引き上げてください";
  render();

  if ("vibrate" in navigator) {
    navigator.vibrate([250, 100, 250]);
  }
}

function tick() {
  const nextRemaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  if (nextRemaining !== remainingSeconds) {
    remainingSeconds = nextRemaining;
    render();
  }

  if (remainingSeconds <= 0) {
    finishTimer();
  }
}

function startTimer() {
  if (intervalId) {
    stopTimer();
    statusDisplay.textContent = "一時停止しました";
    return;
  }

  if (remainingSeconds <= 0) {
    remainingSeconds = selectedSeconds;
  }

  endTime = Date.now() + remainingSeconds * 1000;
  intervalId = window.setInterval(tick, 250);
  startButton.classList.add("running");
  startIcon.textContent = "Ⅱ";
  startLabel.textContent = "一時停止";
  statusDisplay.textContent = "茹で中...";
  render();
}

presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (intervalId) {
      stopTimer();
    }

    presetButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedSeconds = Number(button.dataset.seconds);
    remainingSeconds = selectedSeconds;
    statusDisplay.textContent = "麺をお湯に入れたらスタート";
    render();
  });
});

startButton.addEventListener("click", startTimer);

resetButton.addEventListener("click", () => {
  stopTimer();
  remainingSeconds = selectedSeconds;
  statusDisplay.textContent = "麺をお湯に入れたらスタート";
  render();
});

render();
