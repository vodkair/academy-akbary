/* === PELEPELE ACADEMY LAZY GAME MODULE: js/games/brain-duel.js (v7.2 — دوئل مغزها • رقابت نوبتی) === */
(function () {
  'use strict';

  const GAME_ID = 'brain_duel';
  const DUEL_Q_COUNT = 5;
  const Q_TIME_SEC = 20;
  const LOCAL_DUELS_KEY = 'pelle_local_duels_v2';

  const SUBJECT_OPTIONS = [
    { id: 'mixed', name: 'ترکیبی (همه کتاب‌ها)', icon: '🌟' },
    { id: 'math', name: 'ریاضی', icon: '📐' },
    { id: 'science', name: 'علوم تجربی', icon: '🔬' },
    { id: 'farsi', name: 'فارسی', icon: '📖' },
    { id: 'hedyeh', name: 'هدیه‌های آسمان', icon: '🌙' },
    { id: 'social', name: 'مطالعات اجتماعی', icon: '🌍' }
  ];

  const FALLBACK_QS = {"چهارم":[{"subjectId":"math","stem":"حاصل ضرب ۶ × ۸ کدام عدد است؟","options":["۴۲","۴۸","۵۴","۵۶"],"ans":1,"exp":"۶ ضربدر ۸ برابر ۴۸ است."},{"subjectId":"math","stem":"کدام کسر با کسر ۱/۲ برابر است؟","options":["۲/۶","۳/۶","۲/۳","۳/۴"],"ans":1,"exp":"صورت و مخرج ۱/۲ را در ۳ ضرب کنیم می‌شود ۳/۶."},{"subjectId":"math","stem":"کدام زاویه از زاویه راست (۹۰ درجه) کوچک‌تر است؟","options":["تند","باز","نیم‌صفحه","راست"],"ans":0,"exp":"زاویه تند از ۹۰ درجه کمتر است."},{"subjectId":"science","stem":"کدام‌یک مخلوط یکنواخت (محلول) است؟","options":["آجیل","آب و نمک","آب و روغن","سالاد"],"ans":1,"exp":"نمک کاملاً در آب حل می‌شود و محلول می‌سازد."},{"subjectId":"science","stem":"دو قطب هم‌نام آهن‌ربا یکدیگر را چه می‌کنند؟","options":["جذب می‌کنند","دفع می‌کنند","بی‌تأثیرند","می‌چسبند"],"ans":1,"exp":"قطب‌های هم‌نام (مثل شمال و شمال) هم را دفع می‌کنند."},{"subjectId":"farsi","stem":"هم‌معنی واژه‌ی «اطفال» کدام است؟","options":["بزرگسالان","کودکان","پهلوانان","معلمان"],"ans":1,"exp":"اطفال جمع طفل به معنای کودکان است."},{"subjectId":"farsi","stem":"املای کدام واژه کاملاً درست است؟","options":["اهتیاط","احتیاط","احتیاطت","احتیات"],"ans":1,"exp":"واژه‌ی «احتیاط» با ح و ط نوشته می‌شود."},{"subjectId":"hedyeh","stem":"کدام نماز هنگام خورشیدگرفتگی و ماه‌گرفتگی خوانده می‌شود؟","options":["نماز جمعه","نماز آیات","نماز عید","نماز ظهر"],"ans":1,"exp":"نماز آیات در هنگام خورشیدگرفتگی، ماه‌گرفتگی و زلزله واجب می‌شود."},{"subjectId":"social","stem":"پایتخت باستانی مادها کدام شهر بود؟","options":["هگمتانه (همدان)","شیراز","اصفهان","تبریز"],"ans":0,"exp":"هگمتانه (همدان امروزی) پایتخت مادها بود."},{"subjectId":"social","stem":"ابزار تشخیص جهت‌های اصلی جغرافیایی چیست؟","options":["دماسنج","قطب‌نما","ترازو","خط‌کش"],"ans":1,"exp":"عقربه‌ی قطب‌نما همیشه جهت شمال را نشان می‌دهد."}],"پنجم":[{"subjectId":"math","stem":"کسر ۳/۴ برابر با کدام عدد اعشاری است؟","options":["۰/۳۴","۰/۵","۰/۷۵","۰/۲۵"],"ans":2,"exp":"۳/۴ معادل ۷۵/۱۰۰ یعنی ۰/۷۵ است."},{"subjectId":"math","stem":"مساحت مثلثی با قاعده ۸ و ارتفاع ۵ چقدر است؟","options":["۴۰","۲۰","۱۳","۲۶"],"ans":1,"exp":"مساحت مثلث = (قاعده × ارتفاع) ÷ ۲ = (۸ × ۵) ÷ ۲ = ۲۰."},{"subjectId":"math","stem":"۲۵ درصد از عدد ۸۰ چقدر می‌شود؟","options":["۱۵","۲۰","۲۵","۴۰"],"ans":1,"exp":"۲۵ درصد یعنی یک‌چهارم؛ یک‌چهارمِ ۸۰ برابر ۲۰ است."},{"subjectId":"science","stem":"فسیل‌ها معمولاً در کدام نوع سنگ پیدا می‌شوند؟","options":["آذرین","رسوبی","دگرگونی","آتشفشانی"],"ans":1,"exp":"سنگ‌های رسوبی لایه‌لایه تشکیل می‌شوند و بقایای جانداران در آن‌ها حفظ می‌شود."},{"subjectId":"science","stem":"کدام وسیله نوعی «اهرم» به شمار می‌رود؟","options":["قیچی و الاکلنگ","باتری","منشور","آینه"],"ans":0,"exp":"قیچی، الاکلنگ و انبردست از انواع اهرم هستند."},{"subjectId":"farsi","stem":"در شعر فردوسی، «برنا» به چه معناست؟","options":["پیر","جوان","خسته","غمگین"],"ans":1,"exp":"برنا به معنای جوان و متضاد پیر است."},{"subjectId":"farsi","stem":"ساخت بیمارستان بغداد با انتخاب جای سالم کار کدام دانشمند ایرانی بود؟","options":["فردوسی","محمدبن زکریای رازی","حافظ","سعدی"],"ans":1,"exp":"زکریای رازی با آویزان کردن گوشت در نقاط مختلف شهر، سالم‌ترین نقطه را انتخاب کرد."},{"subjectId":"hedyeh","stem":"لقب حضرت مریم (س) در قرآن و تاریخ چیست؟","options":["صدیقه","مادر حضرت عیسی (ع)","ام‌البنین","زهرا"],"ans":1,"exp":"حضرت مریم (س) مادر بزرگوار حضرت عیسی (ع) است."},{"subjectId":"social","stem":"پیدایش فصل‌های چهارگانه نتیجه‌ی چیست؟","options":["چرخش زمین به دور خود","چرخش زمین به دور خورشید","حرکت ماه","وزش باد"],"ans":1,"exp":"حرکت انتقالی زمین به دور خورشید باعث پیدایش فصل‌ها می‌شود."},{"subjectId":"social","stem":"کدام ابتکار ایرانیان برای آوردن آب از دل زمین به سطح زمین است؟","options":["سد","قنات (کاریز)","پل","بندر"],"ans":1,"exp":"قنات یا کاریز از شاهکارهای آبیاری ایرانیان باستان است."}],"ششم":[{"subjectId":"math","stem":"کسر ۵/۸ برابر با کدام عدد اعشاری است؟","options":["۰/۵۸","۰/۶۲۵","۰/۷۵","۰/۳۷۵"],"ans":1,"exp":"۵ تقسیم بر ۸ برابر ۰/۶۲۵ است."},{"subjectId":"math","stem":"اگر در نقشه‌ای مقیاس ۱ به ۱۰۰۰ باشد، ۲ سانتی‌متر روی نقشه در واقعیت چند متر است؟","options":["۲ متر","۲۰ متر","۲۰۰ متر","۲۰۰۰ متر"],"ans":1,"exp":"۲ × ۱۰۰۰ سانتی‌متر = ۲۰۰۰ سانتی‌متر = ۲۰ متر."},{"subjectId":"math","stem":"حاصل ۳/۴ × ۴/۵ پس از ساده کردن چیست؟","options":["۳/۵","۴/۵","۱۲/۹","۷/۹"],"ans":0,"exp":"۴ با ۴ ساده می‌شود و حاصل دقیقاً ۳/۵ است."},{"subjectId":"science","stem":"ضخیم‌ترین لایه‌ی درونی زمین کدام است؟","options":["پوسته","گوشته","هسته داخلی","سنگ‌کره"],"ans":1,"exp":"گوشته ضخیم‌ترین لایه‌ی کره زمین است."},{"subjectId":"science","stem":"گیاهان در عمل غذاسازی (فتوسنتز) کدام گاز را تولید می‌کنند؟","options":["کربن دی‌اکسید","اکسیژن","نیتروژن","متان"],"ans":1,"exp":"برگ گیاهان با نور خورشید غذا می‌سازند و اکسیژن آزاد می‌کنند."},{"subjectId":"farsi","stem":"قهرمان فداکاری که خبر حمله‌ی دشمن به آبادان را با دوچرخه رساند که بود؟","options":["آرش کمانگیر","دریاقلی سورانی","رستم","ابوریحان"],"ans":1,"exp":"شهید دریاقلی سورانی با فداکاری جان مردم آبادان را نجات داد."},{"subjectId":"farsi","stem":"متضاد واژه‌ی «هوشیاری» کدام گزینه است؟","options":["بیداری","غفلت","زیرکی","آگاهی"],"ans":1,"exp":"غفلت به معنای بی‌خبری و متضاد هوشیاری است."},{"subjectId":"hedyeh","stem":"در چه سالی خرمشهر به دست رزمندگان اسلام آزاد شد؟","options":["سوم خرداد ۱۳۶۱","۲۲ بهمن ۱۳۵۷","۱۵ خرداد ۱۳۴۲","۱۳ آبان ۱۳۵۸"],"ans":0,"exp":"خرمشهر در عملیات بیت‌المقدس در سوم خرداد ۱۳۶۱ آزاد شد."},{"subjectId":"social","stem":"کشاورزی که فقط به آب باران وابسته است چه نام دارد؟","options":["آبی","دیمی","گلخانه‌ای","مکانیزه"],"ans":1,"exp":"کشاورزی دیمی بدون آبیاری مصنوعی و فقط با بارش باران انجام می‌شود."},{"subjectId":"social","stem":"کدام‌یک منبع انرژی تجدیدپذیر است؟","options":["نفت خام","گاز طبیعی","انرژی خورشید و باد","زغال‌سنگ"],"ans":2,"exp":"خورشید و باد پایان‌پذیر نیستند و انرژی تجدیدپذیرند."}]};

  let _timerId = null;

  function ensureStyle() {
    if (document.getElementById('pele-bd-css')) return;
    const st = document.createElement('style');
    st.id = 'pele-bd-css';
    st.textContent = `
.bd-wrap{display:flex;flex-direction:column;gap:12px}
.bd-top-banner{border-radius:22px;padding:15px 16px;color:#ffffff;background:linear-gradient(135deg,#1e1b4b 0%,#991b1b 55%,#dc2626 100%);border:2px solid rgba(254,240,138,0.45);border-bottom:5px solid #7f1d1d;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;box-shadow:0 12px 28px rgba(153,27,27,0.25)}
.bd-top-title{font-size:1.12rem;font-weight:900;display:flex;align-items:center;gap:7px}
.bd-top-sub{font-size:0.76rem;font-weight:700;opacity:0.92;margin-top:2px}
.bd-conn-pill{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:999px;background:rgba(15,23,42,0.42);border:1.5px solid rgba(255,255,255,0.28);font-size:0.72rem;font-weight:900;color:#fef08a}
.bd-conn-pill.ok{border-color:#86efac;color:#bbf7d0}
.bd-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.bd-tab{border:2px solid var(--border-soft);border-bottom:4px solid var(--border-lip);background:var(--bg-card-inner);color:var(--text-main);border-radius:15px;padding:9px 6px;font-size:0.8rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;transition:transform 0.14s var(--spring),border-color 0.14s,background 0.14s}
@media (max-width:440px){.bd-tab{font-size:0.73rem;padding:8px 4px}}
.bd-tab:hover{border-color:#dc2626;transform:translateY(-1px)}
.bd-tab.active{background:linear-gradient(135deg,#dc2626,#ea580c);border-color:#b91c1c;border-bottom-color:#7f1d1d;color:#ffffff !important}
.bd-tab-badge{padding:1px 6px;border-radius:999px;font-size:0.68rem;font-weight:900;background:#ef4444;color:#ffffff}
.bd-tab.active .bd-tab-badge{background:rgba(255,255,255,0.28)}
.bd-notice{padding:10px 13px;border-radius:15px;background:var(--gold-soft);border:1.5px solid rgba(245,158,11,0.45);font-size:0.77rem;font-weight:800;line-height:1.7;color:var(--text-main)}
.bd-sec-title{font-size:0.88rem;font-weight:900;color:var(--text-main);display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 6px}
.bd-duel-card{background:var(--bg-card-inner);border:2px solid var(--border-soft);border-bottom:4px solid var(--border-lip);border-radius:19px;padding:12px 13px;display:flex;flex-direction:column;gap:9px;margin-bottom:9px;transition:border-color 0.16s,transform 0.16s var(--spring)}
.bd-duel-card:hover{border-color:var(--sky);transform:translateY(-2px)}
.bd-duel-card.incoming{border-color:rgba(220,38,38,0.5);border-right:5px solid #dc2626}
.bd-duel-card.waiting{border-right:5px solid #f59e0b}
.bd-duel-card.won{border-right:5px solid #16a34a}
.bd-duel-card.lost{border-right:5px solid #94a3b8}
.bd-duel-card.draw{border-right:5px solid #0ea5e9}
.bd-duel-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.bd-duel-user{display:flex;align-items:center;gap:9px;min-width:0;flex:1}
.bd-av{width:42px;height:42px;border:2px solid var(--border-lip);flex-shrink:0}
.bd-duel-meta{min-width:0}
.bd-duel-name{font-size:0.88rem;font-weight:900;color:var(--text-main);line-height:1.35}
.bd-duel-sub{font-size:0.73rem;font-weight:700;color:var(--text-muted)}
.bd-duel-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.bd-empty{text-align:center;padding:20px 12px;border-radius:18px;background:var(--bg-card-inner);border:1.5px dashed var(--border-soft);font-size:0.8rem;font-weight:700;color:var(--text-muted);line-height:1.75}
/* Create Duel Form */
.bd-mode-pair{display:grid;grid-template-columns:1fr 1fr;gap:9px}
@media (max-width:480px){.bd-mode-pair{grid-template-columns:1fr}}
.bd-pick-box{border:2px solid var(--border-soft);border-bottom:4px solid var(--border-lip);border-radius:18px;padding:12px;background:var(--bg-card-inner);cursor:pointer;text-align:right;color:var(--text-main);transition:all 0.16s}
.bd-pick-box:hover{border-color:#dc2626}
.bd-pick-box.active{border-color:#dc2626;border-bottom-color:#991b1b;background:rgba(220,38,38,0.1)}
.bd-pick-box strong{display:block;font-size:0.88rem;font-weight:900;margin-bottom:2px}
.bd-pick-box span{font-size:0.73rem;font-weight:700;color:var(--text-muted)}
.bd-subj-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
@media (max-width:520px){.bd-subj-grid{grid-template-columns:repeat(2,1fr)}}
.bd-subj-btn{border:2px solid var(--border-soft);border-bottom:3.5px solid var(--border-lip);border-radius:14px;padding:9px 8px;background:var(--bg-card-inner);color:var(--text-main);font-size:0.78rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;transition:all 0.14s}
.bd-subj-btn.active{background:#0284c7;border-color:#0284c7;border-bottom-color:#0369a1;color:#ffffff !important}
.bd-opp-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;max-height:210px;overflow-y:auto;padding:2px}
@media (max-width:480px){.bd-opp-grid{grid-template-columns:1fr}}
.bd-opp-btn{border:2px solid var(--border-soft);background:var(--bg-card-inner);color:var(--text-main);border-radius:14px;padding:7px 9px;display:flex;align-items:center;gap:8px;cursor:pointer;text-align:right;font-size:0.8rem;font-weight:900;transition:border-color 0.14s,background 0.14s}
.bd-opp-btn:hover{border-color:#dc2626}
.bd-opp-btn.active{border-color:#dc2626;background:rgba(220,38,38,0.12)}
/* Active Play VS Arena */
.bd-vs-bar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:11px 12px;border-radius:20px;background:linear-gradient(135deg,#1e3a8a 0%,#312e81 48%,#991b1b 100%);color:#ffffff;border:2px solid rgba(253,224,71,0.45);color-scheme:only light}
.bd-vs-player{display:flex;align-items:center;gap:8px;min-width:0}
.bd-vs-player.left{flex-direction:row-reverse;text-align:left}
.bd-vs-av{width:40px;height:40px;border:2.5px solid #ffffff;flex-shrink:0}
.bd-vs-name{font-size:0.8rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bd-vs-pts{font-size:0.74rem;font-weight:900;color:#fef08a}
.bd-vs-badge{width:38px;height:38px;border-radius:50%;background:#0f172a;border:2.5px solid #fde047;color:#fde047;display:grid;place-items:center;font-size:0.78rem;font-weight:900;font-family:system-ui,sans-serif}
.bd-q-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:0.82rem;font-weight:900}
.bd-timer-pill{padding:4px 12px;border-radius:999px;background:var(--sky-soft);color:var(--sky);border:1.5px solid rgba(14,165,233,0.4);font-weight:900}
.bd-timer-pill.low{background:var(--danger-soft);color:var(--danger);border-color:var(--danger);animation:pulseUrgent 0.8s ease-in-out infinite}
.bd-q-card{background:var(--bg-card-inner);border:2px solid var(--border-soft);border-radius:20px;padding:16px 14px}
.bd-q-stem{font-size:1.02rem;font-weight:900;line-height:1.85;margin:8px 0 14px;color:var(--text-main)}
.bd-opts{display:flex;flex-direction:column;gap:8px}
.bd-opt{width:100%;text-align:right;padding:12px 14px;border-radius:15px;border:2px solid var(--border-soft);border-bottom:4px solid var(--border-lip);background:var(--bg-surface);color:var(--text-main);font-size:0.9rem;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:10px;transition:transform 0.14s var(--spring),border-color 0.14s,background 0.14s}
.bd-opt:hover:not(:disabled){border-color:#dc2626;transform:translateX(-2px)}
.bd-opt .idx{width:28px;height:28px;border-radius:9px;background:var(--bg-card-inner);border:1.5px solid var(--border-soft);display:grid;place-items:center;font-size:0.78rem;font-weight:900;flex-shrink:0}
.bd-opt.ok{background:var(--primary-soft) !important;border-color:var(--primary) !important;border-bottom-color:var(--primary-lip) !important;color:var(--primary) !important}
.bd-opt.ok .idx{background:var(--primary);color:#ffffff;border-color:var(--primary)}
.bd-opt.bad{background:var(--danger-soft) !important;border-color:var(--danger) !important;border-bottom-color:var(--danger-lip) !important;color:var(--danger) !important}
.bd-opt.bad .idx{background:var(--danger);color:#ffffff;border-color:var(--danger)}
/* Result & Side-by-side Scorecard */
.bd-score-hero{border-radius:24px;padding:18px 14px;text-align:center;background:var(--bg-card-inner);border:2px solid var(--border-soft)}
.bd-score-cols{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin:14px 0}
.bd-player-card{background:var(--bg-surface);border:2px solid var(--border-soft);border-bottom:4px solid var(--border-lip);border-radius:18px;padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:4px}
.bd-player-card.winner{border-color:#f59e0b;border-bottom-color:#d97706;background:var(--gold-soft)}
.bd-player-score{font-size:1.45rem;font-weight:900;color:var(--sky)}
.bd-player-card.winner .bd-player-score{color:#b45309}
[data-theme="dark"] .bd-player-card.winner .bd-player-score{color:#fde047}
.bd-compare-row{padding:11px 12px;border-radius:15px;background:var(--bg-card-inner);border:1.5px solid var(--border-soft);margin-bottom:8px}
.bd-compare-pills{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:6px;font-size:0.75rem;font-weight:900}
`;
    document.head.appendChild(st);
  }

  function clearTimer() {
    if (_timerId) {
      clearInterval(_timerId);
      _timerId = null;
    }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getSubjMeta(sid) {
    return SUBJECT_OPTIONS.find(x => x.id === sid) || SUBJECT_OPTIONS[0];
  }

  function loadLocalDuels(classId) {
    try {
      const all = JSON.parse(localStorage.getItem(LOCAL_DUELS_KEY) || '[]');
      return Array.isArray(all) ? all.filter(d => d && d.classId === classId) : [];
    } catch (e) { return []; }
  }

  function saveLocalDuel(duelObj) {
    try {
      const all = JSON.parse(localStorage.getItem(LOCAL_DUELS_KEY) || '[]');
      const arr = Array.isArray(all) ? all : [];
      const idx = arr.findIndex(d => d && d.id === duelObj.id);
      if (idx !== -1) arr[idx] = duelObj;
      else arr.unshift(duelObj);
      if (arr.length > 60) arr.length = 60;
      localStorage.setItem(LOCAL_DUELS_KEY, JSON.stringify(arr));
    } catch (e) {}
  }

  function deleteLocalDuel(duelId) {
    try {
      const all = JSON.parse(localStorage.getItem(LOCAL_DUELS_KEY) || '[]');
      const next = (Array.isArray(all) ? all : []).filter(d => d && d.id !== duelId);
      localStorage.setItem(LOCAL_DUELS_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  // PocketBase API bridge for `duels` collection
  const DuelAPI = {
    pbIds: {},
    collectionMissing: false,

    canUseCloud() {
      return typeof CloudSync !== 'undefined' && CloudSync.isConfigured() && navigator.onLine !== false && !(typeof isGuestMode === 'function' && isGuestMode());
    },

    async listClassDuels(classId) {
      const localList = loadLocalDuels(classId);
      if (!this.canUseCloud()) {
        return { list: localList, online: false, missingCollection: false };
      }
      try {
        const qs = new URLSearchParams({
          page: '1',
          perPage: '60',
          skipTotal: '1',
          sort: '-updated_at',
          filter: `class_id=${CloudSync.pbQuote(classId)}`
        });
        const res = await CloudSync.pbFetch(`/api/collections/duels/records?${qs.toString()}`, {}, 9000);
        this.collectionMissing = false;
        const items = (res && Array.isArray(res.items)) ? res.items : [];
        const remoteDuels = [];
        items.forEach(rec => {
          if (!rec || !rec.data) return;
          const d = { ...rec.data, id: rec.app_id || rec.data.id || rec.id, pbId: rec.id };
          this.pbIds[d.id] = rec.id;
          remoteDuels.push(d);
        });
        // Merge bot/local-only duels so user never loses practice history
        const remoteIds = new Set(remoteDuels.map(d => d.id));
        const localOnly = localList.filter(d => d.isBot && !remoteIds.has(d.id));
        const merged = [...remoteDuels, ...localOnly].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        return { list: merged, online: true, missingCollection: false };
      } catch (err) {
        if (err && err.status === 404) {
          this.collectionMissing = true;
          return { list: localList, online: false, missingCollection: true };
        }
        return { list: localList, online: false, missingCollection: false };
      }
    },

    async saveDuel(duelObj) {
      duelObj.updatedAt = Date.now();
      saveLocalDuel(duelObj);
      if (duelObj.isBot || !this.canUseCloud() || this.collectionMissing) {
        return { ok: true, synced: false };
      }
      const payload = {
        app_id: String(duelObj.id),
        class_id: String(duelObj.classId),
        challenger_id: String(duelObj.challengerId),
        opponent_id: String(duelObj.opponentId || 'open'),
        status: String(duelObj.status || 'waiting'),
        data: duelObj,
        updated_at: duelObj.updatedAt
      };
      try {
        const knownPbId = duelObj.pbId || this.pbIds[duelObj.id];
        if (knownPbId) {
          const upd = await CloudSync.pbFetch(`/api/collections/duels/records/${knownPbId}`, {
            method: 'PATCH',
            body: JSON.stringify(payload)
          }, 10000);
          if (upd && upd.id) { duelObj.pbId = upd.id; this.pbIds[duelObj.id] = upd.id; }
          return { ok: true, synced: true };
        }
        const cr = await CloudSync.pbFetch(`/api/collections/duels/records`, {
          method: 'POST',
          body: JSON.stringify(payload)
        }, 10000);
        if (cr && cr.id) { duelObj.pbId = cr.id; this.pbIds[duelObj.id] = cr.id; }
        return { ok: true, synced: true };
      } catch (err) {
        if (err && err.status === 404) this.collectionMissing = true;
        return { ok: false, synced: false, error: err?.message || '' };
      }
    },

    async removeDuel(duelObj) {
      deleteLocalDuel(duelObj.id);
      if (duelObj.isBot || !this.canUseCloud() || this.collectionMissing) return true;
      const pbId = duelObj.pbId || this.pbIds[duelObj.id];
      if (!pbId) return true;
      try {
        await CloudSync.pbFetch(`/api/collections/duels/records/${pbId}`, { method: 'DELETE' }, 8000);
        delete this.pbIds[duelObj.id];
        return true;
      } catch (e) {
        return false;
      }
    }
  };

  function generateDuelQuestions(teacher, gradeKey, subjectId) {
    const subjIds = subjectId === 'mixed' ? ['math', 'science', 'farsi', 'hedyeh', 'social'] : [subjectId];
    const picked = [];
    const seenStems = new Set();

    const tryAdd = (q, sid) => {
      if (!q || !q.stem || !Array.isArray(q.options) || q.options.length < 2 || typeof q.ans !== 'number') return false;
      const cleanStem = String(q.stem).trim();
      if (seenStems.has(cleanStem)) return false;
      seenStems.add(cleanStem);
      const sm = getSubjMeta(sid);
      picked.push({
        stem: cleanStem,
        options: q.options.slice(0, 4),
        ans: q.ans,
        exp: String(q.exp || ''),
        subjectId: sid,
        subjName: sm.name,
        subjIcon: sm.icon
      });
      return true;
    };

    if (teacher && typeof collectUnlockedQuestions === 'function') {
      const perSubj = subjectId === 'mixed' ? 3 : 12;
      const bucket = [];
      subjIds.forEach(sid => {
        try {
          const qs = collectUnlockedQuestions(teacher, sid, 'all', perSubj)
            .filter(q => q && q.type === 'mcq' && Array.isArray(q.options) && q.options.length >= 3 && typeof q.ans === 'number');
          qs.forEach(q => bucket.push({ q, sid }));
        } catch (e) {}
      });
      // For mixed mode, try to pick 1 from each subject first
      if (subjectId === 'mixed') {
        shuffle(subjIds).forEach(sid => {
          const cand = shuffle(bucket.filter(x => x.sid === sid))[0];
          if (cand && picked.length < DUEL_Q_COUNT) tryAdd(cand.q, cand.sid);
        });
      }
      shuffle(bucket).forEach(x => {
        if (picked.length < DUEL_Q_COUNT) tryAdd(x.q, x.sid);
      });
    }

    // Fallback to curated grade questions if fewer than DUEL_Q_COUNT found
    const fbPool = FALLBACK_QS[gradeKey] || FALLBACK_QS['ششم'];
    const fbMatch = subjectId === 'mixed' ? fbPool : fbPool.filter(q => q.subjectId === subjectId);
    shuffle(fbMatch.length ? fbMatch : fbPool).forEach(q => {
      if (picked.length < DUEL_Q_COUNT) tryAdd(q, q.subjectId);
    });
    if (picked.length < DUEL_Q_COUNT) {
      shuffle(fbPool).forEach(q => {
        if (picked.length < DUEL_Q_COUNT) tryAdd(q, q.subjectId);
      });
    }

    return picked.slice(0, DUEL_Q_COUNT);
  }

  function simulateBotTurn(questions) {
    const answers = [];
    let score = 0;
    let correct = 0;
    let totalMs = 0;
    questions.forEach(q => {
      const botRight = Math.random() < 0.72;
      const ms = Math.floor(4200 + Math.random() * 8800);
      totalMs += ms;
      let pickedIdx = q.ans;
      if (!botRight) {
        const wrongs = q.options.map((_, i) => i).filter(i => i !== q.ans);
        pickedIdx = wrongs[Math.floor(Math.random() * wrongs.length)] ?? 0;
      }
      const remSec = Math.max(0, Q_TIME_SEC - ms / 1000);
      const pts = botRight ? (20 + Math.ceil((remSec / Q_TIME_SEC) * 10)) : 0;
      if (botRight) { correct++; score += pts; }
      answers.push({ picked: pickedIdx, ok: botRight, pts, ms });
    });
    return { score, correct, totalMs, answers };
  }

  function determineWinner(duel) {
    if (!duel.p1 || !duel.p2) return null;
    if (duel.p1.score > duel.p2.score) return duel.challengerId;
    if (duel.p2.score > duel.p1.score) return duel.opponentId;
    if (duel.p1.totalMs < duel.p2.totalMs) return duel.challengerId;
    if (duel.p2.totalMs < duel.p1.totalMs) return duel.opponentId;
    return 'draw';
  }

  function findClassmateById(studentId) {
    return (DB.students || []).find(s => s.id === studentId) || null;
  }

  function renderMiniAvatar(studentId, fallbackEmoji = '🤖', cls = 'bd-av') {
    if (studentId === 'bot_pele') {
      return `<div class="${cls}" style="border-radius:50%; background:linear-gradient(135deg,#0ea5e9,#6366f1); display:grid; place-items:center; font-size:1.35rem; color:#fff;">${fallbackEmoji}</div>`;
    }
    if (studentId === 'open' || !studentId) {
      return `<div class="${cls}" style="border-radius:50%; background:var(--sky-soft); display:grid; place-items:center; font-size:1.25rem;">🎯</div>`;
    }
    const found = findClassmateById(studentId);
    if (found && found.avatarConfig) return renderAvatar(found.avatarConfig, cls);
    return `<div class="${cls}" style="border-radius:50%; background:var(--bg-surface-2); display:grid; place-items:center; font-size:1.2rem;">🎓</div>`;
  }

  function startQuestionTimer() {
    clearTimer();
    _timerId = PeleGameSDK.setInterval(() => {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st || st.view !== 'play' || !st.run || st.run.answered) {
        clearTimer();
        return;
      }
      st.run.timeLeft -= 1;
      const tEl = document.getElementById('bdTimerText');
      const pill = document.getElementById('bdTimerPill');
      const bar = document.getElementById('bdTimerFill');
      if (tEl) tEl.textContent = toFaNum(Math.max(0, st.run.timeLeft));
      if (pill) pill.classList.toggle('low', st.run.timeLeft <= 5);
      if (bar) {
        bar.style.width = `${Math.max(0, Math.round((st.run.timeLeft / Q_TIME_SEC) * 100))}%`;
        bar.classList.toggle('low', st.run.timeLeft <= 5);
      }
      if (st.run.timeLeft <= 0) {
        clearTimer();
        window.__peleBD.answerQuestion(-1);
      }
    }, 1000);
  }

  async function refreshDuelsList(silent = false) {
    const ctx = PeleGameSDK.getContext();
    const st = ctx.state;
    if (!st || !ctx.teacher) return;
    st.loadingList = !silent;
    if (!silent) PeleGameSDK.rerender();
    const res = await DuelAPI.listClassDuels(ctx.teacher.id);
    const curCtx = PeleGameSDK.getContext();
    if (!curCtx.stage || curCtx.stage.gameId !== GAME_ID) return;
    st.duels = res.list;
    st.online = res.online;
    st.missingCollection = res.missingCollection;
    st.loadingList = false;
    PeleGameSDK.rerender();
  }

  function grantCompletionReward(duel, myRole, stObj) {
    const student = getCurrentStudent();
    if (!student || !duel) return null;
    if (myRole === 'p1' && duel.p1RewardClaimed) return null;
    if (myRole === 'p2' && duel.p2RewardClaimed) return null;

    const isWin = duel.winnerId === student.id;
    const isDraw = duel.winnerId === 'draw';
    const isBot = !!duel.isBot;

    let coins = isWin ? (isBot ? 25 : 40) : (isDraw ? 20 : 12);
    let xp = isWin ? (isBot ? 35 : 60) : (isDraw ? 30 : 18);
    // Count real wins (and bot wins only don't inflate class duel leaderboard unfairly if online? Actually counting bot wins up to normal or only classmate wins? Let's count classmate wins for the board, or bot wins give coins/xp without inflating real duel win streak!)
    const curWins = Number((student.gameRecords && student.gameRecords[GAME_ID]) || 0);
    const nextWinScore = (isWin && !isBot) ? (curWins + 1) : 0;

    const rew = PeleGameSDK.award({
      gameId: GAME_ID,
      subjectId: duel.subjectId === 'mixed' ? null : duel.subjectId,
      coins,
      xp,
      score: nextWinScore,
      isWin: isWin && !isBot
    });

    if (myRole === 'p1') duel.p1RewardClaimed = true;
    else duel.p2RewardClaimed = true;
    DuelAPI.saveDuel(duel);
    if (stObj) stObj.lastReward = { coins: rew.finalCoins, xp: rew.finalXp, isWin, isDraw, isBot };
    return rew;
  }

  window.__peleBD = {
    setHubTab(tab) {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      st.hubTab = tab;
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    async refresh() {
      PeleGameSDK.playSfx('click');
      await refreshDuelsList(false);
      showToast('🔄 فهرست دوئل‌های کلاس بروزرسانی شد!');
    },

    setCreateMode(m) {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      st.createMode = m;
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    setCreateSubject(sid) {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      st.createSubject = sid;
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    setCreateOpponent(oppId) {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      st.createOpponent = oppId;
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    startNewDuel() {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st || !ctx.student || !ctx.teacher) return;
      const isBot = st.createMode === 'bot';
      const questions = generateDuelQuestions(ctx.teacher, ctx.gradeKey, st.createSubject);
      if (!questions.length) {
        PeleGameSDK.playSfx('error');
        showToast('سوالی برای شروع دوئل پیدا نشد!');
        return;
      }

      const oppId = isBot ? 'bot_pele' : (st.createOpponent || 'open');
      const oppStu = (!isBot && oppId !== 'open') ? findClassmateById(oppId) : null;
      const oppName = isBot ? 'ربات هوشمند پله‌پله 🤖' : (oppStu ? oppStu.name : 'چالش آزاد (همه هم‌کلاسی‌ها)');
      const sm = getSubjMeta(st.createSubject);

      const duel = {
        id: 'duel_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        classId: ctx.teacher.id,
        gradeKey: ctx.gradeKey,
        subjectId: st.createSubject,
        subjectName: sm.name,
        subjectIcon: sm.icon,
        isBot,
        challengerId: ctx.student.id,
        challengerName: ctx.student.name,
        opponentId: oppId,
        opponentName: oppName,
        status: 'waiting',
        createdAt: getCurrentJalaliDateStr(),
        updatedAt: Date.now(),
        questions,
        p1: null,
        p2: null,
        winnerId: null,
        p1RewardClaimed: false,
        p2RewardClaimed: false
      };

      st.view = 'play';
      st.activeDuel = duel;
      st.lastReward = null;
      st.run = {
        role: 'p1',
        qIdx: 0,
        timeLeft: Q_TIME_SEC,
        qStartAt: Date.now(),
        answered: false,
        picked: -1,
        score: 0,
        correct: 0,
        totalMs: 0,
        answers: []
      };
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
      startQuestionTimer();
    },

    acceptDuel(duelId) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st || !ctx.student) return;
      const duel = (st.duels || []).find(d => d.id === duelId);
      if (!duel || duel.status !== 'waiting') {
        PeleGameSDK.playSfx('error');
        showToast('این دوئل دیگر در دسترس نیست!');
        refreshDuelsList(true);
        return;
      }
      const clone = JSON.parse(JSON.stringify(duel));
      clone.opponentId = ctx.student.id;
      clone.opponentName = ctx.student.name;

      st.view = 'play';
      st.activeDuel = clone;
      st.lastReward = null;
      st.run = {
        role: 'p2',
        qIdx: 0,
        timeLeft: Q_TIME_SEC,
        qStartAt: Date.now(),
        answered: false,
        picked: -1,
        score: 0,
        correct: 0,
        totalMs: 0,
        answers: []
      };
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
      startQuestionTimer();
    },

    answerQuestion(optIdx) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st || st.view !== 'play' || !st.run || st.run.answered) return;
      clearTimer();
      const run = st.run;
      const q = st.activeDuel.questions[run.qIdx];
      if (!q) return;

      const elapsedMs = Math.min(Q_TIME_SEC * 1000, Math.max(400, Date.now() - run.qStartAt));
      const isOk = optIdx === q.ans;
      const remSec = Math.max(0, Q_TIME_SEC - elapsedMs / 1000);
      const pts = isOk ? (20 + Math.ceil((remSec / Q_TIME_SEC) * 10)) : 0;

      run.answered = true;
      run.picked = optIdx;
      run.totalMs += elapsedMs;
      if (isOk) {
        run.correct += 1;
        run.score += pts;
        PeleGameSDK.playSfx('correct');
      } else {
        PeleGameSDK.playSfx('wrong');
      }
      run.answers.push({ picked: optIdx, ok: isOk, pts, ms: elapsedMs });
      PeleGameSDK.rerender();
    },

    async nextQuestion() {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st || st.view !== 'play' || !st.run) return;
      const run = st.run;
      const duel = st.activeDuel;

      if (run.qIdx + 1 < duel.questions.length) {
        run.qIdx += 1;
        run.timeLeft = Q_TIME_SEC;
        run.qStartAt = Date.now();
        run.answered = false;
        run.picked = -1;
        PeleGameSDK.playSfx('click');
        PeleGameSDK.rerender();
        startQuestionTimer();
        return;
      }

      // Finish turn!
      clearTimer();
      const turnSummary = {
        score: run.score,
        correct: run.correct,
        totalMs: run.totalMs,
        answers: run.answers
      };

      if (run.role === 'p1') {
        duel.p1 = turnSummary;
        if (duel.isBot) {
          duel.p2 = simulateBotTurn(duel.questions);
          duel.status = 'completed';
          duel.winnerId = determineWinner(duel);
          grantCompletionReward(duel, 'p1', st);
        } else {
          duel.status = 'waiting';
          // Small starter bonus for launching a challenge
          const starterRew = PeleGameSDK.award({
            gameId: GAME_ID,
            subjectId: duel.subjectId === 'mixed' ? null : duel.subjectId,
            coins: 10,
            xp: 15,
            score: 0
          });
          st.lastReward = { coins: starterRew.finalCoins, xp: starterRew.finalXp, turn1Only: true };
        }
        await DuelAPI.saveDuel(duel);
      } else {
        duel.p2 = turnSummary;
        duel.status = 'completed';
        duel.winnerId = determineWinner(duel);
        grantCompletionReward(duel, 'p2', st);
        await DuelAPI.saveDuel(duel);
      }

      st.view = 'result';
      st.run = null;
      PeleGameSDK.playSfx('win');
      PeleGameSDK.rerender();
      refreshDuelsList(true);
    },

    viewDuelResult(duelId) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st || !ctx.student) return;
      const duel = (st.duels || []).find(d => d.id === duelId);
      if (!duel) return;
      st.activeDuel = duel;
      st.lastReward = null;
      if (duel.status === 'completed' && duel.challengerId === ctx.student.id && !duel.p1RewardClaimed) {
        grantCompletionReward(duel, 'p1', st);
        PeleGameSDK.playSfx('win');
      } else {
        PeleGameSDK.playSfx('click');
      }
      st.view = 'result';
      PeleGameSDK.rerender();
    },

    async cancelDuel(duelId) {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      const duel = (st.duels || []).find(d => d.id === duelId);
      if (!duel) return;
      await DuelAPI.removeDuel(duel);
      st.duels = (st.duels || []).filter(d => d.id !== duelId);
      PeleGameSDK.playSfx('whoosh');
      showToast('چالش لغو و حذف شد.');
      PeleGameSDK.rerender();
    },

    backToDuelHub() {
      clearTimer();
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      st.view = 'hub';
      st.activeDuel = null;
      st.run = null;
      st.lastReward = null;
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
      refreshDuelsList(true);
    }
  };

  function renderDuelHub(ctx, st) {
    const me = ctx.student;
    const teacher = ctx.teacher;
    const duels = st.duels || [];
    const incoming = duels.filter(d => d.status === 'waiting' && d.challengerId !== me.id && (d.opponentId === me.id || d.opponentId === 'open'));
    const myWaiting = duels.filter(d => d.status === 'waiting' && d.challengerId === me.id);
    const completed = duels.filter(d => d.status === 'completed' && (d.challengerId === me.id || d.opponentId === me.id));
    const unclaimedCnt = completed.filter(d => d.challengerId === me.id && !d.p1RewardClaimed).length;
    const myWins = Number((me.gameRecords && me.gameRecords[GAME_ID]) || 0);
    const classmates = (DB.students || []).filter(s => s.classId === teacher.id && s.id !== me.id);

    const connBadge = st.online
      ? '<span class="bd-conn-pill ok">⚡ متصل به سرور دوئل</span>'
      : (ctx.isGuest
        ? '<span class="bd-conn-pill">👀 حالت مهمان (آفلاین)</span>'
        : '<span class="bd-conn-pill">🧪 حالت محلی / ربات</span>');

    let tabBody = '';

    if (st.hubTab === 'arena') {
      tabBody = `
        ${st.loadingList ? renderPeleLoaderCard('در حال دریافت دوئل‌های کلاس...', 'چند لحظه صبر کن!') : `
          <div class="bd-sec-title">
            <span>⚔️ چالش‌های منتظر پاسخ تو (${toFaNum(incoming.length)})</span>
            <button type="button" class="mini-btn" onclick="window.__peleBD.refresh()">🔄 بروزرسانی</button>
          </div>
          ${incoming.length ? incoming.map(d => `
            <div class="bd-duel-card incoming">
              <div class="bd-duel-row">
                <div class="bd-duel-user">
                  ${renderMiniAvatar(d.challengerId)}
                  <div class="bd-duel-meta">
                    <div class="bd-duel-name">${escapeHtml(d.challengerName)} تو را به دوئل دعوت کرده!</div>
                    <div class="bd-duel-sub">${d.subjectIcon || '🌟'} ${escapeHtml(d.subjectName || 'ترکیبی')} • ${toFaNum((d.questions || []).length)} سوال یکسان • ${d.opponentId === 'open' ? '🎯 چالش آزاد کلاس' : '📩 دعوت اختصاصی'}</div>
                  </div>
                </div>
                <button type="button" class="btn-primary" style="width:auto; padding:9px 14px; font-size:0.82rem; background:#dc2626; border-bottom-color:#991b1b;" onclick="window.__peleBD.acceptDuel('${d.id}')">⚔️ قبول و شروع نوبت تو</button>
              </div>
            </div>
          `).join('') : `
            <div class="bd-empty">
              فعلاً هیچ هم‌کلاسی چالشی برای تو نفرستاده! <br/>
              <button type="button" class="mini-btn green" style="margin-top:8px;" onclick="window.__peleBD.setHubTab('create')">➕ تو اولین دوئل را بساز!</button>
            </div>
          `}

          ${myWaiting.length ? `
            <div class="bd-sec-title" style="margin-top:10px;"><span>⏳ چالش‌های ارسالی تو (منتظر پاسخ نفر دوم: ${toFaNum(myWaiting.length)})</span></div>
            ${myWaiting.map(d => `
              <div class="bd-duel-card waiting">
                <div class="bd-duel-row">
                  <div class="bd-duel-user">
                    ${renderMiniAvatar(d.opponentId)}
                    <div class="bd-duel-meta">
                      <div class="bd-duel-name">مقابل: ${escapeHtml(d.opponentName)}</div>
                      <div class="bd-duel-sub">${d.subjectIcon || '🌟'} ${escapeHtml(d.subjectName)} • امتیاز نوبت اول تو: <strong>${toFaNum(d.p1 ? d.p1.score : 0)}</strong></div>
                    </div>
                  </div>
                  <div class="bd-duel-actions">
                    <span class="badge-tag grade-a">⏳ منتظر حریف</span>
                    <button type="button" class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="window.__peleBD.cancelDuel('${d.id}')">لغو</button>
                  </div>
                </div>
              </div>
            `).join('')}
          ` : ''}

          <div class="bd-sec-title" style="margin-top:10px;">
            <span>🏁 نتایج دوئل‌های پایان‌یافته (${toFaNum(completed.length)})</span>
            ${unclaimedCnt > 0 ? `<span class="badge-tag badge-phase">🎁 ${toFaNum(unclaimedCnt)} جایزه منتظر دریافت!</span>` : ''}
          </div>
          ${completed.length ? completed.slice(0, 12).map(d => {
            const amP1 = d.challengerId === me.id;
            const myPts = amP1 ? (d.p1?.score || 0) : (d.p2?.score || 0);
            const oppPts = amP1 ? (d.p2?.score || 0) : (d.p1?.score || 0);
            const oppId = amP1 ? d.opponentId : d.challengerId;
            const oppName = amP1 ? d.opponentName : d.challengerName;
            const resCls = d.winnerId === 'draw' ? 'draw' : (d.winnerId === me.id ? 'won' : 'lost');
            const resLbl = d.winnerId === 'draw' ? '🤝 مساوی' : (d.winnerId === me.id ? '🏆 بردی!' : '💪 باختی');
            const needClaim = amP1 && !d.p1RewardClaimed;
            return `
              <div class="bd-duel-card ${resCls}">
                <div class="bd-duel-row">
                  <div class="bd-duel-user">
                    ${renderMiniAvatar(oppId)}
                    <div class="bd-duel-meta">
                      <div class="bd-duel-name">مقابل ${escapeHtml(oppName)} ${d.isBot ? '<span class="badge-tag badge-lock" style="font-size:0.65rem;">تمرینی</span>' : ''}</div>
                      <div class="bd-duel-sub">${d.subjectIcon || '🌟'} ${escapeHtml(d.subjectName)} • تو <strong>${toFaNum(myPts)}</strong> — حریف <strong>${toFaNum(oppPts)}</strong></div>
                    </div>
                  </div>
                  <div class="bd-duel-actions">
                    <span class="badge-tag ${resCls === 'won' ? 'badge-open' : (resCls === 'draw' ? 'grade-g' : 'badge-lock')}">${resLbl}</span>
                    <button type="button" class="mini-btn ${needClaim ? 'green' : ''}" onclick="window.__peleBD.viewDuelResult('${d.id}')">${needClaim ? '🎁 دریافت جایزه' : '🔍 کارنامه'}</button>
                  </div>
                </div>
              </div>
            `;
          }).join('') : `<div class="bd-empty">هنوز دوئل کامل‌شده‌ای نداری. یک دوئل با هم‌کلاسی یا ربات شروع کن!</div>`}
        `}
      `;
    } else if (st.hubTab === 'create') {
      tabBody = `
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div>
            <div class="form-label">۱. نوع دوئل را انتخاب کن:</div>
            <div class="bd-mode-pair">
              <button type="button" class="bd-pick-box ${st.createMode === 'classmate' ? 'active' : ''}" onclick="window.__peleBD.setCreateMode('classmate')">
                <strong>⚔️ دوئل نوبتی با هم‌کلاسی</strong>
                <span>اول تو ۵ سوال را جواب می‌دهی، سپس هم‌کلاسی‌ات دقیقاً همان ۵ سوال را جواب می‌دهد! (+۱ برد در جدول کلاس)</span>
              </button>
              <button type="button" class="bd-pick-box ${st.createMode === 'bot' ? 'active' : ''}" onclick="window.__peleBD.setCreateMode('bot')">
                <strong>🤖 دوئل فوری با ربات پله‌پله</strong>
                <span>تمرین سریع و بدون معطلی با ربات هوشمند (نتیجه همان لحظه مشخص می‌شود + جایزه سکه و XP)</span>
              </button>
            </div>
          </div>

          <div>
            <div class="form-label">۲. موضوع ۵ سوال دوئل:</div>
            <div class="bd-subj-grid">
              ${SUBJECT_OPTIONS.map(s => `
                <button type="button" class="bd-subj-btn ${st.createSubject === s.id ? 'active' : ''}" onclick="window.__peleBD.setCreateSubject('${s.id}')">${s.icon} ${s.name}</button>
              `).join('')}
            </div>
          </div>

          ${st.createMode === 'classmate' ? `
            <div>
              <div class="form-label">۳. حریف خودت را از کلاس ${escapeHtml(teacher.className)} انتخاب کن:</div>
              <div class="bd-opp-grid">
                <button type="button" class="bd-opp-btn ${st.createOpponent === 'open' ? 'active' : ''}" onclick="window.__peleBD.setCreateOpponent('open')">
                  ${renderMiniAvatar('open', '🎯', 'bd-av')}
                  <div>
                    <div>🎯 چالش آزاد (کل کلاس)</div>
                    <div class="section-sub" style="font-size:0.7rem;">اولین هم‌کلاسی که قبول کند حریف توست!</div>
                  </div>
                </button>
                ${classmates.map(c => `
                  <button type="button" class="bd-opp-btn ${st.createOpponent === c.id ? 'active' : ''}" onclick="window.__peleBD.setCreateOpponent('${c.id}')">
                    ${renderAvatar(c.avatarConfig, 'bd-av')}
                    <div style="min-width:0;">
                      <div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(c.name)}</div>
                      <div class="section-sub" style="font-size:0.69rem;">🏆 ${toFaNum((c.gameRecords && c.gameRecords[GAME_ID]) || 0)} برد</div>
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <button type="button" class="btn-primary" style="background:#dc2626; border-bottom-color:#991b1b;" onclick="window.__peleBD.startNewDuel()">
            🚀 شروع نوبت اول (${toFaNum(DUEL_Q_COUNT)} سوال • هر سوال ${toFaNum(Q_TIME_SEC)} ثانیه)
          </button>
        </div>
      `;
    } else {
      tabBody = PeleGameSDK.renderLeaderboard(GAME_ID);
    }

    return `
      <div class="gh-stage-card bd-wrap">
        <div class="bd-top-banner">
          <div>
            <div class="bd-top-title">⚔️ دوئل مغزها — کلاس ${escapeHtml(teacher.className)}</div>
            <div class="bd-top-sub">رقابت نوبتی عادلانه روی ۵ سوال یکسان • رکورد برد تو: <strong>${toFaNum(myWins)} برد</strong></div>
          </div>
          ${connBadge}
        </div>

        ${st.missingCollection ? `
          <div class="bd-notice">
            ℹ️ کالکشن <code>duels</code> هنوز در پنل PocketBase ساخته نشده است؛ به همین دلیل فعلاً دوئل‌ها به‌صورت <strong>محلی و ربات هوشمند</strong> اجرا می‌شوند. پس از ساخت کالکشن <code>duels</code> در PocketBase، دوئل آنلاین بین گوشی‌های هم‌کلاسی‌ها خودکار فعال می‌شود!
          </div>
        ` : ''}

        <div class="bd-tabs">
          <button type="button" class="bd-tab ${st.hubTab === 'arena' ? 'active' : ''}" onclick="window.__peleBD.setHubTab('arena')">
            ⚔️ چالش‌ها ${(incoming.length + unclaimedCnt) > 0 ? `<span class="bd-tab-badge">${toFaNum(incoming.length + unclaimedCnt)}</span>` : ''}
          </button>
          <button type="button" class="bd-tab ${st.hubTab === 'create' ? 'active' : ''}" onclick="window.__peleBD.setHubTab('create')">
            ➕ دوئل جدید
          </button>
          <button type="button" class="bd-tab ${st.hubTab === 'ranks' ? 'active' : ''}" onclick="window.__peleBD.setHubTab('ranks')">
            🏆 قهرمانان
          </button>
        </div>

        ${tabBody}
      </div>
    `;
  }

  function renderDuelPlay(ctx, st) {
    const duel = st.activeDuel;
    const run = st.run;
    const q = duel.questions[run.qIdx];
    const timePct = Math.max(0, Math.round((run.timeLeft / Q_TIME_SEC) * 100));
    const isP1 = run.role === 'p1';
    const p1ScoreTxt = isP1 ? `${toFaNum(run.score)} امتیاز` : 'نوبت ۱ ثبت شد ✓';
    const p2ScoreTxt = !isP1 ? `${toFaNum(run.score)} امتیاز` : (duel.isBot ? 'آماده پاسخ 🤖' : 'نوبت ۲ در انتظار');

    return `
      <div class="gh-stage-card bd-wrap">
        <div class="bd-vs-bar">
          <div class="bd-vs-player">
            ${renderMiniAvatar(duel.challengerId, '🎓', 'bd-vs-av')}
            <div style="min-width:0;">
              <div class="bd-vs-name">${escapeHtml(duel.challengerName)}</div>
              <div class="bd-vs-pts">${p1ScoreTxt}</div>
            </div>
          </div>
          <div class="bd-vs-badge">VS</div>
          <div class="bd-vs-player left">
            ${renderMiniAvatar(duel.opponentId, '🤖', 'bd-vs-av')}
            <div style="min-width:0;">
              <div class="bd-vs-name">${escapeHtml(duel.opponentName)}</div>
              <div class="bd-vs-pts">${p2ScoreTxt}</div>
            </div>
          </div>
        </div>

        <div class="bd-q-hud">
          <span class="badge-tag badge-open">${q.subjIcon || '📘'} ${escapeHtml(q.subjName || 'عمومی')} • سوال ${toFaNum(run.qIdx + 1)} از ${toFaNum(duel.questions.length)}</span>
          <span id="bdTimerPill" class="bd-timer-pill ${run.timeLeft <= 5 ? 'low' : ''}">⏱️ <span id="bdTimerText">${toFaNum(run.timeLeft)}</span> ثانیه</span>
        </div>

        <div class="gh-time-bar" style="margin-bottom:0;"><div id="bdTimerFill" class="gh-time-fill ${run.timeLeft <= 5 ? 'low' : ''}" style="width:${timePct}%"></div></div>

        <div class="bd-q-card">
          <div class="bd-q-stem">${renderRichHtml(q.stem)}</div>
          <div class="bd-opts">
            ${q.options.map((opt, oi) => {
              let cls = '';
              if (run.answered) {
                if (oi === q.ans) cls = 'ok';
                else if (oi === run.picked) cls = 'bad';
              }
              return `
                <button type="button" class="bd-opt ${cls}" ${run.answered ? 'disabled' : ''} onclick="window.__peleBD.answerQuestion(${oi})">
                  <span class="idx">${toFaNum(oi + 1)}</span>
                  <span>${renderRichHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${run.answered ? `
            <div class="explain-box ${run.picked === q.ans ? 'ok' : 'bad'}" style="margin-top:12px;">
              <div class="explain-title">${run.picked === q.ans ? `✅ آفرین! درست بود (+${toFaNum(run.answers[run.answers.length - 1]?.pts || 20)} امتیاز با پاداش سرعت)` : (run.picked === -1 ? '⏰ زمان این سوال تمام شد!' : '❌ اشتباه بود!')}</div>
              ${q.exp ? `<div>💡 ${renderRichHtml(q.exp)}</div>` : ''}
            </div>
            <button type="button" class="btn-primary" style="margin-top:12px;" onclick="window.__peleBD.nextQuestion()">
              ${run.qIdx + 1 < duel.questions.length ? 'سوال بعدی ←' : '🏁 پایان نوبت و ثبت نتیجه'}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderDuelResult(ctx, st) {
    const duel = st.activeDuel;
    const me = ctx.student;
    if (!duel) return renderDuelHub(ctx, st);

    const isWaiting = duel.status === 'waiting';
    const p1Win = duel.winnerId === duel.challengerId;
    const p2Win = duel.winnerId === duel.opponentId;
    const isDraw = duel.winnerId === 'draw';
    const iWon = duel.winnerId === me.id;

    const headline = isWaiting
      ? '🎯 نوبت اول با موفقیت ثبت شد!'
      : (isDraw ? '🤝 دوئل مساوی شد!' : (iWon ? '🏆 هورا! تو برنده‌ی دوئل شدی!' : '💪 دوئل نزدیکی بود — دفعه بعد جبران کن!'));

    return `
      <div class="gh-stage-card bd-wrap">
        <div class="bd-score-hero">
          <div style="font-size:48px; margin-bottom:4px;">${isWaiting ? '📨' : (isDraw ? '🤝' : (iWon ? '🏆' : '⚔️'))}</div>
          <h2 style="font-size:1.18rem; font-weight:900; margin-bottom:4px;">${headline}</h2>
          <p class="section-sub">${duel.subjectIcon || '🌟'} ${escapeHtml(duel.subjectName)} • پایه ${escapeHtml(duel.gradeKey || ctx.gradeKey)}</p>

          ${st.lastReward ? `
            <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-top:10px;">
              <span class="stat-pill coin-pill">+${toFaNum(st.lastReward.coins)} 🪙 سکه</span>
              <span class="stat-pill" style="color:var(--sky); border-color:rgba(14,165,233,0.4);">+${toFaNum(st.lastReward.xp)} ⭐ تجربه</span>
              ${st.lastReward.isWin && !st.lastReward.isBot ? '<span class="badge-tag badge-open">+۱ برد در جدول کلاس 🏆</span>' : ''}
            </div>
          ` : ''}

          <div class="bd-score-cols">
            <div class="bd-player-card ${p1Win ? 'winner' : ''}">
              ${p1Win ? '<span style="font-size:1.1rem;">👑</span>' : ''}
              ${renderMiniAvatar(duel.challengerId, '🎓', 'bd-av')}
              <strong style="font-size:0.84rem;">${escapeHtml(duel.challengerName)}</strong>
              <div class="bd-player-score">${toFaNum(duel.p1?.score || 0)}</div>
              <span class="section-sub" style="font-size:0.71rem;">${toFaNum(duel.p1?.correct || 0)}/${toFaNum(duel.questions.length)} درست • ${toFaNum(Math.round((duel.p1?.totalMs || 0) / 1000))} ثانیه</span>
            </div>

            <div class="bd-vs-badge">VS</div>

            <div class="bd-player-card ${p2Win ? 'winner' : ''}">
              ${p2Win ? '<span style="font-size:1.1rem;">👑</span>' : ''}
              ${renderMiniAvatar(duel.opponentId, '🤖', 'bd-av')}
              <strong style="font-size:0.84rem;">${escapeHtml(duel.opponentName)}</strong>
              ${duel.p2 ? `
                <div class="bd-player-score">${toFaNum(duel.p2.score || 0)}</div>
                <span class="section-sub" style="font-size:0.71rem;">${toFaNum(duel.p2.correct || 0)}/${toFaNum(duel.questions.length)} درست • ${toFaNum(Math.round((duel.p2.totalMs || 0) / 1000))} ثانیه</span>
              ` : `
                <div class="bd-player-score" style="font-size:1rem; color:var(--text-muted);">⏳ منتظر</div>
                <span class="section-sub" style="font-size:0.71rem;">به محض پاسخ حریف نتیجه اعلام می‌شود</span>
              `}
            </div>
          </div>

          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-primary" style="width:auto;" onclick="window.__peleBD.backToDuelHub()">⚔️ بازگشت به میدان دوئل</button>
            <button type="button" class="btn-outline" onclick="openGamesHub()">🎮 سالن بازی‌ها</button>
          </div>
        </div>

        ${!isWaiting ? `
          <div>
            <div class="bd-sec-title"><span>🔍 کارنامه‌ی مقایسه‌ای سوال‌به‌سوال</span></div>
            ${duel.questions.map((q, qi) => {
              const a1 = duel.p1 && duel.p1.answers && duel.p1.answers[qi];
              const a2 = duel.p2 && duel.p2.answers && duel.p2.answers[qi];
              return `
                <div class="bd-compare-row">
                  <div style="font-size:0.86rem; font-weight:900; line-height:1.65;">${toFaNum(qi + 1)}. ${renderRichHtml(q.stem)}</div>
                  <div class="section-sub" style="margin-top:3px;">✅ پاسخ درست: <strong style="color:var(--primary);">${renderRichHtml(q.options[q.ans])}</strong></div>
                  <div class="bd-compare-pills">
                    <span class="badge-tag ${a1 && a1.ok ? 'badge-open' : 'grade-n'}">${escapeHtml(duel.challengerName.split(' ')[0])}: ${a1 && a1.ok ? `✅ +${toFaNum(a1.pts)}` : '❌ ۰'}</span>
                    <span class="badge-tag ${a2 && a2.ok ? 'badge-open' : 'grade-n'}">${escapeHtml(duel.opponentName.split(' ')[0])}: ${a2 && a2.ok ? `✅ +${toFaNum(a2.pts)}` : '❌ ۰'}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  PeleGameSDK.register(GAME_ID, {
    hideLeaderboard: true,

    init(ctx) {
      ensureStyle();
      clearTimer();
      ctx.stage.state = {
        view: 'hub',
        hubTab: 'arena',
        duels: loadLocalDuels(ctx.teacher ? ctx.teacher.id : ''),
        loadingList: DuelAPI.canUseCloud(),
        online: false,
        missingCollection: false,
        createMode: DuelAPI.canUseCloud() ? 'classmate' : 'bot',
        createSubject: 'mixed',
        createOpponent: 'open',
        activeDuel: null,
        run: null,
        lastReward: null
      };
      refreshDuelsList(false);
    },

    render(ctx) {
      ensureStyle();
      const st = ctx.state;
      if (!st) return '';
      if (st.view === 'play') return renderDuelPlay(ctx, st);
      if (st.view === 'result') return renderDuelResult(ctx, st);
      return renderDuelHub(ctx, st);
    },

    mount() {},

    cleanup() {
      clearTimer();
    }
  });
})();
