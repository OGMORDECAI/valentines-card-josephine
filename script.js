(function () {
  const yesButton = document.getElementById("yesButton");
  const answerNote = document.getElementById("answerNote");
  const heartLayer = document.getElementById("heartLayer");

  function revealAnswerNote() {
    if (answerNote && !answerNote.classList.contains("visible")) {
      answerNote.classList.add("visible");
    }
  }

  function spawnHearts() {
    if (!heartLayer) return;

    const count = 18;
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "heart-particle";
      span.textContent = "❤";

      const left = Math.random() * 100; // vw
      const delay = Math.random() * 0.6;
      const size = 18 + Math.random() * 12;

      span.style.left = left + "vw";
      span.style.bottom = "-10px";
      span.style.fontSize = size + "px";
      span.style.animationDelay = delay + "s";

      heartLayer.appendChild(span);

      setTimeout(() => {
        span.remove();
      }, 4500);
    }
  }

  if (yesButton) {
    yesButton.addEventListener("click", () => {
      revealAnswerNote();
      spawnHearts();
    });
  }
})();
