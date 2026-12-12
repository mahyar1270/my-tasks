// Cloudflare Worker — برنامه‌ریز هوشمند شمسی (نسخه بهبودیافته UI/UX)
// ویژگی‌ها: انیمیشن کارت، ژست سوایپ، Reduce Motion، Dark/Light/Emerald، فونت یکپارچه، مودال نرم، FAB میکرو-اینتراکشن

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/sw.js") {
      const swCode = `
        const CACHE_NAME = "jalali-planner-v3";
        self.addEventListener("install", (e) => {
          self.skipWaiting();
          e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(["/"])));
        });
        self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
        self.addEventListener("fetch", (e) => {
          if (e.request.method !== "GET") return;
          e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
        });
        self.addEventListener("push", (e) => {
          const data = e.data ? e.data.json() : { title: "یادآور برنامه‌ریز", body: "زمان انجام کار رسیده است." };
          e.waitUntil(self.registration.showNotification(data.title || "یادآور", {
            body: data.body || "", dir: "rtl", lang: "fa"
          }));
        });
      `;
      return new Response(swCode, {
        headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-cache" }
      });
    }

    const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="برنامه‌ریز" />
  <meta name="theme-color" id="metaThemeColor" content="#0f172a" />
  <title>برنامه‌ریز هوشمند شمسی</title>
  <!-- فونت یکپارچه: شبنم (تیتر/متن) -->
  <link href="https://cdn.jsdelivr.net/gh/rastikerdar/shabnam-font@v5.0.1/dist/font-face.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet" />
  <style>
    :root, [data-theme="dark"] {
      --bg: #0b1220;
      --surface: #141e30;
      --surface-light: #1e2d45;
      --primary: #38bdf8;
      --primary-text: #0b1220;
      --text: #f1f5f9;
      --text-muted: #94a3b8;
      --danger: #f87171;
      --success: #34d399;
      --warning: #fbbf24;
      --purple: #c084fc;
      --border: rgba(255,255,255,0.08);
      --radius: 18px;
      --shadow: 0 8px 28px rgba(0,0,0,0.28);
      --ease: cubic-bezier(0.22, 1, 0.36, 1);
      --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
    }

    [data-theme="light"] {
      --bg: #f0f4f8;
      --surface: #ffffff;
      --surface-light: #e8eef5;
      --primary: #0284c7;
      --primary-text: #ffffff;
      --text: #0f172a;
      --text-muted: #64748b;
      --danger: #dc2626;
      --success: #16a34a;
      --warning: #d97706;
      --purple: #9333ea;
      --border: rgba(15,23,42,0.08);
      --shadow: 0 8px 24px rgba(15,23,42,0.08);
    }

    [data-theme="emerald"] {
      --bg: #041f18;
      --surface: #0a2f24;
      --surface-light: #134032;
      --primary: #34d399;
      --primary-text: #041f18;
      --text: #ecfdf5;
      --text-muted: #6ee7b7;
      --danger: #f87171;
      --success: #10b981;
      --warning: #fbbf24;
      --purple: #c084fc;
      --border: rgba(52,211,153,0.14);
      --shadow: 0 8px 28px rgba(0,0,0,0.35);
    }

    /* Reduce Motion */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
      .card-enter { opacity: 1 !important; transform: none !important; }
      .fab:active { transform: none !important; }
      .modal { transform: none !important; }
      .modal-backdrop { transition: none !important; }
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Shabnam', 'Vazirmatn', -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-tap-highlight-color: transparent;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--text);
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: calc(12px + env(safe-area-inset-top)) 14px calc(110px + env(safe-area-inset-bottom));
      transition: background-color 0.35s var(--ease), color 0.35s var(--ease);
      overflow-x: hidden;
    }

    .container {
      width: 100%;
      max-width: 520px;
      position: relative;
    }

    /* Header */
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 4px 2px 14px;
      animation: fadeSlideDown 0.45s var(--ease-out) both;
    }

    .date-title h1 {
      font-size: 1.28rem;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .date-title p {
      font-size: 0.8rem;
      color: var(--primary);
      margin-top: 3px;
      font-weight: 600;
    }

    .header-actions { display: flex; gap: 6px; }

    .icon-btn {
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text);
      width: 40px;
      height: 40px;
      border-radius: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 1.05rem;
      transition: transform 0.2s var(--ease), background 0.2s, box-shadow 0.2s;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    .icon-btn:active { transform: scale(0.9); }

    /* Tabs */
    .main-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      background: var(--surface);
      padding: 5px;
      border-radius: 16px;
      margin-bottom: 16px;
      border: 1px solid var(--border);
      position: relative;
      box-shadow: var(--shadow);
      animation: fadeSlideDown 0.5s var(--ease-out) 0.05s both;
    }

    .tab-indicator {
      position: absolute;
      top: 5px;
      bottom: 5px;
      width: calc(50% - 5px);
      background: var(--primary);
      border-radius: 12px;
      transition: transform 0.35s var(--ease);
      z-index: 0;
      box-shadow: 0 2px 10px rgba(56,189,248,0.25);
    }
    .main-tabs[data-active="notes"] .tab-indicator {
      transform: translateX(-100%);
    }

    .tab-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      padding: 11px 8px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 0.9rem;
      cursor: pointer;
      transition: color 0.25s;
      position: relative;
      z-index: 1;
    }
    .tab-btn.active { color: var(--primary-text); }

    /* Views + swipe container */
    .views-wrap {
      position: relative;
      overflow: hidden;
      min-height: 320px;
    }

    .view-panel {
      transition: transform 0.4s var(--ease), opacity 0.35s var(--ease);
      will-change: transform, opacity;
    }
    .view-panel.hidden-left {
      transform: translateX(30%);
      opacity: 0;
      pointer-events: none;
      position: absolute;
      inset: 0;
    }
    .view-panel.hidden-right {
      transform: translateX(-30%);
      opacity: 0;
      pointer-events: none;
      position: absolute;
      inset: 0;
    }
    .view-panel.active {
      transform: translateX(0);
      opacity: 1;
      position: relative;
    }

    /* Calendar */
    .calendar-card {
      background: var(--surface);
      border-radius: var(--radius);
      padding: 14px;
      margin-bottom: 14px;
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      animation: cardEnter 0.5s var(--ease-out) both;
    }

    .cal-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .cal-nav span { font-weight: 800; font-size: 0.95rem; }
    .cal-nav button {
      background: var(--surface-light);
      border: none;
      color: var(--text);
      padding: 7px 12px;
      border-radius: 10px;
      cursor: pointer;
      font-size: 0.82rem;
      font-weight: 600;
      transition: transform 0.2s var(--ease), background 0.2s;
    }
    .cal-nav button:active { transform: scale(0.92); }

    .days-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 5px;
      text-align: center;
    }
    .day-name {
      font-size: 0.72rem;
      color: var(--text-muted);
      padding-bottom: 5px;
      font-weight: 600;
    }

    .day-cell {
      aspect-ratio: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      font-size: 0.88rem;
      cursor: pointer;
      position: relative;
      transition: transform 0.2s var(--ease), background 0.2s, color 0.2s;
      font-weight: 600;
    }
    .day-cell:active { transform: scale(0.9); }
    .day-cell.today {
      border: 1.5px solid var(--primary);
      color: var(--primary);
      font-weight: 800;
    }
    .day-cell.selected {
      background: var(--primary);
      color: var(--primary-text);
      font-weight: 800;
      box-shadow: 0 4px 14px rgba(56,189,248,0.3);
    }
    .day-cell.has-task::after {
      content: '';
      width: 5px;
      height: 5px;
      background: var(--warning);
      border-radius: 50%;
      position: absolute;
      bottom: 4px;
      transition: background 0.2s;
    }
    .day-cell.selected.has-task::after { background: var(--primary-text); }

    /* Filters */
    .filters {
      display: flex;
      gap: 7px;
      overflow-x: auto;
      padding-bottom: 10px;
      margin-bottom: 6px;
      scrollbar-width: none;
      animation: fadeSlideUp 0.45s var(--ease-out) 0.1s both;
    }
    .filters::-webkit-scrollbar { display: none; }

    .filter-chip {
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text-muted);
      padding: 7px 14px;
      border-radius: 22px;
      font-size: 0.8rem;
      white-space: nowrap;
      cursor: pointer;
      font-weight: 600;
      transition: transform 0.2s var(--ease), background 0.25s, color 0.25s, border-color 0.25s;
      box-shadow: 0 2px 6px rgba(0,0,0,0.04);
    }
    .filter-chip:active { transform: scale(0.94); }
    .filter-chip.active {
      background: var(--primary);
      color: var(--primary-text);
      border-color: var(--primary);
      font-weight: 700;
    }

    /* Task cards */
    .task-list { display: flex; flex-direction: column; gap: 10px; }

    .task-card {
      background: var(--surface);
      border-radius: var(--radius);
      padding: 14px;
      border: 1px solid var(--border);
      border-right: 4px solid var(--primary);
      box-shadow: var(--shadow);
      transition: transform 0.25s var(--ease), opacity 0.3s, box-shadow 0.25s;
      animation: cardEnter 0.45s var(--ease-out) both;
      will-change: transform, opacity;
    }
    .task-card.cat-work { border-right-color: var(--primary); }
    .task-card.cat-personal { border-right-color: var(--success); }
    .task-card.cat-urgent { border-right-color: var(--danger); }
    .task-card.cat-other { border-right-color: var(--purple); }
    .task-card.done {
      opacity: 0.55;
    }
    .task-card.done .task-title { text-decoration: line-through; }
    .task-card.completing {
      transform: scale(0.96);
      opacity: 0.4;
    }
    .task-card:active { transform: scale(0.985); }

    .task-top {
      display: flex;
      align-items: flex-start;
      gap: 11px;
    }

    .checkbox {
      width: 24px;
      height: 24px;
      border-radius: 8px;
      border: 2px solid var(--text-muted);
      cursor: pointer;
      flex-shrink: 0;
      margin-top: 1px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      transition: transform 0.25s var(--ease), background 0.25s, border-color 0.25s;
    }
    .checkbox:active { transform: scale(0.85); }
    .task-card.done .checkbox {
      background: var(--success);
      border-color: var(--success);
      color: #fff;
      animation: checkPop 0.35s var(--ease);
    }

    .task-body { flex: 1; min-width: 0; }
    .task-title {
      font-weight: 800;
      font-size: 0.96rem;
      margin-bottom: 4px;
      word-wrap: break-word;
      letter-spacing: -0.01em;
    }
    .task-desc {
      font-size: 0.82rem;
      color: var(--text-muted);
      margin-bottom: 8px;
      line-height: 1.55;
    }

    .subtask-list {
      margin: 8px 0;
      padding-right: 8px;
      border-right: 2px solid var(--surface-light);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .subtask-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.83rem;
      cursor: pointer;
      transition: opacity 0.2s;
    }
    .subtask-item.sub-done span { text-decoration: line-through; color: var(--text-muted); }
    .sub-check {
      width: 17px;
      height: 17px;
      border-radius: 5px;
      border: 1.5px solid var(--text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7rem;
      flex-shrink: 0;
      transition: background 0.2s, border-color 0.2s, transform 0.2s;
    }
    .subtask-item.sub-done .sub-check {
      background: var(--primary);
      border-color: var(--primary);
      color: var(--primary-text);
    }

    .task-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      font-size: 0.74rem;
      margin-top: 6px;
    }
    .badge {
      background: var(--surface-light);
      padding: 4px 9px;
      border-radius: 8px;
      font-weight: 600;
    }
    .badge.alarm {
      color: var(--warning);
      background: rgba(251,191,36,0.15);
    }

    .delete-btn {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 1.05rem;
      padding: 4px;
      transition: transform 0.2s var(--ease), color 0.2s;
      border-radius: 8px;
    }
    .delete-btn:active { transform: scale(0.85); color: var(--danger); }

    /* Notes */
    .search-box {
      width: 100%;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 12px 15px;
      border-radius: 15px;
      font-size: 16px;
      margin-bottom: 12px;
      outline: none;
      transition: border-color 0.25s, box-shadow 0.25s;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    }
    .search-box:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(56,189,248,0.18);
    }

    .notes-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }

    .note-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 14px;
      cursor: pointer;
      box-shadow: var(--shadow);
      transition: transform 0.25s var(--ease), box-shadow 0.25s;
      animation: cardEnter 0.45s var(--ease-out) both;
    }
    .note-card:active { transform: scale(0.98); }

    .note-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
    }
    .note-title { font-weight: 800; font-size: 0.98rem; }
    .note-content {
      font-size: 0.85rem;
      color: var(--text-muted);
      line-height: 1.6;
      white-space: pre-wrap;
      display: -webkit-box;
      -webkit-line-clamp: 4;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .note-date { font-size: 0.72rem; color: var(--primary); margin-top: 8px; font-weight: 600; }

    .empty-state {
      text-align: center;
      padding: 42px 20px;
      color: var(--text-muted);
      font-size: 0.9rem;
      animation: fadeIn 0.4s var(--ease) both;
    }

    /* FAB */
    .fab {
      position: fixed;
      bottom: calc(22px + env(safe-area-inset-bottom));
      left: 50%;
      transform: translateX(-50%);
      background: var(--primary);
      color: var(--primary-text);
      border: none;
      padding: 14px 28px;
      border-radius: 99px;
      font-weight: 800;
      font-size: 0.95rem;
      box-shadow: 0 10px 28px rgba(56,189,248,0.35);
      cursor: pointer;
      z-index: 50;
      white-space: nowrap;
      transition: transform 0.25s var(--ease), box-shadow 0.25s;
      animation: fabEnter 0.5s var(--ease-out) 0.2s both;
    }
    .fab:active {
      transform: translateX(-50%) scale(0.92);
      box-shadow: 0 4px 14px rgba(56,189,248,0.25);
    }
    .fab.pulse {
      animation: fabPulse 0.45s var(--ease);
    }

    /* Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.65);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      z-index: 100;
      padding: 14px;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s var(--ease), visibility 0.3s;
      backdrop-filter: blur(4px);
    }
    .modal-backdrop.open {
      opacity: 1;
      visibility: visible;
    }

    .modal {
      background: var(--surface);
      width: 100%;
      max-width: 500px;
      border-radius: 24px 24px 20px 20px;
      padding: 22px 20px 20px;
      max-height: 88dvh;
      overflow-y: auto;
      transform: translateY(100%);
      transition: transform 0.4s var(--ease);
      box-shadow: 0 -8px 40px rgba(0,0,0,0.25);
    }
    .modal-backdrop.open .modal {
      transform: translateY(0);
    }

    .modal h2 {
      font-size: 1.1rem;
      margin-bottom: 16px;
      font-weight: 800;
    }
    .form-group { margin-bottom: 13px; }
    .form-group label {
      display: block;
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-bottom: 5px;
      font-weight: 600;
    }
    .form-control {
      width: 100%;
      background: var(--bg);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 11px 13px;
      border-radius: 13px;
      font-size: 16px;
      outline: none;
      transition: border-color 0.25s, box-shadow 0.25s;
    }
    .form-control:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(56,189,248,0.15);
    }

    .sub-builder { display: flex; gap: 6px; margin-bottom: 8px; }
    .sub-draft-list { display: flex; flex-direction: column; gap: 6px; margin-bottom: 8px; }
    .sub-draft-chip {
      background: var(--bg);
      padding: 8px 11px;
      border-radius: 10px;
      font-size: 0.84rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      animation: cardEnter 0.3s var(--ease-out) both;
    }

    .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .modal-actions { display: flex; gap: 10px; margin-top: 18px; }
    .btn {
      flex: 1;
      padding: 13px;
      border-radius: 14px;
      border: none;
      font-weight: 800;
      cursor: pointer;
      font-size: 0.92rem;
      transition: transform 0.2s var(--ease), opacity 0.2s;
    }
    .btn:active { transform: scale(0.96); }
    .btn-primary { background: var(--primary); color: var(--primary-text); }
    .btn-ghost { background: var(--surface-light); color: var(--text); }

    /* Alarm banner */
    .alarm-banner {
      position: fixed;
      top: calc(14px + env(safe-area-inset-top));
      left: 50%;
      transform: translateX(-50%) translateY(-120%);
      background: var(--warning);
      color: #0f172a;
      padding: 13px 16px;
      border-radius: 16px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 12px;
      z-index: 200;
      max-width: 92%;
      box-shadow: 0 10px 30px rgba(0,0,0,0.25);
      transition: transform 0.4s var(--ease);
    }
    .alarm-banner.show { transform: translateX(-50%) translateY(0); }

    /* Pull to refresh */
    .ptr-indicator {
      text-align: center;
      padding: 8px;
      color: var(--text-muted);
      font-size: 0.8rem;
      opacity: 0;
      transform: translateY(-20px);
      transition: opacity 0.25s, transform 0.25s;
      font-weight: 600;
    }
    .ptr-indicator.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* Animations */
    @keyframes cardEnter {
      from { opacity: 0; transform: translateY(16px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes fadeSlideDown {
      from { opacity: 0; transform: translateY(-12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes checkPop {
      0% { transform: scale(0.6); }
      50% { transform: scale(1.15); }
      100% { transform: scale(1); }
    }
    @keyframes fabEnter {
      from { opacity: 0; transform: translateX(-50%) translateY(24px) scale(0.9); }
      to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
    }
    @keyframes fabPulse {
      0% { transform: translateX(-50%) scale(1); }
      40% { transform: translateX(-50%) scale(1.08); }
      100% { transform: translateX(-50%) scale(1); }
    }

    .stagger-1 { animation-delay: 0.04s; }
    .stagger-2 { animation-delay: 0.08s; }
    .stagger-3 { animation-delay: 0.12s; }
    .stagger-4 { animation-delay: 0.16s; }
    .stagger-5 { animation-delay: 0.2s; }

    .hidden { display: none !important; }

    /* Long-press feedback */
    .task-card.long-pressing {
      transform: scale(0.97);
      box-shadow: 0 0 0 2px var(--primary);
    }
  </style>
</head>
<body>
  <div class="alarm-banner" id="alarmBanner">
    <span>⏰ یادآور: <strong id="alarmText"></strong></span>
    <button onclick="stopAlarm()" style="background:#0f172a;color:#fff;border:none;padding:7px 13px;border-radius:10px;cursor:pointer;font-weight:700;">توقف</button>
  </div>

  <div class="container" id="mainContainer">
    <div class="ptr-indicator" id="ptrIndicator">↓ رها کنید تا تازه‌سازی شود</div>

    <header>
      <div class="date-title">
        <h1 id="selectedDateTitle">امروز</h1>
        <p id="todaySubtitle">در حال بارگذاری...</p>
      </div>
      <div class="header-actions">
        <button class="icon-btn" onclick="cycleTheme()" title="تغییر تم" aria-label="تغییر تم">🎨</button>
        <button class="icon-btn" onclick="requestNotifPermission()" title="اعلان" aria-label="اعلان">🔔</button>
        <button class="icon-btn" onclick="exportBackup()" title="دانلود پشتیبان" aria-label="پشتیبان">💾</button>
        <button class="icon-btn" onclick="document.getElementById('importFile').click()" title="بازیابی" aria-label="بازیابی">📂</button>
        <input type="file" id="importFile" accept=".json" class="hidden" onchange="importBackup(event)" />
      </div>
    </header>

    <div class="main-tabs" id="mainTabs" data-active="tasks">
      <div class="tab-indicator"></div>
      <button class="tab-btn active" id="tabTasksBtn" onclick="switchTab('tasks')">📅 تقویم و کارها</button>
      <button class="tab-btn" id="tabNotesBtn" onclick="switchTab('notes')">📝 یادداشت‌ها</button>
    </div>

    <div class="views-wrap" id="viewsWrap">
      <!-- Tasks View -->
      <div id="tasksView" class="view-panel active">
        <section class="calendar-card">
          <div class="cal-nav">
            <button onclick="changeMonth(-1)" aria-label="ماه قبل">◀ ماه قبل</button>
            <span id="calMonthLabel"></span>
            <button onclick="changeMonth(1)" aria-label="ماه بعد">ماه بعد ▶</button>
          </div>
          <div class="days-grid">
            <div class="day-name">ش</div><div class="day-name">ی</div><div class="day-name">د</div>
            <div class="day-name">س</div><div class="day-name">چ</div><div class="day-name">پ</div><div class="day-name">ج</div>
          </div>
          <div class="days-grid" id="calendarDays"></div>
        </section>

        <div class="filters" id="filterBar">
          <div class="filter-chip active" data-filter="all">همه کارها</div>
          <div class="filter-chip" data-filter="work">💼 کاری</div>
          <div class="filter-chip" data-filter="personal">🏠 شخصی</div>
          <div class="filter-chip" data-filter="urgent">🔥 فوری</div>
          <div class="filter-chip" data-filter="other">📌 متفرقه</div>
        </div>

        <div class="task-list" id="taskList"></div>
      </div>

      <!-- Notes View -->
      <div id="notesView" class="view-panel hidden-right">
        <input type="text" id="noteSearch" class="search-box" placeholder="🔍 جستجو در یادداشت‌ها..." oninput="renderNotes()" />
        <div class="notes-grid" id="notesList"></div>
      </div>
    </div>
  </div>

  <button class="fab" id="mainFab" onclick="handleFabClick()">+ افزودن کار جدید</button>

  <!-- Task Modal -->
  <div class="modal-backdrop" id="taskModal">
    <div class="modal">
      <h2 id="taskModalTitle">کار جدید</h2>
      <div class="form-group">
        <label>عنوان</label>
        <input type="text" id="tTitle" class="form-control" placeholder="مثلاً: خرید هفتگی یا جلسه" />
      </div>
      <div class="form-group">
        <label>توضیحات (اختیاری)</label>
        <textarea id="tDesc" class="form-control" rows="2" placeholder="جزئیات..."></textarea>
      </div>
      <div class="form-group">
        <label>چک‌لیست مراحل (اختیاری)</label>
        <div class="sub-builder">
          <input type="text" id="subInput" class="form-control" placeholder="مثلاً: خرید نان..." onkeydown="if(event.key==='Enter'){event.preventDefault();addDraftSub();}" />
          <button type="button" class="btn btn-ghost" style="flex:0 0 64px;" onclick="addDraftSub()">+</button>
        </div>
        <div class="sub-draft-list" id="draftSubList"></div>
      </div>
      <div class="row-2">
        <div class="form-group">
          <label>دسته‌بندی</label>
          <select id="tCat" class="form-control">
            <option value="work">💼 کاری</option>
            <option value="personal">🏠 شخصی</option>
            <option value="urgent">🔥 فوری</option>
            <option value="other">📌 متفرقه</option>
          </select>
        </div>
        <div class="form-group">
          <label>ساعت یادآور</label>
          <input type="time" id="tTime" class="form-control" />
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick="closeModal('taskModal')">انصراف</button>
        <button class="btn btn-primary" onclick="saveTask()">ذخیره</button>
      </div>
    </div>
  </div>

  <!-- Note Modal -->
  <div class="modal-backdrop" id="noteModal">
    <div class="modal">
      <h2 id="noteModalTitle">یادداشت جدید</h2>
      <input type="hidden" id="editNoteId" />
      <div class="form-group">
        <label>عنوان</label>
        <input type="text" id="nTitle" class="form-control" placeholder="عنوان یادداشت" />
      </div>
      <div class="form-group">
        <label>متن</label>
        <textarea id="nContent" class="form-control" rows="6" placeholder="متن یادداشت..."></textarea>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick="closeModal('noteModal')">انصراف</button>
        <button class="btn btn-primary" onclick="saveNote()">ذخیره</button>
      </div>
    </div>
  </div>

  <script>
    // ========== Reduce Motion ==========
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ========== Theme ==========
    const THEMES = ["dark", "light", "emerald"];
    let currentThemeIdx = parseInt(localStorage.getItem("jalali_theme_idx") || "0", 10);
    function applyTheme() {
      const t = THEMES[currentThemeIdx] || "dark";
      document.documentElement.setAttribute("data-theme", t);
      const meta = document.getElementById("metaThemeColor");
      const colors = { dark: "#0b1220", light: "#f0f4f8", emerald: "#041f18" };
      if (meta) meta.content = colors[t] || colors.dark;
    }
    function cycleTheme() {
      currentThemeIdx = (currentThemeIdx + 1) % THEMES.length;
      localStorage.setItem("jalali_theme_idx", currentThemeIdx);
      applyTheme();
    }
    applyTheme();

    // ========== Jalali helpers ==========
    function toJalali(gy, gm, gd) {
      const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
      let jy = (gy <= 1600) ? 0 : 979;
      gy -= (gy <= 1600) ? 621 : 1600;
      const gy2 = (gm > 2) ? (gy + 1) : gy;
      let days = (365 * gy) + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) +
                 Math.floor((gy2 + 399) / 400) - 80 + gd + g_d_m[gm - 1];
      jy += 33 * Math.floor(days / 12053);
      days %= 12053;
      jy += 4 * Math.floor(days / 1461);
      days %= 1461;
      jy += Math.floor((days - 1) / 365);
      if (days > 365) days = (days - 1) % 365;
      const jm = (days < 186) ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
      const jd = 1 + ((days < 186) ? (days % 31) : ((days - 186) % 30));
      return { jy, jm, jd };
    }
    function jalaliMonthLength(jy, jm) {
      if (jm <= 6) return 31;
      if (jm <= 11) return 30;
      const breaks = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
      let jp = breaks[0], jump = 0;
      for (let i = 1; i < breaks.length; i++) {
        const jm_b = breaks[i];
        jump = jm_b - jp;
        if (jy < jm_b) break;
        jp = jm_b;
      }
      let n = jy - jp;
      if (jump - n < 6) n = n - jump + Math.floor((jump + 4) / 33) * 33;
      let leap = (((n + 1) % 33) - 1) % 4;
      if (leap === -1) leap = 4;
      return leap === 0 ? 30 : 29;
    }
    function toGregorian(jy, jm, jd) {
      jy += 1595;
      let days = -355668 + (365 * jy) + (Math.floor(jy / 33) * 8) + Math.floor(((jy % 33) + 3) / 4) + jd + ((jm < 7) ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);
      let gy = 400 * Math.floor(days / 146097);
      days %= 146097;
      if (days > 36524) {
        gy += 100 * Math.floor(--days / 36524);
        days %= 36524;
        if (days >= 365) days++;
      }
      gy += 4 * Math.floor(days / 1461);
      days %= 1461;
      if (days > 365) {
        gy += Math.floor((days - 1) / 365);
        days = (days - 1) % 365;
      }
      let gd = days + 1;
      const sal_a = [0, 31, ((gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      let gm;
      for (gm = 1; gm <= 12 && gd > sal_a[gm]; gm++) gd -= sal_a[gm];
      return new Date(gy, gm - 1, gd);
    }

    const J_MONTHS = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
    const CAT_LABELS = { work: "💼 کاری", personal: "🏠 شخصی", urgent: "🔥 فوری", other: "📌 متفرقه" };

    const now = new Date();
    const todayJ = toJalali(now.getFullYear(), now.getMonth() + 1, now.getDate());
    let viewYear = todayJ.jy;
    let viewMonth = todayJ.jm;
    let selectedDateStr = formatJDate(todayJ.jy, todayJ.jm, todayJ.jd);
    let activeFilter = "all";
    let activeTab = "tasks";
    let tasks = JSON.parse(localStorage.getItem("jalali_planner_tasks") || "[]");
    let notes = JSON.parse(localStorage.getItem("jalali_planner_notes") || "[]");
    let draftSubtasks = [];
    let alarmInterval = null;
    let audioCtx = null;

    function formatJDate(y, m, d) {
      return \`\${y}-\${String(m).padStart(2, "0")}-\${String(d).padStart(2, "0")}\`;
    }
    function toPersianDigits(str) {
      return String(str).replace(/\\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
    }
    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
    }

    // ========== Tab switch + swipe ==========
    function switchTab(tab, fromSwipe) {
      if (tab === activeTab) return;
      const prev = activeTab;
      activeTab = tab;

      document.getElementById("tabTasksBtn").classList.toggle("active", tab === "tasks");
      document.getElementById("tabNotesBtn").classList.toggle("active", tab === "notes");
      document.getElementById("mainTabs").dataset.active = tab;

      const tasksView = document.getElementById("tasksView");
      const notesView = document.getElementById("notesView");

      if (prefersReducedMotion) {
        tasksView.className = "view-panel " + (tab === "tasks" ? "active" : "hidden");
        notesView.className = "view-panel " + (tab === "notes" ? "active" : "hidden");
        if (tab !== "tasks") tasksView.classList.add("hidden");
        if (tab !== "notes") notesView.classList.add("hidden");
      } else {
        if (tab === "notes") {
          tasksView.className = "view-panel hidden-left";
          notesView.className = "view-panel active";
        } else {
          notesView.className = "view-panel hidden-right";
          tasksView.className = "view-panel active";
        }
      }

      document.getElementById("mainFab").textContent = tab === "tasks" ? "+ افزودن کار جدید" : "+ یادداشت جدید";
      if (tab === "notes") renderNotes();
      if (!fromSwipe) pulseFab();
    }

    function handleFabClick() {
      pulseFab();
      if (activeTab === "tasks") openTaskModal();
      else openNoteModal();
    }

    function pulseFab() {
      if (prefersReducedMotion) return;
      const fab = document.getElementById("mainFab");
      fab.classList.remove("pulse");
      void fab.offsetWidth;
      fab.classList.add("pulse");
    }

    // Swipe gesture
    (function setupSwipe() {
      const wrap = document.getElementById("viewsWrap");
      let startX = 0, startY = 0, tracking = false;

      wrap.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
      }, { passive: true });

      wrap.addEventListener("touchend", (e) => {
        if (!tracking) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        // RTL: swipe right (positive dx) → previous (tasks), swipe left → notes
        if (dx > 0 && activeTab === "notes") switchTab("tasks", true);
        else if (dx < 0 && activeTab === "tasks") switchTab("notes", true);
      }, { passive: true });
    })();

    // Pull to refresh (simple)
    (function setupPTR() {
      const container = document.getElementById("mainContainer");
      const indicator = document.getElementById("ptrIndicator");
      let startY = 0, pulling = false;

      container.addEventListener("touchstart", (e) => {
        if (window.scrollY <= 0) {
          startY = e.touches[0].clientY;
          pulling = true;
        }
      }, { passive: true });

      container.addEventListener("touchmove", (e) => {
        if (!pulling) return;
        const dy = e.touches[0].clientY - startY;
        if (dy > 60) indicator.classList.add("visible");
        else indicator.classList.remove("visible");
      }, { passive: true });

      container.addEventListener("touchend", () => {
        if (indicator.classList.contains("visible")) {
          indicator.textContent = "در حال تازه‌سازی...";
          setTimeout(() => {
            renderCalendar();
            renderTasks();
            if (activeTab === "notes") renderNotes();
            indicator.classList.remove("visible");
            indicator.textContent = "↓ رها کنید تا تازه‌سازی شود";
          }, 500);
        }
        pulling = false;
      }, { passive: true });
    })();

    // ========== Calendar ==========
    function renderCalendar() {
      document.getElementById("calMonthLabel").textContent = \`\${J_MONTHS[viewMonth - 1]} \${toPersianDigits(viewYear)}\`;
      const container = document.getElementById("calendarDays");
      container.innerHTML = "";

      const firstDayGreg = toGregorian(viewYear, viewMonth, 1);
      const startWeekday = (firstDayGreg.getDay() + 1) % 7;
      const daysInMonth = jalaliMonthLength(viewYear, viewMonth);
      const todayStr = formatJDate(todayJ.jy, todayJ.jm, todayJ.jd);

      for (let i = 0; i < startWeekday; i++) container.appendChild(document.createElement("div"));

      for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = formatJDate(viewYear, viewMonth, d);
        const cell = document.createElement("div");
        cell.className = "day-cell";
        if (dateStr === todayStr) cell.classList.add("today");
        if (dateStr === selectedDateStr) cell.classList.add("selected");
        if (tasks.some(t => t.date === dateStr && !t.done)) cell.classList.add("has-task");
        cell.textContent = toPersianDigits(d);
        cell.onclick = () => {
          selectedDateStr = dateStr;
          renderCalendar();
          renderTasks();
        };
        container.appendChild(cell);
      }

      const [sy, sm, sd] = selectedDateStr.split("-").map(Number);
      document.getElementById("selectedDateTitle").textContent =
        selectedDateStr === todayStr ? \`امروز، \${toPersianDigits(sd)} \${J_MONTHS[sm - 1]}\` : \`\${toPersianDigits(sd)} \${J_MONTHS[sm - 1]} \${toPersianDigits(sy)}\`;
      document.getElementById("todaySubtitle").textContent =
        \`امروز: \${toPersianDigits(todayJ.jd)} \${J_MONTHS[todayJ.jm - 1]} \${toPersianDigits(todayJ.jy)}\`;
    }

    function changeMonth(delta) {
      viewMonth += delta;
      if (viewMonth > 12) { viewMonth = 1; viewYear++; }
      if (viewMonth < 1) { viewMonth = 12; viewYear--; }
      renderCalendar();
    }

    // ========== Tasks ==========
    function renderTasks() {
      const list = document.getElementById("taskList");
      list.innerHTML = "";
      const filtered = tasks.filter(t => t.date === selectedDateStr && (activeFilter === "all" || t.category === activeFilter));
      if (!filtered.length) {
        list.innerHTML = \`<div class="empty-state">هیچ کاری برای این روز ثبت نشده است ✨</div>\`;
        return;
      }
      filtered.forEach((task, i) => {
        const subs = task.subtasks || [];
        const doneSubs = subs.filter(s => s.done).length;
        const card = document.createElement("div");
        card.className = \`task-card cat-\${task.category} \${task.done ? "done" : ""} stagger-\${Math.min(i + 1, 5)}\`;
        card.dataset.id = task.id;
        card.innerHTML = \`
          <div class="task-top">
            <div class="checkbox" onclick="toggleTask('\${task.id}')">\${task.done ? "✓" : ""}</div>
            <div class="task-body">
              <div class="task-title">\${escapeHtml(task.title)}</div>
              \${task.desc ? \`<div class="task-desc">\${escapeHtml(task.desc)}</div>\` : ""}
              \${subs.length ? \`
                <div class="subtask-list">
                  \${subs.map((s, idx) => \`
                    <div class="subtask-item \${s.done ? "sub-done" : ""}" onclick="toggleSubtask('\${task.id}', \${idx})">
                      <span class="sub-check">\${s.done ? "✓" : ""}</span>
                      <span>\${escapeHtml(s.text)}</span>
                    </div>
                  \`).join("")}
                </div>
              \` : ""}
              <div class="task-meta">
                <span class="badge">\${CAT_LABELS[task.category]}</span>
                \${subs.length ? \`<span class="badge">☑️ \${toPersianDigits(doneSubs)}/\${toPersianDigits(subs.length)}</span>\` : ""}
                \${task.time ? \`<span class="badge alarm">⏰ \${toPersianDigits(task.time)}</span>\` : ""}
              </div>
            </div>
            <button class="delete-btn" onclick="deleteTask('\${task.id}')" aria-label="حذف">🗑️</button>
          </div>
        \`;

        // Long press to delete confirm-style feedback
        let pressTimer;
        card.addEventListener("touchstart", () => {
          pressTimer = setTimeout(() => {
            card.classList.add("long-pressing");
            if (navigator.vibrate) navigator.vibrate(30);
          }, 450);
        }, { passive: true });
        card.addEventListener("touchend", () => {
          clearTimeout(pressTimer);
          card.classList.remove("long-pressing");
        });
        card.addEventListener("touchmove", () => {
          clearTimeout(pressTimer);
          card.classList.remove("long-pressing");
        });

        list.appendChild(card);
      });
    }

    function openTaskModal() {
      document.getElementById("tTitle").value = "";
      document.getElementById("tDesc").value = "";
      document.getElementById("tTime").value = "";
      document.getElementById("subInput").value = "";
      draftSubtasks = [];
      renderDraftSubs();
      document.getElementById("taskModal").classList.add("open");
      setTimeout(() => document.getElementById("tTitle").focus(), 120);
    }

    function addDraftSub() {
      const inp = document.getElementById("subInput");
      const val = inp.value.trim();
      if (!val) return;
      draftSubtasks.push({ text: val, done: false });
      inp.value = "";
      renderDraftSubs();
    }
    function removeDraftSub(idx) {
      draftSubtasks.splice(idx, 1);
      renderDraftSubs();
    }
    function renderDraftSubs() {
      const box = document.getElementById("draftSubList");
      box.innerHTML = draftSubtasks.map((s, i) => \`
        <div class="sub-draft-chip">
          <span>• \${escapeHtml(s.text)}</span>
          <button type="button" onclick="removeDraftSub(\${i})" style="background:none;border:none;color:var(--danger);cursor:pointer;font-size:1rem;">✕</button>
        </div>
      \`).join("");
    }

    function saveTask() {
      const title = document.getElementById("tTitle").value.trim();
      if (!title) return;
      const pendingSub = document.getElementById("subInput").value.trim();
      if (pendingSub) draftSubtasks.push({ text: pendingSub, done: false });

      tasks.unshift({
        id: Date.now().toString(),
        title,
        desc: document.getElementById("tDesc").value.trim(),
        category: document.getElementById("tCat").value,
        time: document.getElementById("tTime").value,
        date: selectedDateStr,
        subtasks: draftSubtasks,
        done: false,
        notified: false
      });
      persist();
      closeModal("taskModal");
      renderCalendar();
      renderTasks();
      pulseFab();
    }

    function toggleTask(id) {
      const t = tasks.find(x => x.id === id);
      if (!t) return;
      const card = document.querySelector(\`.task-card[data-id="\${id}"]\`);
      if (card && !prefersReducedMotion) {
        card.classList.add("completing");
        setTimeout(() => {
          t.done = !t.done;
          persist();
          renderCalendar();
          renderTasks();
        }, 220);
      } else {
        t.done = !t.done;
        persist();
        renderCalendar();
        renderTasks();
      }
    }

    function toggleSubtask(taskId, subIdx) {
      const t = tasks.find(x => x.id === taskId);
      if (t && t.subtasks && t.subtasks[subIdx]) {
        t.subtasks[subIdx].done = !t.subtasks[subIdx].done;
        if (t.subtasks.length > 0 && t.subtasks.every(s => s.done)) t.done = true;
        persist();
        renderCalendar();
        renderTasks();
      }
    }

    function deleteTask(id) {
      const card = document.querySelector(\`.task-card[data-id="\${id}"]\`);
      if (card && !prefersReducedMotion) {
        card.style.transition = "transform 0.3s var(--ease), opacity 0.3s";
        card.style.transform = "translateX(40px) scale(0.95)";
        card.style.opacity = "0";
        setTimeout(() => {
          tasks = tasks.filter(x => x.id !== id);
          persist();
          renderCalendar();
          renderTasks();
        }, 280);
      } else {
        tasks = tasks.filter(x => x.id !== id);
        persist();
        renderCalendar();
        renderTasks();
      }
    }

    // ========== Notes ==========
    function renderNotes() {
      const list = document.getElementById("notesList");
      const q = (document.getElementById("noteSearch").value || "").trim().toLowerCase();
      const filtered = notes.filter(n =>
        (n.title || "").toLowerCase().includes(q) || (n.content || "").toLowerCase().includes(q)
      );
      if (!filtered.length) {
        list.innerHTML = \`<div class="empty-state">یادداشتی یافت نشد 📝</div>\`;
        return;
      }
      list.innerHTML = filtered.map((n, i) => \`
        <div class="note-card stagger-\${Math.min(i + 1, 5)}" onclick="openNoteModal('\${n.id}')">
          <div class="note-header">
            <div class="note-title">\${escapeHtml(n.title || "بدون عنوان")}</div>
            <button class="delete-btn" onclick="event.stopPropagation(); deleteNote('\${n.id}')" aria-label="حذف">🗑️</button>
          </div>
          <div class="note-content">\${escapeHtml(n.content)}</div>
          <div class="note-date">\${escapeHtml(n.dateLabel || "")}</div>
        </div>
      \`).join("");
    }

    function openNoteModal(id = null) {
      if (id) {
        const n = notes.find(x => x.id === id);
        if (!n) return;
        document.getElementById("noteModalTitle").textContent = "ویرایش یادداشت";
        document.getElementById("editNoteId").value = n.id;
        document.getElementById("nTitle").value = n.title;
        document.getElementById("nContent").value = n.content;
      } else {
        document.getElementById("noteModalTitle").textContent = "یادداشت جدید";
        document.getElementById("editNoteId").value = "";
        document.getElementById("nTitle").value = "";
        document.getElementById("nContent").value = "";
      }
      document.getElementById("noteModal").classList.add("open");
    }

    function saveNote() {
      const id = document.getElementById("editNoteId").value;
      const title = document.getElementById("nTitle").value.trim();
      const content = document.getElementById("nContent").value.trim();
      if (!title && !content) return;

      const d = new Date();
      const j = toJalali(d.getFullYear(), d.getMonth() + 1, d.getDate());
      const dateLabel = \`\${toPersianDigits(j.jd)} \${J_MONTHS[j.jm - 1]} \${toPersianDigits(j.jy)}\`;

      if (id) {
        const n = notes.find(x => x.id === id);
        if (n) { n.title = title || "بدون عنوان"; n.content = content; n.dateLabel = dateLabel; }
      } else {
        notes.unshift({ id: Date.now().toString(), title: title || "بدون عنوان", content, dateLabel });
      }
      persist();
      closeModal("noteModal");
      renderNotes();
      pulseFab();
    }

    function deleteNote(id) {
      notes = notes.filter(x => x.id !== id);
      persist();
      renderNotes();
    }

    function closeModal(id) {
      document.getElementById(id).classList.remove("open");
    }

    // Close modal on backdrop click
    document.querySelectorAll(".modal-backdrop").forEach(bd => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.remove("open");
      });
    });

    function persist() {
      localStorage.setItem("jalali_planner_tasks", JSON.stringify(tasks));
      localStorage.setItem("jalali_planner_notes", JSON.stringify(notes));
    }

    // Filter chips
    document.getElementById("filterBar").addEventListener("click", e => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      renderTasks();
    });

    // ========== Notifications & Alarm ==========
    function requestNotifPermission() {
      if (!("Notification" in window)) return;
      Notification.requestPermission();
    }

    function playBeep() {
      try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } catch (e) {}
    }

    function triggerAlarm(task) {
      document.getElementById("alarmText").textContent = task.title;
      document.getElementById("alarmBanner").classList.add("show");
      playBeep();
      clearInterval(alarmInterval);
      alarmInterval = setInterval(playBeep, 1500);
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("⏰ یادآور برنامه‌ریز", { body: task.title });
      }
    }

    function stopAlarm() {
      clearInterval(alarmInterval);
      document.getElementById("alarmBanner").classList.remove("show");
    }

    setInterval(() => {
      const d = new Date();
      const j = toJalali(d.getFullYear(), d.getMonth() + 1, d.getDate());
      const curDate = formatJDate(j.jy, j.jm, j.jd);
      const curTime = \`\${String(d.getHours()).padStart(2, "0")}:\${String(d.getMinutes()).padStart(2, "0")}\`;
      tasks.forEach(t => {
        if (!t.done && !t.notified && t.date === curDate && t.time === curTime) {
          t.notified = true;
          persist();
          triggerAlarm(t);
        }
      });
    }, 10000);

    // ========== Backup ==========
    function exportBackup() {
      const payload = { tasks, notes, exportedAt: new Date().toISOString() };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = \`planner-backup-\${selectedDateStr}.json\`;
      a.click();
    }

    function importBackup(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (Array.isArray(data)) {
            tasks = data;
          } else {
            if (Array.isArray(data.tasks)) tasks = data.tasks;
            if (Array.isArray(data.notes)) notes = data.notes;
          }
          persist();
          renderCalendar();
          renderTasks();
          renderNotes();
          alert("اطلاعات با موفقیت بازیابی شد ✅");
        } catch (err) {
          alert("فایل پشتیبان معتبر نیست.");
        }
      };
      reader.readAsText(file);
      event.target.value = "";
    }

    // Init
    renderCalendar();
    renderTasks();

    // Register SW
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" }
    });
  }
};
