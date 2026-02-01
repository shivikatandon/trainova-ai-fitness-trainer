let video, canvas, ctx;
let pose;
let cameraRunning = false;

function startWorkoutCamera() {
  if (cameraRunning) return;
  cameraRunning = true;

  video = document.getElementById("video");
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");

  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      video.srcObject = stream;
      video.play();
    })
    .catch(err => {
      alert("Camera permission denied");
      console.error(err);
    });

  pose = new Pose({
    locateFile: file =>
      `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
  });

  pose.setOptions({
    modelComplexity: 1,
    smoothLandmarks: true,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5
  });

  pose.onResults(onResults);

  video.onloadedmetadata = () => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    runPose();
  };
}

async function runPose() {
  if (!cameraRunning) return;
  await pose.send({ image: video });
  requestAnimationFrame(runPose);
}

function onResults(results) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!results.poseLandmarks) return;

  drawConnectors(ctx, results.poseLandmarks, POSE_CONNECTIONS, {
    color: "#ff2e2e",
    lineWidth: 4
  });

  drawLandmarks(ctx, results.poseLandmarks, {
    color: "#ffd700",
    lineWidth: 2
  });

  // future hook
  if (typeof handleExercise === "function") {
    handleExercise(results.poseLandmarks);
  }
}

function stopWorkoutCamera() {
  cameraRunning = false;

  if (video && video.srcObject) {
    video.srcObject.getTracks().forEach(track => track.stop());
  }
}
