/*************************************************
 * PLANK LOGIC – TIMER + POSTURE + CALORIES
 *************************************************/

let plankSeconds = 0;
let postureGood = false;
let timer = null;
let lastAdvice = "";

/* 🔥 calories config */
const CALORIES_PER_SECOND = 0.07; // approx plank burn
let caloriesBurnt = 0;

/* ========= ANGLE ========= */
function angle(a, b, c) {
  const ab = { x: a.x - b.x, y: a.y - b.y };
  const cb = { x: c.x - b.x, y: c.y - b.y };
  const dot = ab.x * cb.x + ab.y * cb.y;
  const magAB = Math.hypot(ab.x, ab.y);
  const magCB = Math.hypot(cb.x, cb.y);
  return Math.acos(dot / (magAB * magCB)) * (180 / Math.PI);
}

/* ========= TIMER CONTROL ========= */
function startPlankTimer() {
  if (timer) return;

  timer = setInterval(() => {
    if (!postureGood) return;

    plankSeconds++;
    document.getElementById("main-value").innerText = plankSeconds;

    caloriesBurnt = plankSeconds * CALORIES_PER_SECOND;
    document.getElementById("calories").innerText =
      caloriesBurnt.toFixed(1);
  }, 1000);
}

function stopPlankTimer() {
  clearInterval(timer);
  timer = null;
}

/* ========= MAIN ========= */
function handleExercise(landmarks) {
  if (!landmarks) return;

  const shoulder = landmarks[11];
  const elbow = landmarks[13];
  const hip = landmarks[23];
  const ankle = landmarks[27];

  const bodyAngle = angle(shoulder, hip, ankle);

  postureGood = true;

  // Hip sag
  if (bodyAngle < 160) {
    postureGood = false;
    showAdvice("Lift your hips slightly");
  }

  // Pike hips
  if (bodyAngle > 190) {
    postureGood = false;
    showAdvice("Lower your hips a bit");
  }

  // Shoulder alignment
  if (Math.abs(shoulder.x - elbow.x) > 0.08) {
    postureGood = false;
    showAdvice("Stack shoulders over elbows");
  }

  if (postureGood) {
    showAdvice("Hold steady 💪");
    startPlankTimer();
  }
}

/* ========= RESET ON END ========= */
document.getElementById("end-btn")?.addEventListener("click", () => {
  stopPlankTimer();
});

/* ========= ADVICE ========= */
function showAdvice(text) {
  if (text === lastAdvice) return;
  lastAdvice = text;
  document.getElementById("advice-box").innerText = text;
}
