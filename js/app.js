/**
 * Core Application & Exam Engine for CCNA Exam Platform
 * Handles Exam State, Shuffling, Per-Question 60s Timers, Auto-Save,
 * Rendering, Results Analysis, and Report Export.
 */

window.ExamApp = (function () {
  let currentUser = null; // { name, studentId, sessionId, startTime }
  let questions = []; // Processed questions list with shuffled options
  let currentQuestionIndex = 0;
  let userAnswers = {}; // { questionId: selectedOptionIndex }
  let flaggedQuestions = {}; // { questionId: boolean }
  let questionTimes = {}; // { questionId: timeSpentSeconds }

  let perQuestionTimer = null;
  let questionTimeRemaining = 60; // 60 seconds per question
  let totalExamTimeCounter = 0;
  let examClockInterval = null;
  let autoSaveInterval = null;

  let isExamSubmitted = false;
  let currentSessionData = null;

  // Generate unique UUID v4 for Session ID
  function generateSessionId() {
    return 'ccna-sess-' + 'xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  // Shuffle options array while maintaining original correct answer reference
  function prepareQuestions(rawQuestions) {
    return rawQuestions.map((q) => {
      const originalOptions = [...q.options];
      const correctText = originalOptions[q.answerIndex];

      // Shuffle options copy
      const shuffledOptions = [...originalOptions];
      for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
      }

      const newCorrectIndex = shuffledOptions.indexOf(correctText);

      return {
        id: q.id,
        topic: q.topic,
        question: q.question,
        options: shuffledOptions,
        answerIndex: newCorrectIndex,
        explanation: q.explanation
      };
    });
  }

  // Start a new exam session
  function startExam(name, studentId) {
    if (!name || !studentId) {
      alert("Please enter both Full Name and Student ID.");
      return;
    }

    currentUser = {
      name: name.trim(),
      studentId: studentId.trim(),
      sessionId: generateSessionId(),
      startTime: new Date().toISOString()
    };

    questions = prepareQuestions(window.EXAM_QUESTIONS || []);
    currentQuestionIndex = 0;
    userAnswers = {};
    flaggedQuestions = {};
    questionTimes = {};
    isExamSubmitted = false;
    totalExamTimeCounter = 0;

    // Activate Security Proctoring Engine
    window.ExamSecurity.startExamSecurity();

    // Start Global Clock and 5s Auto-Save
    examClockInterval = setInterval(() => {
      totalExamTimeCounter++;
    }, 1000);

    autoSaveInterval = setInterval(autoSaveProgress, 5000);

    // Switch UI Views
    document.getElementById("view-login").classList.remove("active");
    document.getElementById("view-results").classList.remove("active");
    document.getElementById("view-instructor").classList.remove("active");
    document.getElementById("view-exam").classList.add("active");

    // Populate user info header
    document.getElementById("hdr-user-name").textContent = currentUser.name;
    document.getElementById("hdr-student-id").textContent = currentUser.studentId;
    document.getElementById("hdr-session-id").textContent = currentUser.sessionId.slice(0, 13) + "...";

    renderQuestionNavigator();
    loadQuestion(0);
  }

  // Load a specific question by index
  function loadQuestion(index) {
    if (index < 0 || index >= questions.length) return;

    // Save duration spent on previous question if applicable
    if (questions[currentQuestionIndex]) {
      const qId = questions[currentQuestionIndex].id;
      questionTimes[qId] = (questionTimes[qId] || 0) + (60 - questionTimeRemaining);
    }

    currentQuestionIndex = index;
    const q = questions[currentQuestionIndex];

    // Reset and start 60s per-question timer
    resetPerQuestionTimer();

    // Update Header Text & Progress
    document.getElementById("lbl-question-number").textContent = `Question ${index + 1} of ${questions.length}`;
    document.getElementById("lbl-topic-tag").textContent = q.topic;

    const progressPct = (((index + 1) / questions.length) * 100).toFixed(1);
    document.getElementById("exam-progress-bar").style.width = `${progressPct}%`;
    document.getElementById("lbl-progress-pct").textContent = `${progressPct}% Completed`;

    // Render Question Text & Options
    document.getElementById("q-text").innerHTML = escapeHTML(q.question);

    const optionsContainer = document.getElementById("q-options-list");
    optionsContainer.innerHTML = "";

    const labels = ["A", "B", "C", "D"];
    q.options.forEach((optText, optIdx) => {
      const isSelected = userAnswers[q.id] === optIdx;
      const optionCard = document.createElement("div");
      optionCard.className = `option-card ${isSelected ? "selected" : ""}`;
      optionCard.setAttribute("role", "radio");
      optionCard.setAttribute("aria-checked", isSelected ? "true" : "false");
      optionCard.setAttribute("tabindex", "0");

      optionCard.innerHTML = `
        <div class="option-prefix">${labels[optIdx]}</div>
        <div class="option-text">${escapeHTML(optText)}</div>
        <input type="radio" name="question_option" value="${optIdx}" ${isSelected ? "checked" : ""} class="option-radio">
      `;

      optionCard.addEventListener("click", () => selectOption(q.id, optIdx));
      optionCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectOption(q.id, optIdx);
        }
      });

      optionsContainer.appendChild(optionCard);
    });

    // Update Flag button state
    const isFlagged = !!flaggedQuestions[q.id];
    const btnFlag = document.getElementById("btn-flag-question");
    if (isFlagged) {
      btnFlag.classList.add("flagged");
      btnFlag.innerHTML = `🚩 Flagged for Review`;
    } else {
      btnFlag.classList.remove("flagged");
      btnFlag.innerHTML = `🏳️ Flag for Review`;
    }

    // Update Prev / Next / Submit buttons
    document.getElementById("btn-prev-q").disabled = currentQuestionIndex === 0;
    const btnNext = document.getElementById("btn-next-q");
    if (currentQuestionIndex === questions.length - 1) {
      btnNext.innerHTML = `Submit Exam 🏁`;
      btnNext.className = "btn btn-success";
    } else {
      btnNext.innerHTML = `Next Question ➔`;
      btnNext.className = "btn btn-primary";
    }

    updateQuestionNavigatorItem(index);
  }

  // Select an option
  function selectOption(questionId, optionIndex) {
    if (isExamSubmitted) return;
    userAnswers[questionId] = optionIndex;

    // Re-render option cards selection
    const cards = document.querySelectorAll(".option-card");
    cards.forEach((card, idx) => {
      if (idx === optionIndex) {
        card.classList.add("selected");
        card.setAttribute("aria-checked", "true");
        const radio = card.querySelector(".option-radio");
        if (radio) radio.checked = true;
      } else {
        card.classList.remove("selected");
        card.setAttribute("aria-checked", "false");
        const radio = card.querySelector(".option-radio");
        if (radio) radio.checked = false;
      }
    });

    updateQuestionNavigatorItem(currentQuestionIndex);
    autoSaveProgress();
  }

  // Toggle flag on current question
  function toggleFlagCurrentQuestion() {
    const qId = questions[currentQuestionIndex].id;
    flaggedQuestions[qId] = !flaggedQuestions[qId];

    loadQuestion(currentQuestionIndex);
    renderQuestionNavigator();
  }

  // Per-Question 60-Second Timer
  function resetPerQuestionTimer() {
    if (perQuestionTimer) clearInterval(perQuestionTimer);

    questionTimeRemaining = 60;
    updateTimerUI();

    perQuestionTimer = setInterval(() => {
      if (isExamSubmitted) {
        clearInterval(perQuestionTimer);
        return;
      }

      questionTimeRemaining--;
      updateTimerUI();

      if (questionTimeRemaining <= 0) {
        clearInterval(perQuestionTimer);
        handleTimerExpiration();
      }
    }, 1000);
  }

  function updateTimerUI() {
    const timerElem = document.getElementById("q-timer-display");
    const timerBadge = document.getElementById("q-timer-badge");

    if (timerElem) timerElem.textContent = `${questionTimeRemaining}s`;

    if (questionTimeRemaining <= 10) {
      timerBadge.classList.add("warning-pulse");
    } else {
      timerBadge.classList.remove("warning-pulse");
    }
  }

  function handleTimerExpiration() {
    window.ExamSecurity.logEvent("QUESTION_TIMER_EXPIRED", "info", `Timer expired on Question ${currentQuestionIndex + 1}`);

    if (currentQuestionIndex < questions.length - 1) {
      loadQuestion(currentQuestionIndex + 1);
    } else {
      autoSubmitExam("Completed final question timer");
    }
  }

  // Auto-Save active state every 5s
  function autoSaveProgress() {
    if (!currentUser || isExamSubmitted) return;

    const progress = {
      currentUser,
      currentQuestionIndex,
      userAnswers,
      flaggedQuestions,
      questionTimes,
      totalExamTimeCounter,
      lastSaved: new Date().toISOString()
    };

    window.ExamStorage.saveActiveProgress(progress);
  }

  // Render Navigator Grid (Questions 1 to 140)
  function renderQuestionNavigator() {
    const navContainer = document.getElementById("q-nav-grid");
    navContainer.innerHTML = "";

    questions.forEach((q, idx) => {
      const isAnswered = userAnswers[q.id] !== undefined;
      const isFlagged = !!flaggedQuestions[q.id];
      const isCurrent = idx === currentQuestionIndex;

      let statusClass = "unanswered";
      if (isAnswered) statusClass = "answered";
      if (isFlagged) statusClass += " flagged";
      if (isCurrent) statusClass += " current";

      const item = document.createElement("button");
      item.className = `nav-item ${statusClass}`;
      item.id = `nav-item-${idx}`;
      item.textContent = idx + 1;
      item.setAttribute("title", `Question ${idx + 1}: ${q.topic} (${isAnswered ? "Answered" : "Unanswered"})`);

      item.addEventListener("click", () => {
        loadQuestion(idx);
      });

      navContainer.appendChild(item);
    });

    updateNavSummary();
  }

  function updateQuestionNavigatorItem(idx) {
    const item = document.getElementById(`nav-item-${idx}`);
    if (!item) return;

    const q = questions[idx];
    const isAnswered = userAnswers[q.id] !== undefined;
    const isFlagged = !!flaggedQuestions[q.id];
    const isCurrent = idx === currentQuestionIndex;

    let statusClass = "unanswered";
    if (isAnswered) statusClass = "answered";
    if (isFlagged) statusClass += " flagged";
    if (isCurrent) statusClass += " current";

    item.className = `nav-item ${statusClass}`;
    updateNavSummary();
  }

  function updateNavSummary() {
    let answeredCount = 0;
    let flaggedCount = 0;

    questions.forEach((q) => {
      if (userAnswers[q.id] !== undefined) answeredCount++;
      if (flaggedQuestions[q.id]) flaggedCount++;
    });

    document.getElementById("cnt-answered").textContent = answeredCount;
    document.getElementById("cnt-unanswered").textContent = questions.length - answeredCount;
    document.getElementById("cnt-flagged").textContent = flaggedCount;
  }

  // Submit Exam Prompt or Direct Auto-Submit
  function submitExamWithConfirmation() {
    let unansweredCount = 0;
    questions.forEach((q) => {
      if (userAnswers[q.id] === undefined) unansweredCount++;
    });

    let msg = "Are you sure you want to submit your CCNA Exam?";
    if (unansweredCount > 0) {
      msg = `You have ${unansweredCount} unanswered questions remaining out of ${questions.length}. Are you sure you want to submit?`;
    }

    if (confirm(msg)) {
      finishAndSubmitExam("User Manual Submission");
    }
  }

  function autoSubmitExam(reason) {
    if (isExamSubmitted) return;
    window.ExamSecurity.logEvent("AUTO_SUBMIT_TRIGGERED", "critical", reason);
    finishAndSubmitExam(reason);
  }

  // Calculate score, generate breakdown, and display results
  async function finishAndSubmitExam(submissionReason) {
    if (isExamSubmitted) return;
    isExamSubmitted = true;

    // Stop timers & security engine
    if (perQuestionTimer) clearInterval(perQuestionTimer);
    if (examClockInterval) clearInterval(examClockInterval);
    if (autoSaveInterval) clearInterval(autoSaveInterval);

    window.ExamSecurity.stopExamSecurity();

    // Compute Results
    let score = 0;
    const topicBreakdown = {};

    questions.forEach((q) => {
      const chosenIdx = userAnswers[q.id];
      const isCorrect = chosenIdx === q.answerIndex;
      if (isCorrect) score++;

      if (!topicBreakdown[q.topic]) {
        topicBreakdown[q.topic] = { correct: 0, total: 0, percentage: 0 };
      }

      topicBreakdown[q.topic].total++;
      if (isCorrect) topicBreakdown[q.topic].correct++;
    });

    // Compute topic percentages
    Object.keys(topicBreakdown).forEach((topic) => {
      const t = topicBreakdown[topic];
      t.percentage = Math.round((t.correct / t.total) * 100);
    });

    const percentage = Math.round((score / questions.length) * 100);
    const durationSeconds = totalExamTimeCounter;
    const securityMetrics = window.ExamSecurity.getMetrics();

    currentSessionData = {
      sessionId: currentUser.sessionId,
      userName: currentUser.name,
      studentId: currentUser.studentId,
      startTime: currentUser.startTime,
      endTime: new Date().toISOString(),
      durationSeconds: durationSeconds,
      score: score,
      maxScore: questions.length,
      percentage: percentage,
      status: percentage >= 80 ? "PASSED" : "FAILED",
      submissionReason: submissionReason,
      topicBreakdown: topicBreakdown,
      securityMetrics: securityMetrics,
      userAnswers: userAnswers,
      questions: questions
    };

    // Save to Encrypted IndexedDB & LocalStorage
    await window.ExamStorage.saveSession(currentSessionData);
    await window.ExamStorage.clearActiveProgress();

    // Render Results View
    renderResultsView(currentSessionData);

    // Switch Views
    document.getElementById("view-exam").classList.remove("active");
    document.getElementById("view-results").classList.add("active");
  }

  // Render Results & Analytics View
  function renderResultsView(res) {
    const isPass = res.percentage >= 80;
    const badgeElem = document.getElementById("res-status-badge");
    badgeElem.className = `status-badge ${isPass ? "pass" : "fail"}`;
    badgeElem.textContent = isPass ? "PASS - CERTIFIED" : "FAIL - NEEDS REVISION";

    document.getElementById("res-user-name").textContent = res.userName;
    document.getElementById("res-student-id").textContent = res.studentId;
    document.getElementById("res-session-id").textContent = res.sessionId;
    document.getElementById("res-score-text").textContent = `${res.score} / ${res.maxScore}`;
    document.getElementById("res-pct-text").textContent = `${res.percentage}%`;
    document.getElementById("res-time-text").textContent = formatDuration(res.durationSeconds);
    document.getElementById("res-violations-text").textContent = `${res.securityMetrics.totalViolations} logged`;

    // Render Topic Performance Cards
    const topicContainer = document.getElementById("topic-analysis-grid");
    topicContainer.innerHTML = "";

    Object.keys(res.topicBreakdown).forEach((topic) => {
      const t = res.topicBreakdown[topic];
      const isStrong = t.percentage >= 60;

      const card = document.createElement("div");
      card.className = `topic-card ${isStrong ? "strong" : "weak"}`;
      card.innerHTML = `
        <div class="topic-header">
          <span class="topic-title">${escapeHTML(topic)}</span>
          <span class="topic-badge ${isStrong ? "badge-strong" : "badge-weak"}">
            ${isStrong ? "STRONG (≥60%)" : "WEAK (<60%)"}
          </span>
        </div>
        <div class="topic-score-line">
          <span>Score: ${t.correct} / ${t.total} questions</span>
          <strong>${t.percentage}%</strong>
        </div>
        <div class="topic-progress-bg">
          <div class="topic-progress-fill ${isStrong ? "fill-strong" : "fill-weak"}" style="width: ${t.percentage}%"></div>
        </div>
      `;
      topicContainer.appendChild(card);
    });

    // Render Question Review List
    renderQuestionReview("all");
  }

  // Render Detailed Question-by-Question Review with Filter
  function renderQuestionReview(filter) {
    if (!currentSessionData) return;

    const container = document.getElementById("review-questions-list");
    container.innerHTML = "";

    const { questions, userAnswers } = currentSessionData;

    questions.forEach((q, idx) => {
      const chosenIdx = userAnswers[q.id];
      const isAnswered = chosenIdx !== undefined;
      const isCorrect = chosenIdx === q.answerIndex;
      const isFlagged = !!flaggedQuestions[q.id];

      // Filter check
      if (filter === "correct" && !isCorrect) return;
      if (filter === "incorrect" && (isCorrect || !isAnswered)) return;
      if (filter === "unanswered" && isAnswered) return;
      if (filter === "flagged" && !isFlagged) return;

      const qCard = document.createElement("div");
      qCard.className = `review-card ${isCorrect ? "correct-card" : isAnswered ? "incorrect-card" : "unanswered-card"}`;

      let optionsHTML = "";
      const labels = ["A", "B", "C", "D"];

      q.options.forEach((optText, optIdx) => {
        let optClass = "review-opt";
        if (optIdx === q.answerIndex) optClass += " opt-correct";
        if (chosenIdx === optIdx && !isCorrect) optClass += " opt-chosen-wrong";

        optionsHTML += `
          <div class="${optClass}">
            <span class="review-opt-lbl">${labels[optIdx]}.</span>
            <span class="review-opt-txt">${escapeHTML(optText)}</span>
            ${optIdx === q.answerIndex ? '<span class="badge-correct-indicator">✓ Correct Answer</span>' : ""}
            ${chosenIdx === optIdx && !isCorrect ? '<span class="badge-wrong-indicator">✗ Your Selection</span>' : ""}
          </div>
        `;
      });

      qCard.innerHTML = `
        <div class="review-q-header">
          <span class="review-q-num">Q${idx + 1}. [${escapeHTML(q.topic)}]</span>
          <span class="review-status-pill ${isCorrect ? "pill-pass" : "pill-fail"}">
            ${isCorrect ? "✓ Correct" : isAnswered ? "✗ Incorrect" : "⚠️ Unanswered"}
          </span>
        </div>
        <div class="review-q-text">${escapeHTML(q.question)}</div>
        <div class="review-options-list">${optionsHTML}</div>
        <div class="review-explanation">
          <strong>📘 Technical Explanation:</strong>
          <p>${escapeHTML(q.explanation)}</p>
        </div>
      `;

      container.appendChild(qCard);
    });
  }

  // Load Instructor Portal View
  async function loadInstructorPortal() {
    document.getElementById("view-login").classList.remove("active");
    document.getElementById("view-exam").classList.remove("active");
    document.getElementById("view-results").classList.remove("active");
    document.getElementById("view-instructor").classList.add("active");

    const sessionList = await window.ExamStorage.getAllSessions();
    const tableBody = document.getElementById("instructor-sessions-tbody");
    tableBody.innerHTML = "";

    if (sessionList.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 2rem;">No exam attempts logged yet.</td></tr>`;
      return;
    }

    sessionList.forEach((s) => {
      const tr = document.createElement("tr");
      const isPass = s.percentage >= 80;

      tr.innerHTML = `
        <td><strong>${escapeHTML(s.studentId)}</strong></td>
        <td>${escapeHTML(s.userName)}</td>
        <td><code>${s.sessionId.slice(0, 10)}...</code></td>
        <td>${new Date(s.startTime).toLocaleString()}</td>
        <td>${s.score} / ${s.maxScore} (${s.percentage}%)</td>
        <td><span class="badge ${isPass ? "badge-success" : "badge-danger"}">${s.status}</span></td>
        <td>${s.securityMetrics?.totalViolations || 0} violations</td>
        <td>
          <button class="btn btn-sm btn-secondary btn-exp-json">JSON</button>
          <button class="btn btn-sm btn-primary btn-exp-csv">CSV</button>
        </td>
      `;

      tr.querySelector(".btn-exp-json").addEventListener("click", () => window.ExamStorage.exportAsJSON(s));
      tr.querySelector(".btn-exp-csv").addEventListener("click", () => window.ExamStorage.exportAsCSV(s));

      tableBody.appendChild(tr);
    });
  }

  // Printable Report Handler
  function printPDFReport() {
    window.print();
  }

  // Download Standalone HTML Report
  function downloadHTMLReport() {
    if (!currentSessionData) return;
    const filename = `CCNA_Exam_Report_${currentSessionData.studentId}.html`;

    const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>CCNA Exam Official Report - ${escapeHTML(currentSessionData.userName)}</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #1e293b; padding: 40px; background: #f8fafc; }
        .header { text-align: center; border-bottom: 3px solid #005073; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { color: #005073; margin: 0; }
        .summary-box { background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px; margin-bottom: 30px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        .summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
        .metric-card { background: #f1f5f9; padding: 16px; border-radius: 6px; }
        .metric-title { font-size: 0.85rem; color: #64748b; font-weight: 600; text-transform: uppercase; }
        .metric-val { font-size: 1.5rem; font-weight: bold; color: #0f172a; }
        .pass { color: #16a34a; } .fail { color: #dc2626; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; background: white; }
        th, td { border: 1px solid #cbd5e1; padding: 12px; text-align: left; }
        th { background: #005073; color: white; }
        .strong { background: #dcfce7; color: #166534; font-weight: bold; }
        .weak { background: #fee2e2; color: #991b1b; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Cisco CCNA Certification Exam Report</h1>
        <p>Official Proctoring & Verification Performance Assessment</p>
      </div>
      <div class="summary-box">
        <div class="summary-grid">
          <div class="metric-card"><div class="metric-title">Student Name</div><div class="metric-val">${escapeHTML(currentSessionData.userName)}</div></div>
          <div class="metric-card"><div class="metric-title">Student ID</div><div class="metric-val">${escapeHTML(currentSessionData.studentId)}</div></div>
          <div class="metric-card"><div class="metric-title">Score</div><div class="metric-val">${currentSessionData.score} / ${currentSessionData.maxScore} (${currentSessionData.percentage}%)</div></div>
          <div class="metric-card"><div class="metric-title">Status</div><div class="metric-val ${currentSessionData.percentage >= 80 ? 'pass' : 'fail'}">${currentSessionData.status}</div></div>
        </div>
      </div>
      <h2>Topic-Wise Breakdown</h2>
      <table>
        <thead><tr><th>Topic</th><th>Correct</th><th>Total</th><th>Percentage</th><th>Status</th></tr></thead>
        <tbody>
          ${Object.keys(currentSessionData.topicBreakdown).map(t => {
            const topicData = currentSessionData.topicBreakdown[t];
            const isStrong = topicData.percentage >= 60;
            return `<tr><td>${escapeHTML(t)}</td><td>${topicData.correct}</td><td>${topicData.total}</td><td>${topicData.percentage}%</td><td class="${isStrong ? 'strong' : 'weak'}">${isStrong ? 'STRONG' : 'WEAK'}</td></tr>`;
          }).join('')}
        </tbody>
      </table>
    </body>
    </html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Format seconds to mm:ss
  function formatDuration(sec) {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins}m ${secs < 10 ? "0" : ""}${secs}s`;
  }

  // Utility HTML Escape
  function escapeHTML(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Expose public API
  return {
    startExam,
    loadQuestion,
    selectOption,
    toggleFlagCurrentQuestion,
    submitExamWithConfirmation,
    autoSubmitExam,
    renderQuestionReview,
    loadInstructorPortal,
    printPDFReport,
    downloadHTMLReport,
    getCurrentSessionData: () => currentSessionData
  };
})();
