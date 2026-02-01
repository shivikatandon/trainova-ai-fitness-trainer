/*************************************************
 * BICEP CURL LOGIC – REPS + POSTURE + CALORIES
 *************************************************/

let frameCount = 0;
let repCount = 0;
let stage = "down"; // up / down
let lastAdvice = "";

/* 🔥 calories config */
const CALORIES_PER_REP = 0.3;
let caloriesBurnt = 0;

/* ========= ANGLE HELPER ========= */
function angle(a, b, c) {
  const ab = { x: a.x - b.x, y: a.y - b.y };
  const cb = { x: c.x - b.x, y: c.y - b.y };

  const dot = ab.x * cb.x + ab.y * cb.y;
  const magAB = Math.hypot(ab.x, ab.y);
  const magCB = Math.hypot(cb.x, cb.y);

  let radians = Math.acos(dot / (magAB * magCB));
  return radians * (180 / Math.PI);
}

/* ========= MAIN ========= */
function handleExercise(landmarks) {
  if (!landmarks) return;
  frameCount++;

  const shoulder = landmarks[11];
  const elbow = landmarks[13];
  const wrist = landmarks[15];
  const hip = landmarks[23];

  const elbowAngle = angle(shoulder, elbow, wrist);
  const torsoAngle = angle(shoulder, hip, {
    x: hip.x,
    y: hip.y + 0.3
  });

  /* ========= REP COUNT ========= */
  if (elbowAngle > 160) {
    stage = "down";
  }

  if (elbowAngle < 50 && stage === "down") {
    stage = "up";
    repCount++;

    // 🔥 update reps
    document.getElementById("main-value").innerText = repCount;

    // 🔥 update calories
    caloriesBurnt = repCount * CALORIES_PER_REP;
    document.getElementById("calories").innerText =
      caloriesBurnt.toFixed(1);
  }

  /* ========= POSTURE CHECKS ========= */

  // Upper arm swing (momentum cheating)
  if (Math.abs(elbow.x - shoulder.x) > 0.12) {
    showAdvice("Keep your upper arm fixed");
  }

  // Back leaning
  if (torsoAngle < 150) {
    showAdvice("Avoid leaning back");
  }
}

/* ========= ADVICE ========= */
function showAdvice(text) {
  if (text === lastAdvice) return;
  lastAdvice = text;
  document.getElementById("advice-box").innerText = text;
}
