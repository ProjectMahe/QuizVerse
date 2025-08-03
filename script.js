// QuizVerse: script.js

// Simple question bank by topic
const quizzes = {
  math: [
    { question: "What is 5 + 3?",  options: ["6", "8", "9", "10"], answer: "8"  },
  { question: "What is 7 x 6?",  options: ["42", "48", "40", "36"], answer: "42" },
  { question: "What is 12 - 4?", options: ["6", "8", "10", "9"],  answer: "8"  },
  { question: "What is 9 ÷ 3?",  options: ["2", "3", "4", "5"],  answer: "3"  },
  { question: "What is the square of 5?", options: ["10", "20", "25", "15"], answer: "25" },
  { question: "What is 100 - 45?", options: ["45", "55", "65", "35"], answer: "55" },
  { question: "What is 6 x 4?",  options: ["20", "24", "26", "22"], answer: "24" },
  { question: "What is 15 + 20?", options: ["30", "35", "40", "45"], answer: "35" },
  { question: "What is 81 ÷ 9?",  options: ["8", "9", "7", "6"],  answer: "9"  },
  { question: "What is 11 x 11?", options: ["121", "111", "131", "101"], answer: "121"},
  { question: "What is 20 - 5?",  options: ["10", "15", "25", "30"], answer: "15" },
  { question: "What is 10 x 10?", options: ["100", "110", "90", "120"],answer: "100"},
  { question: "What is 49 ÷ 7?",  options: ["6", "7", "8", "9"],   answer: "7"  },
  { question: "What is 3 + 4?",   options: ["6", "7", "8", "5"],   answer: "7"  },
  { question: "What is 2 x 8?",   options: ["16", "18", "14", "12"],answer: "16" },
  { question: "What is 60 - 25?", options: ["30", "35", "40", "45"], answer: "35" },
  { question: "What is 36 ÷ 6?",  options: ["5", "6", "7", "8"],   answer: "6"  },
  { question: "What is 8 x 8?",   options: ["64", "66", "68", "62"],answer: "64" },
  { question: "What is 45 + 5?",  options: ["50", "55", "60", "65"], answer: "50" },
  { question: "What is 25 + 25?", options: ["50", "60", "55", "45"], answer: "50" }

  ],
  science: [
    { question: "What planet is known as the Red Planet?", options: ["Earth", "Venus", "Mars", "Jupiter"], answer: "Mars" },
    { question: "What gas do plants absorb?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"], answer: "Carbon Dioxide" },
    { question: "What is H2O?", options: ["Salt", "Water", "Oxygen", "Hydrogen"], answer: "Water" }
  ]
};

// === Page: index.html ===
if (window.location.pathname.includes("index.html") || window.location.pathname.endsWith("/")) {
  document.getElementById("startBtn").addEventListener("click", function () {
    const playerName = document.getElementById("playerName").value.trim();
    const topic = document.getElementById("topic").value;

    if (!playerName) {
      alert("Please enter your name.");
      return;
    }

    localStorage.setItem("playerName", playerName);
    localStorage.setItem("selectedTopic", topic);

    window.location.href = "dashboard.html";
  });
}

// === Page: dashboard.html ===
if (window.location.pathname.includes("dashboard.html")) {
  const playerName = localStorage.getItem("playerName") || "Player";
  const topic = localStorage.getItem("selectedTopic") || "math";
  const questions = quizzes[topic];
  let current = 0;
  let score = 0;
  let streak = 0;

  document.getElementById("playerNameDisplay").textContent = playerName;
  const questionEl = document.getElementById("question");
  const optionBtns = document.querySelectorAll(".option-btn");
  const scoreEl = document.getElementById("score");
  const streakEl = document.getElementById("streak");

  function showQuestion() {
    if (current >= questions.length) {
      saveScoreAndGoToLeaderboard();
      return;
    }

    const q = questions[current];
    questionEl.textContent = q.question;
    optionBtns.forEach((btn, index) => {
      btn.textContent = q.options[index];
      btn.className = "option-btn"; // Reset class
      btn.disabled = false;
    });
  }

  optionBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const selected = this.textContent;
      const correct = questions[current].answer;

      if (selected === correct) {
        this.classList.add("correct");
        score += 10;
        streak += 1;
      } else {
        this.classList.add("wrong");
        streak = 0;
        // highlight correct answer
        optionBtns.forEach((b) => {
          if (b.textContent === correct) {
            b.classList.add("correct");
          }
        });
      }

      optionBtns.forEach((b) => (b.disabled = true));

      scoreEl.textContent = score;
      streakEl.textContent = streak;

      setTimeout(() => {
        current++;
        showQuestion();
      }, 1000);
    });
  });

  function saveScoreAndGoToLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    leaderboard.push({ name: playerName, score: score, topic: topic });
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
    window.location.href = "leaderboard.html";
  }

  // Start quiz
  showQuestion();
}

// === Page: leaderboard.html ===
if (window.location.pathname.includes("leaderboard.html")) {
  const leaderboardList = document.getElementById("leaderboardList");
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

  leaderboard
    .sort((a, b) => b.score - a.score)
    .forEach((entry, index) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${index + 1}. ${entry.name} (${entry.topic})</span><span>${entry.score}</span>`;
      leaderboardList.appendChild(li);
    });

  document.getElementById("backBtn").addEventListener("click", () => {
    window.location.href = "index.html";
  });
}
