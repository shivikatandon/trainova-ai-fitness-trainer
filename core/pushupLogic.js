/*************************************************
 * PUSH-UP LOGIC – REPS + POSTURE
 *************************************************/

let repCount = 0;
let stage = "up"; // up / down
let lastAdvice = "";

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
  const ankle = landmarks[27];

  const elbowAngle = angle(shoulder, elbow, wrist);

  /* ========= REP COUNT ========= */
  if (elbowAngle > 160) stage = "up";

  if (elbowAngle < 90 && stage === "up") {
    stage = "down";
    repCount++;
    document.getElementById("main-value").innerText = repCount;
  }

  /* ========= POSTURE ========= */

  // Hip sag
  if (hip.y > shoulder.y + 0.07) {
    showAdvice("Keep your hips up");
  }

  // Pike hips
  if (hip.y < shoulder.y - 0.07) {
    showAdvice("Lower your hips");
  }
}

/* ========= ADVICE ========= */
function showAdvice(text) {
  if (text === lastAdvice) return;
  lastAdvice = text;
  document.getElementById("advice-box").innerText = text;
}
