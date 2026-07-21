/*
  Math Star Quest app engine.
  This file controls navigation, quiz state, scoring, timer, feedback, and
  localStorage high scores. It intentionally uses browser-native JavaScript so
  the app can run from the filesystem with no build step.
*/
(function () {
  "use strict";

  var QUESTION_COUNTS = {
    20: 12,
    25: 15,
    30: 18
  };
  var SCORE_KEY = "math-star-quest-high-scores-v1";
  var TROPHY_KEY = "math-star-quest-trophies-v1";
  var PERFECT_STREAK_KEY = "math-star-quest-perfect-streak-v1";
  var SHELF_CELEBRATION_KEY = "math-star-quest-shelf-celebration-v1";
  var TROPHIES_PER_SHELF = 6;
  var SHELF_COUNT = 4;

  var state = {
    selectedDuration: 20,
    selectedPack: "mixed",
    startedAt: null,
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
    renderQuestChoices();
    bindEvents();
    renderHighScores();
    renderTrophyRoom(false);
    updateDurationButtons();
    updateQuestButtons();
  });

  function cacheElements() {
    els.menuView = document.getElementById("menuView");
    els.quizView = document.getElementById("quizView");
    els.resultsView = document.getElementById("resultsView");
    els.scoreView = document.getElementById("scoreView");
    els.trophyView = document.getElementById("trophyView");
    els.playerName = document.getElementById("playerName");
    els.durationChoices = document.getElementById("durationChoices");
    els.questChoices = document.getElementById("questChoices");
    els.startButton = document.getElementById("startButton");
    els.highScoreButton = document.getElementById("highScoreButton");
    els.trophyButton = document.getElementById("trophyButton");
    els.trophyShelf = document.getElementById("trophyShelf");
    els.emptyTrophies = document.getElementById("emptyTrophies");
    els.shelfFireworks = document.getElementById("shelfFireworks");
    els.trophyHomeButton = document.getElementById("trophyHomeButton");
    els.clearScoresButton = document.getElementById("clearScoresButton");
    els.highScoreList = document.getElementById("highScoreList");
    els.emptyScores = document.getElementById("emptyScores");
    els.scoreHomeButton = document.getElementById("scoreHomeButton");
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
    els.finalTimeSpent = document.getElementById("finalTimeSpent");
    els.finalTopic = document.getElementById("finalTopic");
    els.trophyAlert = document.getElementById("trophyAlert");
    els.trophyAlertMessage = document.getElementById("trophyAlertMessage");
    els.badgeShelf = document.getElementById("badgeShelf");
    els.resultScoreButton = document.getElementById("resultScoreButton");
    els.menuButton = document.getElementById("menuButton");
  }

  function bindEvents() {
    els.durationChoices.addEventListener("click", function (event) {
      var button = event.target.closest("[data-duration]");
      if (!button) return;
      state.selectedDuration = Number(button.dataset.duration);
      updateDurationButtons();
    });

    els.questChoices.addEventListener("click", function (event) {
      var button = event.target.closest("[data-pack]");
      if (!button) return;
      state.selectedPack = button.dataset.pack;
      updateQuestButtons();
    });

    els.startButton.addEventListener("click", startQuiz);
    els.highScoreButton.addEventListener("click", showHighScoreBoard);
    els.trophyButton.addEventListener("click", showTrophyRoom);
    els.clearScoresButton.addEventListener("click", clearHighScores);
    els.scoreHomeButton.addEventListener("click", returnToMenu);
    els.trophyHomeButton.addEventListener("click", returnToMenu);
    els.exitQuizButton.addEventListener("click", returnToMenu);
    els.nextButton.addEventListener("click", goToNextQuestion);
    els.resultScoreButton.addEventListener("click", showHighScoreBoard);
    els.menuButton.addEventListener("click", returnToMenu);
  }

  function startQuiz() {
    var availableQuestions = window.MATH_QUESTIONS.filter(function (question) {
      return question.packs.indexOf(state.selectedPack) >= 0;
    });

    state.questions = shuffle(availableQuestions).slice(0, getQuestionCount());
    state.questionIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.chosenAnswer = null;
    state.secondsRemaining = state.selectedDuration * 60;
    state.startedAt = Date.now();

    showView("quiz");
    renderQuestion();
    startTimer();
  }

  function renderQuestChoices() {
    els.questChoices.innerHTML = "";

    window.MATH_QUESTS.forEach(function (quest) {
      var button = document.createElement("button");
      button.className = "quest-card " + (quest.kind === "catalogue" ? "catalogue-card" : "topic-card");
      button.type = "button";
      button.dataset.pack = quest.id;
      button.innerHTML =
        '<span class="mini-badge">' + escapeHtml(quest.badge) + "</span>" +
        "<strong>" + escapeHtml(quest.label) + "</strong>" +
        "<small>" + escapeHtml(quest.summary) + "</small>";
      els.questChoices.appendChild(button);
    });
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
    var topicLabel = getPackLabel(state.selectedPack);
    var elapsedSeconds = getElapsedSeconds(reason);
    var trophyUnlock = updatePerfectQuizTrophy(reason, accuracy);

    saveHighScore({
      name: name,
      score: state.score,
      accuracy: accuracy,
      duration: state.selectedDuration,
      pack: topicLabel,
      timeSpent: elapsedSeconds,
      date: new Date().toISOString()
    });

    els.resultsTitle.textContent = "Great Work! " + name;
    els.resultsSummary.textContent = getResultTitle(accuracy) + " You completed " + topicLabel + " with " + state.correctCount + " correct answers out of " + state.questions.length + ".";
    els.finalScore.textContent = state.score;
    els.finalTimeSpent.textContent = formatTime(elapsedSeconds);
    els.finalTopic.textContent = topicLabel;
    els.resultsBadge.textContent = accuracy >= 80 ? "A+" : accuracy >= 60 ? "B" : "C";
    els.trophyAlert.hidden = !trophyUnlock.unlocked;
    if (trophyUnlock.unlocked) {
      els.trophyAlertMessage.textContent = trophyUnlock.shelfCompleted
        ? "A bookshelf level is full. Irene earned fireworks in the Trophy Room."
        : "Three perfect timed quizzes in a row. Irene earned a new cartoon trophy.";
    }
    els.badgeShelf.innerHTML = badges.map(function (badge) {
      return '<span class="earned-badge">' + escapeHtml(badge) + "</span>";
    }).join("");

    renderHighScores();
    renderTrophyRoom(false);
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
    els.trophyAlert.hidden = true;
    showView("menu");
    renderHighScores();
    renderTrophyRoom(false);
  }

  function showView(name) {
    els.menuView.classList.toggle("view-active", name === "menu");
    els.quizView.classList.toggle("view-active", name === "quiz");
    els.resultsView.classList.toggle("view-active", name === "results");
    els.scoreView.classList.toggle("view-active", name === "scores");
    els.trophyView.classList.toggle("view-active", name === "trophies");
  }

  function showHighScoreBoard() {
    renderHighScores();
    showView("scores");
  }

  function showTrophyRoom() {
    renderTrophyRoom(true);
    showView("trophies");
    if (!els.shelfFireworks.hidden) createCelebration();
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

  function updateQuestButtons() {
    var buttons = Array.prototype.slice.call(els.questChoices.children);
    buttons.forEach(function (button) {
      button.classList.toggle("active", button.dataset.pack === state.selectedPack);
    });
  }

  function renderTrophyRoom(consumeCelebration) {
    var trophies = getTrophies();
    var showShelfCelebration = localStorage.getItem(SHELF_CELEBRATION_KEY) === "true";
    els.emptyTrophies.hidden = trophies.length > 0;
    els.shelfFireworks.hidden = !showShelfCelebration;
    els.trophyShelf.innerHTML = buildTrophyShelf(trophies);
    if (consumeCelebration && showShelfCelebration) localStorage.removeItem(SHELF_CELEBRATION_KEY);
  }

  function updatePerfectQuizTrophy(reason, accuracy) {
    var streak = Number(localStorage.getItem(PERFECT_STREAK_KEY) || "0");
    var isPerfectTimedQuiz = reason === "completed" && accuracy === 100;
    streak = isPerfectTimedQuiz ? streak + 1 : 0;
    localStorage.setItem(PERFECT_STREAK_KEY, String(streak));

    if (streak < 3) return { unlocked: false, shelfCompleted: false };

    localStorage.setItem(PERFECT_STREAK_KEY, "0");
    var trophyNumber = getTrophies().length + 1;
    var shelfCompleted = trophyNumber % TROPHIES_PER_SHELF === 0;
    var added = addTrophy({
      id: "triple-star-" + trophyNumber + "-" + Date.now(),
      label: "Triple Star Trophy " + trophyNumber,
      variant: ((trophyNumber - 1) % 8) + 1,
      date: new Date().toISOString()
    });
    if (shelfCompleted) localStorage.setItem(SHELF_CELEBRATION_KEY, "true");
    return { unlocked: added, shelfCompleted: shelfCompleted };
  }

  function addTrophy(trophy) {
    var trophies = getTrophies();
    var alreadyEarned = trophies.some(function (item) {
      return item.id === trophy.id;
    });
    if (alreadyEarned) return false;
    trophies.push(trophy);
    localStorage.setItem(TROPHY_KEY, JSON.stringify(trophies));
    return true;
  }

  function getTrophies() {
    try {
      return JSON.parse(localStorage.getItem(TROPHY_KEY)) || [];
    } catch (error) {
      return [];
    }
  }

  function buildTrophyShelf(trophies) {
    var totalSlots = TROPHIES_PER_SHELF * SHELF_COUNT;
    var html = "";
    for (var shelfIndex = 0; shelfIndex < SHELF_COUNT; shelfIndex += 1) {
      html += '<div class="shelf-level">';
      for (var slotIndex = 0; slotIndex < TROPHIES_PER_SHELF; slotIndex += 1) {
        var trophy = trophies[shelfIndex * TROPHIES_PER_SHELF + slotIndex];
        html += trophy ? buildShelfTrophy(trophy) : '<span class="shelf-slot empty-slot"></span>';
      }
      html += "</div>";
    }
    if (trophies.length > totalSlots) {
      html += '<p class="empty-state">Amazing! Irene has more trophies than this bookshelf can show.</p>';
    }
    return html;
  }

  function buildShelfTrophy(trophy) {
    var variant = trophy.variant || 1;
    return (
      '<article class="shelf-slot earned-slot" title="' + escapeHtml(trophy.label) + '">' +
      '<span class="bookshelf-trophy trophy-variant-' + variant + '" aria-hidden="true">' +
      '<span class="trophy-sparkle"></span><span class="shelf-cup"></span>' +
      "</span>" +
      '<span class="shelf-label">' + escapeHtml(trophy.label.replace("Triple Star ", "")) + "</span>" +
      "</article>"
    );
  }

  function getPackLabel(pack) {
    var quest = window.MATH_QUESTS.find(function (item) {
      return item.id === pack;
    });
    return quest ? quest.label : "Rainbow Mix";
  }

  function getQuestionCount() {
    return QUESTION_COUNTS[state.selectedDuration] || QUESTION_COUNTS[20];
  }

  function getElapsedSeconds(reason) {
    if (reason === "time") return state.selectedDuration * 60;
    return Math.max(0, state.selectedDuration * 60 - state.secondsRemaining);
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
