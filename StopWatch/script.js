let timerInterval = null;
let elapsedTime = 0; // in milliseconds
let isRunning = false;

const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStop');
const resetBtn = document.getElementById('reset');

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const hh = hours.toString().padStart(2, '0');
  const mm = minutes.toString().padStart(2, '0');
  const ss = seconds.toString().padStart(2, '0');

  return `${hh}:${mm}:${ss}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

startStopBtn.addEventListener('click', () => {
  if (!isRunning) {
    // Start the stopwatch
    isRunning = true;
    startStopBtn.textContent = 'Stop';
    timerInterval = setInterval(() => {
      elapsedTime += 1000;
      updateDisplay();
    }, 1000);
  } else {
    // Stop the stopwatch
    isRunning = false;
    startStopBtn.textContent = 'Start';
    clearInterval(timerInterval);
  }
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  isRunning = false;
  startStopBtn.textContent = 'Start';
  elapsedTime = 0;
  updateDisplay();
});

// Initialize display
updateDisplay();
