let bIndex = 0;
let bRevealed = false;

function renderSectionB() {
  const q = sectionBQuestions[bIndex];
  bRevealed = false;
  document.getElementById("bQuestionNumber").textContent = `Question ${bIndex + 1}`;
  document.getElementById("bProgressText").textContent = `Question ${bIndex + 1} of ${sectionBQuestions.length}`;
  const pct = Math.round((bIndex / sectionBQuestions.length) * 100);
  document.getElementById("bPercent").textContent = `${pct}%`;
  document.getElementById("bProgressBar").style.width = `${pct}%`;
  document.getElementById("bQuestion").textContent = q.question;

  document.getElementById("bAnswer").classList.add("hidden");
  document.getElementById("bReveal").classList.remove("hidden");
  document.getElementById("bNext").classList.add("hidden");
  document.getElementById("bAnswerText").textContent = q.answer;
  document.getElementById("bKeyPoints").innerHTML = q.keyPoints.map(point => `<li>${point}</li>`).join("");
}

function revealSectionB() {
  if (bRevealed) return;
  bRevealed = true;
  document.getElementById("bAnswer").classList.remove("hidden");
  document.getElementById("bReveal").classList.add("hidden");
  document.getElementById("bNext").classList.remove("hidden");
}

function nextSectionB() {
  if (bIndex < sectionBQuestions.length - 1) {
    bIndex++;
    renderSectionB();
  } else {
    alert("You have completed Section B. Keep practicing!");
    showPage("homePage");
  }
}
