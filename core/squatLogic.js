/*************************************************
 * SQUAT LOGIC – REPS + POSTURE + CALORIES
 *************************************************/

let repCount = 0;
let stage = "up"; // up / down
let lastAdvice = "";

/* 🔥 calories config */
const CALORIES_PER_REP = 0.5;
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

  // LEFT SIDE (primary)
  const hip = landmarks[23];
  const knee = landmarks[25];
  const ankle = landmarks[27];
  const shoulder = landmarks[11];

  const kneeAngle = angle(hip, knee, ankle);
  const backAngle = angle(shoulder, hip, {
    x: hip.x,
    y: hip.y + 0.3
  });

  /* ========= REP COUNT ========= */

  // Standing
  if (kneeAngle > 165) {
    stage = "up";
  }

  // Bottom of squat
  if (kneeAngle < 100 && stage === "up") {
    stage = "down";
    repCount++;

    document.getElementById("main-value").innerText = repCount;

    caloriesBurnt = repCount * CALORIES_PER_REP;
    document.getElementById("calories").innerText =
      caloriesBurnt.toFixed(1);
  }

  /* ========= POSTURE ANALYSIS ========= */

  // 1️⃣ Shallow squat
  if (kneeAngle > 120 && stage === "down") {
    showAdvice("Go lower for full depth");
  }

  // 2️⃣ Knee caving inward
  if (Math.abs(knee.x - ankle.x) > 0.12) {
    showAdvice("Keep knees aligned with toes");
  }

  // 3️⃣ Back rounding / leaning forward
  if (backAngle < 150) {
    showAdvice("Keep your chest up");
  }
}

/* ========= ADVICE ========= */
function showAdvice(text) {
  if (text === lastAdvice) return;
  lastAdvice = text;
  document.getElementById("advice-box").innerText = text;
}
