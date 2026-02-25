/* ── NHI Guide — Quiz Engine ─────────────────────── */

import { QUIZ_QUESTIONS } from './quiz-data.js';
import { ALL_TOPICS } from './app.js';

const STORAGE_KEY = 'nhi-guide:quiz';

/* ── State ───────────────────────────────────────── */

let currentQuiz = null;   // { questions, currentIndex, answers, mode, topicId }
let quizHistory = loadHistory();

/* ── Persistence ─────────────────────────────────── */

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { sessions: [], wrongIds: [] };
  } catch { return { sessions: [], wrongIds: [] }; }
}

function saveHistory() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quizHistory));
}

/* ── Quiz Generation ─────────────────────────────── */

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getQuestions(mode, topicId, count = 10) {
  let pool;
  if (mode === 'topic') {
    pool = QUIZ_QUESTIONS.filter(q => q.topicId === topicId);
  } else if (mode === 'weak') {
    const wrongSet = new Set(quizHistory.wrongIds);
    pool = QUIZ_QUESTIONS.filter(q => wrongSet.has(q.id));
    if (pool.length === 0) pool = [...QUIZ_QUESTIONS]; // fallback
  } else {
    pool = [...QUIZ_QUESTIONS];
  }
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

/* ── Stats ───────────────────────────────────────── */

function getStats() {
  const sessions = quizHistory.sessions;
  if (sessions.length === 0) return null;
  const totalQ = sessions.reduce((s, x) => s + x.total, 0);
  const totalCorrect = sessions.reduce((s, x) => s + x.correct, 0);
  const avgPct = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;
  // Per-topic stats
  const topicMap = {};
  for (const s of sessions) {
    if (!s.topicId) continue;
    if (!topicMap[s.topicId]) topicMap[s.topicId] = { total: 0, correct: 0 };
    topicMap[s.topicId].total += s.total;
    topicMap[s.topicId].correct += s.correct;
  }
  return {
    totalSessions: sessions.length,
    totalQuestions: totalQ,
    totalCorrect,
    avgPct,
    topicMap,
    weakCount: quizHistory.wrongIds.length,
  };
}

/* ── Render: Home ────────────────────────────────── */

function renderQuizHome() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  const stats = getStats();
  const topicGroups = {};
  for (const t of ALL_TOPICS) {
    const qCount = QUIZ_QUESTIONS.filter(q => q.topicId === t.id).length;
    if (qCount > 0) {
      if (!topicGroups[t.group]) topicGroups[t.group] = [];
      topicGroups[t.group].push({ ...t, qCount });
    }
  }

  const groupLabels = { foundation: '基礎篇', clinical: '臨床篇', operations: '營運篇', implementation: '實作篇' };

  let html = '';

  // Stats summary
  if (stats) {
    html += `
      <div class="quiz-stats">
        <h2 id="stats">學習統計</h2>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-number">${stats.totalSessions}</div>
            <div class="stat-label">測驗次數</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">${stats.totalQuestions}</div>
            <div class="stat-label">作答題數</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">${stats.avgPct}%</div>
            <div class="stat-label">平均正確率</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">${stats.weakCount}</div>
            <div class="stat-label">待加強題目</div>
          </div>
        </div>
      </div>
    `;
  }

  // Quick start modes
  html += `
    <h2 id="quick-start">快速開始</h2>
    <div class="quiz-modes">
      <button class="quiz-mode-btn" data-mode="mixed">
        <div class="mode-icon">🔀</div>
        <div class="mode-title">混合測驗</div>
        <div class="mode-desc">從全部題庫隨機抽 10 題</div>
      </button>
      <button class="quiz-mode-btn" data-mode="weak" ${!stats || stats.weakCount === 0 ? 'disabled' : ''}>
        <div class="mode-icon">🎯</div>
        <div class="mode-title">弱點加強</div>
        <div class="mode-desc">${stats ? `${stats.weakCount} 題待加強` : '尚無記錄'}</div>
      </button>
    </div>
  `;

  // Per-topic
  html += '<h2 id="by-topic">按主題測驗</h2>';
  for (const [groupKey, label] of Object.entries(groupLabels)) {
    const topics = topicGroups[groupKey];
    if (!topics || topics.length === 0) continue;
    html += `<h3>${label}</h3><div class="topic-quiz-list">`;
    for (const t of topics) {
      const topicStat = stats?.topicMap?.[t.id];
      const pct = topicStat ? Math.round((topicStat.correct / topicStat.total) * 100) : null;
      html += `
        <button class="topic-quiz-btn" data-mode="topic" data-topic="${t.id}">
          <span class="topic-quiz-title">${t.title}</span>
          <span class="topic-quiz-meta">${t.qCount} 題${pct !== null ? ` · ${pct}%` : ''}</span>
        </button>
      `;
    }
    html += '</div>';
  }

  // Reset button
  if (stats) {
    html += `<div style="margin-top:2rem;text-align:center"><button class="btn btn-outline" id="reset-stats">重置統計</button></div>`;
  }

  container.innerHTML = html;

  // Event listeners
  container.querySelectorAll('[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      const mode = btn.dataset.mode;
      const topicId = btn.dataset.topic || null;
      startQuiz(mode, topicId);
    });
  });

  const resetBtn = document.getElementById('reset-stats');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('確定要重置所有測驗記錄嗎？')) {
        quizHistory = { sessions: [], wrongIds: [] };
        saveHistory();
        renderQuizHome();
      }
    });
  }
}

/* ── Render: Active Quiz ─────────────────────────── */

function startQuiz(mode, topicId) {
  const questions = getQuestions(mode, topicId);
  if (questions.length === 0) return;

  currentQuiz = {
    questions,
    currentIndex: 0,
    answers: new Array(questions.length).fill(null),
    mode,
    topicId,
  };
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container || !currentQuiz) return;

  const { questions, currentIndex, answers } = currentQuiz;
  const q = questions[currentIndex];
  const answered = answers[currentIndex] !== null;
  const total = questions.length;

  // Progress bar
  let html = `
    <div class="quiz-progress">
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width:${((currentIndex + (answered ? 1 : 0)) / total) * 100}%"></div>
      </div>
      <div class="quiz-progress-text">${currentIndex + 1} / ${total}</div>
    </div>
  `;

  // Question card
  const diffLabel = { basic: '基礎', intermediate: '進階', advanced: '挑戰' };
  const typeLabel = { mc: '單選', tf: '是非', fill: '填空' };

  html += `
    <div class="quiz-card">
      <div class="quiz-card-meta">
        <span class="tag">${typeLabel[q.type] || q.type}</span>
        <span class="tag">${diffLabel[q.difficulty] || q.difficulty}</span>
      </div>
      <div class="quiz-question">${q.question}</div>
  `;

  if (q.type === 'mc') {
    html += '<div class="quiz-options">';
    for (const opt of q.options) {
      let cls = 'quiz-option';
      if (answered) {
        if (opt.key === q.answer) cls += ' correct';
        else if (opt.key === answers[currentIndex]) cls += ' wrong';
      } else {
        cls += ' selectable';
      }
      html += `<button class="${cls}" data-key="${opt.key}" ${answered ? 'disabled' : ''}><span class="option-key">${opt.key}</span><span>${opt.text}</span></button>`;
    }
    html += '</div>';
  } else if (q.type === 'tf') {
    html += '<div class="quiz-options">';
    for (const [val, label] of [[true, '正確 (O)'], [false, '錯誤 (X)']]) {
      let cls = 'quiz-option';
      if (answered) {
        if (val === q.answer) cls += ' correct';
        else if (val === answers[currentIndex]) cls += ' wrong';
      } else {
        cls += ' selectable';
      }
      html += `<button class="${cls}" data-key="${val}" ${answered ? 'disabled' : ''}><span>${label}</span></button>`;
    }
    html += '</div>';
  } else if (q.type === 'fill') {
    if (answered) {
      const isCorrect = checkFillAnswer(answers[currentIndex], q.answer);
      html += `
        <div class="fill-answer">
          <div class="fill-input-row">
            <input type="text" class="fill-input" value="${answers[currentIndex]}" disabled>
            <span class="${isCorrect ? 'fill-correct' : 'fill-wrong'}">${isCorrect ? '正確' : '錯誤'}</span>
          </div>
          ${!isCorrect ? `<div class="fill-expected">正確答案：${Array.isArray(q.answer) ? q.answer.join(' 或 ') : q.answer}</div>` : ''}
        </div>
      `;
    } else {
      html += `
        <div class="fill-answer">
          <div class="fill-input-row">
            <input type="text" class="fill-input" id="fill-input" placeholder="輸入答案...">
            <button class="btn btn-primary btn-sm" id="fill-submit">確認</button>
          </div>
        </div>
      `;
    }
  }

  // Explanation
  if (answered && q.explanation) {
    const isCorrect = checkAnswer(q, answers[currentIndex]);
    html += `
      <div class="quiz-explanation ${isCorrect ? 'correct' : 'wrong'}">
        <div class="explanation-header">${isCorrect ? '正確！' : '答錯了'}</div>
        <p>${q.explanation}</p>
      </div>
    `;
  }

  html += '</div>'; // close quiz-card

  // Navigation
  html += '<div class="quiz-nav">';
  html += `<button class="btn btn-outline" id="quiz-quit">結束測驗</button>`;
  if (answered && currentIndex < total - 1) {
    html += `<button class="btn btn-primary" id="quiz-next">下一題</button>`;
  } else if (answered && currentIndex === total - 1) {
    html += `<button class="btn btn-primary" id="quiz-finish">查看結果</button>`;
  }
  html += '</div>';

  container.innerHTML = html;

  // Event listeners
  if (!answered) {
    if (q.type === 'mc') {
      container.querySelectorAll('.quiz-option.selectable').forEach(btn => {
        btn.addEventListener('click', () => submitAnswer(btn.dataset.key));
      });
    } else if (q.type === 'tf') {
      container.querySelectorAll('.quiz-option.selectable').forEach(btn => {
        btn.addEventListener('click', () => submitAnswer(btn.dataset.key === 'true'));
      });
    } else if (q.type === 'fill') {
      const input = document.getElementById('fill-input');
      const submitBtn = document.getElementById('fill-submit');
      if (submitBtn) {
        submitBtn.addEventListener('click', () => {
          const val = input.value.trim();
          if (val) submitAnswer(val);
        });
      }
      if (input) {
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const val = input.value.trim();
            if (val) submitAnswer(val);
          }
        });
        input.focus();
      }
    }
  }

  const nextBtn = document.getElementById('quiz-next');
  if (nextBtn) nextBtn.addEventListener('click', () => { currentQuiz.currentIndex++; renderQuestion(); });

  const finishBtn = document.getElementById('quiz-finish');
  if (finishBtn) finishBtn.addEventListener('click', finishQuiz);

  const quitBtn = document.getElementById('quiz-quit');
  if (quitBtn) quitBtn.addEventListener('click', () => {
    if (confirm('確定要結束測驗嗎？進度將不會保存。')) {
      currentQuiz = null;
      renderQuizHome();
    }
  });
}

/* ── Answer Checking ─────────────────────────────── */

function checkFillAnswer(userAns, correctAns) {
  const normalize = s => String(s).trim().toLowerCase();
  if (Array.isArray(correctAns)) {
    return correctAns.some(a => normalize(a) === normalize(userAns));
  }
  return normalize(correctAns) === normalize(userAns);
}

function checkAnswer(q, userAns) {
  if (q.type === 'fill') return checkFillAnswer(userAns, q.answer);
  return userAns === q.answer;
}

function submitAnswer(answer) {
  if (!currentQuiz) return;
  currentQuiz.answers[currentQuiz.currentIndex] = answer;
  renderQuestion();
}

/* ── Finish & Results ────────────────────────────── */

function finishQuiz() {
  if (!currentQuiz) return;

  const { questions, answers, mode, topicId } = currentQuiz;
  let correct = 0;
  const wrongIds = [];

  for (let i = 0; i < questions.length; i++) {
    if (checkAnswer(questions[i], answers[i])) {
      correct++;
    } else {
      wrongIds.push(questions[i].id);
    }
  }

  // Save session
  quizHistory.sessions.push({
    date: new Date().toISOString(),
    mode,
    topicId,
    total: questions.length,
    correct,
  });

  // Update wrong list (add new wrongs, remove corrected ones)
  const wrongSet = new Set(quizHistory.wrongIds);
  for (let i = 0; i < questions.length; i++) {
    if (checkAnswer(questions[i], answers[i])) {
      wrongSet.delete(questions[i].id);
    } else {
      wrongSet.add(questions[i].id);
    }
  }
  quizHistory.wrongIds = [...wrongSet];
  saveHistory();

  // Render results
  renderResults(questions, answers, correct);
  currentQuiz = null;
}

function renderResults(questions, answers, correct) {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  const total = questions.length;
  const pct = Math.round((correct / total) * 100);
  let grade = '';
  if (pct >= 90) grade = '優秀！';
  else if (pct >= 70) grade = '不錯！';
  else if (pct >= 50) grade = '加油！';
  else grade = '需要複習';

  let html = `
    <div class="quiz-result">
      <div class="result-score">
        <div class="result-pct">${pct}%</div>
        <div class="result-grade">${grade}</div>
        <div class="result-detail">${correct} / ${total} 題正確</div>
      </div>
    </div>
    <h2 id="review">答題回顧</h2>
  `;

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const userAns = answers[i];
    const isCorrect = checkAnswer(q, userAns);

    html += `
      <div class="review-item ${isCorrect ? 'correct' : 'wrong'}">
        <div class="review-header">
          <span class="review-num">${i + 1}</span>
          <span class="review-icon">${isCorrect ? '✓' : '✗'}</span>
        </div>
        <div class="review-question">${q.question}</div>
    `;

    if (q.type === 'mc') {
      const userOpt = q.options.find(o => o.key === userAns);
      const correctOpt = q.options.find(o => o.key === q.answer);
      if (!isCorrect) {
        html += `<div class="review-answer wrong-ans">你的答案：${userAns}. ${userOpt?.text || ''}</div>`;
      }
      html += `<div class="review-answer correct-ans">正確答案：${q.answer}. ${correctOpt?.text || ''}</div>`;
    } else if (q.type === 'tf') {
      if (!isCorrect) {
        html += `<div class="review-answer wrong-ans">你的答案：${userAns ? '正確(O)' : '錯誤(X)'}</div>`;
      }
      html += `<div class="review-answer correct-ans">正確答案：${q.answer ? '正確(O)' : '錯誤(X)'}</div>`;
    } else if (q.type === 'fill') {
      if (!isCorrect) {
        html += `<div class="review-answer wrong-ans">你的答案：${userAns}</div>`;
      }
      html += `<div class="review-answer correct-ans">正確答案：${Array.isArray(q.answer) ? q.answer.join(' / ') : q.answer}</div>`;
    }

    if (q.explanation) {
      html += `<div class="review-explanation">${q.explanation}</div>`;
    }
    html += '</div>';
  }

  html += `
    <div class="quiz-nav" style="margin-top:2rem">
      <button class="btn btn-primary" id="quiz-home">回到測驗中心</button>
      <button class="btn btn-outline" id="quiz-retry">再測一次</button>
    </div>
  `;

  container.innerHTML = html;

  document.getElementById('quiz-home')?.addEventListener('click', renderQuizHome);
  document.getElementById('quiz-retry')?.addEventListener('click', () => {
    // Re-run same mode
    const lastSession = quizHistory.sessions[quizHistory.sessions.length - 1];
    if (lastSession) {
      startQuiz(lastSession.mode, lastSession.topicId);
    } else {
      renderQuizHome();
    }
  });
}

/* ── Init ────────────────────────────────────────── */

export function initQuiz() {
  renderQuizHome();
}
