/* ── NHI Guide — Shared App Module ───────────────── */

import { SEARCH_INDEX } from './search-index.js';

const TOPICS = [
  { id: '01', title: '領域入門', file: '01-domain-intro', group: 'foundation', time: '15 min', desc: '健保上傳是什麼、為什麼要做、IC 和 EMR 差在哪' },
  { id: '02', title: '設計考量', file: '02-design-concerns', group: 'foundation', time: '10 min', desc: '實作前要想清楚的 10 個問題' },
  { id: '05', title: '健保 vs 自費', file: '05-nhi-vs-self-pay', group: 'foundation', time: '10 min', desc: '健保給付範圍、自費項目、混合收費' },
  { id: '04', title: '病歷結構', file: '04-medical-record', group: 'clinical', time: '25 min', desc: 'SOAP 架構、ICD-10 診斷碼、處置碼、藥品結構、費用點數' },
  { id: '07', title: '病人身份與部分負擔', file: '07-patient-identity', group: 'clinical', time: '15 min', desc: 'nhiStatus 身份碼、barrier 障礙碼、重大傷病、部分負擔計算' },
  { id: '11', title: '多次療程規則', file: '11-multi-visit', group: 'clinical', time: '20 min', desc: '根管/補牙/拔牙/洗牙的代碼規則、互斥表、頻率限制' },
  { id: '12', title: '加成與特殊情境', file: '12-surcharge-special', group: 'clinical', time: '15 min', desc: '時段加成、兒童/山地離島、轉診、PCS 碼' },
  { id: '13', title: '調劑與藥品', file: '13-dispensing-pharmacy', group: 'clinical', time: '15 min', desc: 'rxWay 調劑方式、常用藥品、管制藥、交互作用、孕婦用藥' },
  { id: '03', title: 'IC 卡操作', file: '03-ic-card-operations', group: 'operations', time: '20 min', desc: '健保卡讀寫卡操作、序號機制、SDK 函式、虛擬卡' },
  { id: '08', title: '特殊方案', file: '08-specialized-care', group: 'operations', time: '12 min', desc: '牙周統合照護、兒童塗氟/溝隙封閉、口腔癌篩檢' },
  { id: '09', title: '每日上傳', file: '09-daily-upload', group: 'operations', time: '15 min', desc: 'IC 每日上傳、EMR 上傳、VPN 重試、修改重傳' },
  { id: '10', title: '月結與點值', file: '10-claim-cycle', group: 'operations', time: '15 min', desc: '月結申報流程、總額預算、點值浮動、費用 12 欄位' },
  { id: '06', title: '申報合規', file: '06-billing-compliance', group: 'operations', time: '15 min', desc: '核刪原因、申復流程、自費同意書、收據報稅' },
];

const IMPL_TOPICS = [
  { id: 'state-machine', title: 'Process 狀態機', file: 'state-machine', group: 'implementation', time: '10 min', desc: 'process 1-8 狀態轉場、deriveRegistState 模擬器' },
  { id: 'error-codes', title: '錯誤碼查詢表', file: 'error-codes', group: 'implementation', time: '5 min', desc: 'IC/VHC/5066 三類共 700+ 錯誤碼搜尋' },
  { id: 'button-rules', title: '按鈕真值表', file: 'button-rules', group: 'implementation', time: '8 min', desc: 'cardState 與 NHI 按鈕啟停對照表' },
];

const ALL_TOPICS = [...TOPICS, ...IMPL_TOPICS];

const GROUPS = {
  foundation: { label: '基礎篇', sublabel: '建議先讀' },
  clinical: { label: '臨床篇', sublabel: '' },
  operations: { label: '營運篇', sublabel: '' },
  implementation: { label: '實作篇', sublabel: '' },
};

/* ── Progress Tracking ───────────────────────────── */

const STORAGE_KEY = 'nhi-guide:progress';

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch { return {}; }
}

function setProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function isRead(topicId) {
  return getProgress()[topicId]?.read === true;
}

function markAsRead(topicId) {
  const p = getProgress();
  p[topicId] = { read: true, readAt: new Date().toISOString() };
  setProgress(p);
}

function markAsUnread(topicId) {
  const p = getProgress();
  delete p[topicId];
  setProgress(p);
}

function getReadCount() {
  const p = getProgress();
  return ALL_TOPICS.filter(t => p[t.id]?.read).length;
}

function getReadPercent() {
  return Math.round((getReadCount() / ALL_TOPICS.length) * 100);
}

/* ── Sidebar Rendering ───────────────────────────── */

function getCurrentPage() {
  const path = window.location.pathname;
  for (const t of TOPICS) {
    if (path.includes(t.file)) return t.id;
  }
  for (const t of IMPL_TOPICS) {
    if (path.includes(t.file)) return t.id;
  }
  if (path.includes('quiz')) return 'quiz';
  return 'index';
}

function renderSidebar() {
  const el = document.getElementById('sidebar-mount');
  if (!el) return;

  const currentPage = getCurrentPage();
  const readPct = getReadPercent();

  // Determine path prefix
  const path = window.location.pathname;
  let prefix = '';
  if (path.includes('/topics/') || path.includes('/impl/')) {
    prefix = '../';
  }

  const groupedTopics = {};
  for (const g of Object.keys(GROUPS)) {
    groupedTopics[g] = ALL_TOPICS.filter(t => t.group === g);
  }

  let sidebarHTML = `
    <nav class="sidebar" id="sidebar">
      <div class="sidebar-logo">
        <a href="${prefix}index.html">NHI Guide</a>
      </div>
      <div class="sidebar-progress">
        <div class="progress-bar"><div class="progress-fill" style="width:${readPct}%"></div></div>
        <div class="progress-text">${getReadCount()} / ${ALL_TOPICS.length} 已完成 (${readPct}%)</div>
      </div>
      <div class="search-box" style="position:relative">
        <input type="text" class="search-input" id="sidebar-search" placeholder="搜尋主題...">
        <div class="search-results" id="search-results"></div>
      </div>
  `;

  for (const [groupKey, group] of Object.entries(GROUPS)) {
    const topics = groupedTopics[groupKey] || [];
    sidebarHTML += `
      <div class="sidebar-group">
        <div class="sidebar-group-title">${group.label}</div>
    `;
    for (const t of topics) {
      const isImpl = IMPL_TOPICS.some(it => it.id === t.id);
      const href = isImpl
        ? `${prefix}impl/${t.file}.html`
        : `${prefix}topics/${t.file}.html`;
      const active = currentPage === t.id ? ' active' : '';
      const done = isRead(t.id);
      sidebarHTML += `
        <a class="sidebar-link${active}" href="${href}">
          <span class="check${done ? ' done' : ''}">${done ? '&#10003;' : ''}</span>
          <span>${t.title}</span>
        </a>
      `;
    }
    sidebarHTML += '</div>';
  }

  // Quiz link
  sidebarHTML += `
    <div class="sidebar-group">
      <div class="sidebar-group-title">學習工具</div>
      <a class="sidebar-link${currentPage === 'quiz' ? ' active' : ''}" href="${prefix}quiz.html">
        <span class="check"></span>
        <span>測驗中心</span>
      </a>
    </div>
  `;

  sidebarHTML += '</nav>';

  // Mobile header
  const mobileHTML = `
    <div class="mobile-header" id="mobile-header">
      <button class="hamburger" id="hamburger" aria-label="開啟選單">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
      <span class="mobile-header-title">NHI Guide</span>
    </div>
    <div class="sidebar-overlay" id="sidebar-overlay"></div>
  `;

  el.innerHTML = mobileHTML + sidebarHTML;

  // Event listeners
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('show');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
    });
  }

  // Simple search
  const searchInput = document.getElementById('sidebar-search');
  const searchResults = document.getElementById('search-results');
  if (searchInput && searchResults) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchResults.classList.remove('show');
        return;
      }
      const matches = ALL_TOPICS.filter(t => {
        if (t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)) return true;
        const idx = SEARCH_INDEX.find(s => s.id === t.id);
        return idx && idx.keywords.toLowerCase().includes(q);
      });
      if (matches.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item"><span class="result-title">無結果</span></div>';
      } else {
        searchResults.innerHTML = matches.map(t => {
          const isImpl = IMPL_TOPICS.some(it => it.id === t.id);
          const href = isImpl
            ? `${prefix}impl/${t.file}.html`
            : `${prefix}topics/${t.file}.html`;
          return `<a class="search-result-item" href="${href}">
            <div class="result-title">${t.title}</div>
            <div class="result-section">${t.desc}</div>
          </a>`;
        }).join('');
      }
      searchResults.classList.add('show');
    });

    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove('show');
      }
    });
  }
}

/* ── TOC Generation ──────────────────────────────── */

function renderTOC() {
  const tocMount = document.getElementById('toc-mount');
  if (!tocMount) return;

  const headings = document.querySelectorAll('.content-area h2, .content-area h3');
  if (headings.length === 0) return;

  let html = `
    <div class="toc">
      <div class="toc-title">目錄</div>
      <ul class="toc-list">
  `;

  headings.forEach((h, i) => {
    if (!h.id) h.id = `section-${i}`;
    const cls = h.tagName === 'H3' ? ' toc-h3' : '';
    html += `<li><a href="#${h.id}" class="${cls}">${h.textContent}</a></li>`;
  });

  html += '</ul></div>';
  tocMount.innerHTML = html;

  // Active tracking on scroll
  const tocLinks = tocMount.querySelectorAll('.toc-list a');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        tocLinks.forEach(l => l.classList.remove('active'));
        const link = tocMount.querySelector(`a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    }
  }, { rootMargin: '-20% 0px -60% 0px' });

  headings.forEach(h => observer.observe(h));
}

/* ── Mark as Read Button ─────────────────────────── */

function initReadButton() {
  const btn = document.getElementById('mark-read-btn');
  if (!btn) return;

  const topicId = btn.dataset.topicId;
  updateReadButton(btn, topicId);

  btn.addEventListener('click', () => {
    if (isRead(topicId)) {
      markAsUnread(topicId);
    } else {
      markAsRead(topicId);
    }
    updateReadButton(btn, topicId);
    renderSidebar();
  });
}

function updateReadButton(btn, topicId) {
  if (isRead(topicId)) {
    btn.textContent = '已完成閱讀 ✓';
    btn.className = 'btn btn-success';
  } else {
    btn.textContent = '標記為已讀';
    btn.className = 'btn btn-primary';
  }
}

/* ── Init ────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  renderSidebar();
  renderTOC();
  initReadButton();
});

/* ── Exports for other modules ───────────────────── */

export { TOPICS, IMPL_TOPICS, ALL_TOPICS, GROUPS, getProgress, isRead, markAsRead, getReadCount, getReadPercent };
