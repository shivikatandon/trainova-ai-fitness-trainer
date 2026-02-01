/*************************************************
 * LUNGE LOGIC – REPS + POSTURE + CALORIES
 *************************************************/

let repCount = 0;
let stage = "up"; // up / down
let lastAdvice = "";

/* 🔥 calories config */
const CALORIES_PER_REP = 0.6;
let caloriesBurnt = 0;

/* ========= ANGLE HELPER ========= */
function angle(a, b, c) {
  const ab = { x: a.x - b.x, y: a.y - b.y };
  const cb = { x: c.x - b.x, y: c.y - b.y };
  const dot = ab.x * cb.x + ab.y * cb.y;
  const magAB = Math.hypot(ab.x, ab.y);
  const magCB = Math.hypot(cb.x, cb.y);
  return Math.acos(dot / (magAB * magCB)) * (180 / Math.PI);
}

/* ========= MAIN ========= */
function handleExercise(landmarks) {
  if (!landmarks) return;

  // FRONT LEG (assume left for now)
  const hip = landmarks[23];
  const knee = landmarks[25];
  const ankle = landmarks[27];
  const shoulder = landmarks[11];

  const kneeAngle = angle(hip, knee, ankle);
  const torsoAngle = angle(shoulder, hip, {
    x: hip.x,
    y: hip.y + 0.3
  });

  /* ========= REP COUNT ========= */

  // Standing position
  if (kneeAngle > 160) {
    stage = "up";
  }

  // Bottom of lunge
  if (kneeAngle < 95 && stage === "up") {
    stage = "down";
    repCount++;

    document.getElementById("main-value").innerText = repCount;

    caloriesBurnt = repCount * CALORIES_PER_REP;
    document.getElementById("calories").innerText =
      caloriesBurnt.toFixed(1);
  }

  /* ========= POSTURE CHECKS ========= */

  // 1️⃣ Knee collapsing inward
  if (Math.abs(knee.x - ankle.x) > 0.12) {
    showAdvice("Keep your front knee aligned");
  }

  // 2️⃣ Shallow lunge
  if (kneeAngle > 115 && stage === "down") {
    showAdvice("Go lower into the lunge");
  }

  // 3️⃣ Torso leaning forward
  if (torsoAngle < 150) {
    showAdvice("Keep your torso upright");
  }
}

/* ========= ADVICE ========= */
function showAdvice(text) {
  if (text === lastAdvice) return;
  lastAdvice = text;
  document.getElementById("advice-box").innerText = text;
}
