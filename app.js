const chronometer = document.getElementById("chronometer");
const btnStartPause = document.getElementById("button-start-pause");
const btnReset = document.getElementById("button-reset");

let [hours, minutes, seconds] = [0, 0, 0];

let timeInterval;
let chronometerState = "paused";

function updateChronometer() {
  seconds++;

  if (seconds / 60 === 1) {
    seconds = 0;
    minutes++;

    if (minutes / 60 === 1) {
      minutes = 0;
      hours++;
    }
  }

  const secondsFormat = Format(seconds);
  const minutesFormat = Format(minutes);
  const hoursFormat = Format(hours);

  chronometer.innerText = `${hoursFormat}:${minutesFormat}:${secondsFormat}`;
}

function Format(unitOfTime) {
  return unitOfTime < 10 ? "0" + unitOfTime : unitOfTime;
}

btnStartPause.addEventListener("click", () => {
  if (chronometerState === "paused") {
    timeInterval = window.setInterval(updateChronometer, 1000);
    btnStartPause.innerHTML = '<i class="bi bi-pause-fill"></i>';
    btnStartPause.classList.remove("start");
    btnStartPause.classList.add("pause");
    chronometerState = "running";
  } else {
    window.clearInterval(timeInterval);
    btnStartPause.innerHTML = '<i class="bi bi-play-fill"></i>';
    btnStartPause.classList.remove("pause");
    btnStartPause.classList.add("start");
    chronometerState = "paused";
  }
});

btnReset.addEventListener("click", () => {
  window.clearInterval(timeInterval);

  hours = 0;
  seconds = 0;
  minutes = 0;

  chronometer.innerText = "00:00:00";
  btnStartPause.innerHTML = '<i class="bi bi-play-fill"></i>';
  btnStartPause.classList.remove("pause");
  btnStartPause.classList.add("start");

  chronometerState = "paused";
});
