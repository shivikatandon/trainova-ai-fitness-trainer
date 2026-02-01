document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const endBtn = document.getElementById("end-btn");

  startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    endBtn.style.display = "block";
    startWorkoutCamera();
  });

  endBtn.addEventListener("click", () => {
    endBtn.style.display = "none";
    startBtn.style.display = "block";
    stopWorkoutCamera();
  });
});
