/*************************************************
 * REP → VOICE BRIDGE (POLLING VERSION)
 * Reliable across browsers
 *************************************************/

document.addEventListener("DOMContentLoaded", () => {
  const repEl = document.getElementById("main-value");
  const adviceEl = document.getElementById("advice-box");

  if (!repEl || !adviceEl || typeof speak !== "function") {
    console.warn("Voice bridge not initialised");
    return;
  }

  let lastRep = repEl.innerText;

  setInterval(() => {
    const currentRep = repEl.innerText;

    // Rep changed
    if (currentRep !== lastRep) {
      const adviceText = adviceEl.innerText?.trim();

      if (
        adviceText &&
        adviceText !== "" &&
        adviceText !== "AI advice will appear here"
      ) {
        speak(adviceText);
      } else {
        speak("Good rep");
      }

      lastRep = currentRep;
    }
  }, 200); // 5x per second, very light
});
