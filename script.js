document.getElementById("analyzeBtn").addEventListener("click", function() {
  const text = document.getElementById("resumeText").value.toLowerCase();
  const role = document.getElementById("jobRole").value;
  const result = document.getElementById("result");
  const scoreElem = document.getElementById("score");
  const feedbackElem = document.getElementById("feedback");

  if (!text.trim()) {
    alert("Please paste your résumé text first!");
    return;
  }

  const keywords = {
    frontend: ["html", "css", "javascript", "react", "ui", "responsive"],
    data: ["python", "sql", "excel", "data", "analytics", "visualization"],
    pm: ["communication", "leadership", "agile", "scrum", "management"]
  };

  const selectedKeywords = keywords[role];
  let matched = 0;

  selectedKeywords.forEach(word => {
    if (text.includes(word)) matched++;
  });

  const score = Math.round((matched / selectedKeywords.length) * 100);
  scoreElem.innerHTML = `AI Match Score: <strong>${score}%</strong>`;

  if (score > 80) {
    feedbackElem.textContent = "Excellent match! Your résumé aligns well with this role.";
  } else if (score > 50) {
    feedbackElem.textContent = "Good match. Consider adding more relevant skills and keywords.";
  } else {
    feedbackElem.textContent = "Low match. Add role-specific skills to improve your chances.";
  }

  result.classList.remove("hidden");
});
