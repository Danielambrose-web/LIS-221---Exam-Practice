const pages = ["homePage", "sectionAPage", "sectionBPage", "resultPage", "reviewPage"];

function showPage(pageId) {
  pages.forEach(id => document.getElementById(id).classList.toggle("hidden", id !== pageId));
  document.getElementById("homeBtn").classList.toggle("hidden", pageId === "homePage");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetSectionA() {
  aIndex = 0;
  aScore = 0;
  aHistory = [];
  renderSectionA();
  showPage("sectionAPage");
}

function startSectionB() {
  bIndex = 0;
  renderSectionB();
  showPage("sectionBPage");
}

document.getElementById("startA").addEventListener("click", resetSectionA);
document.getElementById("startB").addEventListener("click", startSectionB);
document.getElementById("aSubmit").addEventListener("click", submitSectionA);
document.getElementById("aNext").addEventListener("click", nextSectionA);
document.getElementById("bReveal").addEventListener("click", revealSectionB);
document.getElementById("bNext").addEventListener("click", nextSectionB);
document.getElementById("restartBtn").addEventListener("click", resetSectionA);
document.getElementById("reviewBtn").addEventListener("click", reviewAnswers);
document.getElementById("reviewHomeBtn").addEventListener("click", () => showPage("homePage"));
document.getElementById("homeBtn").addEventListener("click", () => showPage("homePage"));
