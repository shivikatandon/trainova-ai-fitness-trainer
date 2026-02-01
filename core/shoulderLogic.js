/*************************************************
 * SHOULDER PRESS LOGIC – FIXED (NO BICEP MISCOUNT)
 *************************************************/

let repCount = 0;
let stage = "down";
let lastAdvice = "";

/* 🔥 calories config */
const CALORIES_PER_REP = 0.45;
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

/* ========= MAIN ========= */
function handleExercise(landmarks) {
  if (!landmarks) return;

  const shoulder = landmarks[11];
  const elbow = landmarks[13];
  const wrist = landmarks[15];
  const hip = landmarks[23];

  const elbowAngle = angle(shoulder, elbow, wrist);
  const backAngle = angle(shoulder, hip, {
    x: hip.x,
    y: hip.y + 0.3
  });

  /* ===============================
     🔒 CONTEXT CHECK (CRITICAL)
     Wrist MUST be above shoulder
  =============================== */

  const isOverhead = wrist.y < shoulder.y - 0.05;

  if (!isOverhead) {
    stage = "down"; // reset state
    return; // 🚨 STOP shoulder logic here
  }

  /* ========= REP COUNT ========= */

  // Top lockout
  if (elbowAngle < 60 && stage === "down") {
    stage = "up";
    repCount++;

    document.getElementById("main-value").innerText = repCount;

    caloriesBurnt = repCount * CALORIES_PER_REP;
    document.getElementById("calories").innerText =
      caloriesBurnt.toFixed(1);
  }

  // Bottom position
  if (elbowAngle > 150) {
    stage = "down";
  }

  /* ========= POSTURE CHECKS ========= */

  // Back arching
  if (backAngle < 145) {
    showAdvice("Engage core, avoid arching back");
  }

  // Elbow flare
  if (Math.abs(elbow.x - shoulder.x) > 0.18) {
    showAdvice("Keep elbows slightly in");
  }
}

/* ========= ADVICE ========= */
function showAdvice(text) {
  if (text === lastAdvice) return;
  lastAdvice = text;
  document.getElementById("advice-box").innerText = text;
}
