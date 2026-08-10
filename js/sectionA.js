let aIndex = 0;
let aScore = 0;
let aSubmitted = false;
let aHistory = [];

function renderSectionA() {
  const q = sectionAQuestions[aIndex];
  aSubmitted = false;
  document.getElementById("aQuestionNumber").textContent = `Question ${aIndex + 1}`;
  document.getElementById("aProgressText").textContent = `Question ${aIndex + 1} of ${sectionAQuestions.length}`;
  const pct = Math.round((aIndex / sectionAQuestions.length) * 100);
  document.getElementById("aPercent").textContent = `${pct}%`;
  document.getElementById("aProgressBar").style.width = `${pct}%`;
  document.getElementById("aQuestion").textContent = q.question;
  document.getElementById("aScore").textContent = `Score: ${aScore}`;

  const options = document.getElementById("aOptions");
  options.innerHTML = q.options.map((option, i) => `
    <label class="option">
      <input type="radio" name="answer" value="${i}">
      <span><strong>${String.fromCharCode(65 + i)}.</strong> ${option}</span>
    </label>
  `).join("");

  document.getElementById("aFeedback").className = "feedback hidden";
  document.getElementById("aSubmit").classList.remove("hidden");
  document.getElementById("aNext").classList.add("hidden");
}

function submitSectionA() {
  if (aSubmitted) return;
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) {
    alert("Please select an answer before submitting.");
    return;
  }

  const selectedIndex = Number(selected.value);
  const q = sectionAQuestions[aIndex];
  const correct = selectedIndex === q.answer;
  aSubmitted = true;

  if (correct) aScore++;
  aHistory.push({ selected: selectedIndex, correct, answer: q.answer });

  document.querySelectorAll('input[name="answer"]').forEach(input => input.disabled = true);

  const feedback = document.getElementById("aFeedback");
  feedback.className = `feedback ${correct ? "correct" : "wrong"}`;
  document.getElementById("aResultTitle").textContent = correct ? "✓ Correct!" : "✗ Incorrect";
  document.getElementById("aCorrectAnswer").textContent = `${String.fromCharCode(65 + q.answer)}. ${q.options[q.answer]}`;
  document.getElementById("aExplanation").textContent = q.explanation;

  document.getElementById("aSubmit").classList.add("hidden");
  document.getElementById("aNext").classList.remove("hidden");
  document.getElementById("aScore").textContent = `Score: ${aScore}`;
}

function nextSectionA() {
  if (aIndex < sectionAQuestions.length - 1) {
    aIndex++;
    renderSectionA();
  } else {
    showResults();
  }
}

function showResults() {
  showPage("resultPage");
  const total = sectionAQuestions.length;
  const wrong = total - aScore;
  const percentage = Math.round((aScore / total) * 100);
  document.getElementById("finalScore").textContent = `${aScore} / ${total}`;
  document.getElementById("finalPercentage").textContent = `${percentage}%`;
  document.getElementById("finalCorrect").textContent = aScore;
  document.getElementById("finalWrong").textContent = wrong;
  document.getElementById("finalTotal").textContent = total;
}

function reviewAnswers() {
  showPage("reviewPage");
  const list = document.getElementById("reviewList");
  list.innerHTML = sectionAQuestions.map((q, i) => {
    const h = aHistory[i];
    if (!h) return "";
    const selected = `${String.fromCharCode(65 + h.selected)}. ${q.options[h.selected]}`;
    const answer = `${String.fromCharCode(65 + q.answer)}. ${q.options[q.answer]}`;
    return `
      <article class="review-item ${h.correct ? "correct" : "wrong"}">
        <div class="question-number">Question ${i + 1}</div>
        <h3>${q.question}</h3>
        <p class="review-status">${h.correct ? "✓ Correct" : "✗ Wrong"}</p>
        <p><strong>Your answer:</strong> ${selected}</p>
        <p><strong>Correct answer:</strong> ${answer}</p>
        <p><strong>Explanation:</strong> ${q.explanation}</p>
      </article>
    `;
  }).join("");
}
