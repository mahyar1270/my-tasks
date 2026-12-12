// Cloudflare Worker — کارهای من (بازنویسی کامل UI)
// مدرن · انیمیشن‌محور · سوایپ · Dark/Light · Reduce Motion · فونت شبنم

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/sw.js") {
      return new Response(`
const C="karhayeman-v4";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["/"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
self.addEventListener("push",e=>{const d=e.data?e.data.json():{title:"یادآور",body:"زمان کار رسیده"};e.waitUntil(self.registration.showNotification(d.title||"یادآور",{body:d.body||"",dir:"rtl",lang:"fa"}))});
`, { headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-cache" } });
    }

    if (url.pathname === "/manifest.json") {
      return new Response(JSON.stringify({
        name: "کارهای من", short_name: "کارهای من", start_url: "/", display: "standalone",
        background_color: "#0a0e17", theme_color: "#6366f1", lang: "fa", dir: "rtl",
        icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }]
      }), { headers: { "Content-Type": "application/manifest+json" } });
    }

    const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="dark">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>
<meta name="apple-mobile-web-app-title" content="کارهای من"/>
<meta name="theme-color" id="tc" content="#0a0e17"/>
<title>کارهای من</title>
<link rel="manifest" href="/manifest.json"/>
<link href="https://cdn.jsdelivr.net/gh/rastikerdar/shabnam-font@v5.0.1/dist/font-face.css" rel="stylesheet"/>
<style>
/* ── Tokens ── */
:root,[data-theme=dark]{
  --bg:#0a0e17;--bg2:#111827;--card:#161d2e;--card2:#1c2538;
  --line:rgba(255,255,255,.07);--txt:#f1f5f9;--mut:#8494a7;
  --p:#818cf8;--p2:#6366f1;--pt:#0a0e17;
  --ok:#34d399;--warn:#fbbf24;--bad:#f87171;--pink:#f472b6;
  --r:20px;--sh:0 12px 40px rgba(0,0,0,.4);
  --ease:cubic-bezier(.22,1,.36,1);--spring:cubic-bezier(.34,1.56,.64,1);
}
[data-theme=light]{
  --bg:#eef2f7;--bg2:#e2e8f0;--card:#fff;--card2:#f8fafc;
  --line:rgba(15,23,42,.08);--txt:#0f172a;--mut:#64748b;
  --p:#6366f1;--p2:#4f46e5;--pt:#fff;
  --ok:#059669;--warn:#d97706;--bad:#dc2626;--pink:#db2777;
  --sh:0 10px 30px rgba(15,23,42,.08);
}
[data-theme=night]{
  --bg:#05080f;--bg2:#0c1220;--card:#10182a;--card2:#152035;
  --line:rgba(99,102,241,.12);--txt:#e2e8f0;--mut:#7c8da3;
  --p:#a5b4fc;--p2:#818cf8;--pt:#05080f;
  --ok:#6ee7b7;--warn:#fcd34d;--bad:#fca5a5;--pink:#f9a8d4;
  --sh:0 14px 44px rgba(0,0,0,.55);
}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  .enter,.sheet,.fab,.nav-pill{animation:none!important;transform:none!important}
}

*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%}
body{
  font-family:'Shabnam',system-ui,sans-serif;
  background:var(--bg);color:var(--txt);
  overflow-x:hidden;
  padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);
}
button,input,select,textarea{font:inherit;color:inherit}

/* ── App shell ── */
#app{max-width:480px;margin:0 auto;min-height:100dvh;position:relative;padding-bottom:100px}

/* ── Top bar ── */
.top{
  display:flex;align-items:center;justify-content:space-between;
  padding:14px 18px 8px;position:sticky;top:0;z-index:30;
  background:linear-gradient(var(--bg) 70%,transparent);
  backdrop-filter:blur(12px);
}
.brand{display:flex;flex-direction:column;gap:2px}
.brand b{font-size:1.2rem;font-weight:800;letter-spacing:-.02em}
.brand span{font-size:.75rem;color:var(--mut);font-weight:600}
.top-acts{display:flex;gap:6px}
.ibtn{
  width:40px;height:40px;border-radius:14px;border:1px solid var(--line);
  background:var(--card);display:grid;place-items:center;cursor:pointer;
  font-size:1.05rem;transition:transform .2s var(--ease),background .2s;
  box-shadow:0 2px 8px rgba(0,0,0,.08);
}
.ibtn:active{transform:scale(.88)}

/* ── Hero ── */
.hero{
  margin:6px 16px 14px;padding:18px;border-radius:24px;
  background:linear-gradient(135deg,var(--p2),#7c3aed 60%,var(--pink));
  color:#fff;position:relative;overflow:hidden;
  box-shadow:0 16px 40px rgba(99,102,241,.35);
  animation:rise .55s var(--ease) both;
}
.hero::after{
  content:"";position:absolute;inset:-40% -20% auto auto;width:180px;height:180px;
  background:radial-gradient(circle,rgba(255,255,255,.25),transparent 70%);
  pointer-events:none;
}
.hero-row{display:flex;justify-content:space-between;align-items:flex-start;position:relative;z-index:1}
.hero h2{font-size:1.35rem;font-weight:800;line-height:1.3}
.hero p{font-size:.8rem;opacity:.85;margin-top:4px;font-weight:600}
.ring{
  width:56px;height:56px;border-radius:50%;
  background:conic-gradient(#fff var(--pct,0%),rgba(255,255,255,.2) 0);
  display:grid;place-items:center;flex-shrink:0;
}
.ring i{
  width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,.2);
  display:grid;place-items:center;font-size:.72rem;font-weight:800;
  backdrop-filter:blur(4px);
}
.hero-bar{
  height:6px;border-radius:99px;background:rgba(255,255,255,.22);
  margin-top:14px;overflow:hidden;position:relative;z-index:1;
}
.hero-bar span{
  display:block;height:100%;border-radius:99px;
  background:#fff;width:var(--pct,0%);
  transition:width .7s var(--ease);
}

/* ── Day strip ── */
.days{
  display:flex;gap:8px;overflow-x:auto;padding:0 16px 12px;
  scrollbar-width:none;animation:rise .55s var(--ease) .06s both;
}
.days::-webkit-scrollbar{display:none}
.dchip{
  flex:none;width:52px;padding:10px 0;border-radius:16px;
  background:var(--card);border:1px solid var(--line);
  display:flex;flex-direction:column;align-items:center;gap:3px;
  cursor:pointer;transition:transform .2s var(--ease),background .25s,border-color .25s,box-shadow .25s;
}
.dchip:active{transform:scale(.92)}
.dchip b{font-size:1.05rem;font-weight:800}
.dchip small{font-size:.68rem;color:var(--mut);font-weight:600}
.dchip.on{
  background:var(--p);color:var(--pt);border-color:var(--p);
  box-shadow:0 6px 18px rgba(99,102,241,.35);
}
.dchip.on small{color:var(--pt);opacity:.75}
.dchip.today:not(.on){border-color:var(--p)}
.dchip .dot{width:5px;height:5px;border-radius:50%;background:var(--warn);margin-top:2px}
.dchip.on .dot{background:var(--pt)}

/* ── Filters ── */
.filters{
  display:flex;gap:7px;overflow-x:auto;padding:0 16px 12px;
  scrollbar-width:none;animation:rise .55s var(--ease) .1s both;
}
.filters::-webkit-scrollbar{display:none}
.fchip{
  flex:none;padding:7px 14px;border-radius:99px;font-size:.78rem;font-weight:700;
  background:var(--card);border:1px solid var(--line);color:var(--mut);
  cursor:pointer;transition:all .22s var(--ease);
}
.fchip:active{transform:scale(.94)}
.fchip.on{background:var(--p);color:var(--pt);border-color:var(--p)}

/* ── Panels (swipe pages) ── */
.stage{position:relative;overflow:hidden;min-height:280px}
.panel{
  padding:0 16px;
  transition:transform .42s var(--ease),opacity .35s var(--ease);
  will-change:transform,opacity;
}
.panel.off-l{transform:translateX(28%);opacity:0;pointer-events:none;position:absolute;inset:0;padding:0 16px}
.panel.off-r{transform:translateX(-28%);opacity:0;pointer-events:none;position:absolute;inset:0;padding:0 16px}
.panel.on{transform:none;opacity:1;position:relative}

/* ── Task card ── */
.list{display:flex;flex-direction:column;gap:10px}
.tcard{
  background:var(--card);border:1px solid var(--line);border-radius:var(--r);
  padding:14px 14px 14px 12px;display:flex;gap:12px;align-items:flex-start;
  box-shadow:var(--sh);position:relative;overflow:hidden;
  transition:transform .28s var(--ease),opacity .3s,box-shadow .25s;
  animation:cardIn .48s var(--ease) both;
  border-right:4px solid var(--acc,var(--p));
}
.tcard:active{transform:scale(.98)}
.tcard.done{opacity:.5}
.tcard.done .tt{text-decoration:line-through}
.tcard.pop{animation:popOut .32s var(--ease) forwards}
.tcard.lp{transform:scale(.97);box-shadow:0 0 0 2px var(--p),var(--sh)}

.chk{
  width:26px;height:26px;border-radius:9px;border:2px solid var(--mut);
  flex:none;display:grid;place-items:center;cursor:pointer;margin-top:1px;
  transition:all .25s var(--spring);font-size:.85rem;color:#fff;
}
.chk:active{transform:scale(.82)}
.tcard.done .chk{background:var(--ok);border-color:var(--ok);animation:bounce .4s var(--spring)}

.tbody{flex:1;min-width:0}
.tt{font-weight:800;font-size:.95rem;letter-spacing:-.01em;margin-bottom:3px;word-break:break-word}
.td{font-size:.8rem;color:var(--mut);line-height:1.5;margin-bottom:6px}
.meta{display:flex;flex-wrap:wrap;gap:5px}
.badge{
  font-size:.7rem;font-weight:700;padding:3px 8px;border-radius:8px;
  background:var(--card2);color:var(--mut);
}
.badge.time{color:var(--warn);background:rgba(251,191,36,.12)}
.badge.sub{color:var(--p)}

.xbtn{
  background:none;border:0;color:var(--mut);font-size:1.05rem;
  padding:4px;cursor:pointer;border-radius:8px;transition:color .2s,transform .2s;
}
.xbtn:active{transform:scale(.85);color:var(--bad)}

/* subtasks */
.subs{margin:8px 0 4px;padding-right:8px;border-right:2px solid var(--line);display:flex;flex-direction:column;gap:5px}
.sub{display:flex;align-items:center;gap:8px;font-size:.8rem;cursor:pointer}
.sub.done span{text-decoration:line-through;color:var(--mut)}
.sc{
  width:16px;height:16px;border-radius:5px;border:1.5px solid var(--mut);
  display:grid;place-items:center;font-size:.65rem;flex:none;transition:all .2s;
}
.sub.done .sc{background:var(--p);border-color:var(--p);color:var(--pt)}

/* ── Notes ── */
.search{
  width:100%;padding:12px 14px;border-radius:16px;border:1px solid var(--line);
  background:var(--card);font-size:15px;outline:none;margin-bottom:12px;
  transition:border-color .25s,box-shadow .25s;
}
.search:focus{border-color:var(--p);box-shadow:0 0 0 3px rgba(129,140,248,.2)}
.ncard{
  background:var(--card);border:1px solid var(--line);border-radius:var(--r);
  padding:14px;margin-bottom:10px;cursor:pointer;box-shadow:var(--sh);
  transition:transform .22s var(--ease);animation:cardIn .45s var(--ease) both;
}
.ncard:active{transform:scale(.98)}
.nhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.nt{font-weight:800;font-size:.95rem}
.nc{font-size:.82rem;color:var(--mut);line-height:1.55;white-space:pre-wrap;
  display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.nd{font-size:.7rem;color:var(--p);margin-top:8px;font-weight:700}

.empty{text-align:center;padding:48px 16px;color:var(--mut);font-size:.9rem;animation:fade .4s both}

/* ── Bottom nav ── */
.nav{
  position:fixed;bottom:calc(12px + env(safe-area-inset-bottom));left:50%;
  transform:translateX(-50%);width:min(420px,calc(100% - 28px));
  background:var(--card);border:1px solid var(--line);border-radius:28px;
  display:flex;padding:6px;gap:4px;z-index:40;box-shadow:var(--sh);
  animation:navIn .5s var(--ease) .15s both;
}
.nav button{
  flex:1;border:0;background:none;padding:11px 0;border-radius:22px;
  font-size:.8rem;font-weight:700;color:var(--mut);cursor:pointer;
  transition:color .25s,background .25s;position:relative;z-index:1;
}
.nav button.on{color:var(--pt)}
.nav-pill{
  position:absolute;top:6px;bottom:6px;width:calc(50% - 6px);right:6px;
  background:var(--p);border-radius:22px;z-index:0;
  transition:transform .38s var(--ease);box-shadow:0 4px 14px rgba(99,102,241,.35);
}
.nav[data-tab=notes] .nav-pill{transform:translateX(-100%)}

/* ── FAB ── */
.fab{
  position:fixed;bottom:calc(78px + env(safe-area-inset-bottom));left:18px;
  width:56px;height:56px;border-radius:50%;border:0;
  background:linear-gradient(135deg,var(--p),var(--p2));color:#fff;
  font-size:1.7rem;font-weight:300;cursor:pointer;z-index:41;
  box-shadow:0 10px 28px rgba(99,102,241,.45);
  display:grid;place-items:center;line-height:1;
  transition:transform .25s var(--spring),box-shadow .25s;
  animation:fabIn .55s var(--spring) .2s both;
}
.fab:active{transform:scale(.88);box-shadow:0 4px 14px rgba(99,102,241,.3)}
.fab.spin{animation:spin45 .35s var(--spring)}

/* ── Sheet / Modal ── */
.overlay{
  position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:80;
  opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s;
  backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;
}
.overlay.open{opacity:1;visibility:visible}
.sheet{
  width:100%;max-width:480px;background:var(--card);
  border-radius:28px 28px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom));
  max-height:88dvh;overflow-y:auto;
  transform:translateY(105%);transition:transform .42s var(--ease);
}
.overlay.open .sheet{transform:none}
.handle{width:40px;height:4px;border-radius:99px;background:var(--line);margin:0 auto 14px}
.sheet h3{font-size:1.05rem;font-weight:800;margin-bottom:14px}
.fg{margin-bottom:12px}
.fg label{display:block;font-size:.75rem;color:var(--mut);font-weight:700;margin-bottom:5px}
.fc{
  width:100%;padding:11px 13px;border-radius:14px;border:1px solid var(--line);
  background:var(--bg);font-size:15px;outline:none;
  transition:border-color .2s,box-shadow .2s;
}
.fc:focus{border-color:var(--p);box-shadow:0 0 0 3px rgba(129,140,248,.18)}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.acts{display:flex;gap:10px;margin-top:16px}
.btn{
  flex:1;padding:13px;border:0;border-radius:14px;font-weight:800;font-size:.9rem;
  cursor:pointer;transition:transform .2s var(--ease);
}
.btn:active{transform:scale(.96)}
.btn-p{background:var(--p);color:var(--pt)}
.btn-g{background:var(--card2);color:var(--txt)}

.sub-add{display:flex;gap:6px;margin-bottom:8px}
.sub-list{display:flex;flex-direction:column;gap:5px;margin-bottom:8px}
.sub-chip{
  background:var(--bg);padding:8px 10px;border-radius:10px;font-size:.82rem;
  display:flex;justify-content:space-between;align-items:center;
  animation:cardIn .3s var(--ease) both;
}

/* ── Alarm ── */
.alarm{
  position:fixed;top:calc(12px + env(safe-area-inset-top));left:50%;
  transform:translateX(-50%) translateY(-140%);z-index:100;
  background:var(--warn);color:#0f172a;padding:12px 16px;border-radius:16px;
  font-weight:800;display:flex;align-items:center;gap:12px;max-width:92%;
  box-shadow:0 12px 32px rgba(0,0,0,.3);transition:transform .4s var(--ease);
}
.alarm.show{transform:translateX(-50%) translateY(0)}
.alarm button{background:#0f172a;color:#fff;border:0;padding:6px 12px;border-radius:10px;font-weight:700;cursor:pointer}

/* ── PTR ── */
.ptr{text-align:center;padding:6px;font-size:.75rem;color:var(--mut);font-weight:700;
  opacity:0;transform:translateY(-12px);transition:all .25s}
.ptr.on{opacity:1;transform:none}

/* ── Animations ── */
@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes cardIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@keyframes bounce{0%{transform:scale(.5)}55%{transform:scale(1.2)}100%{transform:scale(1)}}
@keyframes popOut{to{opacity:0;transform:translateX(48px) scale(.92)}}
@keyframes fabIn{from{opacity:0;transform:scale(.6) translateY(20px)}to{opacity:1;transform:none}}
@keyframes navIn{from{opacity:0;transform:translateX(-50%) translateY(24px)}to{opacity:1;transform:translateX(-50%)}}
@keyframes spin45{0%{transform:rotate(0)}50%{transform:rotate(45deg) scale(1.1)}100%{transform:rotate(0) scale(1)}}

.s1{animation-delay:.03s}.s2{animation-delay:.07s}.s3{animation-delay:.11s}
.s4{animation-delay:.15s}.s5{animation-delay:.19s}

/* ── Calendar mini ── */
.cal{
  background:var(--card);border:1px solid var(--line);border-radius:var(--r);
  padding:12px;margin-bottom:12px;box-shadow:var(--sh);
  animation:cardIn .5s var(--ease) both;
}
.cal-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.cal-h span{font-weight:800;font-size:.9rem}
.cal-h button{
  background:var(--card2);border:0;color:var(--txt);width:34px;height:34px;
  border-radius:10px;cursor:pointer;font-size:.9rem;transition:transform .2s;
}
.cal-h button:active{transform:scale(.9)}
.grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}
.wn{font-size:.68rem;color:var(--mut);padding:4px 0;font-weight:700}
.dy{
  aspect-ratio:1;border:0;border-radius:11px;background:none;color:var(--txt);
  font-size:.82rem;font-weight:700;cursor:pointer;position:relative;
  transition:transform .18s,background .2s,color .2s;
}
.dy:active{transform:scale(.88)}
.dy.today{box-shadow:inset 0 0 0 1.5px var(--p);color:var(--p)}
.dy.sel{background:var(--p);color:var(--pt);box-shadow:0 4px 12px rgba(99,102,241,.3)}
.dy i{position:absolute;bottom:3px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--warn)}
.dy.sel i{background:var(--pt)}
</style>
</head>
<body>
<div class="alarm" id="alarm"><span>⏰ <strong id="alarmTxt"></strong></span><button onclick="stopAlarm()">توقف</button></div>

<div id="app">
  <div class="ptr" id="ptr">↓ رها کنید برای تازه‌سازی</div>

  <header class="top">
    <div class="brand">
      <b id="title">امروز</b>
      <span id="sub">—</span>
    </div>
    <div class="top-acts">
      <button class="ibtn" onclick="cycleTheme()" aria-label="تم">🎨</button>
      <button class="ibtn" onclick="reqNotif()" aria-label="اعلان">🔔</button>
      <button class="ibtn" onclick="exportData()" aria-label="پشتیبان">💾</button>
      <button class="ibtn" onclick="document.getElementById('imp').click()" aria-label="بازیابی">📂</button>
      <input type="file" id="imp" accept=".json" hidden onchange="importData(event)"/>
    </div>
  </header>

  <section class="hero" id="hero">
    <div class="hero-row">
      <div>
        <h2 id="heroTitle">سلام 👋</h2>
        <p id="heroSub">کارهای امروزت آماده‌ست</p>
      </div>
      <div class="ring" id="ring" style="--pct:0%"><i id="ringTxt">۰٪</i></div>
    </div>
    <div class="hero-bar"><span id="heroBar"></span></div>
  </section>

  <div class="days" id="days"></div>

  <div class="filters" id="filters">
    <button class="fchip on" data-f="all">همه</button>
    <button class="fchip" data-f="work">💼 کاری</button>
    <button class="fchip" data-f="personal">🏠 شخصی</button>
    <button class="fchip" data-f="urgent">🔥 فوری</button>
    <button class="fchip" data-f="other">📌 دیگر</button>
  </div>

  <div class="stage" id="stage">
    <!-- Tasks -->
    <div class="panel on" id="pTasks">
      <div class="cal">
        <div class="cal-h">
          <button onclick="shiftMonth(-1)">◀</button>
          <span id="calLabel"></span>
          <button onclick="shiftMonth(1)">▶</button>
        </div>
        <div class="grid" id="wd"><div class="wn">ش</div><div class="wn">ی</div><div class="wn">د</div><div class="wn">س</div><div class="wn">چ</div><div class="wn">پ</div><div class="wn">ج</div></div>
        <div class="grid" id="calDays"></div>
      </div>
      <div class="list" id="taskList"></div>
    </div>
    <!-- Notes -->
    <div class="panel off-r" id="pNotes">
      <input class="search" id="noteQ" placeholder="🔍 جستجوی یادداشت..." oninput="drawNotes()"/>
      <div id="noteList"></div>
    </div>
  </div>
</div>

<button class="fab" id="fab" onclick="onFab()">+</button>

<nav class="nav" id="nav" data-tab="tasks">
  <div class="nav-pill"></div>
  <button class="on" data-tab="tasks" onclick="goTab('tasks')">📅 کارها</button>
  <button data-tab="notes" onclick="goTab('notes')">📝 یادداشت</button>
</nav>

<!-- Task sheet -->
<div class="overlay" id="taskSheet">
  <div class="sheet">
    <div class="handle"></div>
    <h3>کار جدید</h3>
    <div class="fg"><label>عنوان</label><input class="fc" id="tTitle" placeholder="مثلاً جلسه یا خرید"/></div>
    <div class="fg"><label>توضیح</label><textarea class="fc" id="tDesc" rows="2" placeholder="اختیاری"></textarea></div>
    <div class="fg">
      <label>مراحل</label>
      <div class="sub-add">
        <input class="fc" id="subIn" placeholder="مرحله..." onkeydown="if(event.key==='Enter'){event.preventDefault();addSub()}"/>
        <button class="btn btn-g" style="flex:0 0 56px" onclick="addSub()">+</button>
      </div>
      <div class="sub-list" id="subList"></div>
    </div>
    <div class="row2">
      <div class="fg"><label>دسته</label>
        <select class="fc" id="tCat">
          <option value="work">💼 کاری</option>
          <option value="personal">🏠 شخصی</option>
          <option value="urgent">🔥 فوری</option>
          <option value="other">📌 دیگر</option>
        </select>
      </div>
      <div class="fg"><label>یادآور</label><input class="fc" id="tTime" type="time"/></div>
    </div>
    <div class="acts">
      <button class="btn btn-g" onclick="closeSheet('taskSheet')">انصراف</button>
      <button class="btn btn-p" onclick="saveTask()">ذخیره</button>
    </div>
  </div>
</div>

<!-- Note sheet -->
<div class="overlay" id="noteSheet">
  <div class="sheet">
    <div class="handle"></div>
    <h3 id="nSheetTitle">یادداشت جدید</h3>
    <input type="hidden" id="nId"/>
    <div class="fg"><label>عنوان</label><input class="fc" id="nTitle" placeholder="عنوان"/></div>
    <div class="fg"><label>متن</label><textarea class="fc" id="nBody" rows="6" placeholder="متن یادداشت..."></textarea></div>
    <div class="acts">
      <button class="btn btn-g" onclick="closeSheet('noteSheet')">انصراف</button>
      <button class="btn btn-p" onclick="saveNote()">ذخیره</button>
    </div>
  </div>
</div>

<script>
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const THEMES = ["dark","light","night"];
let themeIdx = +localStorage.getItem("km_theme") || 0;
function applyTheme(){
  const t = THEMES[themeIdx] || "dark";
  document.documentElement.dataset.theme = t;
  document.getElementById("tc").content = {dark:"#0a0e17",light:"#eef2f7",night:"#05080f"}[t];
}
function cycleTheme(){ themeIdx = (themeIdx+1)%THEMES.length; localStorage.setItem("km_theme",themeIdx); applyTheme(); }
applyTheme();

/* Jalali */
function toJ(gy,gm,gd){
  const gdm=[0,31,59,90,120,151,181,212,243,273,304,334];
  let jy=gy<=1600?0:979; gy-=gy<=1600?621:1600;
  const gy2=gm>2?gy+1:gy;
  let days=365*gy+Math.floor((gy2+3)/4)-Math.floor((gy2+99)/100)+Math.floor((gy2+399)/400)-80+gd+gdm[gm-1];
  jy+=33*Math.floor(days/12053); days%=12053;
  jy+=4*Math.floor(days/1461); days%=1461;
  jy+=Math.floor((days-1)/365); if(days>365) days=(days-1)%365;
  const jm=days<186?1+Math.floor(days/31):7+Math.floor((days-186)/30);
  const jd=1+(days<186?days%31:(days-186)%30);
  return {jy,jm,jd};
}
function jLen(jy,jm){
  if(jm<=6) return 31; if(jm<=11) return 30;
  const b=[-61,9,38,199,426,686,756,818,1111,1181,1210,1635,2060,2097,2192,2262,2324,2394,2456,3178];
  let jp=b[0],jump=0;
  for(let i=1;i<b.length;i++){jump=b[i]-jp;if(jy<b[i])break;jp=b[i]}
  let n=jy-jp; if(jump-n<6) n=n-jump+Math.floor((jump+4)/33)*33;
  let leap=(((n+1)%33)-1)%4; if(leap===-1) leap=4;
  return leap===0?30:29;
}
function toG(jy,jm,jd){
  jy+=1595;
  let days=-355668+365*jy+Math.floor(jy/33)*8+Math.floor(((jy%33)+3)/4)+jd+(jm<7?(jm-1)*31:(jm-7)*30+186);
  let gy=400*Math.floor(days/146097); days%=146097;
  if(days>36524){gy+=100*Math.floor(--days/36524);days%=36524;if(days>=365)days++}
  gy+=4*Math.floor(days/1461); days%=1461;
  if(days>365){gy+=Math.floor((days-1)/365);days=(days-1)%365}
  let gd=days+1;
  const sa=[0,31,((gy%4===0&&gy%100!==0)||gy%400===0)?29:28,31,30,31,30,31,31,30,31,30,31];
  let gm; for(gm=1;gm<=12&&gd>sa[gm];gm++) gd-=sa[gm];
  return new Date(gy,gm-1,gd);
}
const JM=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];
const CAT={work:"💼 کاری",personal:"🏠 شخصی",urgent:"🔥 فوری",other:"📌 دیگر"};
const ACC={work:"var(--p)",personal:"var(--ok)",urgent:"var(--bad)",other:"var(--pink)"};

const now=new Date();
const todayJ=toJ(now.getFullYear(),now.getMonth()+1,now.getDate());
let vY=todayJ.jy, vM=todayJ.jm;
let sel=fmt(todayJ.jy,todayJ.jm,todayJ.jd);
let filter="all", tab="tasks";
let tasks=JSON.parse(localStorage.getItem("km_tasks")||"[]");
let notes=JSON.parse(localStorage.getItem("km_notes")||"[]");
let draftSubs=[];
let alarmT=null, actx=null;

function fmt(y,m,d){return y+"-"+String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0")}
function pd(s){return String(s).replace(/\\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d])}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;","'":"&#39;"}[m]))}
function save(){localStorage.setItem("km_tasks",JSON.stringify(tasks));localStorage.setItem("km_notes",JSON.stringify(notes))}

/* Tabs + swipe */
function goTab(t, fromSwipe){
  if(t===tab) return;
  tab=t;
  document.getElementById("nav").dataset.tab=t;
  document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));
  const a=document.getElementById("pTasks"), b=document.getElementById("pNotes");
  if(RM){
    a.className="panel "+(t==="tasks"?"on":"off-l");
    b.className="panel "+(t==="notes"?"on":"off-r");
  } else if(t==="notes"){
    a.className="panel off-l"; b.className="panel on";
  } else {
    b.className="panel off-r"; a.className="panel on";
  }
  if(t==="notes") drawNotes();
  if(!fromSwipe) spinFab();
}

(function swipe(){
  const st=document.getElementById("stage");
  let x0=0,y0=0,ok=false;
  st.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;ok=true},{passive:true});
  st.addEventListener("touchend",e=>{
    if(!ok)return;ok=false;
    const dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.3)return;
    if(dx>0&&tab==="notes") goTab("tasks",true);
    else if(dx<0&&tab==="tasks") goTab("notes",true);
  },{passive:true});
})();

/* PTR */
(function ptr(){
  const el=document.getElementById("ptr");
  let y0=0,pull=false;
  document.getElementById("app").addEventListener("touchstart",e=>{if(scrollY<=0){y0=e.touches[0].clientY;pull=true}},{passive:true});
  document.getElementById("app").addEventListener("touchmove",e=>{
    if(!pull)return;
    if(e.touches[0].clientY-y0>55) el.classList.add("on"); else el.classList.remove("on");
  },{passive:true});
  document.getElementById("app").addEventListener("touchend",()=>{
    if(el.classList.contains("on")){
      el.textContent="در حال تازه‌سازی...";
      setTimeout(()=>{drawAll();el.classList.remove("on");el.textContent="↓ رها کنید برای تازه‌سازی"},450);
    }
    pull=false;
  },{passive:true});
})();

/* Hero + progress */
function updateHero(){
  const dayTasks=tasks.filter(t=>t.date===sel);
  const done=dayTasks.filter(t=>t.done).length;
  const total=dayTasks.length;
  const pct=total?Math.round(done/total*100):0;
  document.getElementById("ring").style.setProperty("--pct",pct+"%");
  document.getElementById("ringTxt").textContent=pd(pct)+"٪";
  document.getElementById("heroBar").style.width=pct+"%";
  const [y,m,d]=sel.split("-").map(Number);
  const isToday=sel===fmt(todayJ.jy,todayJ.jm,todayJ.jd);
  document.getElementById("title").textContent=isToday?"امروز":pd(d)+" "+JM[m-1];
  document.getElementById("sub").textContent=pd(todayJ.jd)+" "+JM[todayJ.jm-1]+" "+pd(todayJ.jy);
  document.getElementById("heroTitle").textContent=isToday?"سلام 👋":pd(d)+" "+JM[m-1];
  document.getElementById("heroSub").textContent=total
    ? (done===total?"همه کارها انجام شد ✨":pd(done)+" از "+pd(total)+" انجام شده")
    :"هنوز کاری ثبت نشده";
}

/* Day strip */
function drawDays(){
  const box=document.getElementById("days");
  box.innerHTML="";
  const base=toG(todayJ.jy,todayJ.jm,todayJ.jd);
  for(let i=-2;i<=4;i++){
    const dt=new Date(base); dt.setDate(base.getDate()+i);
    const j=toJ(dt.getFullYear(),dt.getMonth()+1,dt.getDate());
    const key=fmt(j.jy,j.jm,j.jd);
    const el=document.createElement("button");
    el.className="dchip"+(key===sel?" on":"")+(key===fmt(todayJ.jy,todayJ.jm,todayJ.jd)?" today":"");
    el.innerHTML="<small>"+["ی","د","س","چ","پ","ج","ش"][(dt.getDay()+1)%7]+"</small><b>"+pd(j.jd)+"</b>"
      +(tasks.some(t=>t.date===key&&!t.done)?'<span class="dot"></span>':"");
    el.onclick=()=>{sel=key;vY=j.jy;vM=j.jm;drawAll()};
    box.appendChild(el);
  }
}

/* Calendar */
function drawCal(){
  document.getElementById("calLabel").textContent=JM[vM-1]+" "+pd(vY);
  const box=document.getElementById("calDays"); box.innerHTML="";
  const first=toG(vY,vM,1);
  const start=(first.getDay()+1)%7;
  const len=jLen(vY,vM);
  const todayStr=fmt(todayJ.jy,todayJ.jm,todayJ.jd);
  for(let i=0;i<start;i++) box.appendChild(document.createElement("div"));
  for(let d=1;d<=len;d++){
    const key=fmt(vY,vM,d);
    const b=document.createElement("button");
    b.className="dy"+(key===todayStr?" today":"")+(key===sel?" sel":"");
    b.textContent=pd(d);
    if(tasks.some(t=>t.date===key&&!t.done)) b.innerHTML+= "<i></i>";
    b.onclick=()=>{sel=key;drawAll()};
    box.appendChild(b);
  }
}
function shiftMonth(d){vM+=d;if(vM>12){vM=1;vY++}if(vM<1){vM=12;vY--}drawCal()}

/* Tasks */
function drawTasks(){
  const list=document.getElementById("taskList");
  const items=tasks.filter(t=>t.date===sel&&(filter==="all"||t.category===filter));
  if(!items.length){list.innerHTML='<div class="empty">کاری برای این روز نیست ✨</div>';return}
  list.innerHTML="";
  items.forEach((t,i)=>{
    const subs=t.subtasks||[];
    const ds=subs.filter(s=>s.done).length;
    const card=document.createElement("div");
    card.className="tcard"+(t.done?" done":"")+" s"+Math.min(i+1,5);
    card.style.setProperty("--acc",ACC[t.category]||ACC.work);
    card.dataset.id=t.id;
    card.innerHTML=\`
      <div class="chk" onclick="toggleTask('\${t.id}')">\${t.done?"✓":""}</div>
      <div class="tbody">
        <div class="tt">\${esc(t.title)}</div>
        \${t.desc?\`<div class="td">\${esc(t.desc)}</div>\`:""}
        \${subs.length?\`<div class="subs">\${subs.map((s,si)=>\`
          <div class="sub \${s.done?"done":""}" onclick="toggleSub('\${t.id}',\${si})">
            <span class="sc">\${s.done?"✓":""}</span><span>\${esc(s.text)}</span>
          </div>\`).join("")}</div>\`:""}
        <div class="meta">
          <span class="badge">\${CAT[t.category]}</span>
          \${subs.length?\`<span class="badge sub">☑️ \${pd(ds)}/\${pd(subs.length)}</span>\`:""}
          \${t.time?\`<span class="badge time">⏰ \${pd(t.time)}</span>\`:""}
        </div>
      </div>
      <button class="xbtn" onclick="delTask('\${t.id}')">🗑️</button>\`;
    // long-press
    let tm;
    card.addEventListener("touchstart",()=>{tm=setTimeout(()=>{card.classList.add("lp");if(navigator.vibrate)navigator.vibrate(25)},420)},{passive:true});
    card.addEventListener("touchend",()=>{clearTimeout(tm);card.classList.remove("lp")});
    card.addEventListener("touchmove",()=>{clearTimeout(tm);card.classList.remove("lp")});
    list.appendChild(card);
  });
}

function toggleTask(id){
  const t=tasks.find(x=>x.id===id); if(!t) return;
  const card=document.querySelector('.tcard[data-id="'+id+'"]');
  if(card&&!RM){
    card.classList.add("pop");
    setTimeout(()=>{t.done=!t.done;save();drawAll()},260);
  } else {t.done=!t.done;save();drawAll()}
}
function toggleSub(tid,si){
  const t=tasks.find(x=>x.id===tid);
  if(t&&t.subtasks&&t.subtasks[si]){
    t.subtasks[si].done=!t.subtasks[si].done;
    if(t.subtasks.every(s=>s.done)) t.done=true;
    save();drawAll();
  }
}
function delTask(id){
  const card=document.querySelector('.tcard[data-id="'+id+'"]');
  if(card&&!RM){
    card.classList.add("pop");
    setTimeout(()=>{tasks=tasks.filter(x=>x.id!==id);save();drawAll()},280);
  } else {tasks=tasks.filter(x=>x.id!==id);save();drawAll()}
}

/* Task sheet */
function openTask(){
  document.getElementById("tTitle").value="";
  document.getElementById("tDesc").value="";
  document.getElementById("tTime").value="";
  document.getElementById("subIn").value="";
  draftSubs=[]; drawSubs();
  openSheet("taskSheet");
  setTimeout(()=>document.getElementById("tTitle").focus(),150);
}
function addSub(){
  const v=document.getElementById("subIn").value.trim();
  if(!v) return;
  draftSubs.push({text:v,done:false});
  document.getElementById("subIn").value="";
  drawSubs();
}
function drawSubs(){
  document.getElementById("subList").innerHTML=draftSubs.map((s,i)=>
    \`<div class="sub-chip"><span>• \${esc(s.text)}</span>
     <button onclick="draftSubs.splice(\${i},1);drawSubs()" style="background:none;border:0;color:var(--bad);cursor:pointer">✕</button></div>\`
  ).join("");
}
function saveTask(){
  const title=document.getElementById("tTitle").value.trim();
  if(!title) return;
  const pending=document.getElementById("subIn").value.trim();
  if(pending) draftSubs.push({text:pending,done:false});
  tasks.unshift({
    id:Date.now().toString(), title,
    desc:document.getElementById("tDesc").value.trim(),
    category:document.getElementById("tCat").value,
    time:document.getElementById("tTime").value,
    date:sel, subtasks:draftSubs, done:false, notified:false
  });
  save(); closeSheet("taskSheet"); drawAll(); spinFab();
}

/* Notes */
function drawNotes(){
  const q=(document.getElementById("noteQ").value||"").trim().toLowerCase();
  const list=document.getElementById("noteList");
  const items=notes.filter(n=>(n.title||"").toLowerCase().includes(q)||(n.content||"").toLowerCase().includes(q));
  if(!items.length){list.innerHTML='<div class="empty">یادداشتی نیست 📝</div>';return}
  list.innerHTML=items.map((n,i)=>\`
    <div class="ncard s\${Math.min(i+1,5)}" onclick="openNote('\${n.id}')">
      <div class="nhead"><div class="nt">\${esc(n.title||"بدون عنوان")}</div>
      <button class="xbtn" onclick="event.stopPropagation();delNote('\${n.id}')">🗑️</button></div>
      <div class="nc">\${esc(n.content)}</div>
      <div class="nd">\${esc(n.dateLabel||"")}</div>
    </div>\`).join("");
}
function openNote(id){
  if(id){
    const n=notes.find(x=>x.id===id); if(!n) return;
    document.getElementById("nSheetTitle").textContent="ویرایش یادداشت";
    document.getElementById("nId").value=n.id;
    document.getElementById("nTitle").value=n.title;
    document.getElementById("nBody").value=n.content;
  } else {
    document.getElementById("nSheetTitle").textContent="یادداشت جدید";
    document.getElementById("nId").value="";
    document.getElementById("nTitle").value="";
    document.getElementById("nBody").value="";
  }
  openSheet("noteSheet");
}
function saveNote(){
  const id=document.getElementById("nId").value;
  const title=document.getElementById("nTitle").value.trim();
  const content=document.getElementById("nBody").value.trim();
  if(!title&&!content) return;
  const d=new Date(); const j=toJ(d.getFullYear(),d.getMonth()+1,d.getDate());
  const label=pd(j.jd)+" "+JM[j.jm-1]+" "+pd(j.jy);
  if(id){
    const n=notes.find(x=>x.id===id);
    if(n){n.title=title||"بدون عنوان";n.content=content;n.dateLabel=label}
  } else {
    notes.unshift({id:Date.now().toString(),title:title||"بدون عنوان",content,dateLabel:label});
  }
  save(); closeSheet("noteSheet"); drawNotes(); spinFab();
}
function delNote(id){notes=notes.filter(x=>x.id!==id);save();drawNotes()}

/* Sheets */
function openSheet(id){document.getElementById(id).classList.add("open")}
function closeSheet(id){document.getElementById(id).classList.remove("open")}
document.querySelectorAll(".overlay").forEach(o=>{
  o.addEventListener("click",e=>{if(e.target===o)o.classList.remove("open")});
});

/* FAB */
function onFab(){spinFab(); if(tab==="tasks") openTask(); else openNote()}
function spinFab(){
  if(RM) return;
  const f=document.getElementById("fab");
  f.classList.remove("spin"); void f.offsetWidth; f.classList.add("spin");
}

/* Filters */
document.getElementById("filters").addEventListener("click",e=>{
  const c=e.target.closest(".fchip"); if(!c) return;
  document.querySelectorAll(".fchip").forEach(x=>x.classList.remove("on"));
  c.classList.add("on"); filter=c.dataset.f; drawTasks();
});

/* Notif + alarm */
function reqNotif(){if("Notification" in window) Notification.requestPermission()}
function beep(){
  try{
    actx=actx||new(AudioContext||webkitAudioContext)();
    if(actx.state==="suspended") actx.resume();
    const o=actx.createOscillator(),g=actx.createGain();
    o.type="sine"; o.frequency.value=880; g.gain.value=.18;
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime+.35);
  }catch(e){}
}
function triggerAlarm(t){
  document.getElementById("alarmTxt").textContent=t.title;
  document.getElementById("alarm").classList.add("show");
  beep(); clearInterval(alarmT); alarmT=setInterval(beep,1400);
  if("Notification" in window&&Notification.permission==="granted")
    new Notification("⏰ یادآور",{body:t.title});
}
function stopAlarm(){clearInterval(alarmT);document.getElementById("alarm").classList.remove("show")}
setInterval(()=>{
  const d=new Date(), j=toJ(d.getFullYear(),d.getMonth()+1,d.getDate());
  const cd=fmt(j.jy,j.jm,j.jd);
  const ct=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
  tasks.forEach(t=>{
    if(!t.done&&!t.notified&&t.date===cd&&t.time===ct){t.notified=true;save();triggerAlarm(t)}
  });
},10000);

/* Backup */
function exportData(){
  const blob=new Blob([JSON.stringify({tasks,notes,at:new Date().toISOString()},null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
  a.download="karha-"+sel+".json"; a.click();
}
function importData(ev){
  const f=ev.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=e=>{
    try{
      const d=JSON.parse(e.target.result);
      if(Array.isArray(d)) tasks=d;
      else{if(Array.isArray(d.tasks))tasks=d.tasks;if(Array.isArray(d.notes))notes=d.notes}
      save(); drawAll(); alert("بازیابی شد ✅");
    }catch(err){alert("فایل نامعتبر")}
  };
  r.readAsText(f); ev.target.value="";
}

function drawAll(){updateHero();drawDays();drawCal();drawTasks()}
drawAll();

if("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(()=>{});
</script>
</body>
</html>`;

    return new Response(html, {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" }
    });
  }
};
