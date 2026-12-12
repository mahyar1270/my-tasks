// Cloudflare Worker: To-Do app + reminders + API + offline SW
// Deploy: wrangler deploy

// ═══════════════════════════════════════════════════════════════════════════
// APP HTML
// ═══════════════════════════════════════════════════════════════════════════
const APP = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<script>
function _e(t){var d=document.createElement('pre');d.style.cssText='white-space:pre-wrap;padding:12px;margin:0;color:#c00;direction:ltr;font-size:13px';d.textContent=t;(document.body||document.documentElement).appendChild(d)}
window.addEventListener('error',function(e){if(e.lineno>0)_e('ERR: '+e.message+' @'+e.lineno+':'+e.colno)});
window.addEventListener('unhandledrejection',function(e){_e('REJ: '+(e.reason&&e.reason.message||e.reason))});
</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="کارهای من">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#f3f6fc" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#080c18" media="(prefers-color-scheme: dark)">
<title>کارهای من</title>
<link rel="manifest" href="/manifest.json">
<link rel="apple-touch-icon" href="/icon.png">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<script>
(function(){
  var p = 'auto';
  try { p = localStorage.getItem('theme') || 'auto'; } catch(e){}
  var dark = p === 'dark' || (p === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.pref = p;
})();
</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;800&display=swap');

/* ══════════════ THEME ══════════════ */
:root, [data-theme="light"]{
  --bg:#f3f6fc; --card:#fff; --tx:#0e1a33; --mu:#6b7794;
  --pr:#0b3a8f; --gd:#f5b800; --bd:#e1e7f3;
  --glass:rgba(255,255,255,.72);
  --glass-bd:rgba(255,255,255,.4);
  --shadow-soft:0 4px 14px -6px rgba(11,58,143,.22);
  --shadow:0 8px 18px -10px rgba(11,58,143,.35);
  color-scheme:light;
}
[data-theme="dark"]{
  --bg:#080c18; --card:#131a30; --tx:#e8eeff; --mu:#8a94b5;
  --pr:#6d8dff; --gd:#f5c518; --bd:#1f2740;
  --glass:rgba(19,26,48,.72);
  --glass-bd:rgba(255,255,255,.06);
  --shadow-soft:0 4px 14px -6px rgba(0,0,0,.55);
  --shadow:0 8px 18px -10px rgba(0,0,0,.65);
  color-scheme:dark;
}

/* ══════════════ BASE ══════════════ */
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:var(--bg);color:var(--tx);
  font-family:'Vazirmatn',-apple-system,Tahoma,sans-serif}
:root{padding-top:env(safe-area-inset-top,0px)}
#app{max-width:520px;margin:0 auto;padding:12px 14px 170px}
h1{font-size:20px;margin:6px 0 10px}
.chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:8px}
.chip{flex:none;padding:6px 12px;border-radius:99px;border:1px solid var(--bd);background:var(--card);font-size:13px;color:var(--tx);box-shadow:0 2px 6px -3px rgba(11,58,143,.35)}
.chip.on{background:var(--pr);color:#fff;border-color:var(--pr)}
.task{display:flex;align-items:center;gap:10px;border-radius:16px;padding:12px 14px;margin:8px 0;border-inline-start:6px solid var(--c)}
.task.done{opacity:.85}
.chk{width:26px;height:26px;border-radius:50%;border:2px solid var(--c);background:none;flex:none;color:#fff;font-size:14px;cursor:pointer}
.task.done .chk{background:var(--c)}
.t{flex:1;font-size:15px;text-align:start}.s{font-size:13px;color:var(--mu);margin-top:2px}
.x{border:0;background:none;color:var(--mu);font-size:17px;padding:2px;cursor:pointer}
.cal{background:var(--card);border-radius:16px;padding:10px;box-shadow:var(--shadow-soft)}
.ch{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-weight:700}
.ch button{border:0;background:var(--bg);color:var(--tx);width:34px;height:34px;border-radius:10px;font-size:16px;cursor:pointer}
.g{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}
.wd{font-size:11px;color:var(--mu);padding:4px 0}
.dy{aspect-ratio:1;border:0;border-radius:10px;background:none;color:var(--tx);font-size:14px;position:relative;cursor:pointer}
.dy.today{border:1.5px solid var(--pr)}.dy.sel{background:var(--pr);color:#fff}
.dy i{position:absolute;bottom:4px;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:var(--pr)}
.dy.sel i{background:#fff}
.nav{position:fixed;left:14px;right:14px;bottom:calc(10px + env(safe-area-inset-bottom,0px));display:flex;background:rgba(255,255,255,.86);backdrop-filter:blur(14px);border:1px solid var(--bd);border-radius:30px;padding:6px;gap:4px;box-shadow:0 8px 24px rgba(11,58,143,.18);z-index:5}
[data-theme="dark"] .nav{background:rgba(19,26,48,.86)}
.nav button{flex:1;border:0;background:none;padding:10px 0 8px;color:var(--mu);cursor:pointer;border-radius:24px;display:flex;flex-direction:column;align-items:center;gap:3px}
.nav button.on{color:#1a1300;flex:2;font-weight:700;background:linear-gradient(135deg,#ffd25a,#f5b800)}
.fab{position:fixed;bottom:calc(104px + env(safe-area-inset-bottom,0px));left:18px;width:56px;height:56px;border-radius:50%;border:0;background:linear-gradient(135deg,var(--pr),#2a74e6);color:#fff;font-size:30px;box-shadow:0 12px 24px -6px var(--pr);z-index:6;cursor:pointer}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;z-index:20}
.sh{background:var(--card);width:100%;max-width:520px;margin:0 auto;border-radius:20px 20px 0 0;padding:16px;max-height:90vh;overflow:auto;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}
label{display:block;font-size:12px;color:var(--mu);margin:10px 0 4px}
input,select,textarea{width:100%;padding:10px;border-radius:10px;border:1px solid var(--bd);background:var(--bg);color:var(--tx);font:inherit;font-size:16px}
.row{display:flex;gap:8px}.row>*{flex:1}
.pill{padding:8px 4px;border-radius:10px;border:1px solid var(--bd);background:var(--bg);color:var(--tx);font-size:13px;cursor:pointer}
.pill.on{background:var(--pr);color:#fff;border-color:var(--pr)}
.btn{width:100%;padding:13px;border:0;border-radius:12px;background:var(--pr);color:#fff;font-size:16px;margin-top:14px;cursor:pointer}
.btn.g2{background:var(--bg);color:var(--tx)}
.empty{text-align:center;color:var(--mu);padding:40px 0}
.al{background:#e5484d;color:#fff;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px;padding:30px;animation:fl 1s infinite}
@keyframes fl{50%{background:#b3262b}}
.al b{font-size:26px}.al button{padding:14px 40px;border-radius:14px;border:0;font-size:18px;background:#fff;color:#b3262b;cursor:pointer}
.hint{font-size:12px;color:var(--mu);background:var(--card);border-radius:12px;padding:10px;margin:8px 0}
.top{display:flex;justify-content:space-between;align-items:center;padding:4px 2px}
.ttl{font-weight:800;font-size:18px;color:var(--pr);cursor:pointer}.ttl span{font-size:12px;color:var(--mu)}
.gear{border:0;background:var(--card);width:38px;height:38px;border-radius:12px;font-size:17px;box-shadow:0 1px 4px rgba(11,58,143,.12);cursor:pointer}
.ds{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px}
.dc{flex:none;width:50px;padding:8px 0;border-radius:16px;border:0;background:var(--card);color:var(--tx);display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;box-shadow:0 4px 10px -6px rgba(11,58,143,.4)}
.dc b{font-size:17px}.dc small{font-size:11px;color:var(--mu)}
.dc.on{background:linear-gradient(135deg,#ffd25a,#f5b800);color:#1a1300;box-shadow:0 8px 16px -6px rgba(245,184,0,.75)}
.dc.on small{color:#4a3a00}
textarea{width:100%;padding:10px;border-radius:10px;border:1px solid var(--bd);background:var(--bg);color:var(--tx);font:inherit;font-size:16px}
.tm{display:inline-block;padding:2px 12px;border:1px solid currentColor;border-radius:99px;font-size:15px;background:color-mix(in srgb,currentColor 9%,transparent)}
.cd{display:inline-block;width:9px;height:9px;border-radius:50%;margin-inline-end:5px}
.nt{font-size:16px;line-height:1.8;padding:8px 12px;background:#f1f5ff;border-radius:12px;margin-top:6px;white-space:pre-wrap}
[data-theme="dark"] .nt{background:#0f1730}
.tt{display:block;font-weight:700;font-size:17px;margin-bottom:2px}
.note{background:#fffbea;border:1px solid #f0e2a8;border-radius:14px;padding:12px;margin:8px 0;cursor:pointer;position:relative}
[data-theme="dark"] .note{background:#1a1408;border-color:#3a2d05;color:#f5d77a}
.note b{font-size:17px;display:block;padding-left:36px}
.note .s{font-size:14px;margin-top:3px}
.pn{position:absolute;top:8px;left:8px;border:0;background:none;font-size:20px;opacity:.28;padding:4px;cursor:pointer}
.pn.on{opacity:1}
.note.pinned{background:#fff1b8;border-color:#f5b800}
[data-theme="dark"] .note.pinned{background:#3a2d05;border-color:#f5b800}
.st{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.9);border:1px solid var(--bd);border-radius:12px;padding:7px 10px;margin-bottom:8px;font-size:12px;color:var(--mu)}
[data-theme="dark"] .st{background:rgba(19,26,48,.9)}
.st b{font-size:14px}.st .sp{margin-inline-start:6px}
.mb{flex:1;height:8px;border-radius:99px;background:#dc2626;overflow:hidden}.mb i{display:block;height:100%;background:#16a34a}
[data-theme="dark"] .mb{background:#3a1a1a}
.g{color:#16a34a}.r{color:#dc2626}
[data-theme="dark"] .g{color:#34d27b}[data-theme="dark"] .r{color:#ff6b6b}
body{--hg1:#0b3a8f;--hg2:#2a74e6;--pg1:#e1eafb;--pg2:#f3e8ee;--acc:#ffd25a;
  background:linear-gradient(180deg,var(--pg1),var(--pg2)) fixed;min-height:100vh}
body.t-cal{--hg1:#0a6b63;--hg2:#2bb7a3;--pg1:#dcf3ee;--pg2:#e8f0fb}
body.t-notes{--hg1:#b7791f;--hg2:#f5b800;--pg1:#fff5d9;--pg2:#fdebd0}
body.t-done{--hg1:#117a45;--hg2:#34c26f;--pg1:#dff5e8;--pg2:#edf6e6}

/* Dark overrides for tabs */
[data-theme="dark"] body{--hg1:#0a1a3f;--hg2:#1a3a8f;--pg1:#080c18;--pg2:#131a30}
[data-theme="dark"] body.t-cal{--hg1:#08403a;--hg2:#1a7a6a;--pg1:#080c18;--pg2:#0e1a24}
[data-theme="dark"] body.t-notes{--hg1:#5a3a0a;--hg2:#8a5a1a;--pg1:#0c0904;--pg2:#1a1408}
[data-theme="dark"] body.t-done{--hg1:#0a4a2a;--hg2:#1a8a4a;--pg1:#080c18;--pg2:#0e1a14}

.hero2{position:relative;height:186px;padding:0;overflow:hidden;border-radius:26px;text-align:start;margin:10px 0;
  background:linear-gradient(135deg,var(--hg1),var(--hg2));border:0;box-shadow:0 12px 26px -10px var(--hg1);color:#fff}
.hero2::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 28%,rgba(255,255,255,.2),transparent 58%);pointer-events:none}
.ph{position:absolute;width:122px;height:176px;border-radius:20px;background-color:rgba(255,255,255,.14);
  background-image:repeating-linear-gradient(180deg,rgba(255,255,255,.4) 0 5px,transparent 5px 17px);
  background-size:68% 100%;background-repeat:no-repeat;background-position:50% 26px}
.p1{left:-22px;top:-34px;transform:rotate(-16deg)}
.p2{right:-24px;top:-22px;transform:rotate(15deg)}
.p3{left:50%;top:-70px;margin-left:-61px;transform:rotate(-4deg);opacity:.6}
.ico{position:absolute;top:18px;left:50%;transform:translateX(-50%);width:82px;height:82px;border-radius:22px;background:#fff;display:grid;place-items:center;font-size:44px;box-shadow:0 14px 26px -8px rgba(0,0,0,.45);z-index:2}
.hbar{position:absolute;left:0;right:0;bottom:0;padding:10px 16px;background:rgba(255,255,255,.17);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:space-between;gap:10px;z-index:2}
.hero2 .hl{font-size:21px;color:var(--acc);line-height:1.5;font-weight:800;font-family:'Vazirmatn',sans-serif}
.hero2 .hs{font-size:13px;color:#fff;margin:0}
.ring{flex:none;width:48px;height:48px;border-radius:50%;
  background:conic-gradient(#34d27b calc(var(--p)*1%),rgba(255,255,255,.38) 0);
  display:grid;place-items:center}
.ring span{width:38px;height:38px;border-radius:50%;background:var(--hg1);color:#fff;font-size:11px;font-weight:700;display:grid;place-items:center}
.dn{font-size:13px;color:#16a34a;margin:-4px 6px 8px;padding:0 4px}
.dh{font-size:13px;color:var(--mu);margin:14px 4px 2px}
.dh b{font-size:15px}
.routines{display:flex;gap:8px;overflow-x:auto;flex-wrap:nowrap}
h1,.sh>b{color:#b8901a;font-weight:800}
[data-theme="dark"] h1,[data-theme="dark"] .sh>b{color:#f5c518}

/* ══════════════ ANIMATIONS ══════════════ */
@keyframes cardIn{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
.task{animation:cardIn .42s cubic-bezier(.22,.9,.32,1) backwards;animation-delay:calc(var(--i,0) * 45ms);
  background:var(--glass);backdrop-filter:blur(14px) saturate(1.1);-webkit-backdrop-filter:blur(14px) saturate(1.1);
  border:1px solid var(--glass-bd);box-shadow:var(--shadow-soft);transition:transform .18s, box-shadow .18s}

@keyframes ovIn{from{opacity:0}}
@keyframes shIn{from{opacity:0;transform:translateY(24px) scale(.98)}}
.ov{animation:ovIn .2s ease}
.sh{animation:shIn .32s cubic-bezier(.22,.9,.32,1)}

.fab{transition:transform .18s cubic-bezier(.2,1.4,.4,1), box-shadow .18s}
.fab:active{transform:scale(.9) rotate(45deg)}

.task .tt{transition:opacity .25s ease}
.task.done .tt{opacity:.45;text-decoration:line-through}
.task .chk.pop{animation:checkPop .45s cubic-bezier(.2,1.5,.4,1)}
@keyframes checkPop{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}

.pb i,.pb2 i,.mb i{transition:width .65s cubic-bezier(.22,.9,.32,1), background .3s ease}
@property --p{syntax:'<number>';inherits:true;initial-value:0}
.ring{transition:--p .65s cubic-bezier(.22,.9,.32,1)}

@keyframes tabInL{from{opacity:0;transform:translateX(-28px)}}
@keyframes tabInR{from{opacity:0;transform:translateX(28px)}}
#app.tab-in-l{animation:tabInL .3s cubic-bezier(.22,.9,.32,1)}
#app.tab-in-r{animation:tabInR .3s cubic-bezier(.22,.9,.32,1)}

button{transition:transform .12s}
button:active{transform:scale(.96)}

/* ══════════════ DRAG & DROP ══════════════ */
.task.dragging{opacity:.4;box-shadow:0 14px 30px -10px rgba(0,0,0,.5);z-index:5;position:relative;transform:scale(1.02)}
.task.drop-target{outline:2px dashed var(--pr);outline-offset:4px}

/* ══════════════ PULL TO REFRESH ══════════════ */
#ptr{position:fixed;top:env(safe-area-inset-top,0);left:50%;transform:translate(-50%,-60px);
  width:44px;height:44px;border-radius:50%;background:var(--card);box-shadow:var(--shadow);
  display:grid;place-items:center;z-index:100;pointer-events:none;
  transition:transform .25s cubic-bezier(.22,.9,.32,1)}
#ptr.show{transform:translate(-50%,12px)}
#ptr .ptr-spin{width:22px;height:22px;border:2.5px solid var(--bd);border-top-color:var(--pr);border-radius:50%}
#ptr.loading .ptr-spin{animation:ptrSpin .8s linear infinite}
@keyframes ptrSpin{to{transform:rotate(360deg)}}

/* ══════════════ TOAST ══════════════ */
#toast{position:fixed;bottom:calc(160px + env(safe-area-inset-bottom,0px));left:50%;
  transform:translate(-50%,20px);background:var(--card);color:var(--tx);
  padding:10px 18px;border-radius:99px;box-shadow:var(--shadow);font-size:14px;
  opacity:0;pointer-events:none;transition:all .25s;z-index:200;white-space:nowrap}
#toast.show{opacity:1;transform:translate(-50%,0)}

/* ══════════════ QUICK MENU ══════════════ */
#quick{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;z-index:30;animation:ovIn .15s ease}
#quick .q{background:var(--card);width:100%;max-width:520px;margin:0 auto;border-radius:20px 20px 0 0;
  padding:14px;padding-bottom:calc(14px + env(safe-area-inset-bottom,0px));animation:shIn .25s cubic-bezier(.22,.9,.32,1)}
#quick .q button{width:100%;padding:14px;border:0;border-radius:12px;background:var(--bg);color:var(--tx);
  font-size:16px;margin-top:6px;text-align:start;cursor:pointer}
#quick .q button.destructive{color:#e5484d}

/* ══════════════ REDUCE MOTION ══════════════ */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.001ms !important;animation-iteration-count:1 !important;
    transition-duration:.001ms !important;scroll-behavior:auto !important}
  .task{animation:none}
}
</style>
</head>
<body>
<div id="app" style="padding:30px;text-align:center">در حال بارگذاری…</div>
<div id="modal"></div>
<script>
// ═══════════════════ HELPERS ═══════════════════
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const WD=['ش','ی','د','س','چ','پ','ج'];
const WDF=['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه'];
const fmt=new Intl.DateTimeFormat('en-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric'});
function pj(d){const o={};fmt.formatToParts(d).forEach(p=>{if(p.type!=='literal')o[p.type]=parseInt(p.value)});return{y:o.year,m:o.month,d:o.day}}
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pk=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const jtext=k=>{const d=pk(k),p=pj(d);return WDF[d.getDay()]+' '+fa(p.d)+' '+MN[p.m-1]+' '+fa(p.y)};
function monthStart(y,m){let d=new Date(y+621,2,21);d=addD(d,Math.round((m-1)*30.4));
  for(let i=0;i<80;i++){const p=pj(d),a=p.y*12+p.m,t=y*12+m;if(a<t)d=addD(d,1);else if(a>t)d=addD(d,-1);else{d=addD(d,-(p.d-1));break}}return d}

// ═══════════════════ STATE ═══════════════════
const COLORS=['#5b5ff0','#e5484d','#30a46c','#f5a524','#0ea5e9','#d946ef','#f97316'];
let S={cats:[{id:'c1',name:'کار',color:'#5b5ff0'},{id:'c2',name:'شخصی',color:'#30a46c'},{id:'c3',name:'ورزش',color:'#f97316'},{id:'c4',name:'مطالعه',color:'#d946ef'}],tasks:[]};
try{const r=localStorage.getItem('todo-fa-v1');if(r)S=JSON.parse(r)}catch(e){}
S.notes=S.notes||[];
(S.tasks||[]).forEach(t=>{if(t.type==='long')t.type='daily';t.ord=t.ord??Date.now()});
S.ui=S.ui||{};S.ui.title=S.ui.title||'کارهای من';S.ui.labels=S.ui.labels||{};
const save=()=>{try{localStorage.setItem('todo-fa-v1',JSON.stringify(S))}catch(e){}syncSoon()};

const DEF={today:'روزانه',cal:'تقویم',long:'بلندمدت',notes:'یادداشت',done:'انجام‌شده'};
const lab=k=>S.ui.labels[k]||DEF[k];

let tab='today',filt='all',sel=key(new Date()),cur=(()=>{const p=pj(new Date());return{y:p.y,m:p.m}})();
const cat=id=>S.cats.find(c=>c.id===id)||{name:'—',color:'#999'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ═══════════════════ RECURRENCE ═══════════════════
function occurs(t,k){
  if(k<t.date)return false;
  if(t.repeat==='none')return k===t.date;
  if(t.repeat==='daily')return true;
  if(t.repeat==='weekly')return (t.days&&t.days.length?t.days:[pk(t.date).getDay()]).includes(pk(k).getDay());
  if(t.repeat==='monthly')return pj(pk(k)).d===pj(pk(t.date)).d;
  return false}
const isDone=(t,k)=>!!(t.done&&t.done[k]);
const fl=t=>filt==='all'||t.cat===filt;
const list=(items,empty)=>items.length?items.join(''):'<div class="empty">'+empty+'</div>';

// ═══════════════════ HEADER ═══════════════════
const ICO={today:'☀️',cal:'📅',long:'🎯',notes:'📝',done:'✅'};
function hdr(){
  document.body.className='t-'+tab+(tab==='long'?' lg':'');
  const k=sel,all=S.tasks.filter(t=>fl(t)&&occurs(t,k)),dn=all.filter(t=>isDone(t,k)).length,rest=all.length-dn;
  const mb=(a,b)=>'<div class="mb"><i style="width:'+(a+b?a/(a+b)*100:0)+'%"></i></div>';
  const pc=all.length?Math.round(dn/all.length*100):0,pr=tab==='today'||tab==='cal';
  return '<div class="st"><span>روزانه</span><b class="g">'+fa(dn)+'</b>'+mb(dn,rest)+'<b class="r">'+fa(rest)+'</b></div>'
   +'<div class="top"><div class="ttl" onclick="editTitle()">'+esc(S.ui.title)+' <span>✎</span></div><button class="gear" onclick="settings()">⚙️</button></div>'
   +'<div class="hero2"><i class="ph p1"></i><i class="ph p2"></i><i class="ph p3"></i><div class="ico">'+ICO[tab]+'</div>'
   +'<div class="hbar"><div><div class="hl">'+esc(lab(tab))+'</div><div class="hs">'+jtext(k)+(pr?' · '+fa(dn)+' انجام‌شده · '+fa(rest)+' مانده':'')+'</div></div>'
   +(pr?'<div class="ring" data-p="'+pc+'" style="--p:0"><span>'+fa(dn)+'/'+fa(all.length)+'</span></div>':'')
   +'</div></div>';
}

function strip(){
  let s='';const t0=new Date();
  for(let i=-1;i<=6;i++){const d=addD(t0,i),k=key(d);
    s+='<button class="dc '+(k===sel?'on':'')+'" onclick="pick(\''+k+'\')"><b>'+fa(pj(d).d)+'</b><small>'+WD[(d.getDay()+1)%7]+'</small></button>'}
  return '<div class="ds">'+s+'</div>'
}

function routines(){
  return '<div class="chips">'
   +'<button class="chip" onclick="addR(\'مطالعه روزانه\',\'c4\',\'20:00\')">📚 مطالعه روزانه</button>'
   +'<button class="chip" onclick="addR(\'ورزش صبحگاهی\',\'c3\',\'07:00\')">🏃 ورزش</button>'
   +'<button class="chip" onclick="addR(\'نوشیدن آب\',\'c2\',\'10:00\')">💧 آب</button>'
   +'</div>'
}
function addR(title,cat,time){S.tasks.push({id:'t'+Date.now(),title,cat,type:'daily',date:key(new Date()),time,repeat:'daily',days:[],done:{},ord:Date.now()});save();closeM();render()}

// ═══════════════════ SETTINGS ═══════════════════
function editTitle(){const n=prompt('نام برنامه',S.ui.title);if(n&&n.trim()){S.ui.title=n.trim();save();render()}}
function settings(){
  const curTheme=localStorage.getItem('theme')||'auto';
  document.getElementById('modal').innerHTML='<div class="ov" onclick="if(event.target===this)closeM()"><div class="sh"><b>تنظیمات</b>'
   +'<label>نام برنامه (بالای صفحه)</label><input id="u_t" value="'+esc(S.ui.title)+'">'
   +'<label>تم</label><div class="row">'
   +'<button class="pill '+(curTheme==='light'?'on':'')+'" onclick="setTheme(\'light\')">روشن</button>'
   +'<button class="pill '+(curTheme==='dark'?'on':'')+'" onclick="setTheme(\'dark\')">تیره</button>'
   +'<button class="pill '+(curTheme==='auto'?'on':'')+'" onclick="setTheme(\'auto\')">خودکار</button>'
   +'</div>'
   +['today','cal','notes','done'].map(k=>'<label>نام منوی «'+DEF[k]+'»</label><input id="u_'+k+'" value="'+esc(lab(k))+'">').join('')
   +'<button class="btn" onclick="saveUI()">ذخیره</button>'
   +'<label style="margin-top:16px">افزودن روتین روزانه</label>'+routines()
   +'<div class="hint" style="text-align:center">نسخه 2026-12-13</div>'
   +'<button class="btn g2" onclick="closeM()">بستن</button></div></div>'
}
function saveUI(){
  S.ui.title=document.getElementById('u_t').value.trim()||'کارهای من';
  ['today','cal','notes','done'].forEach(k=>{S.ui.labels[k]=document.getElementById('u_'+k).value.trim()||DEF[k]});
  save();closeM();render()
}

// ═══════════════════ NOTES ═══════════════════
let NF={};
function openNote(id){const n=id?S.notes.find(x=>x.id===id):null;NF=n?{...n}:{id:'n'+Date.now(),text:''};noteUI()}
function noteUI(){
  document.getElementById('modal').innerHTML='<div class="ov" onclick="if(event.target===this)saveNote()"><div class="sh"><b>یادداشت</b>'
   +'<textarea rows="10" placeholder="هر چیزی که به ذهنت می‌رسه…" oninput="NF.text=this.value" style="margin-top:10px;font-size:19px;line-height:1.9;min-height:280px">'+esc(NF.text||'')+'</textarea>'
   +'<button class="btn g2" onclick="NF.pin=!NF.pin;noteUI()">'+(NF.pin?'📌 برداشتن سنجاق':'📌 سنجاق کردن')+'</button>'
   +'<button class="btn" onclick="saveNote()">ذخیره</button>'
   +'<button class="btn g2" onclick="noteToTask()">⏰ تبدیل به کار زمان‌دار</button>'
   +'<button class="btn g2" style="color:#dc2626" onclick="delNote()">حذف</button></div></div>'
}
function saveNote(){
  const t=(NF.text||'').trim();S.notes=S.notes||[];const i=S.notes.findIndex(x=>x.id===NF.id);
  if(!t){if(i>=0)S.notes.splice(i,1)}else{const o={id:NF.id,text:NF.text,ts:Date.now(),pin:!!NF.pin};if(i>=0)S.notes[i]=o;else S.notes.unshift(o)}
  save();closeM();render()
}
function pinNote(id){const n=S.notes.find(x=>x.id===id);if(n){n.pin=!n.pin;save();render()}}
function delNote(){if(confirm('این یادداشت حذف شود؟')){S.notes=S.notes.filter(x=>x.id!==NF.id);save();closeM();render()}}
function noteToTask(){
  const t=(NF.text||'').trim();if(!t)return;const l=t.split('\n');
  openForm();F.title=l[0].slice(0,80);F.note=l.slice(1).join('\n').trim();F.type='daily';F.repeat='none';
  F.date=key(addD(new Date(),1));F.time='09:00';F.fromNote=NF.id;formUI()
}

// ═══════════════════ TASK HTML ═══════════════════
function taskHTML(t,k){
  const c=cat(t.cat),d=isDone(t,k),td=key(new Date()),col=d?'#16a34a':(k>td?'#2563eb':'#dc2626');
  const rep={none:'',daily:' · هر روز',weekly:' · هفتگی',monthly:' · ماهانه'}[t.repeat];
  return '<div class="task '+(d?'done':'')+'" data-tid="'+t.id+'" style="--c:'+col+'">'
   +'<button class="chk" onclick="event.stopPropagation();tog(\''+t.id+'\',\''+k+'\')">'+(d?'✓':'')+'</button>'
   +'<div class="t" onclick="openForm(\''+t.id+'\')">'
   +'<span class="tt">'+esc(t.title)+'</span>'
   +'<div class="s"><span class="cd" style="background:'+c.color+'"></span>'+esc(c.name)+rep+'</div>'
   +(t.note?'<div class="nt">📝 '+esc(t.note)+'</div>':'')
   +'</div>'
   +'<div class="rt" style="flex:none;display:flex;flex-direction:column;align-items:center;gap:6px">'
   +'<div class="tm" style="color:'+col+'">⏰ '+fa(t.time||'')+'</div>'
   +'<button class="x" onclick="event.stopPropagation();del(\''+t.id+'\')">🗑</button>'
   +'</div></div>'
}

// ═══════════════════ RENDER ═══════════════════
function render(){
  const today=key(new Date());let h='';
  h+=hdr();
  h+='<div class="chips"><button class="chip '+(filt==='all'?'on':'')+'" onclick="setF(\'all\')">همه</button>'
   +S.cats.map(c=>'<button class="chip '+(filt===c.id?'on':'')+'" style="'+(filt===c.id?'':'border-color:'+c.color)+'" onclick="setF(\''+c.id+'\')">● '+esc(c.name)+'</button>').join('')
   +'<button class="chip" onclick="catForm()">＋ دسته</button></div>';

  if(tab==='today'){
    const tt=S.tasks.filter(t=>t.type==='daily'&&fl(t)&&occurs(t,sel))
      .sort((a,b)=>(a.ord??0)-(b.ord??0)||(a.time||'').localeCompare(b.time||''));
    h+=strip()+list(tt.map(t=>taskHTML(t,sel)),'برای این روز کاری نداری 🎉')
      +(S.tasks.length?'':'<div class="hint">روتین پیشنهادی:<div style="margin-top:8px">'+routines()+'</div></div>');
    h+='<div class="hint" id="perm"></div>';
  }
  if(tab==='cal'){
    const f=monthStart(cur.y,cur.m),off=(f.getDay()+1)%7;
    let g=WD.map(w=>'<div class="wd">'+w+'</div>').join('')+'<div></div>'.repeat(off);
    for(let d=new Date(f);pj(d).m===cur.m;d=addD(d,1)){
      const k=key(d),has=S.tasks.some(t=>fl(t)&&occurs(t,k));
      g+='<button class="dy '+(k===today?'today':'')+' '+(k===sel?'sel':'')+'" onclick="pick(\''+k+'\')">'+fa(pj(d).d)+(has?'<i></i>':'')+'</button>'
    }
    h+='<div class="cal"><div class="ch"><button onclick="mv(1)">›</button><span>'+MN[cur.m-1]+' '+fa(cur.y)+'</span><button onclick="mv(-1)">‹</button></div><div class="g">'+g+'</div></div>';
    h+='<div class="s" style="margin:12px 2px 0">'+jtext(sel)+'</div>'
      +list(S.tasks.filter(t=>fl(t)&&occurs(t,sel)).sort((a,b)=>(a.time||'').localeCompare(b.time||'')).map(t=>taskHTML(t,sel)),'کاری در این روز نیست')
  }
  if(tab==='notes'){
    const ns=(S.notes||[]).slice().sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||b.ts-a.ts);
    h+=ns.length?ns.map(n=>{
      const l=n.text.split('\n');
      return '<div class="note'+(n.pin?' pinned':'')+'" onclick="openNote(\''+n.id+'\')">'
       +'<button class="pn'+(n.pin?' on':'')+'" onclick="event.stopPropagation();pinNote(\''+n.id+'\')">📌</button>'
       +'<b>'+esc(l[0]||'')+'</b>'
       +'<div class="s">'+(esc(l.slice(1).join(' ').slice(0,90))||'—')+'</div>'
       +'<div class="s">'+jtext(key(new Date(n.ts))).split(' ').slice(1).join(' ')+'</div></div>'
    }).join(''):'<div class="empty">برای یادداشت جدید + را بزن 📝<br>هر وقت خواستی، یادداشت را به کار زمان‌دار تبدیل کن</div>'
  }
  if(tab==='done'){
    const dn=[];
    S.tasks.forEach(t=>{if(fl(t))Object.keys(t.done||{}).forEach(k=>{const v=t.done[k];if(v)dn.push([k,t,typeof v==='number'?v:pk(k).getTime()+43200000,typeof v==='number'])})});
    dn.sort((a,b)=>b[2]-a[2]);let lastD='';
    h+=list(dn.map(([k,t,ts,exact])=>{
      const dk=key(new Date(ts));let o='';
      if(dk!==lastD){lastD=dk;o='<div class="dh"><b>'+jtext(dk)+'</b></div>'}
      return o+taskHTML(t,k)+'<div class="dn">✓ انجام شد: '+jtext(dk)+(exact?' · ساعت '+fa(new Date(ts).toTimeString().slice(0,5)):'')+'</div>'
    }),'هنوز چیزی انجام نشده')
  }

  document.getElementById('app').innerHTML=h
   +'<button class="fab" onclick="'+(tab==='notes'?'openNote()':'openForm()')+'">+</button>'
   +'<div class="nav">'+['today','cal','notes','done'].map((k,i)=>{
      const ico=['☀️','📅','📝','✅'][i];
      const active=tab===k?'on':'';
      return '<button class="'+active+'" onclick="goTab(\''+k+'\',0)"><span style="font-size:26px;line-height:1">'+ico+'</span><span style="font-size:13px">'+esc(lab(k))+'</span></button>'
    }).join('')+'</div>';

  permUI()
}

// ═══════════════════ ACTIONS ═══════════════════
const setF=f=>{filt=f;render()};
const pick=k=>{sel=k;render()};
function mv(n){let m=cur.m+n,y=cur.y;if(m>12){m=1;y++}if(m<1){m=12;y--}cur={y,m};render()}
function tog(id,k){
  const t=S.tasks.find(x=>x.id===id);
  t.done=t.done||{};t.done[k]=t.done[k]?false:Date.now();
  save();render();
  const chk=document.querySelector('.task[data-tid="'+id+'"] .chk');
  if(chk){chk.classList.add('pop');setTimeout(()=>chk.classList.remove('pop'),500)}
}
function del(id){if(confirm('این کار حذف شود؟')){S.tasks=S.tasks.filter(t=>t.id!==id);save();render()}}

// ═══════════════════ FORMS ═══════════════════
let F={};
function openForm(id){
  const t=id?S.tasks.find(x=>x.id===id):null;
  F=t?{...t,days:[...(t.days||[])]}:{id:'t'+Date.now(),title:'',cat:(S.cats[0]||{}).id,type:'daily',date:sel,time:'08:00',repeat:'none',days:[],done:{},ord:Date.now()};
  F.isNew=!t;formUI()
}
function formUI(){
  const dn=['ش','ی','د','س','چ','پ','ج'],map=[6,0,1,2,3,4,5];
  document.getElementById('modal').innerHTML='<div class="ov" onclick="if(event.target===this)closeM()"><div class="sh">'
   +'<b>'+(F.isNew?'کار جدید':'ویرایش کار')+'</b>'
   +'<label>عنوان</label><input id="f_t" value="'+esc(F.title)+'" placeholder="مثلاً: ورزش صبحگاهی" oninput="F.title=this.value">'
   +'<label>دسته‌بندی</label><div class="chips">'
   +S.cats.map(c=>'<button class="chip '+(F.cat===c.id?'on':'')+'" style="'+(F.cat===c.id?'background:'+c.color+';border-color:'+c.color:'')+'" onclick="F.cat=\''+c.id+'\';formUI()">'+esc(c.name)+'</button>').join('')
   +'</div>'
   +'<div class="row"><div><label>'+(F.type==='long'?'ددلاین':'تاریخ شروع')+'</label>'
   +'<input type="date" value="'+F.date+'" onchange="F.date=this.value;formUI()"></div>'
   +'<div><label>ساعت</label><input type="time" value="'+F.time+'" onchange="F.time=this.value"></div></div>'
   +'<div class="s" style="margin-top:4px">'+jtext(F.date)+'</div>'
   +'<label>نوت</label><textarea rows="3" oninput="F.note=this.value" placeholder="یادداشت‌ها…">'+esc(F.note||'')+'</textarea>'
   +'<label>تکرار</label><div class="row">'
   +[['none','یک‌بار'],['daily','روزانه'],['weekly','هفتگی'],['monthly','ماهانه']].map(([k,l])=>'<button class="pill '+(F.repeat===k?'on':'')+'" onclick="F.repeat=\''+k+'\';formUI()">'+l+'</button>').join('')
   +'</div>'
   +(F.repeat==='weekly'?'<label>روزهای هفته</label><div class="row">'
     +dn.map((n,i)=>'<button class="pill '+(F.days.includes(map[i])?'on':'')+'" onclick="tgd('+map[i]+')">'+n+'</button>').join('')
     +'</div>':'')
   +'<button class="btn" onclick="saveT()">ذخیره</button>'
   +'<button class="btn g2" onclick="closeM()">انصراف</button>'
   +'</div></div>'
}
function tgd(d){F.days=F.days.includes(d)?F.days.filter(x=>x!==d):[...F.days,d];formUI()}
function saveT(){
  if(!F.title.trim()){alert('عنوان را وارد کن');return}
  const{isNew,...t}=F;t.title=t.title.trim();
  if(t.fromNote){S.notes=(S.notes||[]).filter(n=>n.id!==t.fromNote);delete t.fromNote}
  const i=S.tasks.findIndex(x=>x.id===t.id);
  if(i<0)S.tasks.push(t);else S.tasks[i]=t;
  save();closeM();tab='today';sel=t.date;render()
}
const closeM=()=>document.getElementById('modal').innerHTML='';
function catForm(){
  window._cc=COLORS[0];
  const draw=()=>{
    document.getElementById('modal').innerHTML='<div class="ov" onclick="if(event.target===this)closeM()"><div class="sh"><b>دسته‌بندی‌ها</b>'
     +S.cats.map(c=>'<div class="task" style="--c:'+c.color+'"><div class="t">'+esc(c.name)+'</div><button class="x" onclick="delCat(\''+c.id+'\')">🗑</button></div>').join('')
     +'<label>دسته‌ی جدید</label><input id="cn" placeholder="نام دسته">'
     +'<div class="row" style="margin-top:8px">'+COLORS.map(c=>'<button class="pill" style="background:'+c+';height:34px;'+(window._cc===c?'outline:3px solid var(--tx)':'')+'" onclick="window._cc=\''+c+'\';window._d()"></button>').join('')+'</div>'
     +'<button class="btn" onclick="addCat()">افزودن</button>'
     +'<button class="btn g2" onclick="closeM();render()">بستن</button></div></div>'
  };
  window._d=()=>{const v=(document.getElementById('cn')||{}).value;draw();if(v)document.getElementById('cn').value=v};
  draw()
}
function addCat(){const n=document.getElementById('cn').value.trim();if(!n)return;S.cats.push({id:'c'+Date.now(),name:n,color:window._cc});save();catForm()}
function delCat(id){if(S.tasks.some(t=>t.cat===id)){alert('این دسته کار دارد');return}S.cats=S.cats.filter(c=>c.id!==id);save();catForm()}

// ═══════════════════ ALARM ═══════════════════
let ac=null,osc=null,beepT=null;const fired={};
let AU=null;
function mkWav(){
  const sr=8000,n=sr,b=new ArrayBuffer(44+n*2),v=new DataView(b);
  const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++){const t=i/sr,on=t<.25||(t>.4&&t<.65);v.setInt16(44+i*2,on?Math.round(Math.sin(2*Math.PI*880*t)*.7*32767):0,true)}
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))
}
function unlockAudio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}
  try{if(!AU){AU=new Audio(mkWav());AU.loop=true;AU.preload='auto'}
    if(!beepT){const p=AU.play();AU.pause();if(p&&p.catch)p.catch(()=>{})}}catch(e){}}
function reAudio(){try{if(ac&&ac.state!=='running')ac.resume()}catch(e){}
  try{if(beepT&&AU&&AU.paused){AU.play().then(()=>{if(beepT>0)clearInterval(beepT);beepT=-1}).catch(()=>{})}}catch(e){}}
function beepOsc(){try{if(ac&&ac.state!=='running')ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);g.gain.value=.4;o.start();o.stop(ac.currentTime+.35)}catch(e){}}
document.addEventListener('touchstart',unlockAudio);
document.addEventListener('click',unlockAudio);
function ring(){unlockAudio();beepT=-1;let fell=false;
  const fb=()=>{if(fell)return;fell=true;beepOsc();beepT=setInterval(beepOsc,700)};
  try{if(AU){AU.currentTime=0;const p=AU.play();if(p&&p.catch)p.catch(fb)}else fb()}catch(e){fb()}}
function stopRing(id,k,snooze){
  clearInterval(beepT);beepT=null;try{if(AU){AU.pause();AU.currentTime=0}}catch(e){}
  document.getElementById('modal').innerHTML='';
  if(snooze){const t=S.tasks.find(x=>x.id===id);setTimeout(()=>showAlarm(t,k),5*60000)}
  else if(id){const t=S.tasks.find(x=>x.id===id);t.done=t.done||{};t.done[k]=true;save();render()}
}
function showAlarm(t,k){
  if(beepT)return;
  document.getElementById('modal').innerHTML='<div class="ov al" ontouchstart="reAudio()" onclick="reAudio()">'
   +'<div style="font-size:60px">⏰</div><b>'+esc(t.title)+'</b><div>'+fa(t.time)+'</div>'
   +'<button onclick="stopRing(\''+t.id+'\',\''+k+'\',false)">انجام شد ✓</button>'
   +'<button style="background:transparent;color:#fff;border:1px solid #fff;font-size:15px" onclick="stopRing(\''+t.id+'\',\''+k+'\',true)">۵ دقیقه بعد</button>'
   +'</div>';
  ring();
  try{if(Notification.permission==='granted')new Notification('⏰ '+t.title,{body:'زمان کار رسید',tag:t.id+k})}catch(e){}
}
function tick(){
  const n=new Date(),k=key(n),hm=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');
  S.tasks.forEach(t=>{const f=t.id+k+t.time;if(t.time===hm&&!fired[f]&&!isDone(t,k)&&occurs(t,k)){fired[f]=1;showAlarm(t,k)}})
}
setInterval(tick,5000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

// ═══════════════════ PUSH / SYNC ═══════════════════
const DID=(()=>{let v;try{v=localStorage.getItem('did')}catch(e){}
  if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);try{localStorage.setItem('did',v)}catch(e){}}return v})();
const standalone=!!navigator.standalone;
const TZ=()=>Intl.DateTimeFormat().resolvedOptions().timeZone;
let syncT=null;
function syncSoon(){clearTimeout(syncT);syncT=setTimeout(syncNow,1500)}
function post(u,b){return fetch(u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)})}
function syncNow(){try{post('/api/sync',{id:DID,tz:TZ(),tasks:S.tasks}).catch(()=>{})}catch(e){}}
const b64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4);return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function enablePush(){
  try{
    if(!('serviceWorker' in navigator)||!('PushManager' in window)){alert('Push پشتیبانی نمی‌شود. برنامه را از Add to Home Screen نصب کن.');return}
    const p=await Notification.requestPermission();
    if(p!=='granted'){permUI();alert('اجازه‌ی اعلان داده نشد.');return}
    await navigator.serviceWorker.register('/sw.js');
    const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,j)=>setTimeout(()=>j(new Error('SW آماده نشد')),20000))]);
    const k=await (await fetch('/api/key')).text();
    let sub=await reg.pushManager.getSubscription();
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(k)});
    await post('/api/subscribe',{id:DID,tz:TZ(),tasks:S.tasks,sub:sub.toJSON()});
    try{localStorage.setItem('push','1')}catch(x){}
    permUI()
  }catch(err){permUI();alert('خطا: '+err.message)}
}
async function testPush(){try{const r=await post('/api/test',{id:DID});alert(r.ok?'ارسال شد':'ناموفق: '+await r.text())}catch(e){alert('خطا: '+e.message)}}
function permUI(){
  const e=document.getElementById('perm');if(!e)return;
  let on=false;try{on=localStorage.getItem('push')==='1'&&Notification.permission==='granted'}catch(x){}
  e.innerHTML=!standalone?'برای یادآوری پس‌زمینه: Share ← Add to Home Screen، بعد از آیکن باز کن.'
   :on?'🔔 یادآوری فعال است. <button class="chip" onclick="testPush()">ارسال تست</button>'
   :'<button class="btn" style="margin:0" onclick="enablePush()">فعال‌سازی یادآوری پس‌زمینه</button>'
}

// ═══════════════════ PATCH: THEME ═══════════════════
function applyTheme(){
  const pref=localStorage.getItem('theme')||'auto';
  const dark=pref==='dark'||(pref==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme=dark?'dark':'light';
  document.documentElement.dataset.pref=pref;
}
function setTheme(t){localStorage.setItem('theme',t);applyTheme();if(document.getElementById('u_t'))settings()}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{
  if((localStorage.getItem('theme')||'auto')==='auto')applyTheme()
});

// ═══════════════════ PATCH: TOAST ═══════════════════
let _toastT=null;
function toast(msg,ms=1800){
  let el=document.getElementById('toast');
  if(!el){el=document.createElement('div');el.id='toast';document.body.appendChild(el)}
  el.textContent=msg;el.classList.add('show');
  clearTimeout(_toastT);_toastT=setTimeout(()=>el.classList.remove('show'),ms)
}

// ═══════════════════ PATCH: TAB SWIPE ═══════════════════
const TAB_ORDER=['today','cal','notes','done'];
const SWIPE_INVERT=false;
function goTab(t,dir){
  if(t===tab)return;tab=t;
  const app=document.getElementById('app');
  app.classList.remove('tab-in-l','tab-in-r');void app.offsetWidth;
  if(dir)app.classList.add(dir>0?'tab-in-l':'tab-in-r');
  render()
}
let _sw=null;
document.getElementById('app').addEventListener('touchstart',e=>{
  if(e.touches.length!==1){_sw=null;return}
  if(e.target.closest('.ds,.chips,.cal,textarea,input,select,.g,button')){_sw=null;return}
  _sw={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}
},{passive:true});
document.getElementById('app').addEventListener('touchend',e=>{
  if(!_sw)return;
  const dx=e.changedTouches[0].clientX-_sw.x,dy=e.changedTouches[0].clientY-_sw.y,dt=Date.now()-_sw.t;
  _sw=null;
  if(dt>700||Math.abs(dx)<60)return;
  if(Math.abs(dy)>Math.abs(dx)*0.7)return;
  let dir=dx>0?1:-1;if(SWIPE_INVERT)dir=-dir;
  const i=TAB_ORDER.indexOf(tab),n=i+dir;
  if(n<0||n>=TAB_ORDER.length)return;
  goTab(TAB_ORDER[n],dir)
},{passive:true});

// ═══════════════════ PATCH: PULL TO REFRESH ═══════════════════
(function setupPTR(){
  const el=document.createElement('div');el.id='ptr';
  el.innerHTML='<div class="ptr-spin"></div>';
  document.body.appendChild(el);
  let state=null;
  document.addEventListener('touchstart',e=>{
    if(window.scrollY>0){state=null;return}
    if(e.touches.length!==1)return;
    state={y:e.touches[0].clientY,pulled:false}
  },{passive:true});
  document.addEventListener('touchmove',e=>{
    if(!state)return;
    if(window.scrollY>0){state=null;el.classList.remove('show');return}
    const dy=e.touches[0].clientY-state.y;
    if(dy>15){state.pulled=true;el.classList.add('show')}
    if(dy<0){state=null;el.classList.remove('show')}
  },{passive:true});
  document.addEventListener('touchend',e=>{
    if(!state)return;
    const dy=e.changedTouches[0].clientY-state.y;
    el.classList.remove('show');
    if(state.pulled&&dy>80){
      el.classList.add('show','loading');
      syncNow();
      setTimeout(()=>{el.classList.remove('show','loading');toast('به‌روز شد')},900)
    }
    state=null
  },{passive:true})
})();

// ═══════════════════ PATCH: LONG PRESS → QUICK MENU ═══════════════════
let _lp=null;
function openQuick(id,k){
  const t=S.tasks.find(x=>x.id===id);if(!t)return;
  const d=isDone(t,k);
  document.getElementById('modal').innerHTML='<div id="quick" onclick="if(event.target===this)closeM()"><div class="q">'
   +'<b style="font-size:17px">'+esc(t.title)+'</b>'
   +'<button onclick="quickAct(\'tog\',\''+id+'\',\''+k+'\')">'+(d?'↺ برگردان':'✓ انجام شد')+'</button>'
   +'<button onclick="quickAct(\'edit\',\''+id+'\',\''+k+'\')">✎ ویرایش</button>'
   +'<button onclick="quickAct(\'dup\',\''+id+'\',\''+k+'\')">⎘ کپی</button>'
   +'<button class="destructive" onclick="quickAct(\'del\',\''+id+'\',\''+k+'\')">🗑 حذف</button>'
   +'<button onclick="closeM()">انصراف</button>'
   +'</div></div>'
}
function quickAct(act,id,k){
  closeM();
  if(act==='tog')return tog(id,k);
  if(act==='edit')return openForm(id);
  if(act==='del')return del(id);
  if(act==='dup'){
    const t=S.tasks.find(x=>x.id===id);
    if(t){const c=JSON.parse(JSON.stringify(t));c.id='t'+Date.now();c.done={};c.title=c.title+' (کپی)';c.ord=Date.now();S.tasks.push(c);save();render();toast('کپی شد')}
  }
}
document.addEventListener('pointerdown',e=>{
  const task=e.target.closest('.task');
  if(!task||!task.dataset.tid)return;
  if(e.target.closest('.chk,.x,button,input,textarea'))return;
  _lp=setTimeout(()=>{
    if(navigator.vibrate)navigator.vibrate(15);
    openQuick(task.dataset.tid,sel);_lp=null
  },520)
},{passive:true});
['pointerup','pointercancel','pointermove'].forEach(ev=>
  document.addEventListener(ev,()=>{if(_lp){clearTimeout(_lp);_lp=null}},{passive:true})
);
document.addEventListener('contextmenu',e=>{
  const task=e.target.closest('.task');
  if(task&&task.dataset.tid){e.preventDefault();openQuick(task.dataset.tid,sel)}
});

// ═══════════════════ PATCH: DRAG & DROP ═══════════════════
(function setupDrag(){
  let d=null;
  document.addEventListener('pointerdown',e=>{
    const task=e.target.closest('.task[data-tid]');if(!task)return;
    if(e.target.closest('.chk,.x,button,input,textarea'))return;
    d={el:task,id:task.dataset.tid,y0:e.clientY,x0:e.clientX,active:false}
  });
  document.addEventListener('pointermove',e=>{
    if(!d)return;
    const dy=e.clientY-d.y0,dx=e.clientX-d.x0;
    if(!d.active){
      if(Math.abs(dy)>25&&Math.abs(dy)>Math.abs(dx)){
        if(_lp){clearTimeout(_lp);_lp=null}
        d.active=true;d.el.classList.add('dragging')
      }else return
    }
    e.preventDefault();
    document.querySelectorAll('#app .task.drop-target').forEach(x=>x.classList.remove('drop-target'));
    const sibs=[...document.querySelectorAll('#app .task[data-tid]:not(.dragging)')];
    const next=sibs.find(s=>s.getBoundingClientRect().top>e.clientY);
    (next||sibs[sibs.length-1])?.classList.add('drop-target')
  },{passive:false});
  document.addEventListener('pointerup',()=>{
    if(!d)return;
    if(d.active){
      const target=document.querySelector('.task.drop-target');
      if(target){
        const moving=S.tasks.find(t=>t.id===d.id);
        const other=S.tasks.find(t=>t.id===target.dataset.tid);
        if(moving&&other){
          const tmp=moving.ord??Date.now();
          moving.ord=other.ord??Date.now();
          other.ord=tmp+1;
          if(moving.ord===other.ord)moving.ord=other.ord+1;
          save()
        }
      }
      document.querySelectorAll('.dragging,.drop-target').forEach(x=>x.classList.remove('dragging','drop-target'));
      render()
    }
    d=null
  })
})();

// ═══════════════════ PATCH: STAGGER + RING ANIMATION ═══════════════════
const _origRender=render;
render=function(){
  _origRender();
  document.querySelectorAll('#app .task').forEach((el,i)=>el.style.setProperty('--i',i));
  document.querySelectorAll('#app .ring').forEach(el=>{
    const target=el.dataset.p;
    if(target!=null){
      el.style.setProperty('--p',0);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        el.style.setProperty('--p',target)
      }))
    }
  })
};

// ═══════════════════ BOOT ═══════════════════
applyTheme();
try{if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js')}catch(e){}
render();syncNow();
</script>
</body>
</html>`;

// ═══════════════════════════════════════════════════════════════════════════
// SERVICE WORKER
// ═══════════════════════════════════════════════════════════════════════════
const SW = `self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{
  e.waitUntil((async()=>{
    let items=[];
    try{
      const s=await self.registration.pushManager.getSubscription();
      const r=await fetch('/api/due',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint:s.endpoint})});
      items=await r.json()
    }catch(_){}
    if(!items.length)items=[{title:'یادآوری',body:'زمان یکی از کارهایت رسیده'}];
    for(const it of items){
      await self.registration.showNotification('⏰ '+it.title,{
        body:it.body||'زمان کار رسید',
        tag:it.tag||'t',
        lang:'fa',dir:'rtl',
        icon:'/icon.png'
      })
    }
  })())
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('/')))
});

const CV='v2026-12-13';
const FILES=['/','/icon.svg','/icon.png','/manifest.json'];
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CV).map(k=>caches.delete(k))))
));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin||u.pathname.startsWith('/api/')||u.pathname==='/sw.js')return;
  if(r.mode==='navigate'||u.pathname==='/'){
    e.respondWith((async()=>{
      const c=await caches.open(CV);
      const net=fetch(r).then(res=>{if(res.ok)c.put('/',res.clone());return res});
      e.waitUntil(net.catch(()=>{}));
      try{return await Promise.race([net,new Promise((_,j)=>setTimeout(j,3000))])}
      catch(_){return (await c.match('/'))||net}
    })());return
  }
  e.respondWith((async()=>{
    const c=await caches.open(CV);
    const hit=await c.match(r);
    const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>null);
    e.waitUntil(net);
    return hit||(await net)||new Response('offline',{status:503})
  })())
});`;

// ═══════════════════════════════════════════════════════════════════════════
// ICONS + MANIFEST
// ═══════════════════════════════════════════════════════════════════════════
const ICON_PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#0b3a8f"/><stop offset="1" stop-color="#2a74e6"/>
</linearGradient></defs>
<rect width="192" height="192" rx="40" fill="url(#g)"/>
<path d="M56 96l28 28 52-52" stroke="#f5b800" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const MANIFEST = JSON.stringify({
  name:'کارهای من',
  short_name:'کارها',
  start_url:'/',
  display:'standalone',
  background_color:'#f3f6fc',
  theme_color:'#0b3a8f',
  dir:'rtl',
  lang:'fa',
  icons:[
    {src:'/icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'},
    {src:'/icon.png',sizes:'192x192',type:'image/png'}
  ]
});

// ═══════════════════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════════════════
function b64decode(s){const bin=atob(s);const len=bin.length;const bytes=new Uint8Array(len);for(let i=0;i<len;i++)bytes[i]=bin.charCodeAt(i);return bytes}
function json(obj,status=200){return new Response(JSON.stringify(obj),{status,headers:{'content-type':'application/json;charset=utf-8','access-control-allow-origin':'*'}})}

// ═══════════════════════════════════════════════════════════════════════════
// API
// ═══════════════════════════════════════════════════════════════════════════
async function handleApi(request, env, url) {
  const path = url.pathname;

  // CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: {
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'POST, GET, OPTIONS',
      'access-control-allow-headers': 'content-type'
    }});
  }

  try {
    // /api/key — VAPID public key
    if (path === '/api/key') {
      const k = env.VAPID_PUBLIC || 'BOrJP1mV3ylmH_wxnyZaVwQjyhM4N-OOBZwzCkK2l6D_placeholder_replace_with_real_key';
      return new Response(k, { headers: {'content-type': 'text/plain','cache-control':'no-store'} });
    }

    // /api/sync — store tasks
    if (path === '/api/sync' && request.method === 'POST') {
      const body = await request.json();
      if (env.KV && body.id) {
        await env.KV.put('tasks:' + body.id, JSON.stringify({
          tz: body.tz, tasks: body.tasks, ts: Date.now()
        }), { expirationTtl: 60 * 60 * 24 * 30 });
      }
      return json({ ok: true });
    }

    // /api/subscribe — store push subscription
    if (path === '/api/subscribe' && request.method === 'POST') {
      const body = await request.json();
      if (env.KV && body.id && body.sub) {
        await env.KV.put('sub:' + body.id, JSON.stringify({
          sub: body.sub, tz: body.tz, tasks: body.tasks, ts: Date.now()
        }), { expirationTtl: 60 * 60 * 24 * 60 });
        await env.KV.put('ep:' + body.sub.endpoint, body.id, { expirationTtl: 60 * 60 * 24 * 60 });
      }
      return json({ ok: true });
    }

    // /api/due — return due notifications for a subscription
    if (path === '/api/due' && request.method === 'POST') {
      const body = await request.json();
      if (!env.KV || !body.endpoint) return json([]);
      const id = await env.KV.get('ep:' + body.endpoint);
      if (!id) return json([]);
      const stored = await env.KV.get('sub:' + id, 'json');
      if (!stored || !stored.tasks) return json([]);

      const due = computeDue(stored.tasks, stored.tz);
      return json(due);
    }

    // /api/test — best-effort test push (stub)
    if (path === '/api/test' && request.method === 'POST') {
      const body = await request.json();
      // واقعی: برای ارسال push به web-push npm یا پیاده‌سازی VAPID+AES نیاز است.
      // در این فایل stub است.
      return json({ ok: true, note: 'stub — see docs for real push' });
    }

    return json({ error: 'not found' }, 404);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// DUE COMPUTATION (server-side, minimal)
// ═══════════════════════════════════════════════════════════════════════════
function computeDue(tasks, tz) {
  if (!Array.isArray(tasks)) return [];
  const now = new Date();

  // Get current local time in user's tz
  let nowLocal;
  try {
    nowLocal = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz || 'UTC',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(now).reduce((o, p) => (o[p.type] = p.value, o), {});
  } catch (e) {
    return [];
  }

  const nowKey = nowLocal.year + '-' + nowLocal.month + '-' + nowLocal.day;
  const nowHM = nowLocal.hour + ':' + nowLocal.minute;

  const due = [];
  for (const t of tasks) {
    if (!t || !t.time || !t.date) continue;
    if (t.repeat === 'none' && t.date !== nowKey) continue;
    if (t.done && t.done[nowKey]) continue;

    // within 5-minute window of scheduled time
    const [th, tm] = t.time.split(':').map(Number);
    const [nh, nm] = nowHM.split(':').map(Number);
    const diff = (nh * 60 + nm) - (th * 60 + tm);
    if (diff >= 0 && diff < 5) {
      due.push({
        title: t.title || 'کار',
        body: 'زمان کار رسید — ساعت ' + t.time,
        tag: t.id + '_' + nowKey
      });
    }
  }
  return due;
}

// ═══════════════════════════════════════════════════════════════════════════
// FETCH HANDLER
// ═══════════════════════════════════════════════════════════════════════════
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/' || path === '/index.html') {
      return new Response(APP, { headers: {
        'content-type': 'text/html;charset=utf-8',
        'cache-control': 'no-cache'
      }});
    }

    if (path === '/sw.js') {
      return new Response(SW, { headers: {
        'content-type': 'application/javascript;charset=utf-8',
        'cache-control': 'no-cache',
        'service-worker-allowed': '/'
      }});
    }

    if (path === '/manifest.json') {
      return new Response(MANIFEST, { headers: {
        'content-type': 'application/manifest+json;charset=utf-8',
        'cache-control': 'public,max-age=3600'
      }});
    }

    if (path === '/icon.svg') {
      return new Response(ICON_SVG, { headers: {
        'content-type': 'image/svg+xml;charset=utf-8',
        'cache-control': 'public,max-age=86400'
      }});
    }

    if (path === '/icon.png' || path === '/apple-touch-icon.png') {
      return new Response(b64decode(ICON_PNG), { headers: {
        'content-type': 'image/png',
        'cache-control': 'public,max-age=86400'
      }});
    }

    if (path === '/ping') {
      return new Response('pong', { headers: {'content-type': 'text/plain'} });
    }

    if (path.startsWith('/api/')) {
      return handleApi(request, env, url);
    }

    return new Response('not found', { status: 404 });
  }
};
