fetch("data.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("studentName").innerText = data.studentName;
    document.getElementById("overallScore").innerText = data.overallScore;

    document.getElementById("pronunciation").innerText = data.scores.pronunciation;
    document.getElementById("fluency").innerText = data.scores.fluency;
    document.getElementById("vocabulary").innerText = data.scores.vocabulary;
    document.getElementById("grammar").innerText = data.scores.grammar;

    document.getElementById("feedbackText").innerText =
      generateFeedback(data.overallScore);

    loadChart(data.scores);
  });

function generateFeedback(score) {
  if (score >= 8) {
    return "Excellent performance with strong control over speaking skills.";
  } else if (score >= 6) {
    return "Good performance with minor inaccuracies and room for improvement.";
  } else {
    return "Needs improvement in core speaking areas.";
  }
}

function loadChart(scores) {
  const ctx = document.getElementById("scoreChart");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Pronunciation", "Fluency", "Vocabulary", "Grammar"],
      datasets: [{
        label: "Scores",
        data: [
          scores.pronunciation,
          scores.fluency,
          scores.vocabulary,
          scores.grammar
        ],
        backgroundColor: "#4caf50"
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max: 9
        }
      }
    }
  });
}
