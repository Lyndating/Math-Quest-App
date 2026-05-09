/*
  Math Star Quest app engine.
  This file controls navigation, quiz state, scoring, timer, feedback, and
  localStorage high scores. It intentionally uses browser-native JavaScript so
  the app can run from the filesystem with no build step.
*/
(function () {
  "use strict";

  var TOTAL_QUESTIONS = 12;
  var SCORE_KEY = "math-star-quest-high-scores-v1";

  var state = {
    selectedDuration: 20,
    selectedPack: "mixed",
    questions: [],
    questionIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    chosenAnswer: null,
    secondsRemaining: 20 * 60,
    timerId: null
  };

  var els = {};

  document.addEventListener("DOMContentLoaded", function () {
    cacheElements();
    bindEvents();
    renderHighScores();
    updateDurationButtons();
    updatePackButtons();
  });

  function cacheElements() {
    els.menuView = document.getElementById("menuView");
    els.quizView = document.getElementById("quizView");
    els.resultsView = document.getElementById("resultsView");
    els.playerName = document.getElementById("playerName");
    els.durationChoices = document.getElementById("durationChoices");
    els.packChoices = document.getElementById("packChoices");
    els.startButton = document.getElementById("startButton");
    els.clearScoresButton = document.getElementById("clearScoresButton");
    els.highScoreList = document.getElementById("highScoreList");
    els.emptyScores = document.getElementById("emptyScores");
    els.exitQuizButton = document.getElementById("exitQuizButton");
    els.timerText = document.getElementById("timerText");
    els.currentScore = document.getElementById("currentScore");
    els.progressFill = document.getElementById("progressFill");
    els.questionCounter = document.getElementById("questionCounter");
    els.topicBadge = document.getElementById("topicBadge");
    els.quizTitle = document.getElementById("quizTitle");
    els.answerGrid = document.getElementById("answerGrid");
    els.feedbackBox = document.getElementById("feedbackBox");
    els.nextButton = document.getElementById("nextButton");
    els.resultsTitle = document.getElementById("resultsTitle");
    els.resultsSummary = document.getElementById("resultsSummary");
    els.resultsBadge = document.getElementById("resultsBadge");
    els.finalScore = document.getElementById("finalScore");
    els.finalAccuracy = document.getElementById("finalAccuracy");
    els.finalTime = document.getElementById("finalTime");
    els.badgeShelf = document.getElementById("badgeShelf");
    els.playAgainButton = document.getElementById("playAgainButton");
    els.menuButton = document.getElementById("menuButton");
  }

  function bindEvents() {
    els.durationChoices.addEventListener("click", function (event) {
      var button = event.target.closest("[data-duration]");
      if (!button) return;
      state.selectedDuration = Number(button.dataset.duration);
      updateDurationButtons();
    });

    els.packChoices.addEventListener("click", function (event) {
      var button = event.target.closest("[data-pack]");
      if (!button) return;
      state.selectedPack = button.dataset.pack;
      updatePackButtons();
    });

    els.startButton.addEventListener("click", startQuiz);
    els.clearScoresButton.addEventListener("click", clearHighScores);
    els.exitQuizButton.addEventListener("click", returnToMenu);
    els.nextButton.addEventListener("click", goToNextQuestion);
    els.playAgainButton.addEventListener("click", startQuiz);
    els.menuButton.addEventListener("click", returnToMenu);
  }

  function startQuiz() {
    var availableQuestions = window.MATH_QUESTIONS.filter(function (question) {
      return question.packs.indexOf(state.selectedPack) >= 0;
    });

    state.questions = shuffle(availableQuestions).slice(0, TOTAL_QUESTIONS);
    state.questionIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.chosenAnswer = null;
    state.secondsRemaining = state.selectedDuration * 60;

    showView("quiz");
    renderQuestion();
    startTimer();
  }

  function renderQuestion() {
    var question = state.questions[state.questionIndex];
    state.chosenAnswer = null;

    els.questionCounter.textContent = state.questionIndex + 1 + " / " + state.questions.length;
    els.topicBadge.textContent = question.topic;
    els.quizTitle.textContent = question.question;
    els.currentScore.textContent = state.score;
    els.feedbackBox.className = "feedback-box";
    els.feedbackBox.textContent = "";
    els.nextButton.disabled = true;
    els.progressFill.style.width = (state.questionIndex / state.questions.length) * 100 + "%";

    els.answerGrid.innerHTML = "";
    question.answers.forEach(function (answer, index) {
      var button = document.createElement("button");
      button.className = "answer-button";
      button.type = "button";
      button.dataset.answerIndex = index;
      button.innerHTML = "<span>" + String.fromCharCode(65 + index) + "</span><strong>" + escapeHtml(answer) + "</strong>";
      button.addEventListener("click", selectAnswer);
      els.answerGrid.appendChild(button);
    });
  }

  function selectAnswer(event) {
    if (state.chosenAnswer !== null) return;

    var button = event.currentTarget;
    var answerIndex = Number(button.dataset.answerIndex);
    var question = state.questions[state.questionIndex];
    var isCorrect = answerIndex === question.correct;

    state.chosenAnswer = answerIndex;
    els.nextButton.disabled = false;

    Array.prototype.forEach.call(els.answerGrid.children, function (answerButton, index) {
      answerButton.disabled = true;
      if (index === question.correct) {
        answerButton.classList.add("correct");
      } else if (index === answerIndex) {
        answerButton.classList.add("incorrect");
      }
    });

    if (isCorrect) {
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.correctCount += 1;
      state.score += 100 + Math.min(state.streak * 10, 50);
      els.feedbackBox.className = "feedback-box feedback-good";
      els.feedbackBox.textContent = "Correct! " + question.explanation;
      burstStars(button);
    } else {
      state.streak = 0;
      els.feedbackBox.className = "feedback-box feedback-try";
      els.feedbackBox.textContent = "Good try. " + question.explanation;
    }

    els.currentScore.textContent = state.score;
  }

  function goToNextQuestion() {
    if (state.questionIndex + 1 >= state.questions.length) {
      finishQuiz("completed");
      return;
    }

    state.questionIndex += 1;
    renderQuestion();
  }

  function startTimer() {
    stopTimer();
    renderTimer();
    state.timerId = window.setInterval(function () {
      state.secondsRemaining -= 1;
      renderTimer();
      if (state.secondsRemaining <= 0) {
        finishQuiz("time");
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function renderTimer() {
    els.timerText.textContent = formatTime(Math.max(0, state.secondsRemaining));
  }

  function finishQuiz(reason) {
    stopTimer();
    els.progressFill.style.width = "100%";

    var accuracy = Math.round((state.correctCount / state.questions.length) * 100);
    var name = sanitiseName(els.playerName.value);
    var badges = buildBadges(accuracy, state.bestStreak, reason);

    saveHighScore({
      name: name,
      score: state.score,
      accuracy: accuracy,
      duration: state.selectedDuration,
      pack: getPackLabel(state.selectedPack),
      date: new Date().toISOString()
    });

    els.resultsTitle.textContent = getResultTitle(accuracy);
    els.resultsSummary.textContent = name + " scored " + state.score + " stars with " + state.correctCount + " correct answers out of " + state.questions.length + ".";
    els.finalScore.textContent = state.score;
    els.finalAccuracy.textContent = accuracy + "%";
    els.finalTime.textContent = reason === "time" ? "0:00" : formatTime(state.secondsRemaining);
    els.resultsBadge.textContent = accuracy >= 80 ? "A+" : accuracy >= 60 ? "B" : "C";
    els.badgeShelf.innerHTML = badges.map(function (badge) {
      return '<span class="earned-badge">' + escapeHtml(badge) + "</span>";
    }).join("");

    renderHighScores();
    showView("results");
    createCelebration();
  }

  function buildBadges(accuracy, bestStreak, reason) {
    var badges = [];
    if (accuracy >= 80) badges.push("Bright Brain");
    if (bestStreak >= 4) badges.push("Streak Star");
    if (state.secondsRemaining > state.selectedDuration * 60 * 0.5) badges.push("Speed Spark");
    if (reason === "completed") badges.push("Quest Finisher");
    if (badges.length === 0) badges.push("Brave Learner");
    return badges;
  }

  function getResultTitle(accuracy) {
    if (accuracy >= 90) return "Spectacular math magic!";
    if (accuracy >= 75) return "Amazing star work!";
    if (accuracy >= 55) return "Great quest energy!";
    return "Strong start, keep glowing!";
  }

  function returnToMenu() {
    stopTimer();
    showView("menu");
    renderHighScores();
  }

  function showView(name) {
    els.menuView.classList.toggle("view-active", name === "menu");
    els.quizView.classList.toggle("view-active", name === "quiz");
    els.resultsView.classList.toggle("view-active", name === "results");
  }

  function renderHighScores() {
    var scores = getHighScores();
    els.highScoreList.innerHTML = "";
    els.emptyScores.hidden = scores.length > 0;

    scores.slice(0, 8).forEach(function (item, index) {
      var li = document.createElement("li");
      li.innerHTML =
        '<span class="rank">' + (index + 1) + "</span>" +
        '<span class="score-name">' + escapeHtml(item.name) + "<small>" + escapeHtml(item.pack) + " - " + item.accuracy + "%</small></span>" +
        '<strong>' + item.score + "</strong>";
      els.highScoreList.appendChild(li);
    });
  }

  function saveHighScore(entry) {
    var scores = getHighScores();
    scores.push(entry);
    scores.sort(function (a, b) {
      return b.score - a.score || b.accuracy - a.accuracy;
    });
    localStorage.setItem(SCORE_KEY, JSON.stringify(scores.slice(0, 20)));
  }

  function getHighScores() {
    try {
      return JSON.parse(localStorage.getItem(SCORE_KEY)) || [];
    } catch (error) {
      return [];
    }
  }

  function clearHighScores() {
    localStorage.removeItem(SCORE_KEY);
    renderHighScores();
  }

  function updateDurationButtons() {
    Array.prototype.forEach.call(els.durationChoices.children, function (button) {
      button.classList.toggle("active", Number(button.dataset.duration) === state.selectedDuration);
    });
  }

  function updatePackButtons() {
    Array.prototype.forEach.call(els.packChoices.children, function (button) {
      button.classList.toggle("active", button.dataset.pack === state.selectedPack);
    });
  }

  function getPackLabel(pack) {
    if (pack === "number") return "Number Power";
    if (pack === "space") return "Shape Lab";
    return "Rainbow Mix";
  }

  function sanitiseName(name) {
    var cleanName = String(name || "").replace(/[<>]/g, "").trim();
    return cleanName || "Star Student";
  }

  function shuffle(items) {
    var copy = items.slice();
    for (var index = copy.length - 1; index > 0; index -= 1) {
      var randomIndex = Math.floor(Math.random() * (index + 1));
      var temp = copy[index];
      copy[index] = copy[randomIndex];
      copy[randomIndex] = temp;
    }
    return copy;
  }

  function formatTime(totalSeconds) {
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return minutes + ":" + String(seconds).padStart(2, "0");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Short-lived star bursts give correct answers a celebratory, tactile feel.
  function burstStars(origin) {
    var rect = origin.getBoundingClientRect();
    for (var index = 0; index < 8; index += 1) {
      var star = document.createElement("span");
      star.className = "burst-star";
      star.style.left = rect.left + rect.width / 2 + "px";
      star.style.top = rect.top + rect.height / 2 + "px";
      star.style.setProperty("--x", Math.cos(index) * 90 + "px");
      star.style.setProperty("--y", Math.sin(index) * 80 + "px");
      document.body.appendChild(star);
      window.setTimeout(function (node) {
        node.remove();
      }, 850, star);
    }
  }

  function createCelebration() {
    for (var index = 0; index < 18; index += 1) {
      var sparkle = document.createElement("span");
      sparkle.className = "celebration-dot";
      sparkle.style.left = Math.random() * 100 + "vw";
      sparkle.style.animationDelay = Math.random() * 0.8 + "s";
      sparkle.style.setProperty("--fall", 120 + Math.random() * 180 + "px");
      document.body.appendChild(sparkle);
      window.setTimeout(function (node) {
        node.remove();
      }, 1800, sparkle);
    }
  }
}());
