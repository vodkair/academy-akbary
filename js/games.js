/* === PELEPELE ACADEMY MODULAR BUNDLE: games.js (Lazy-Load Architecture) === */
let gameLoopRaf = null;
let gameCountdownTimer = null;
let climbInputState = { left: false, right: false, pointerX: null };
const GAMES_CATALOG = [
{
id: 'amirza',
name: 'آمیرزای پله‌پله',
badge: '🔮 جدید • فارسی پایه',
desc: 'حروف روی دایره جادویی را به هم وصل کن و کلمات مهم کتاب فارسی پایه‌ی خودت را کشف کن! با مراحل جذاب و کلمات اضافه.',
btnColor: 'background:#9333ea; border-bottom-color:#6b21a8;',
btnText: '🔮 شروع آمیرزا',
unit: 'امتیاز',
lowerIsBetter: false
},
{
id: 'crossword',
name: 'جدول کلمات فارسی',
badge: '🧩 جدید • کتاب فارسی',
desc: 'جدول کلمات متقاطع اختصاصی از درس‌های کتاب فارسی پایه‌ی خودت را با سرنخ‌های جذاب و کیبورد فارسی حل کن!',
btnColor: 'background:#059669; border-bottom-color:#047857;',
btnText: '🧩 حل جدول',
unit: 'امتیاز',
lowerIsBetter: false
},
{
id: 'climb',
name: 'پرش پله‌پله',
badge: '🏆 محبوب‌ترین',
desc: 'با کاراکتر خودت روی پله‌های فنری، متحرک و شکننده به سوی کهکشان بپر! سکه، الماس، موشک و سپر محافظ جمع کن.',
btnColor: '',
btnText: '🚀 شروع پرش',
unit: 'امتیاز',
lowerIsBetter: false
},
{
id: 'math',
name: 'رعد و برق ریاضی',
badge: '⚡ چالش سرعت',
desc: 'در ۴۵ ثانیه شهاب‌سنگ‌های ریاضی (ضرب، جمع، تقسیم و تفریق) را با کومبو بزن و سکه + تجربه ریاضی ببر!',
btnColor: 'background:#0284c7; border-bottom-color:#0369a1;',
btnText: '⚡ شروع چالش',
unit: 'امتیاز',
lowerIsBetter: false
},
{
id: 'words',
name: 'کلمه‌ساز و املای سریع',
badge: '✍️ استاد فارسی',
desc: 'املای درست کلمات مهم کتاب فارسی را شکار کن و حروف به‌هم‌ریخته را بچین تا سکه و تجربه فارسی بگیری!',
btnColor: 'background:#db2777; border-bottom-color:#9d174d;',
btnText: '🔤 شروع بازی',
unit: 'امتیاز',
lowerIsBetter: false
},
{
id: 'memory',
name: 'کارت‌های حافظه علمی',
badge: '🧠 تقویت حافظه',
desc: '۶ جفت کارت علمی و درسی (علوم، مطالعات و هدیه‌ها) را با کمترین حرکت پیدا کن و رکورد کلاس را بزن!',
btnColor: 'background:#0f766e; border-bottom-color:#115e59;',
btnText: '🃏 شروع بازی',
unit: 'حرکت',
lowerIsBetter: true
}
];
function getGameCoverSvg(gameId) {
if (gameId === 'amirza') {
return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gc_am" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4c1d95"/><stop offset="52%" stop-color="#9333ea"/><stop offset="100%" stop-color="#ec4899"/></linearGradient>
          </defs>
          <rect width="360" height="160" fill="url(#gc_am)"/>
          <circle cx="52" cy="34" r="36" fill="rgba(253,224,71,0.16)"/><circle cx="318" cy="128" r="46" fill="rgba(255,255,255,0.12)"/>
          <circle cx="248" cy="84" r="56" fill="#fef3c7" stroke="#f59e0b" stroke-width="5"/>
          <polyline points="248,46 280,68 248,120 216,68" fill="none" stroke="#ec4899" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="248" cy="46" r="15" fill="#ec4899" stroke="#ffffff" stroke-width="2.5"/><text x="248" y="52" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="900" font-family="Vazirmatn,sans-serif">م</text>
          <circle cx="280" cy="68" r="15" fill="#ffffff" stroke="#9333ea" stroke-width="2.5"/><text x="280" y="74" text-anchor="middle" fill="#4c1d95" font-size="16" font-weight="900" font-family="Vazirmatn,sans-serif">ع</text>
          <circle cx="248" cy="120" r="15" fill="#ec4899" stroke="#ffffff" stroke-width="2.5"/><text x="248" y="126" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="900" font-family="Vazirmatn,sans-serif">ر</text>
          <circle cx="216" cy="68" r="15" fill="#ffffff" stroke="#9333ea" stroke-width="2.5"/><text x="216" y="74" text-anchor="middle" fill="#4c1d95" font-size="16" font-weight="900" font-family="Vazirmatn,sans-serif">ف</text>
          <circle cx="216" cy="102" r="14" fill="#ffffff" stroke="#9333ea" stroke-width="2.2"/><text x="216" y="108" text-anchor="middle" fill="#4c1d95" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">ت</text>
          <g transform="translate(30,44)">
            <rect x="0" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="14" y="21" text-anchor="middle" fill="#fff" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">ت</text>
            <rect x="32" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="46" y="21" text-anchor="middle" fill="#fff" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">ف</text>
            <rect x="64" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="78" y="21" text-anchor="middle" fill="#fff" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">ر</text>
            <rect x="96" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="110" y="21" text-anchor="middle" fill="#fff" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">ع</text>
            <rect x="128" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="142" y="21" text-anchor="middle" fill="#fff" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">م</text>
          </g>
          <path d="M56 106 L59 97 L62 106 L71 109 L62 112 L59 121 L56 112 L47 109 Z" fill="#fef08a"/>
          <path d="M150 96 L152 90 L154 96 L160 98 L154 100 L152 106 L150 100 L144 98 Z" fill="#ffffff"/>
        </svg>`);
}
if (gameId === 'crossword') {
return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gc_cw" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#065f46"/><stop offset="50%" stop-color="#059669"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient>
          </defs>
          <rect width="360" height="160" fill="url(#gc_cw)"/>
          <circle cx="315" cy="36" r="36" fill="rgba(253,224,71,0.18)"/>
          <g transform="translate(86,20)">
            <rect x="96" y="0" width="32" height="32" rx="7" fill="#fef08a" stroke="#f59e0b" stroke-width="2.5"/><text x="112" y="22" text-anchor="middle" fill="#78350f" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">د</text>
            <rect x="96" y="36" width="32" height="32" rx="7" fill="#ffffff" stroke="#a855f7" stroke-width="2.5"/><text x="112" y="58" text-anchor="middle" fill="#4c1d95" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ا</text>
            <rect x="96" y="72" width="32" height="32" rx="7" fill="#fef08a" stroke="#f59e0b" stroke-width="2.5"/><text x="112" y="94" text-anchor="middle" fill="#78350f" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ن</text>
            <rect x="96" y="108" width="32" height="32" rx="7" fill="#ffffff" stroke="#a855f7" stroke-width="2.5"/><text x="112" y="130" text-anchor="middle" fill="#4c1d95" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ش</text>
            <rect x="132" y="36" width="32" height="32" rx="7" fill="#ffffff" stroke="#a855f7" stroke-width="2.5"/><text x="148" y="58" text-anchor="middle" fill="#4c1d95" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ی</text>
            <rect x="60" y="36" width="32" height="32" rx="7" fill="#ec4899" stroke="#ffffff" stroke-width="2.5"/><text x="76" y="58" text-anchor="middle" fill="#ffffff" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ر</text>
            <rect x="24" y="36" width="32" height="32" rx="7" fill="#ffffff" stroke="#a855f7" stroke-width="2.5"/><text x="40" y="58" text-anchor="middle" fill="#4c1d95" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">؟</text>
          </g>
          <path d="M52 44 L55 36 L58 44 L66 47 L58 50 L55 58 L52 50 L44 47 Z" fill="#fef08a"/>
          <path d="M306 96 L308 90 L310 96 L316 98 L310 100 L308 106 L306 100 L300 98 Z" fill="#ffffff"/>
        </svg>`);
}
if (gameId === 'climb') {
return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gc_cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="48%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient>
            <linearGradient id="gc_st" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#22c55e"/><stop offset="100%" stop-color="#4ade80"/></linearGradient>
          </defs>
          <rect width="360" height="160" fill="url(#gc_cl)"/>
          <circle cx="48" cy="28" r="2.2" fill="#fff"/><circle cx="115" cy="18" r="1.8" fill="#fef08a"/><circle cx="295" cy="24" r="2.4" fill="#fff"/><circle cx="332" cy="48" r="1.6" fill="#bae6fd"/>
          <ellipse cx="72" cy="138" rx="48" ry="16" fill="rgba(255,255,255,0.22)"/>
          <ellipse cx="298" cy="134" rx="56" ry="18" fill="rgba(255,255,255,0.20)"/>
          <!-- Glowing Platforms -->
          <rect x="34" y="114" width="76" height="14" rx="7" fill="url(#gc_st)" stroke="#15803d" stroke-width="2"/>
          <rect x="142" y="88" width="78" height="14" rx="7" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
          <rect x="242" y="64" width="78" height="14" rx="7" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2"/>
          <!-- Spring on blue platform -->
          <path d="M270 64 L274 54 L286 54 L290 64" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
          <rect x="268" y="49" width="24" height="6" rx="3" fill="#facc15"/>
          <!-- Rocket & Jumping Hero -->
          <path d="M180 78 Q170 52 198 34" fill="none" stroke="rgba(253,224,71,0.72)" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
          <circle cx="204" cy="34" r="18" fill="#fde047" stroke="#ffffff" stroke-width="3"/>
          <circle cx="198" cy="31" r="2.6" fill="#0f172a"/><circle cx="210" cy="31" r="2.6" fill="#0f172a"/>
          <path d="M198 39 Q204 44 210 39" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Floating Coins & Diamond -->
          <circle cx="72" cy="94" r="9" fill="#facc15" stroke="#b45309" stroke-width="2"/><text x="72" y="98" text-anchor="middle" font-size="10" font-weight="900" fill="#78350f">★</text>
          <polygon points="180,58 188,68 180,78 172,68" fill="#38bdf8" stroke="#ffffff" stroke-width="1.8"/>
        </svg>`);
}
if (gameId === 'math') {
return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gc_mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#020617"/><stop offset="52%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
          </defs>
          <rect width="360" height="160" fill="url(#gc_mt)"/>
          <polyline points="86,0 64,46 84,50 56,112 94,42 74,38 100,0" fill="#fde047" stroke="#ffffff" stroke-width="1.6"/>
          <polyline points="295,0 278,38 294,42 272,90 304,36 288,32 308,0" fill="#7dd3fc" opacity="0.88"/>
          <!-- Glowing Math Meteors -->
          <g transform="translate(182,66)">
            <circle cx="0" cy="0" r="34" fill="rgba(56,189,248,0.22)"/>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
            <text x="0" y="7" text-anchor="middle" fill="#fef08a" font-size="22" font-weight="900" font-family="Vazirmatn,sans-serif">۷×۸</text>
          </g>
          <g transform="translate(106,104)">
            <circle cx="0" cy="0" r="18" fill="#1e1b4b" stroke="#f59e0b" stroke-width="2.4"/>
            <text x="0" y="6" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="900">÷</text>
          </g>
          <g transform="translate(260,96)">
            <circle cx="0" cy="0" r="19" fill="#1e1b4b" stroke="#34d399" stroke-width="2.4"/>
            <text x="0" y="6" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="900">+</text>
          </g>
          <circle cx="38" cy="36" r="2" fill="#fff"/><circle cx="322" cy="118" r="2.2" fill="#fde047"/>
        </svg>`);
}
if (gameId === 'words') {
return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gc_wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4c1d95"/><stop offset="50%" stop-color="#be185d"/><stop offset="100%" stop-color="#f97316"/></linearGradient>
          </defs>
          <rect width="360" height="160" fill="url(#gc_wd)"/>
          <circle cx="52" cy="34" r="34" fill="rgba(255,255,255,0.12)"/><circle cx="316" cy="120" r="46" fill="rgba(254,240,138,0.14)"/>
          <!-- Floating Persian Letter Tiles -->
          <g transform="translate(64,46) rotate(-10)">
            <rect width="46" height="46" rx="12" fill="#ffffff" stroke="#fde047" stroke-width="3"/>
            <text x="23" y="31" text-anchor="middle" fill="#be185d" font-size="24" font-weight="900" font-family="Vazirmatn,sans-serif">پ</text>
          </g>
          <g transform="translate(128,32) rotate(5)">
            <rect width="48" height="48" rx="12" fill="#fef08a" stroke="#ffffff" stroke-width="3"/>
            <text x="24" y="33" text-anchor="middle" fill="#7c2d12" font-size="25" font-weight="900" font-family="Vazirmatn,sans-serif">ل</text>
          </g>
          <g transform="translate(194,44) rotate(-6)">
            <rect width="46" height="46" rx="12" fill="#ffffff" stroke="#38bdf8" stroke-width="3"/>
            <text x="23" y="31" text-anchor="middle" fill="#4c1d95" font-size="24" font-weight="900" font-family="Vazirmatn,sans-serif">ـه</text>
          </g>
          <g transform="translate(256,34) rotate(11)">
            <rect width="44" height="44" rx="12" fill="#fbcfe8" stroke="#ffffff" stroke-width="2.5"/>
            <text x="22" y="29" text-anchor="middle" fill="#9d174d" font-size="22" font-weight="900" font-family="Vazirmatn,sans-serif">✓</text>
          </g>
          <path d="M98 112 L100 105 L102 112 L109 114 L102 116 L100 123 L98 116 L91 114 Z" fill="#fef08a"/>
          <path d="M276 102 L278 96 L280 102 L286 104 L280 106 L278 112 L276 106 L270 104 Z" fill="#ffffff"/>
        </svg>`);
}
if (gameId === 'memory') {
return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gc_mm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="50%" stop-color="#0f766e"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient>
          </defs>
          <rect width="360" height="160" fill="url(#gc_mm)"/>
          <!-- Floating Matching Science Cards -->
          <g transform="translate(66,34) rotate(-9)">
            <rect width="62" height="78" rx="12" fill="#ffffff" stroke="#fde047" stroke-width="3"/>
            <circle cx="31" cy="34" r="14" fill="rgba(14,165,233,0.18)" stroke="#0284c7" stroke-width="2"/>
            <ellipse cx="31" cy="34" rx="18" ry="6" fill="none" stroke="#0f766e" stroke-width="2" transform="rotate(35 31 34)"/>
            <ellipse cx="31" cy="34" rx="18" ry="6" fill="none" stroke="#0f766e" stroke-width="2" transform="rotate(-35 31 34)"/>
            <circle cx="31" cy="34" r="3.5" fill="#f59e0b"/>
          </g>
          <g transform="translate(150,24)">
            <rect width="64" height="82" rx="12" fill="#fef9c3" stroke="#f59e0b" stroke-width="3"/>
            <circle cx="32" cy="36" r="14" fill="#f59e0b"/>
            <text x="32" y="42" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="900">☀</text>
            <rect x="14" y="60" width="36" height="6" rx="3" fill="#d97706" opacity="0.55"/>
          </g>
          <g transform="translate(234,36) rotate(9)">
            <rect width="62" height="78" rx="12" fill="#0284c7" stroke="#bae6fd" stroke-width="3"/>
            <text x="31" y="48" text-anchor="middle" fill="#ffffff" font-size="30" font-weight="900">؟</text>
          </g>
          <circle cx="136" cy="40" r="3" fill="#fef08a"/><circle cx="224" cy="32" r="2.6" fill="#ffffff"/>
        </svg>`);
}
return uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gc_wh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9a3412"/><stop offset="50%" stop-color="#ea580c"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
        </defs>
        <rect width="360" height="120" fill="url(#gc_wh)"/>
        <g transform="translate(290,62)" opacity="0.92">
          <circle cx="0" cy="0" r="52" fill="#ffffff" stroke="#fef08a" stroke-width="4"/>
          <path d="M0,0 L0,-48 A48,48 0 0,1 42,-24 Z" fill="#0ea5e9"/>
          <path d="M0,0 L42,-24 A48,48 0 0,1 42,24 Z" fill="#22c55e"/>
          <path d="M0,0 L42,24 A48,48 0 0,1 0,48 Z" fill="#f59e0b"/>
          <path d="M0,0 L0,48 A48,48 0 0,1 -42,24 Z" fill="#ec4899"/>
          <path d="M0,0 L-42,24 A48,48 0 0,1 -42,-24 Z" fill="#7c3aed"/>
          <path d="M0,0 L-42,-24 A48,48 0 0,1 0,-48 Z" fill="#0284c7"/>
          <circle cx="0" cy="0" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
        </g>
        <circle cx="48" cy="24" r="4" fill="#fef08a"/><circle cx="112" cy="96" r="3" fill="#ffffff"/><circle cx="188" cy="28" r="3.5" fill="#fde047"/>
      </svg>`);
}
function getGameClassLeaderboard(gameId, teacher) {
const meta = GAMES_CATALOG.find(g => g.id === gameId);
if (!meta || !teacher) return [];
const classmates = DB.students.filter(s => s.classId === teacher.id);
const rows = classmates.map(st => {
const val = Number((st.gameRecords && st.gameRecords[gameId]) || 0);
return { student: st, val };
}).filter(r => r.val > 0);
rows.sort((a, b) => meta.lowerIsBetter ? (a.val - b.val) : (b.val - a.val));
return rows;
}
function renderPerGameLeaderboard(gameId, student, teacher) {
const meta = GAMES_CATALOG.find(g => g.id === gameId);
if (!meta || !teacher) return '';
const rows = getGameClassLeaderboard(gameId, teacher);
const myPos = rows.findIndex(r => r.student.id === student.id);
const myRec = (student.gameRecords && student.gameRecords[gameId]) || 0;
return `
        <div class="game-lb-card">
          <div class="card-header" style="margin-bottom:10px;">
            <div>
              <div class="card-title" style="font-size:0.96rem;">🏆 جدول قهرمانان بازی «${meta.name}»</div>
              <div class="section-sub">برترین رکوردهای کلاس ${escapeHtml(teacher.className)} در همین بازی ${meta.lowerIsBetter ? '(کمترین حرکت = بهتر)' : '(بیشترین امتیاز = بهتر)'}</div>
            </div>
            <span class="badge-tag badge-open">${myPos !== -1 ? `رتبه تو: ${toFaNum(myPos + 1)}` : (myRec ? `رکورد تو: ${toFaNum(myRec)}` : 'هنوز رکورد نزدی')}</span>
          </div>

          ${rows.length ? rows.slice(0, 10).map((r, idx) => {
const st = r.student;
const pos = idx + 1;
const rankCls = pos === 1 ? 'r1' : (pos === 2 ? 'r2' : (pos === 3 ? 'r3' : ''));
const medal = pos === 1 ? '🥇' : (pos === 2 ? '🥈' : (pos === 3 ? '🥉' : toFaNum(pos)));
return `
              <div class="game-lb-row ${st.id === student.id ? 'me' : ''}" onclick="openProfileModal('${st.id}')">
                <div class="game-lb-row-left">
                  <div class="game-lb-rank ${rankCls}">${medal}</div>
                  ${renderAvatar(st.avatarConfig, 'game-lb-av')}
                  <div style="min-width:0;">
                    <div style="font-size:0.86rem; font-weight:900; line-height:1.35;">
                      <span class="${getFontClass(st.nameStyle)}">${escapeHtml(st.name)}</span>
                      ${st.id === student.id ? '<span class="badge-tag badge-open" style="margin-right:4px; font-size:0.66rem;">شما</span>' : ''}
                    </div>
                  </div>
                </div>
                <span class="game-lb-score">${toFaNum(r.val)} ${meta.unit}</span>
              </div>
            `;
}).join('') : `
            <div style="text-align:center; padding:18px 10px;" class="section-sub">
              هنوز هیچ‌کس در کلاس این بازی را انجام نداده! اولین نفر باش و رتبه ۱ را بگیر 🥇
            </div>
          `}
        </div>
      `;
}
function openGameLobby(gameId) {
const st = getCurrentStudent();
const teacher = getCurrentTeacher();
if (!st || !teacher) return;
ensureStudentGameFields(st);
const access = checkGamesAccess(st, teacher);
if (!access.ok) { SoundFX.error(); showToast(access.reason); return; }
stopActiveGameLoops();
SoundFX.whoosh();
activeStage = { mode: 'game_play', gameId, lobby: true };
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function stopActiveGameLoops() {
if (gameLoopRaf) { cancelAnimationFrame(gameLoopRaf); gameLoopRaf = null; }
if (gameCountdownTimer) { clearInterval(gameCountdownTimer); gameCountdownTimer = null; }
climbInputState = { left: false, right: false, pointerX: null };
if (typeof amirzaDragState !== 'undefined') amirzaDragState = { active: false, moved: false, path: [], pointer: null };
}
function checkGamesAccess(student, teacher) {
if (!teacher || !student) return { ok: false, reason: 'خطا در شناسایی کلاس.' };
const gs = teacher.gameSettings || { enabled: true, requireAssignment: false };
if (gs.enabled === false) {
return { ok: false, reason: 'معلم شما فعلاً بخش بازی و سرگرمی را برای کلاس غیرفعال کرده است.' };
}
if (gs.requireAssignment) {
const pendingAsgs = (teacher.assignments || []).filter(a => !isAssignmentExpired(a) && !(student.completedAssignments || []).includes(a.id));
if (pendingAsgs.length > 0) {
return { ok: false, reason: `ابتدا ${toFaNum(pendingAsgs.length)} تکلیف فعال خودت را در صفحه خانه تحویل بده تا زنگ تفریح باز شود! 📌` };
}
}
return { ok: true, reason: '' };
}
function _openGamesHubImpl() {
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) return;
stopActiveGameLoops();
if (simTimerInterval) { clearInterval(simTimerInterval); simTimerInterval = null; }
if (streakClockInterval) { clearInterval(streakClockInterval); streakClockInterval = null; }
SoundFX.whoosh();
const st = getCurrentStudent();
ensureStudentGameFields(st);
activeStage = { mode: 'games_hub' };
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function awardGameReward(st, subjectId, rawCoins, rawXp, gameKey, scoreVal, lowerIsBetter = false) {
ensureStudentGameFields(st);
const capLeft = Math.max(0, 220 - (st.gameDailyCoins.earned || 0));
const coinsToGive = Math.min(capLeft, Math.max(0, Math.round(rawCoins)));
st.gameDailyCoins.earned = (st.gameDailyCoins.earned || 0) + coinsToGive;
const rew = awardStudentRewards(st, subjectId, coinsToGive, Math.max(0, Math.round(rawXp)));
let newRecord = false;
if (gameKey && typeof scoreVal === 'number' && scoreVal > 0) {
const prev = st.gameRecords[gameKey] || 0;
if (lowerIsBetter ? (prev === 0 || scoreVal < prev) : (scoreVal > prev)) {
st.gameRecords[gameKey] = scoreVal;
newRecord = true;
}
}
DataService.save(DB);
return { ...rew, newRecord, capReached: capLeft === 0 && rawCoins > 0 };
}
function renderGamesHub(student, teacher) {
ensureStudentGameFields(student);
const access = checkGamesAccess(student, teacher);
const today = getTodayKey();
const wheelSpunToday = student.lastWheelDate === today;
const practicedToday = student.lastActiveDate === today;
const recs = student.gameRecords || {};
if (!access.ok) {
return `
          <div class="stage-topbar">
            <button class="btn-outline" onclick="exitActiveStage()">→ بازگشت به خانه</button>
            <span class="badge-tag badge-lock">🔒 زنگ تفریح قفل است</span>
          </div>
          <div class="card" style="text-align:center; padding:34px 18px;">
            <div style="font-size:52px; margin-bottom:10px;">🔒</div>
            <h3 style="font-size:1.1rem; font-weight:900; margin-bottom:8px;">بخش بازی و سرگرمی فعلاً قفل است</h3>
            <p class="section-sub" style="max-width:400px; margin:0 auto 16px; line-height:1.8;">${escapeHtml(access.reason)}</p>
            <button class="btn-primary" style="max-width:260px;" onclick="exitActiveStage()">🏠 رفتن به صفحه خانه</button>
          </div>
        `;
}
return `
        <div class="stage-topbar">
          <button class="btn-outline" onclick="exitActiveStage()">→ بازگشت به خانه</button>
          <span class="stat-pill streak-pill">🎟️ بلیت بازی تو: ${toFaNum(student.gameTickets)}</span>
        </div>

        <div class="games-hero">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
            <div>
              <h2 style="font-size:1.25rem; font-weight:900;">🎮 زنگ تفریح و سالن بازی پله پله</h2>
              <p style="font-size:0.82rem; opacity:0.92; font-weight:700; margin-top:3px;">در هر بازی رکورد بزن، قهرمان کلاس شو و سکه + تجربه جایزه بگیر!</p>
            </div>
            <div style="background:rgba(0,0,0,0.22); padding:7px 13px; border-radius:14px; font-size:0.78rem; font-weight:900;">
              🎟️ روزی ۲ بلیت رایگان + ۱ بلیت با هر تمرین درسی
            </div>
          </div>
        </div>

        <div class="games-grid">
          ${GAMES_CATALOG.map(g => {
const myRec = recs[g.id] || 0;
const lb = getGameClassLeaderboard(g.id, teacher);
const champ = lb.length ? lb[0] : null;
return `
              <div class="game-card">
                <div class="game-cover-wrap" onclick="openGameLobby('${g.id}')" title="ورود به صفحه بازی و جدول امتیازات">
                  ${getGameCoverSvg(g.id)}
                  <div class="game-cover-overlay">
                    <div class="game-cover-top">
                      <span class="game-cover-badge">${g.badge}</span>
                      <span class="game-cover-badge" style="color:#ffffff;">${myRec ? `رکورد تو: ${toFaNum(myRec)} ${g.unit}` : 'بدون رکورد'}</span>
                    </div>
                    <div class="game-cover-title">${g.name}</div>
                  </div>
                </div>
                <div class="game-card-body">
                  <p class="section-sub" style="line-height:1.62;">${g.desc}</p>
                  <div class="game-champ-strip">
                    <span>👑 نفر اول کلاس:</span>
                    <strong>${champ ? `${escapeHtml(champ.student.name.split(' ')[0])} (${toFaNum(champ.val)} ${g.unit})` : 'منتظر اولین قهرمان!'}</strong>
                  </div>
                  <div class="game-card-actions">
                    <button type="button" class="btn-primary" style="flex:1.4; padding:10px 12px; font-size:0.86rem; ${g.btnColor}" onclick="launchMiniGame('${g.id}')">${g.btnText} (۱ 🎟️)</button>
                    <button type="button" class="btn-outline" style="padding:10px 11px; font-size:0.8rem;" onclick="openGameLobby('${g.id}')" title="مشاهده جدول امتیازات این بازی">🏆 جدول</button>
                  </div>
                </div>
              </div>
            `;
}).join('')}
        </div>

        <div class="game-wheel-banner">
          <div class="game-cover-wrap" style="height:106px;" onclick="launchMiniGame('wheel')">
            ${getGameCoverSvg('wheel')}
            <div class="game-cover-overlay">
              <div class="game-cover-top">
                <span class="game-cover-badge">🎁 جایزه روزانه رایگان</span>
                <span class="badge-tag ${wheelSpunToday ? 'badge-lock' : (practicedToday ? 'badge-open' : 'badge-phase')}" style="background:rgba(15,23,42,0.72); color:#fef08a;">
                  ${wheelSpunToday ? 'امروز چرخاندی ✓' : (practicedToday ? 'آماده چرخش 🎁' : 'نیازمند ۱ تمرین امروز')}
                </span>
              </div>
              <div class="game-cover-title">🎡 چرخ شانس روزانه پله پله</div>
            </div>
          </div>
          <div style="padding:12px 14px 14px;">
            <p class="section-sub" style="margin-bottom:10px;">روزی ۱ چرخش رایگان پس از انجام حداقل ۱ تمرین یا مرور امروز — جایزه سکه، یخ زنجیره، بلیت یا تجربه!</p>
            <button type="button" class="btn-primary" style="background:#ea580c; border-bottom-color:#c2410c;" onclick="launchMiniGame('wheel')">🎡 باز کردن چرخ شانس روزانه (رایگان)</button>
          </div>
        </div>
      `;
}
function launchMiniGame(gameId) {
if (!consumeGuestAction('شروع بازی آموزشی')) return;
const st = getCurrentStudent();
const teacher = getCurrentTeacher();
if (!st || !teacher) return;
ensureStudentGameFields(st);
const access = checkGamesAccess(st, teacher);
if (!access.ok) { SoundFX.error(); showToast(access.reason); return; }
if (gameId !== 'wheel') {
if ((st.gameTickets || 0) <= 0) {
SoundFX.error();
showToast('🎟️ بلیت بازی نداری! یک تمرین یا مرور درس‌نامه انجام بده تا +۱ بلیت بگیری.');
return;
}
st.gameTickets -= 1;
DataService.save(DB);
}
stopActiveGameLoops();
SoundFX.unlock();
if (gameId === 'climb') {
activeStage = {
mode: 'game_play', gameId: 'climb', lobby: false,
score: 0, coinsPicked: 0, revived: false, revivePrompt: null,
zoneName: '☀️ آسمان آبی', hasShield: false, jetpackMs: 0,
finished: false, result: null
};
renderStudentView();
setTimeout(() => initTowerClimbCanvas(), 60);
} else if (gameId === 'math') {
const firstQ = generateMathBlitzQuestion(teacher.grade);
activeStage = {
mode: 'game_play', gameId: 'math', lobby: false,
timeLeft: 45, maxTime: 45, score: 0, correct: 0, combo: 0, lives: 3,
curQ: firstQ, feedback: '', finished: false, result: null
};
renderStudentView();
startTimedGameTicker('math');
} else if (gameId === 'words') {
const firstW = generateWordRushRound(0);
activeStage = {
mode: 'game_play', gameId: 'words', lobby: false,
timeLeft: 45, maxTime: 45, score: 0, correct: 0, combo: 0, roundIdx: 0,
curRound: firstW, builtIndices: [], feedback: '', finished: false, result: null
};
renderStudentView();
startTimedGameTicker('words');
} else if (gameId === 'memory') {
activeStage = {
mode: 'game_play', gameId: 'memory', lobby: false,
cards: buildMemoryDeck(), flippedIdxs: [], moves: 0, matchedPairs: 0, lock: false,
finished: false, result: null
};
renderStudentView();
} else if (gameId === 'amirza') {
const gKey = getGradeKey(teacher.grade);
const stages = AMIRZA_STAGES_BY_GRADE[gKey] || AMIRZA_STAGES_BY_GRADE['ششم'];
const startIdx = (st.amirzaStageIdx || 0) % stages.length;
activeStage = createAmirzaStageState(gKey, startIdx, 0, []);
renderStudentView();
} else if (gameId === 'crossword') {
const gKey = getGradeKey(teacher.grade);
const puzzles = CROSSWORD_PUZZLES_BY_GRADE[gKey] || CROSSWORD_PUZZLES_BY_GRADE['ششم'];
const startIdx = (st.crosswordStageIdx || 0) % puzzles.length;
activeStage = createCrosswordStageState(gKey, startIdx, 0, []);
renderStudentView();
} else if (gameId === 'wheel') {
activeStage = {
mode: 'game_play', gameId: 'wheel', lobby: false,
spinning: false, angle: 0, wonLabel: '', finished: false
};
renderStudentView();
}
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function startTimedGameTicker(gameId) {
stopActiveGameLoops();
gameCountdownTimer = setInterval(() => {
if (!activeStage || activeStage.mode !== 'game_play' || activeStage.gameId !== gameId || activeStage.finished || activeStage.lobby) {
stopActiveGameLoops(); return;
}
activeStage.timeLeft -= 1;
const el = document.getElementById('miniGameTimerEl');
if (el) el.textContent = toFaNum(Math.max(0, activeStage.timeLeft));
const bar = document.getElementById('miniGameTimeBar');
if (bar) {
const pct = Math.max(0, Math.round((activeStage.timeLeft / (activeStage.maxTime || 45)) * 100));
bar.style.width = pct + '%';
bar.classList.toggle('low', activeStage.timeLeft <= 10);
}
if (activeStage.timeLeft <= 0) {
stopActiveGameLoops();
if (gameId === 'math') finishMathBlitz();
else if (gameId === 'words') finishWordRush();
}
}, 1000);
}
function initTowerClimbCanvas() {
const canvas = document.getElementById('towerClimbCanvas');
if (!canvas || !activeStage || activeStage.gameId !== 'climb' || activeStage.lobby) return;
const ctx = canvas.getContext('2d');
const W = 360, H = 480;
const st = getCurrentStudent();
const avImg = new Image();
const svgStr = buildCharacterSvg(st?.avatarConfig || createBlankAvatarConfig());
avImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
const setPointerTarget = (ev) => {
const rect = canvas.getBoundingClientRect();
const relX = ((ev.clientX - rect.left) / rect.width) * W;
climbInputState.pointerX = relX;
};
canvas.onpointerdown = (ev) => { setPointerTarget(ev); };
canvas.onpointermove = (ev) => { if (ev.buttons > 0 || ev.pointerType === 'touch') setPointerTarget(ev); };
canvas.onpointerup = () => { climbInputState.pointerX = null; };
canvas.onpointercancel = () => { climbInputState.pointerX = null; };
const particles = [];
const floatTexts = [];
const spawnParticles = (x, y, color, count = 8, speed = 3.2) => {
for (let i = 0; i < count; i++) {
const ang = Math.random() * Math.PI * 2;
const spd = 0.8 + Math.random() * speed;
particles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.2, r: 2 + Math.random() * 3, life: 1, color });
}
};
const addFloatText = (x, y, text, color = '#fef08a') => {
floatTexts.push({ x, y, text, color, life: 1 });
};
const makePlatform = (y, idx, scoreNow = 0) => {
if (idx === 0) {
return { x: 105, y, w: 150, h: 15, kind: activeStage.revived ? 'gold' : 'normal', vx: 0, item: null, broken: false };
}
const r = Math.random();
let kind = 'normal';
if (scoreNow > 120 && r < 0.22) kind = 'moving';
else if (r >= 0.22 && r < 0.34) kind = 'spring';
else if (scoreNow > 220 && r >= 0.34 && r < 0.48) kind = 'breakable';
else if (r >= 0.94) kind = 'gold';
let item = null;
const ir = Math.random();
if (kind !== 'breakable') {
if (ir < 0.34) item = 'coin';
else if (ir >= 0.34 && ir < 0.40) item = 'gem';
else if (scoreNow > 150 && ir >= 0.40 && ir < 0.435) item = 'jetpack';
else if (!activeStage.hasShield && ir >= 0.435 && ir < 0.465) item = 'shield';
}
const w = kind === 'gold' ? 96 : Math.max(58, 82 - Math.min(20, Math.floor(scoreNow / 260) * 3));
return {
x: Math.random() * (W - w - 16) + 8,
y, w, h: 14, kind,
vx: kind === 'moving' ? ((Math.random() < 0.5 ? 1 : -1) * (1.1 + Math.min(1.8, scoreNow / 650))) : 0,
item, broken: false
};
};
const platforms = [];
for (let i = 0; i < 10; i++) {
platforms.push(makePlatform(H - 44 - i * 50, i, activeStage.score));
}
const player = { x: W / 2 - 21, y: H - 102, w: 42, h: 42, vx: 0, vy: -10, squash: 0 };
let paused = false;
let tick = 0;
const stepFrame = () => {
tick++;
if (climbInputState.left) player.vx = -5.4;
else if (climbInputState.right) player.vx = 5.4;
else if (climbInputState.pointerX !== null) {
const diff = climbInputState.pointerX - (player.x + player.w / 2);
player.vx = Math.max(-6.2, Math.min(6.2, diff * 0.18));
} else {
player.vx *= 0.80;
}
player.x += player.vx;
if (player.x < -player.w / 2) player.x = W - player.w / 2;
if (player.x > W - player.w / 2) player.x = -player.w / 2;
if (activeStage.jetpackMs > 0) {
activeStage.jetpackMs = Math.max(0, activeStage.jetpackMs - 16.6);
player.vy = -12.5;
if (tick % 2 === 0) spawnParticles(player.x + player.w / 2, player.y + player.h, '#f97316', 2, 2.2);
} else {
player.vy += 0.35;
}
player.y += player.vy;
if (player.squash > 0) player.squash = Math.max(0, player.squash - 0.1);
platforms.forEach(p => {
if (p.broken) return;
if (p.kind === 'moving') {
p.x += p.vx;
if (p.x < 6 || p.x + p.w > W - 6) p.vx *= -1;
}
if (player.vy > 0 &&
player.x + player.w - 6 > p.x &&
player.x + 6 < p.x + p.w &&
player.y + player.h >= p.y &&
player.y + player.h <= p.y + p.h + 12) {
player.squash = 1;
if (p.kind === 'spring') {
player.vy = -17.2;
activeStage.score += 25;
SoundFX.unlock();
spawnParticles(p.x + p.w / 2, p.y, '#38bdf8', 12, 4.2);
addFloatText(player.x + 20, player.y - 6, '🚀 پرش توربو +۲۵', '#7dd3fc');
} else if (p.kind === 'breakable') {
player.vy = -10.8;
p.broken = true;
SoundFX.click();
spawnParticles(p.x + p.w / 2, p.y + 5, '#b45309', 10, 3.6);
} else if (p.kind === 'gold') {
player.vy = -12.0;
activeStage.score += 10;
SoundFX.click();
spawnParticles(p.x + p.w / 2, p.y, '#facc15', 7, 2.6);
} else {
player.vy = -10.9;
SoundFX.click();
spawnParticles(p.x + p.w / 2, p.y, '#4ade80', 4, 1.8);
}
}
if (p.item) {
const cx = p.x + p.w / 2, cy = p.y - 18;
const dx = (player.x + player.w / 2) - cx;
const dy = (player.y + player.h / 2) - cy;
if (dx * dx + dy * dy < 760) {
const got = p.item;
p.item = null;
if (got === 'coin') {
activeStage.coinsPicked += 1;
activeStage.score += 15;
SoundFX.buy();
spawnParticles(cx, cy, '#facc15', 8, 3);
addFloatText(cx, cy, '+۱۵ 🪙', '#fde047');
} else if (got === 'gem') {
activeStage.coinsPicked += 3;
activeStage.score += 45;
SoundFX.unlock();
spawnParticles(cx, cy, '#38bdf8', 14, 4);
addFloatText(cx, cy, '💎 +۴۵', '#7dd3fc');
} else if (got === 'jetpack') {
activeStage.jetpackMs = 2400;
activeStage.score += 30;
SoundFX.unlock();
spawnParticles(cx, cy, '#f97316', 14, 4.5);
addFloatText(cx, cy, '🚀 موشک پرش!', '#fb923c');
} else if (got === 'shield') {
activeStage.hasShield = true;
SoundFX.unlock();
spawnParticles(cx, cy, '#22c55e', 12, 3.5);
addFloatText(cx, cy, '🛡️ سپر محافظ!', '#4ade80');
}
}
}
});
if (player.y < H * 0.40) {
const shift = (H * 0.40) - player.y;
player.y = H * 0.40;
activeStage.score += Math.round(shift * 0.38);
platforms.forEach(p => { p.y += shift; });
particles.forEach(pt => { pt.y += shift; });
floatTexts.forEach(ft => { ft.y += shift; });
}
let minY = platforms.reduce((mn, p) => Math.min(mn, p.y), H);
for (let i = 0; i < platforms.length; i++) {
if (platforms[i].y > H + 22) {
minY -= 46 + Math.random() * 14;
platforms[i] = makePlatform(minY, 1, activeStage.score);
}
}
for (let i = particles.length - 1; i >= 0; i--) {
const pt = particles[i];
pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.12; pt.life -= 0.032;
if (pt.life <= 0) particles.splice(i, 1);
}
for (let i = floatTexts.length - 1; i >= 0; i--) {
const ft = floatTexts[i];
ft.y -= 1.1; ft.life -= 0.024;
if (ft.life <= 0) floatTexts.splice(i, 1);
}
const zName = activeStage.score >= 1200 ? '🪐 کهکشان' : (activeStage.score >= 700 ? '🌌 شب پرستاره' : (activeStage.score >= 300 ? '🌅 غروب طلایی' : '☀️ آسمان آبی'));
activeStage.zoneName = zName;
const scEl = document.getElementById('climbScoreEl');
const cnEl = document.getElementById('climbCoinsEl');
const znEl = document.getElementById('climbZoneEl');
if (scEl) scEl.textContent = toFaNum(activeStage.score);
if (cnEl) cnEl.textContent = toFaNum(activeStage.coinsPicked);
if (znEl) znEl.textContent = zName + (activeStage.hasShield ? ' • 🛡️' : '');
if (player.y > H + 24) {
if (activeStage.hasShield) {
activeStage.hasShield = false;
player.y = H - 30;
player.vy = -17.5;
SoundFX.unlock();
spawnParticles(player.x + 20, H - 15, '#4ade80', 16, 4.5);
addFloatText(player.x + 20, H - 45, '🛡️ نجات با سپر!', '#4ade80');
} else {
paused = true;
stopActiveGameLoops();
onTowerClimbFall();
}
}
};
const drawFrame = () => {
const sc = activeStage.score;
const grad = ctx.createLinearGradient(0, 0, 0, H);
if (sc < 300) {
grad.addColorStop(0, '#0284c7'); grad.addColorStop(0.58, '#38bdf8'); grad.addColorStop(1, '#bae6fd');
} else if (sc < 700) {
grad.addColorStop(0, '#4c1d95'); grad.addColorStop(0.52, '#ea580c'); grad.addColorStop(1, '#fde047');
} else if (sc < 1200) {
grad.addColorStop(0, '#020617'); grad.addColorStop(0.58, '#1e1b4b'); grad.addColorStop(1, '#1e3a8a');
} else {
grad.addColorStop(0, '#050816'); grad.addColorStop(0.45, '#581c87'); grad.addColorStop(1, '#be185d');
}
ctx.fillStyle = grad;
ctx.fillRect(0, 0, W, H);
if (sc < 700) {
ctx.fillStyle = sc < 300 ? 'rgba(255,255,255,0.34)' : 'rgba(254,215,170,0.26)';
for (let c = 0; c < 5; c++) {
const cx = ((c * 95 + tick * 0.25) % (W + 80)) - 40;
const cy = ((c * 105 + sc * 0.4) % H);
ctx.beginPath(); ctx.ellipse(cx, cy, 34, 14, 0, 0, Math.PI * 2); ctx.fill();
ctx.beginPath(); ctx.ellipse(cx + 18, cy + 4, 24, 11, 0, 0, Math.PI * 2); ctx.fill();
}
} else {
for (let s = 0; s < 26; s++) {
const tw = 0.4 + 0.6 * Math.abs(Math.sin(tick * 0.04 + s));
ctx.fillStyle = `rgba(255,255,255,${tw.toFixed(2)})`;
ctx.beginPath();
ctx.arc((s * 67) % W, ((s * 89 + sc * 0.6) % H), (s % 2) + 1.1, 0, Math.PI * 2);
ctx.fill();
}
if (sc >= 1200) {
ctx.save();
ctx.translate(295, 86);
ctx.strokeStyle = 'rgba(245,208,254,0.65)'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.ellipse(0, 0, 32, 9, -0.25, 0, Math.PI * 2); ctx.stroke();
ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
ctx.restore();
} else {
ctx.fillStyle = '#fef9c3';
ctx.beginPath(); ctx.arc(62, 74, 20, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = '#1e1b4b';
ctx.beginPath(); ctx.arc(70, 68, 17, 0, Math.PI * 2); ctx.fill();
}
}
platforms.forEach(p => {
if (p.broken) return;
ctx.save();
if (p.kind === 'gold') ctx.fillStyle = '#facc15';
else if (p.kind === 'moving') ctx.fillStyle = '#f97316';
else if (p.kind === 'spring') ctx.fillStyle = '#0ea5e9';
else if (p.kind === 'breakable') ctx.fillStyle = '#92400e';
else ctx.fillStyle = '#22c55e';
ctx.beginPath();
if (ctx.roundRect) ctx.roundRect(p.x, p.y, p.w, p.h, 7);
else ctx.rect(p.x, p.y, p.w, p.h);
ctx.fill();
ctx.fillStyle = 'rgba(255,255,255,0.38)';
ctx.fillRect(p.x + 6, p.y + 2, p.w - 12, 3);
if (p.kind === 'spring') {
ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.4;
ctx.beginPath();
ctx.moveTo(p.x + p.w / 2 - 8, p.y);
ctx.lineTo(p.x + p.w / 2 - 4, p.y - 8);
ctx.lineTo(p.x + p.w / 2 + 4, p.y - 8);
ctx.lineTo(p.x + p.w / 2 + 8, p.y);
ctx.stroke();
ctx.fillStyle = '#facc15';
ctx.fillRect(p.x + p.w / 2 - 11, p.y - 12, 22, 5);
} else if (p.kind === 'breakable') {
ctx.strokeStyle = '#451a03'; ctx.lineWidth = 1.8;
ctx.beginPath();
ctx.moveTo(p.x + p.w * 0.35, p.y);
ctx.lineTo(p.x + p.w * 0.45, p.y + 7);
ctx.lineTo(p.x + p.w * 0.38, p.y + p.h);
ctx.moveTo(p.x + p.w * 0.68, p.y);
ctx.lineTo(p.x + p.w * 0.6, p.y + 8);
ctx.stroke();
}
if (p.item) {
const cx = p.x + p.w / 2;
const bob = Math.sin(tick * 0.1 + p.x) * 3;
const cy = p.y - 16 + bob;
if (p.item === 'coin') {
ctx.fillStyle = '#facc15';
ctx.beginPath(); ctx.arc(cx, cy, 9.5, 0, Math.PI * 2); ctx.fill();
ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2; ctx.stroke();
ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(cx - 2.5, cy - 2.5, 2.5, 0, Math.PI * 2); ctx.fill();
} else if (p.item === 'gem') {
ctx.fillStyle = '#38bdf8';
ctx.beginPath();
ctx.moveTo(cx, cy - 11); ctx.lineTo(cx + 9, cy); ctx.lineTo(cx, cy + 11); ctx.lineTo(cx - 9, cy); ctx.closePath();
ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8; ctx.stroke();
} else if (p.item === 'jetpack') {
ctx.fillStyle = '#ef4444';
ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
ctx.fillText('🚀', cx, cy + 1);
} else if (p.item === 'shield') {
ctx.fillStyle = 'rgba(34,197,94,0.85)';
ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 2; ctx.stroke();
ctx.font = '13px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
ctx.fillText('🛡️', cx, cy + 1);
}
}
ctx.restore();
});
particles.forEach(pt => {
ctx.globalAlpha = Math.max(0, pt.life);
ctx.fillStyle = pt.color;
ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
});
ctx.globalAlpha = 1;
const px = player.x + player.w / 2;
const py = player.y + player.h / 2;
ctx.save();
ctx.translate(px, py);
ctx.rotate(Math.max(-0.22, Math.min(0.22, player.vx * 0.03)));
const sx = 1 + player.squash * 0.16;
const sy = 1 - player.squash * 0.14;
ctx.scale(sx, sy);
if (activeStage.jetpackMs > 0) {
ctx.fillStyle = '#f97316';
ctx.beginPath(); ctx.moveTo(-8, 18); ctx.lineTo(0, 34 + Math.random() * 8); ctx.lineTo(8, 18); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#fef08a';
ctx.beginPath(); ctx.moveTo(-4, 18); ctx.lineTo(0, 27 + Math.random() * 5); ctx.lineTo(4, 18); ctx.closePath(); ctx.fill();
}
ctx.beginPath();
ctx.arc(0, 0, player.w / 2, 0, Math.PI * 2);
ctx.closePath();
ctx.save();
ctx.clip();
if (avImg.complete && avImg.naturalWidth > 0) {
ctx.drawImage(avImg, -player.w / 2, -player.h / 2, player.w, player.h);
} else {
ctx.fillStyle = '#38bdf8';
ctx.fillRect(-player.w / 2, -player.h / 2, player.w, player.h);
}
ctx.restore();
ctx.strokeStyle = activeStage.jetpackMs > 0 ? '#fde047' : '#ffffff';
ctx.lineWidth = 2.8;
ctx.beginPath(); ctx.arc(0, 0, player.w / 2, 0, Math.PI * 2); ctx.stroke();
if (activeStage.hasShield) {
ctx.strokeStyle = '#4ade80';
ctx.lineWidth = 3;
ctx.beginPath(); ctx.arc(0, 0, player.w / 2 + 5, 0, Math.PI * 2); ctx.stroke();
}
ctx.restore();
floatTexts.forEach(ft => {
ctx.save();
ctx.globalAlpha = Math.max(0, ft.life);
ctx.fillStyle = ft.color;
ctx.font = 'bold 13px Vazirmatn, sans-serif';
ctx.textAlign = 'center';
ctx.fillText(ft.text, ft.x, ft.y);
ctx.restore();
});
};
const loop = () => {
if (paused || !activeStage || activeStage.gameId !== 'climb' || activeStage.finished || activeStage.lobby) return;
stepFrame();
drawFrame();
if (!paused) gameLoopRaf = requestAnimationFrame(loop);
};
loop();
}
function onTowerClimbFall() {
if (!activeStage || activeStage.gameId !== 'climb') return;
SoundFX.error();
const teacher = getCurrentTeacher();
if (!activeStage.revived && teacher) {
const subjs = ['math', 'science', 'farsi', 'hedyeh', 'social'];
let mcq = null;
for (const sid of subjs) {
const pool = collectUnlockedQuestions(teacher, sid, 'easy', 6).filter(q => q.type === 'mcq' && Array.isArray(q.options));
if (pool.length) { mcq = pool[0]; break; }
}
if (mcq) {
activeStage.revivePrompt = mcq;
renderStudentView();
return;
}
}
finishTowerClimb();
}
function answerClimbRevive(optIdx) {
if (!activeStage || !activeStage.revivePrompt) return;
const ok = optIdx === activeStage.revivePrompt.ans;
activeStage.revived = true;
activeStage.revivePrompt = null;
if (ok) {
SoundFX.unlock();
showToast('🌟 آفرین! جان اضافه گرفتی — ادامه بده!');
renderStudentView();
setTimeout(() => initTowerClimbCanvas(), 60);
} else {
SoundFX.error();
showToast('پاسخ اشتباه بود — دور بازی تمام شد!');
finishTowerClimb();
}
}
function finishTowerClimb() {
stopActiveGameLoops();
const st = getCurrentStudent();
const coins = Math.min(75, Math.round(activeStage.coinsPicked * 4 + activeStage.score / 26));
const xp = Math.min(85, Math.round(activeStage.score / 18));
const rew = awardGameReward(st, null, coins, xp, 'climb', activeStage.score, false);
activeStage.finished = true;
activeStage.result = { score: activeStage.score, coins: rew.finalCoins, xp: rew.finalXp, newRecord: rew.newRecord, capReached: rew.capReached };
SoundFX.buy();
renderStudentView();
}
window.addEventListener('keydown', (ev) => {
if (!activeStage || activeStage.gameId !== 'climb' || activeStage.finished || activeStage.lobby) return;
if (ev.key === 'ArrowLeft' || ev.key === 'a' || ev.key === 'A') climbInputState.left = true;
if (ev.key === 'ArrowRight' || ev.key === 'd' || ev.key === 'D') climbInputState.right = true;
});
window.addEventListener('keyup', (ev) => {
if (ev.key === 'ArrowLeft' || ev.key === 'a' || ev.key === 'A') climbInputState.left = false;
if (ev.key === 'ArrowRight' || ev.key === 'd' || ev.key === 'D') climbInputState.right = false;
});
function generateMathBlitzQuestion(grade) {
const isG4 = String(grade || '').includes('چهارم');
const isG5 = String(grade || '').includes('پنجم');
const kind = Math.floor(Math.random() * 4);
let expr = '', ans = 0, distractors = [];
if (kind === 0) {
const a = Math.floor(Math.random() * (isG4 ? 8 : (isG5 ? 10 : 11))) + 3;
const b = Math.floor(Math.random() * 9) + 2;
ans = a * b;
expr = `${toFaNum(a)} × ${toFaNum(b)} = ؟`;
distractors = [ans + a, Math.max(1, ans - b), ans + 2];
} else if (kind === 1) {
const a = Math.floor(Math.random() * 60) + 18;
const b = Math.floor(Math.random() * 45) + 12;
ans = a + b;
expr = `${toFaNum(a)} + ${toFaNum(b)} = ؟`;
distractors = [ans + 10, Math.max(2, ans - 10), ans + 2];
} else if (kind === 2) {
const b = Math.floor(Math.random() * 8) + 2;
const q = Math.floor(Math.random() * (isG4 ? 8 : 12)) + 2;
const a = b * q;
ans = q;
expr = `${toFaNum(a)} ÷ ${toFaNum(b)} = ؟`;
distractors = [q + 1, Math.max(1, q - 1), q + 2];
} else {
const a = Math.floor(Math.random() * 60) + 40;
const b = Math.floor(Math.random() * 35) + 8;
ans = a - b;
expr = `${toFaNum(a)} − ${toFaNum(b)} = ؟`;
distractors = [ans + 5, Math.max(1, ans - 5), ans + 10];
}
const set = new Set([ans]);
distractors.forEach(d => { if (d > 0) set.add(d); });
while (set.size < 4) set.add(ans + set.size + 1);
const opts = Array.from(set).sort(() => Math.random() - 0.5);
return { expr, opts, ansIdx: opts.indexOf(ans) };
}
function answerMathBlitz(idx) {
if (!activeStage || activeStage.gameId !== 'math' || activeStage.finished) return;
const teacher = getCurrentTeacher();
if (idx === activeStage.curQ.ansIdx) {
activeStage.correct += 1;
activeStage.combo += 1;
const pts = 10 + Math.min(20, (activeStage.combo - 1) * 5);
activeStage.score += pts;
activeStage.feedback = `✅ عالی! +${toFaNum(pts)} امتیاز (کومبو ×${toFaNum(activeStage.combo)})`;
SoundFX.unlock();
} else {
activeStage.combo = 0;
activeStage.lives -= 1;
activeStage.feedback = '❌ اشتباه شد! یک قلب کم شد.';
SoundFX.error();
if (activeStage.lives <= 0) { finishMathBlitz(); return; }
}
activeStage.curQ = generateMathBlitzQuestion(teacher?.grade);
renderStudentView();
}
function finishMathBlitz() {
stopActiveGameLoops();
const st = getCurrentStudent();
const coins = Math.min(65, activeStage.correct * 4 + Math.floor(activeStage.score / 25));
const xp = Math.min(90, activeStage.correct * 6);
const rew = awardGameReward(st, 'math', coins, xp, 'math', activeStage.score, false);
activeStage.finished = true;
activeStage.result = { score: activeStage.score, correct: activeStage.correct, coins: rew.finalCoins, xp: rew.finalXp, newRecord: rew.newRecord, capReached: rew.capReached };
SoundFX.buy();
renderStudentView();
}
const SPELLING_PAIRS = [
{ ok: 'معرفت', bad: ['معرط', 'معرپت'] },
{ ok: 'هوشیار', bad: ['حوشیار', 'هوشیاغ'] },
{ ok: 'خورشید', bad: ['خرشید', 'خورصید'] },
{ ok: 'انضباط', bad: ['انظباط', 'انزباط'] },
{ ok: 'توضیح', bad: ['توزیح', 'توظیح'] },
{ ok: 'احتیاط', bad: ['اهتیاط', 'احتیاطت'] },
{ ok: 'حوصله', bad: ['هوصله', 'حوسله'] },
{ ok: 'امتحان', bad: ['امتهان', 'امطهان'] },
{ ok: 'صندوق', bad: ['سندوق', 'صندغ'] },
{ ok: 'اضطراب', bad: ['ازطراب', 'اظطراب'] },
{ ok: 'تغییر', bad: ['تقییر', 'تغیعر'] },
{ ok: 'پژوهش', bad: ['پظوهش', 'پژوحش'] },
{ ok: 'مخصوص', bad: ['مخسوس', 'مخصوس'] },
{ ok: 'خوش‌اخلاق', bad: ['خش‌اخلاق', 'خوش‌اهلاق'] },
{ ok: 'مسئولیت', bad: ['مصئولیت', 'مسولیت'] },
{ ok: 'مظلوم', bad: ['مذلوم', 'مزلوم'] }
];
const SCRAMBLE_WORDS = [
{ word: 'معرفت', hint: 'شناخت و آگاهی عمیق' },
{ word: 'ایثار', hint: 'مقدم داشتن نیاز دیگران بر خود' },
{ word: 'مشورت', hint: 'هم‌فکری با بزرگ‌ترها پیش از تصمیم' },
{ word: 'فرضیه', hint: 'حدس علمی پیش از آزمایش' },
{ word: 'کسر', hint: 'بخشی از یک واحد در ریاضی' },
{ word: 'تقارن', hint: 'دو نیمه‌ی کاملاً هم‌اندازه' },
{ word: 'خورشید', hint: 'منبع انرژی تجدیدپذیر و نورانی' },
{ word: 'مهربانی', hint: 'رفتار نیکو و دوستانه با دیگران' }
];
function generateWordRushRound(idx) {
if (idx % 3 === 2) {
const item = SCRAMBLE_WORDS[Math.floor(Math.random() * SCRAMBLE_WORDS.length)];
const letters = Array.from(item.word);
let shuffled = letters.slice().sort(() => Math.random() - 0.5);
if (shuffled.join('') === item.word) shuffled.reverse();
return { kind: 'scramble', word: item.word, hint: item.hint, letters: shuffled };
}
const pair = SPELLING_PAIRS[Math.floor(Math.random() * SPELLING_PAIRS.length)];
const opts = [pair.ok, pair.bad[0], pair.bad[1]].sort(() => Math.random() - 0.5);
return { kind: 'spell', opts, ansIdx: opts.indexOf(pair.ok) };
}
function answerWordSpell(idx) {
if (!activeStage || activeStage.gameId !== 'words' || activeStage.finished) return;
if (idx === activeStage.curRound.ansIdx) {
activeStage.correct += 1;
activeStage.combo += 1;
activeStage.score += 12 + Math.min(18, (activeStage.combo - 1) * 4);
activeStage.feedback = '✅ املای درست را شکار کردی!';
SoundFX.unlock();
} else {
activeStage.combo = 0;
activeStage.feedback = `❌ املای صحیح «${activeStage.curRound.opts[activeStage.curRound.ansIdx]}» بود.`;
SoundFX.error();
}
activeStage.roundIdx += 1;
activeStage.curRound = generateWordRushRound(activeStage.roundIdx);
activeStage.builtIndices = [];
renderStudentView();
}
function pickScrambleLetter(letterIdx) {
if (!activeStage || activeStage.gameId !== 'words' || activeStage.finished) return;
if (activeStage.builtIndices.includes(letterIdx)) return;
SoundFX.click();
activeStage.builtIndices.push(letterIdx);
const built = activeStage.builtIndices.map(i => activeStage.curRound.letters[i]).join('');
if (built.length >= activeStage.curRound.word.length) {
if (built === activeStage.curRound.word) {
activeStage.correct += 1;
activeStage.combo += 1;
activeStage.score += 20;
activeStage.feedback = `🌟 آفرین! واژه «${built}» درست ساخته شد!`;
SoundFX.unlock();
activeStage.roundIdx += 1;
activeStage.curRound = generateWordRushRound(activeStage.roundIdx);
activeStage.builtIndices = [];
} else {
activeStage.combo = 0;
activeStage.feedback = '❌ ترتیب حروف اشتباه بود؛ دوباره بچین!';
activeStage.builtIndices = [];
SoundFX.error();
}
}
renderStudentView();
}
function finishWordRush() {
stopActiveGameLoops();
const st = getCurrentStudent();
const coins = Math.min(65, activeStage.correct * 5);
const xp = Math.min(85, activeStage.correct * 7);
const rew = awardGameReward(st, 'farsi', coins, xp, 'words', activeStage.score, false);
activeStage.finished = true;
activeStage.result = { score: activeStage.score, correct: activeStage.correct, coins: rew.finalCoins, xp: rew.finalXp, newRecord: rew.newRecord, capReached: rew.capReached };
SoundFX.buy();
renderStudentView();
}
const MEMORY_PAIRS_POOL = [
['ذوب شدن یخ', 'تغییر فیزیکی'],
['زنگ زدن آهن', 'تغییر شیمیایی'],
['خورشید و باد', 'انرژی تجدیدپذیر'],
['نفت و گاز', 'انرژی تجدیدناپذیر'],
['کشاورزی دیمی', 'فقط با آب باران'],
['بازیافت کاغذ', 'حفظ درختان جنگل'],
['گام اول روش علمی', 'مشاهده دقیق'],
['حدس علمی قابل آزمایش', 'فرضیه'],
['لمس خط قرآن', 'نیازمند وضو'],
['مقدم داشتن دیگران', 'ایثار و فداکاری']
];
function buildMemoryDeck() {
const picked = [...MEMORY_PAIRS_POOL].sort(() => Math.random() - 0.5).slice(0, 6);
const cards = [];
picked.forEach((pair, pid) => {
cards.push({ id: pid + '_a', pairId: pid, text: pair[0], matched: false });
cards.push({ id: pid + '_b', pairId: pid, text: pair[1], matched: false });
});
return cards.sort(() => Math.random() - 0.5);
}
function flipMemoryCard(idx) {
if (!activeStage || activeStage.gameId !== 'memory' || activeStage.finished || activeStage.lock) return;
const card = activeStage.cards[idx];
if (!card || card.matched || activeStage.flippedIdxs.includes(idx)) return;
SoundFX.click();
activeStage.flippedIdxs.push(idx);
renderStudentView();
if (activeStage.flippedIdxs.length === 2) {
activeStage.moves += 1;
activeStage.lock = true;
const [i1, i2] = activeStage.flippedIdxs;
const c1 = activeStage.cards[i1], c2 = activeStage.cards[i2];
if (c1.pairId === c2.pairId) {
c1.matched = true;
c2.matched = true;
activeStage.matchedPairs += 1;
activeStage.flippedIdxs = [];
activeStage.lock = false;
SoundFX.unlock();
if (activeStage.matchedPairs >= 6) {
const st = getCurrentStudent();
const coins = Math.max(20, 65 - Math.max(0, activeStage.moves - 8) * 3);
const xp = 55;
const rew = awardGameReward(st, 'science', coins, xp, 'memory', activeStage.moves, true);
activeStage.finished = true;
activeStage.result = { moves: activeStage.moves, coins: rew.finalCoins, xp: rew.finalXp, newRecord: rew.newRecord, capReached: rew.capReached };
SoundFX.buy();
}
renderStudentView();
} else {
setTimeout(() => {
if (!activeStage || activeStage.gameId !== 'memory') return;
activeStage.flippedIdxs = [];
activeStage.lock = false;
renderStudentView();
}, 760);
}
}
}
const AMIRZA_STAGES_BY_GRADE = {"ششم":[{"id":"g6_a1","title":"معرفت و آفرینش","lesson":"فارسی ششم • درس ۱ و ۲ (معرفت آفریدگار)","letters":["م","ع","ر","ف","ت","ن"],"targets":[{"w":"معرفت","h":"شناخت و آگاهی عمیق (درس ۱)"},{"w":"نعمت","h":"بخشش و داده‌ی خداوند"},{"w":"عمر","h":"مدت زندگی انسان"},{"w":"نرم","h":"متضاد زبر و سفت"},{"w":"متر","h":"واحد اندازه‌گیری طول"},{"w":"تن","h":"بدن و پیکر"}],"bonus":["نفر","فرم","عفت","مفت","نعم","فن","من","نم","تر"]},{"id":"g6_a2","title":"هفت خان رستم","lesson":"فارسی ششم • درس ۵ (هفت خان رستم)","letters":["ر","س","ت","م","ه","ن"],"targets":[{"w":"رستم","h":"پهلوان بزرگ شاهنامه"},{"w":"هنر","h":"استعداد و مهارت زیبا (درس ۱۵)"},{"w":"سهم","h":"بهره و نصیب"},{"w":"نهر","h":"جوی آب روان"},{"w":"مهر","h":"محبت و دوستی"},{"w":"سر","h":"بالای بدن"}],"bonus":["تنه","سنت","رسم","سمت","نرم","متر","ترس","ستر","نست"]},{"id":"g6_a3","title":"ای وطن و دریاقلی","lesson":"فارسی ششم • درس ۶ و ۸ (ای وطن و دریاقلی)","letters":["د","ر","ی","ا","و","ن"],"targets":[{"w":"دریا","h":"آغاز نام پهلوان آبادان (دریاقلی)"},{"w":"دوران","h":"روزگار و زمانه"},{"w":"دیوار","h":"حائل و پناهگاه خانه"},{"w":"یار","h":"دوست و همراه"},{"w":"نور","h":"روشنایی و تابش"},{"w":"یاد","h":"خاطره و ذهن"}],"bonus":["دور","رود","دار","راد","دین","وان","نار","روی","دیر","راوی"]},{"id":"g6_a4","title":"هوشیاری و دانایی","lesson":"فارسی ششم • درس ۳ (هوشیاری)","letters":["ه","و","ش","ی","ا","ر"],"targets":[{"w":"هوشیار","h":"بیدار، آگاه و زیرک (درس ۳)"},{"w":"هوش","h":"ذکاوت و تیزفهمی"},{"w":"شیر","h":"حیوان شجاع جنگل"},{"w":"شور","h":"هیجان و اشتیاق"},{"w":"شهر","h":"مکان زندگی پرجمعیت"},{"w":"یار","h":"دوست و یاور"}],"bonus":["هوا","شورا","ریش","روی","راه","شار","شوی"]},{"id":"g6_a5","title":"شهدا خورشیدند","lesson":"فارسی ششم • درس ۱۱ (شهدا خورشیدند)","letters":["خ","و","ر","ش","ی","د"],"targets":[{"w":"خورشید","h":"ستاره‌ی درخشان روز (درس ۱۱)"},{"w":"خوش","h":"شاد و دل‌پذیر"},{"w":"دوش","h":"شانه؛ شب گذشته"},{"w":"شور","h":"شوق و هیجان"},{"w":"شیر","h":"سلطان جنگل"},{"w":"در","h":"ورودی خانه"}],"bonus":["خود","خرد","دور","رود","روی","ریش","دیر","شید","خور"]},{"id":"g6_a6","title":"دوستی و مشاوره","lesson":"فارسی ششم • درس ۱۲ (دوستی و مشاوره)","letters":["د","و","س","ت","ی","م"],"targets":[{"w":"دوستی","h":"رفاقت و مهربانی (درس ۱۲)"},{"w":"دوست","h":"یار و همراه نیکو"},{"w":"سود","h":"فایده و بهره"},{"w":"دست","h":"عضوی برای کار و کمک"},{"w":"سمت","h":"سو و جهت"},{"w":"تیم","h":"گروه همکار"}],"bonus":["سوت","توس","مست","دیو","سیم","دوم","سی"]},{"id":"g6_a7","title":"ستاره‌ی روشن","lesson":"فارسی ششم • درس ۱۷ (ستاره‌ی روشن)","letters":["س","ت","ا","ر","ه","ن"],"targets":[{"w":"ستاره","h":"جرم درخشان آسمان شب (درس ۱۷)"},{"w":"راست","h":"درست و متضاد دروغ"},{"w":"ترانه","h":"آواز و سرود شاد"},{"w":"تاس","h":"کاسه یا مکعب شماره‌دار"},{"w":"سار","h":"پرنده‌ای خوش‌صدا"},{"w":"تار","h":"رشته یا ساز ایرانی"}],"bonus":["است","سرت","نار","تنه","سنت","نهر","راه","رسا","سر"]},{"id":"g6_a8","title":"راز زندگی و مطالعه","lesson":"فارسی ششم • درس ۱۴ تا ۱۶ (راز زندگی و آداب مطالعه)","letters":["د","ا","ن","ش","م","ر"],"targets":[{"w":"دانش","h":"علم و آگاهی (آداب مطالعه)"},{"w":"مادر","h":"مهربان‌ترین عضو خانواده"},{"w":"دشمن","h":"متضاد دوست و یاور"},{"w":"دامن","h":"کناره و بخش پایینی کوه یا لباس"},{"w":"شاد","h":"خوشحال و خرسند"},{"w":"نام","h":"اسم و شهرت"}],"bonus":["مرد","دار","نار","شام","شرم","نرم","مار","رام","مان","نمد"]}],"چهارم":[{"id":"g4_a1","title":"کوچ پرستوها","lesson":"فارسی چهارم • درس ۲ (کوچ پرستوها)","letters":["پ","ر","س","ت","و","ا"],"targets":[{"w":"پرستو","h":"پرنده‌ی مهاجر بهاری (درس ۲)"},{"w":"روستا","h":"دهکده‌ی باصفا و سرسبز"},{"w":"راست","h":"درست و مستقیم"},{"w":"پوست","h":"پوشش بیرونی میوه یا بدن"},{"w":"سوت","h":"صدای تیز و سوت زدن"},{"w":"پارو","h":"وسیله‌ی حرکت قایق"}],"bonus":["سار","سرا","تور","پسر","تاس","پرتو","است","پتو","سوپ","پارس","تار"]},{"id":"g4_a2","title":"آرش کمانگیر","lesson":"فارسی چهارم • درس ۶ (آرش کمانگیر)","letters":["ک","م","ا","ن","گ","ر"],"targets":[{"w":"کمان","h":"ابزار تیراندازی آرش (درس ۶)"},{"w":"مکان","h":"جا و محل"},{"w":"کنار","h":"پهلو و گوشه"},{"w":"گرما","h":"حرارت خورشید"},{"w":"نرم","h":"لطیف و ملایم"},{"w":"رنگ","h":"فام و زیبایی نقاشی"}],"bonus":["کام","نام","مار","گرم","مگر","نار","کار","کرم","کمر","رام"]},{"id":"g4_a3","title":"مهمان شهر ما","lesson":"فارسی چهارم • درس ۷ (مهمان شهر ما)","letters":["م","ه","م","ا","ن","ر"],"targets":[{"w":"مهمان","h":"کسی که به خانه‌ی ما می‌آید (درس ۷)"},{"w":"نامه","h":"نوشته‌ای که برای کسی می‌فرستیم"},{"w":"مهم","h":"باارزش و ضروری"},{"w":"ماه","h":"قمر درخشان شب"},{"w":"مهر","h":"مهربانی و عشق"},{"w":"نرم","h":"متضاد سفت"}],"bonus":["نام","مار","نار","راه","نهر","رام","مان","هام"]},{"id":"g4_a4","title":"باغچه‌ی اطفال","lesson":"فارسی چهارم • درس ۱۰ (باغچه‌ی اطفال)","letters":["ب","ا","غ","چ","ه","ر"],"targets":[{"w":"باغچه","h":"باغ کوچک حیاط (درس ۱۰)"},{"w":"باغ","h":"جای پر از درخت و گل"},{"w":"بهار","h":"فصل شکوفه‌ها و سرسبزی"},{"w":"ابر","h":"بخار آب در آسمان"},{"w":"چاه","h":"گودال عمیق آب"},{"w":"راه","h":"مسیر و جاده"}],"bonus":["بهر","غار","چار","بر"]},{"id":"g4_a5","title":"شیر و موش","lesson":"فارسی چهارم • درس ۱۵ (شیر و موش)","letters":["ش","ی","ر","م","و","ه"],"targets":[{"w":"شیر","h":"حیوان قوی داستان درس ۱۵"},{"w":"موش","h":"حیوان کوچک و زرنگ داستان"},{"w":"هوش","h":"زیرکی و دانایی"},{"w":"شهر","h":"محل زندگی بزرگ‌تر از روستا"},{"w":"مهر","h":"دوستی و محبت"},{"w":"شور","h":"هیجان و نشاط"}],"bonus":["شوم","مور","روی","ریش","شوی","میر","رویش","شیره"]},{"id":"g4_a6","title":"فرمانده دل‌ها","lesson":"فارسی چهارم • درس ۱۱ (فرمانده دل‌ها)","letters":["ف","ر","م","ا","ن","د"],"targets":[{"w":"فرمان","h":"دستور و حکم (درس ۱۱)"},{"w":"مادر","h":"نخستین معلم مهربان ما"},{"w":"درمان","h":"بهبودی و شفا"},{"w":"فردا","h":"روز بعد از امروز"},{"w":"مرد","h":"انسان شجاع"},{"w":"نام","h":"اسم"}],"bonus":["نرم","دام","دامن","فرم","نفر","مار","نار","دار","رام","مدار","مراد"]},{"id":"g4_a7","title":"مدرسه‌ی هوشمند","lesson":"فارسی چهارم • درس ۱۷ (مدرسه‌ی هوشمند)","letters":["م","د","ر","س","ه","ن"],"targets":[{"w":"مدرسه","h":"خانه‌ی یادگیری و دوستی (درس ۱۷)"},{"w":"درس","h":"مطلبی که در کلاس می‌آموزیم"},{"w":"سرد","h":"متضاد گرم"},{"w":"مرد","h":"انسان بزرگسال"},{"w":"نرم","h":"لطیف و آرام"},{"w":"نهر","h":"رود کوچک"}],"bonus":["نمد","رسم","سهم","سند","مهر","در","سر","سده","سمند","مهد"]},{"id":"g4_a8","title":"ارزش علم و ادب","lesson":"فارسی چهارم • درس ۴ و ۱۴ (ارزش علم و ادب)","letters":["ا","د","ب","ع","ل","م"],"targets":[{"w":"ادب","h":"احترام و رفتار نیکو (درس ۱۴)"},{"w":"علم","h":"دانش و آگاهی (درس ۴)"},{"w":"عالم","h":"فرد دانا و دانشمند"},{"w":"مدال","h":"نشان افتخار و قهرمانی"},{"w":"باد","h":"جریان هوا در طبیعت"},{"w":"لب","h":"کناره و لبه"}],"bonus":["عمل","عمد","بدل","بلد","دام","مال","لام","مد","دل","بام","بال","عابد"]}],"پنجم":[{"id":"g5_a1","title":"تماشاخانه و شگفتی‌ها","lesson":"فارسی پنجم • درس ۱ و ۲ (تماشاخانه و فضل خدا)","letters":["ت","ا","ل","ا","ب","ر"],"targets":[{"w":"تالاب","h":"آبگیر و برکه؛ جایی که آب جمع می‌شود (درس ۱)"},{"w":"بالا","h":"متضاد پایین در واژه‌آموزی درس اول"},{"w":"تار","h":"عنکبوت‌ها بین زمین و آسمان می‌تنند"},{"w":"بال","h":"وسیله‌ی پرواز پروانه در درس اول"},{"w":"بار","h":"میوه یا محموله"},{"w":"تاب","h":"توان و تحمل"}],"bonus":["لب","رب","تالا","لبت","بلت","تبر","بارت"]},{"id":"g5_a2","title":"خرد و دانش رازی","lesson":"فارسی پنجم • درس ۳ (رازی و ساخت بیمارستان)","letters":["د","ا","ن","ش","خ","ر"],"targets":[{"w":"دانش","h":"توانا بود هر که دانا بود، ز ... دل پیر برنا بود"},{"w":"خرد","h":"عقل و هوشیاری (شعر فردوسی)"},{"w":"درخش","h":"درخشیدن و تابیدن"},{"w":"شاد","h":"خوشحال و خرسند"},{"w":"نار","h":"آتش یا انار"},{"w":"رخ","h":"چهره و صورت"}],"bonus":["دار","شان","رد","شن","در","خشن"]},{"id":"g5_a3","title":"چنار و کدوبن","lesson":"فارسی پنجم • درس ۴ و ۵ (بازرگان و چنار)","letters":["چ","ن","ا","ر","ب","د"],"targets":[{"w":"چنار","h":"درخت کهنسال دویست‌ساله در شعر ناصرخسرو"},{"w":"بند","h":"رشته یا سد کوچک"},{"w":"بار","h":"محصول درخت"},{"w":"باد","h":"... مهرگان (باد سرد پاییزی در شعر چنار)"},{"w":"نار","h":"میوه‌ی انار"},{"w":"چرا","h":"واژه‌ی پرسشی"}],"bonus":["چرب","برد","دار","رند","در","بنا"]},{"id":"g5_a4","title":"سرود ملی و دفاع از میهن","lesson":"فارسی پنجم • درس ۶ و ۸ (ایران من)","letters":["ا","ا","ی","ر","ن","پ","ک"],"targets":[{"w":"ایران","h":"سرزمین و میهن عزیز ما"},{"w":"پیکار","h":"جنگ و نبرد دلیرانه (درس دفاع از میهن)"},{"w":"پاک","h":"جان من فدای خاک ... میهنم"},{"w":"نیک","h":"خوب و پسندیده"},{"w":"کار","h":"تلاش و کوشش"},{"w":"یار","h":"دوست و همدم"}],"bonus":["پیر","ران","رای","نار","کیان","پار","کین"]},{"id":"g5_a5","title":"نام‌آوران و نام نیکو","lesson":"فارسی پنجم • درس ۹ و ۱۰ (فرهنگ و فرشچیان)","letters":["ف","ر","ه","ن","گ","و"],"targets":[{"w":"فرهنگ","h":"نام صاحب مهربان کتاب‌فروشی درس ۹"},{"w":"نور","h":"روشنایی"},{"w":"رنگ","h":"محمود در کارگاه استاد امامی ساختن آن را آموخت"},{"w":"هنر","h":"غرور آفت ... است (سخن استاد امامی)"},{"w":"نهر","h":"جویبار و رود کوچک"},{"w":"فر","h":"شکوه و جلال (در سرود ملی)"}],"bonus":["فرو","نفر","گره","گور","رهن","هر"]},{"id":"g5_a6","title":"خردمندان و سیمرغ","lesson":"فارسی پنجم • درس ۱۱ (خواجه نصیر و زال)","letters":["س","ی","م","ر","غ","ا"],"targets":[{"w":"سیمرغ","h":"پرنده‌ی افسانه‌ای مهربان که زال را پروراند"},{"w":"مرغ","h":"ماکیان یعنی ... خانگی (حکایت دهخدا)"},{"w":"رسم","h":"آیین و روش (ز مور آموز ... بردباری)"},{"w":"سیر","h":"گردش و تماشا"},{"w":"سام","h":"پدر زال در داستان شاهنامه"},{"w":"یار","h":"همدم و دوست"}],"bonus":["سیم","سرم","رام","مار","سار","سر","می"]},{"id":"g5_a7","title":"کاجستان و باران","lesson":"فارسی پنجم • درس ۱۳ تا ۱۵ (باران و کاجستان)","letters":["ب","ا","ر","ا","ن","ک","ج"],"targets":[{"w":"باران","h":"ابر ... رساند و چندی بعد ده ما کاجستان شد"},{"w":"کاج","h":"دو درخت همسایه و وفادار در شعر درس ۱۵"},{"w":"کنار","h":"پهلو و نزدیکی"},{"w":"انار","h":"میوه‌ی بهشتی پاییزی"},{"w":"جان","h":"روح و زندگی"},{"w":"کار","h":"پیشه و تلاش"}],"bonus":["بانک","کجا","برج","بار","ناب","بان","رنج"]},{"id":"g5_a8","title":"کار و تلاش و پایداری","lesson":"فارسی پنجم • درس ۱۶ و ۱۷ (چشمه و سنگ، سلیمان و مور)","letters":["ک","و","ش","ش","ا","ر"],"targets":[{"w":"کوشش","h":"تلاش پیوسته که چشمه برای عبور از سنگ خارا کرد"},{"w":"کاوش","h":"جست‌وجو و تحقیق علمی"},{"w":"شکار","h":"صید حیوانات"},{"w":"کشور","h":"سرزمین و میهن"},{"w":"شکر","h":"سپاسگزاری از نعمت‌های خدا"},{"w":"کار","h":"عنوان درس هفدهم: ... و تلاش"}],"bonus":["شور","کور","روکش","شک","کش","کر"]}]};
let amirzaDragState = { active: false, moved: false, path: [], pointer: null };
function createAmirzaStageState(gradeKey, stageIdx, totalScore = 0, completedStages = []) {
const stages = AMIRZA_STAGES_BY_GRADE[gradeKey] || AMIRZA_STAGES_BY_GRADE['ششم'];
const safeIdx = ((stageIdx % stages.length) + stages.length) % stages.length;
const stg = stages[safeIdx];
return {
mode: 'game_play',
gameId: 'amirza',
lobby: false,
gradeKey,
stageIdx: safeIdx,
stage: stg,
wheelLetters: stg.letters.slice(),
foundWords: [],
bonusFound: [],
revealedHints: {},
selectedIdxs: [],
freeHintsLeft: 3,
score: totalScore,
completedStages: completedStages.slice(),
stageCleared: false,
feedback: '',
finished: false,
result: null
};
}
function switchAmirzaStage(newIdx) {
if (!activeStage || activeStage.gameId !== 'amirza') return;
SoundFX.whoosh();
const st = getCurrentStudent();
const gKey = activeStage.gradeKey;
const scoreKeep = activeStage.score || 0;
const doneKeep = activeStage.completedStages || [];
if (st) { st.amirzaStageIdx = newIdx; DataService.save(DB); }
activeStage = createAmirzaStageState(gKey, newIdx, scoreKeep, doneKeep);
renderStudentView();
}
function getAmirzaNodeCoords(count) {
const cx = 124, cy = 124, r = 84;
const pts = [];
for (let i = 0; i < count; i++) {
const ang = (-Math.PI / 2) + (i * 2 * Math.PI / count);
pts.push({ x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) });
}
return pts;
}
function updateAmirzaWheelDom(activePath, pointerPos = null) {
if (!activeStage || activeStage.gameId !== 'amirza') return;
const wheel = document.getElementById('amirzaWheel');
const svg = document.getElementById('amirzaWheelSvg');
const preview = document.getElementById('amirzaPreviewPill');
if (!wheel || !svg) return;
const letters = activeStage.wheelLetters || [];
const coords = getAmirzaNodeCoords(letters.length);
wheel.querySelectorAll('.amirza-node').forEach(el => {
const idx = Number(el.dataset.idx);
el.classList.toggle('selected', activePath.includes(idx));
});
if (activePath.length > 0) {
const pts = activePath.map(i => `${coords[i].x.toFixed(1)},${coords[i].y.toFixed(1)}`);
if (pointerPos) pts.push(`${pointerPos.x.toFixed(1)},${pointerPos.y.toFixed(1)}`);
svg.innerHTML = `<polyline points="${pts.join(' ')}" fill="none" stroke="#ec4899" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
                         <polyline points="${pts.join(' ')}" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
} else {
svg.innerHTML = '';
}
if (preview) {
const word = activePath.map(i => letters[i]).join('');
preview.textContent = word || 'حروف را بکش یا لمس کن ✨';
preview.classList.toggle('empty', !word);
}
}
function bindAmirzaWheelEvents() {
const wheel = document.getElementById('amirzaWheel');
if (!wheel || wheel.dataset.bound === '1') return;
wheel.dataset.bound = '1';
if (activeStage && activeStage.gameId === 'amirza' && activeStage.selectedIdxs && activeStage.selectedIdxs.length) {
updateAmirzaWheelDom(activeStage.selectedIdxs, null);
}
const getLocalPoint = (ev) => {
const rect = wheel.getBoundingClientRect();
const scaleX = 248 / Math.max(1, rect.width);
const scaleY = 248 / Math.max(1, rect.height);
return {
x: (ev.clientX - rect.left) * scaleX,
y: (ev.clientY - rect.top) * scaleY
};
};
const hitTestNode = (pt) => {
if (!activeStage || activeStage.gameId !== 'amirza') return -1;
const coords = getAmirzaNodeCoords((activeStage.wheelLetters || []).length);
for (let i = 0; i < coords.length; i++) {
const dx = pt.x - coords[i].x;
const dy = pt.y - coords[i].y;
if (dx * dx + dy * dy <= 32 * 32) return i;
}
return -1;
};
wheel.addEventListener('pointerdown', (ev) => {
if (!activeStage || activeStage.gameId !== 'amirza' || activeStage.stageCleared || activeStage.finished) return;
if (ev.target && ev.target.closest && ev.target.closest('.amirza-wheel-center-btn')) return;
const pt = getLocalPoint(ev);
const idx = hitTestNode(pt);
if (idx === -1) return;
ev.preventDefault();
try { wheel.setPointerCapture(ev.pointerId); } catch (e) {}
amirzaDragState = { active: true, moved: false, path: [idx], pointer: pt };
SoundFX.click();
updateAmirzaWheelDom([idx], pt);
});
wheel.addEventListener('pointermove', (ev) => {
if (!amirzaDragState.active) return;
ev.preventDefault();
const pt = getLocalPoint(ev);
amirzaDragState.pointer = pt;
const idx = hitTestNode(pt);
const p = amirzaDragState.path;
if (idx !== -1) {
if (p.length >= 2 && p[p.length - 2] === idx) {
p.pop();
amirzaDragState.moved = true;
SoundFX.click();
} else if (!p.includes(idx)) {
p.push(idx);
amirzaDragState.moved = true;
SoundFX.click();
}
}
updateAmirzaWheelDom(p, pt);
});
const finishPointer = () => {
if (!amirzaDragState.active) return;
const stateSnap = { ...amirzaDragState, path: amirzaDragState.path.slice() };
amirzaDragState = { active: false, moved: false, path: [], pointer: null };
if (stateSnap.moved && stateSnap.path.length >= 2) {
activeStage.selectedIdxs = [];
submitAmirzaWordByIndices(stateSnap.path);
} else if (stateSnap.path.length === 1) {
const tappedIdx = stateSnap.path[0];
const cur = activeStage.selectedIdxs || [];
if (cur.length && cur[cur.length - 1] === tappedIdx) {
cur.pop();
activeStage.selectedIdxs = cur;
} else if (!cur.includes(tappedIdx)) {
cur.push(tappedIdx);
activeStage.selectedIdxs = cur;
}
updateAmirzaWheelDom(cur, null);
const tapBtns = document.getElementById('amirzaTapBtns');
if (tapBtns) tapBtns.classList.toggle('hidden', cur.length === 0);
}
};
wheel.addEventListener('pointerup', finishPointer);
wheel.addEventListener('pointercancel', finishPointer);
}
function submitAmirzaTapWord() {
if (!activeStage || activeStage.gameId !== 'amirza') return;
const idxs = (activeStage.selectedIdxs || []).slice();
activeStage.selectedIdxs = [];
if (idxs.length < 2) {
SoundFX.error();
activeStage.feedback = 'حداقل ۲ حرف را انتخاب کن یا انگشتت را روی حروف بکش!';
renderStudentView();
return;
}
submitAmirzaWordByIndices(idxs);
}
function clearAmirzaSelection() {
if (!activeStage || activeStage.gameId !== 'amirza') return;
SoundFX.click();
activeStage.selectedIdxs = [];
updateAmirzaWheelDom([], null);
const tapBtns = document.getElementById('amirzaTapBtns');
if (tapBtns) tapBtns.classList.add('hidden');
}
function shuffleAmirzaLetters() {
if (!activeStage || activeStage.gameId !== 'amirza') return;
SoundFX.whoosh();
const arr = activeStage.wheelLetters.slice();
for (let i = arr.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[arr[i], arr[j]] = [arr[j], arr[i]];
}
activeStage.wheelLetters = arr;
activeStage.selectedIdxs = [];
renderStudentView();
}
function useAmirzaHint(targetIdxOverride = null) {
if (!activeStage || activeStage.gameId !== 'amirza' || activeStage.stageCleared) return;
const s = activeStage;
const targets = s.stage.targets || [];
let tIdx = -1;
if (typeof targetIdxOverride === 'number' && targets[targetIdxOverride] && !s.foundWords.includes(targets[targetIdxOverride].w)) {
tIdx = targetIdxOverride;
} else {
tIdx = targets.findIndex(t => !s.foundWords.includes(t.w));
}
if (tIdx === -1) return;
const word = targets[tIdx].w;
const rev = s.revealedHints[tIdx] || [];
let nextCharIdx = -1;
for (let i = 0; i < word.length; i++) {
if (!rev.includes(i)) { nextCharIdx = i; break; }
}
if (nextCharIdx === -1) return;
if (s.freeHintsLeft > 0) {
s.freeHintsLeft -= 1;
} else if (s.score >= 15) {
s.score -= 15;
} else {
SoundFX.error();
showToast('💡 راهنمای رایگان این مرحله تمام شده (برای راهنمای بیشتر ۱۵ امتیاز لازم است).');
return;
}
rev.push(nextCharIdx);
s.revealedHints[tIdx] = rev;
SoundFX.unlock();
s.feedback = `💡 راهنما: حرف ${toFaNum(nextCharIdx + 1)} کلمه «${targets[tIdx].h}» آشکار شد!`;
if (rev.length >= word.length) {
s.foundWords.push(word);
checkAmirzaStageCleared();
}
renderStudentView();
}
function checkAmirzaStageCleared() {
const s = activeStage;
if (!s || s.gameId !== 'amirza') return;
if (s.foundWords.length >= s.stage.targets.length && !s.stageCleared) {
s.stageCleared = true;
s.score += 60;
if (!s.completedStages.includes(s.stageIdx)) s.completedStages.push(s.stageIdx);
const st = getCurrentStudent();
const stages = AMIRZA_STAGES_BY_GRADE[s.gradeKey] || AMIRZA_STAGES_BY_GRADE['ششم'];
if (st) {
st.amirzaStageIdx = (s.stageIdx + 1) % stages.length;
DataService.save(DB);
}
SoundFX.buy();
s.feedback = '🎉 فوق‌العاده! تمام کلمات این مرحله را پیدا کردی (+۶۰ امتیاز جایزه مرحله)!';
}
}
function submitAmirzaWordByIndices(idxs) {
if (!activeStage || activeStage.gameId !== 'amirza' || activeStage.stageCleared) return;
const s = activeStage;
const word = idxs.map(i => s.wheelLetters[i]).join('');
const targets = s.stage.targets || [];
const bonusList = s.stage.bonus || [];
const matchTarget = targets.find(t => t.w === word);
if (matchTarget) {
if (s.foundWords.includes(word)) {
SoundFX.click();
s.feedback = `قبلاً کلمه «${word}» را پیدا کرده‌ای!`;
} else {
s.foundWords.push(word);
const pts = word.length * 12;
s.score += pts;
SoundFX.unlock();
s.feedback = `✨ آفرین! «${word}» درست بود (+${toFaNum(pts)} امتیاز)`;
checkAmirzaStageCleared();
}
} else if (bonusList.includes(word)) {
if (s.bonusFound.includes(word)) {
SoundFX.click();
s.feedback = `کلمه اضافی «${word}» قبلاً ثبت شده!`;
} else {
s.bonusFound.push(word);
s.score += 15;
SoundFX.buy();
s.feedback = `🌟 ایول! کلمه اضافه «${word}» پیدا کردی (+۱۵ امتیاز جایزه)!`;
}
} else {
SoundFX.error();
s.feedback = `«${word}» در کلمات این مرحله نیست — دوباره امتحان کن!`;
}
renderStudentView();
}
function finishAmirzaGame() {
if (!activeStage || activeStage.gameId !== 'amirza' || activeStage.finished) return;
const st = getCurrentStudent();
const s = activeStage;
const finalScore = Math.max(0, s.score || 0);
const coins = Math.min(80, Math.max(5, Math.floor(finalScore / 5)));
const xp = Math.min(110, Math.max(10, Math.floor(finalScore / 4)));
const rew = awardGameReward(st, 'farsi', coins, xp, 'amirza', finalScore, false);
s.finished = true;
s.result = { score: finalScore, coins: rew.finalCoins, xp: rew.finalXp, newRecord: rew.newRecord, capReached: rew.capReached };
SoundFX.buy();
renderStudentView();
}
const CROSSWORD_PUZZLES_BY_GRADE = {"ششم":[{"id":"g6_cw1","title":"جدول ۱: معرفت، شناخت و هوشیاری","subtitle":"درس‌های ۱ تا ۴ فارسی ششم","rows":7,"cols":8,"words":[{"r":0,"c":1,"dir":"across","word":"هوشیاری","clue":"بیداری، زیرکی و آگاهی در برابر فریب","lesson":"درس ۳","num":1},{"r":0,"c":3,"dir":"down","word":"شناخت","clue":"پنجره‌های ... (عنوان درس ۲ فارسی ششم)","lesson":"درس ۲","num":2},{"r":2,"c":0,"dir":"down","word":"معرفت","clue":"شناخت و آگاهی عمیق از آفریدگار","lesson":"درس ۱","num":3},{"r":2,"c":2,"dir":"across","word":"داستان","clue":"حکایت و قصه (... من و شما، درس ۴)","lesson":"درس ۴","num":4},{"r":4,"c":0,"dir":"across","word":"راستی","clue":"درستکاری و سخن راست گفتن","lesson":"درس ۳","num":5},{"r":6,"c":0,"dir":"across","word":"تفکر","clue":"اندیشیدن و ژرف‌نگری در نشانه‌های آفرینش","lesson":"درس ۱","num":6}]},{"id":"g6_cw2","title":"جدول ۲: حماسه، وطن و دریاقلی","subtitle":"درس‌های ۵ تا ۸ فارسی ششم","rows":6,"cols":8,"words":[{"r":0,"c":1,"dir":"down","word":"فردوسی","clue":"شاعر بزرگ حماسه‌سرای شاهنامه","lesson":"درس ۵","num":1},{"r":0,"c":4,"dir":"down","word":"دفاع","clue":"ایستادگی و پاسداری از میهن در برابر دشمن","lesson":"درس ۸","num":2},{"r":1,"c":7,"dir":"down","word":"ایران","clue":"نام میهن عزیز و سرافراز ما","lesson":"درس ۶","num":3},{"r":2,"c":1,"dir":"across","word":"دریاقلی","clue":"قهرمان فداکار آبادان در دفاع مقدس","lesson":"درس ۸","num":4},{"r":4,"c":0,"dir":"across","word":"رستم","clue":"پهلوان نامدار شاهنامه در هفت خان","lesson":"درس ۵","num":5},{"r":5,"c":5,"dir":"across","word":"وطن","clue":"میهن و سرزمین مادری (ای ...، درس ۶)","lesson":"درس ۶","num":6}]},{"id":"g6_cw3","title":"جدول ۳: شاعران و خورشیدهای میهن","subtitle":"درس‌های ۹ تا ۱۲ فارسی ششم","rows":10,"cols":7,"words":[{"r":0,"c":1,"dir":"across","word":"خورشید","clue":"شهدا ...ند (عنوان درس ۱۱ فارسی ششم)","lesson":"درس ۱۱","num":1},{"r":0,"c":3,"dir":"down","word":"رنج","clue":"سختی و مشقت (...‌هایی کشیده‌ام، درس ۹)","lesson":"درس ۹","num":2},{"r":0,"c":6,"dir":"down","word":"دوستی","clue":"رفاقت، همدلی و محبت میان انسان‌ها","lesson":"درس ۱۲","num":3},{"r":4,"c":2,"dir":"across","word":"مولوی","clue":"جلال‌الدین محمد بلخی، شاعر بزرگ ایران","lesson":"درس ۱۰","num":4},{"r":4,"c":2,"dir":"down","word":"مشاوره","clue":"هم‌فکری و نظرخواهی از دیگران در تصمیم‌گیری","lesson":"درس ۱۲","num":4},{"r":6,"c":0,"dir":"across","word":"عطار","clue":"شاعر بزرگ نیشابوری در درس ۱۰","lesson":"درس ۱۰","num":5}]},{"id":"g6_cw4","title":"جدول ۴: راز زندگی، هنر و مطالعه","subtitle":"درس‌های ۱۴ تا ۱۷ فارسی ششم","rows":8,"cols":8,"words":[{"r":0,"c":2,"dir":"down","word":"ستاره","clue":"...‌ی روشن (عنوان درس ۱۷ فارسی ششم)","lesson":"درس ۱۷","num":1},{"r":2,"c":0,"dir":"across","word":"مطالعه","clue":"خواندن کتاب با دقت و یادگیری (درس ۱۶)","lesson":"درس ۱۶","num":2},{"r":2,"c":0,"dir":"down","word":"میوه","clue":"حاصل درخت و نام درس ۱۵ (...‌ی هنر)","lesson":"درس ۱۵","num":2},{"r":4,"c":2,"dir":"across","word":"هنر","clue":"میوه‌ی ... (عنوان درس ۱۵ فارسی ششم)","lesson":"درس ۱۵","num":3},{"r":4,"c":4,"dir":"down","word":"روشن","clue":"تابناک و نورانی؛ متضاد تاریک","lesson":"درس ۱۷","num":4},{"r":7,"c":3,"dir":"across","word":"زندگی","clue":"راز ... (عنوان درس ۱۴ فارسی ششم)","lesson":"درس ۱۴","num":5}]},{"id":"g6_cw5","title":"جدول ۵: گنجینه‌ی واژگان فارسی ششم","subtitle":"مرور واژه‌ها و آرایه‌های کل کتاب ششم","rows":7,"cols":7,"words":[{"r":0,"c":0,"dir":"across","word":"تشبیه","clue":"آرایه مانند کردن چیزی به چیز دیگر","lesson":"آرایه‌ها","num":1},{"r":0,"c":2,"dir":"down","word":"بیت","clue":"هر دو مصراع در شعر فارسی یک ... است","lesson":"دانش زبانی","num":2},{"r":2,"c":2,"dir":"across","word":"تلاش","clue":"کوشش و پشتکار برای رسیدن به موفقیت","lesson":"درس ۱۴","num":3},{"r":2,"c":5,"dir":"down","word":"شجاعت","clue":"دلاوری و نترسیدن در راه حق","lesson":"درس ۵ و ۸","num":4},{"r":4,"c":2,"dir":"across","word":"ایثار","clue":"فداکاری و مقدم داشتن دیگران بر خود","lesson":"درس ۱۱","num":5},{"r":6,"c":1,"dir":"across","word":"حکایت","clue":"داستان کوتاه و پندآموز ادبیات فارسی","lesson":"کل کتاب","num":6}]}],"چهارم":[{"id":"g4_cw1","title":"جدول ۱: زیبایی، پرستو و دانش","subtitle":"درس‌های ۱ تا ۴ فارسی چهارم","rows":6,"cols":9,"words":[{"r":0,"c":1,"dir":"across","word":"نشانه","clue":"اثر و علامت (راز ...‌ها، درس ۳)","lesson":"درس ۳","num":1},{"r":0,"c":3,"dir":"down","word":"ارزش","clue":"بها و اهمیت (... علم، درس ۴)","lesson":"درس ۴","num":2},{"r":2,"c":3,"dir":"across","word":"زیبایی","clue":"آفریدگار ... (عنوان درس ۱ فارسی چهارم)","lesson":"درس ۱","num":3},{"r":2,"c":5,"dir":"down","word":"بهار","clue":"فصل بازگشت پرستوها و شکوفه زدن درختان","lesson":"درس ۲","num":4},{"r":3,"c":0,"dir":"across","word":"دانش","clue":"ارزش علم و ... در زندگی انسان","lesson":"درس ۴","num":5},{"r":5,"c":4,"dir":"across","word":"پرستو","clue":"پرنده‌ی مهاجر و زیبا (کوچ ...ها، درس ۲)","lesson":"درس ۲","num":6}]},{"id":"g4_cw2","title":"جدول ۲: رهایی، آرش و مهمان","subtitle":"درس‌های ۵ تا ۷ فارسی چهارم","rows":5,"cols":9,"words":[{"r":0,"c":2,"dir":"down","word":"مهمان","clue":"... شهر ما (عنوان درس ۷ فارسی چهارم)","lesson":"درس ۷","num":1},{"r":1,"c":1,"dir":"across","word":"رهایی","clue":"آزاد شدن از بند و قفس (درس ۵)","lesson":"درس ۵","num":2},{"r":2,"c":6,"dir":"down","word":"آرش","clue":"قهرمان مرزهای ایران در داستان درس ۶","lesson":"درس ۶","num":3},{"r":2,"c":8,"dir":"down","word":"تیر","clue":"وسیله‌ای که آرش از کمان رها کرد","lesson":"درس ۶","num":4},{"r":3,"c":0,"dir":"across","word":"کمانگیر","clue":"لقب پهلوان تیرانداز ایران، آرش ...","lesson":"درس ۶","num":5},{"r":4,"c":6,"dir":"across","word":"شهر","clue":"مهمان ... ما (درس ۷)","lesson":"درس ۷","num":6}]},{"id":"g4_cw3","title":"جدول ۳: باغچه، فرمانده و ادب","subtitle":"درس‌های ۱۰ تا ۱۴ فارسی چهارم","rows":7,"cols":7,"words":[{"r":0,"c":1,"dir":"across","word":"ساده","clue":"اتفاق ... (عنوان درس ۱۲ فارسی چهارم)","lesson":"درس ۱۲","num":1},{"r":0,"c":2,"dir":"down","word":"ادب","clue":"... از که آموختی؟ (عنوان درس ۱۴)","lesson":"درس ۱۴","num":2},{"r":2,"c":2,"dir":"across","word":"باغچه","clue":"...‌ی اطفال (عنوان درس ۱۰ فارسی چهارم)","lesson":"درس ۱۰","num":3},{"r":2,"c":3,"dir":"down","word":"اطفال","clue":"جمع طفل به معنای کودکان","lesson":"درس ۱۰","num":4},{"r":3,"c":0,"dir":"down","word":"لطف","clue":"مهربانی و بخشش (... حق، درس ۱۳)","lesson":"درس ۱۳","num":5},{"r":5,"c":0,"dir":"across","word":"فرمانده","clue":"... دل‌ها (عنوان درس ۱۱ فارسی چهارم)","lesson":"درس ۱۱","num":6}]},{"id":"g4_cw4","title":"جدول ۴: شیر و موش تا مدرسه‌ی هوشمند","subtitle":"درس‌های ۱۵ تا ۱۷ فارسی چهارم","rows":7,"cols":7,"words":[{"r":0,"c":1,"dir":"across","word":"موش","clue":"حیوان کوچکی که جان شیر را نجات داد","lesson":"درس ۱۵","num":1},{"r":0,"c":1,"dir":"down","word":"مدرسه","clue":"جای یادگیری علم، ادب و دوستی","lesson":"درس ۱۷","num":1},{"r":2,"c":0,"dir":"across","word":"پرسش","clue":"سوال کردن برای کشف حقیقت (درس ۱۶)","lesson":"درس ۱۶","num":2},{"r":4,"c":1,"dir":"across","word":"هوشمند","clue":"مدرسه‌ی ... (عنوان درس ۱۷ فارسی چهارم)","lesson":"درس ۱۷","num":3},{"r":4,"c":3,"dir":"down","word":"شیر","clue":"حیوان قوی داستان «... و موش»","lesson":"درس ۱۵","num":4},{"r":6,"c":1,"dir":"across","word":"تور","clue":"دام شکارچی که موش آن را جوید","lesson":"درس ۱۵","num":5}]},{"id":"g4_cw5","title":"جدول ۵: مرور واژگان فارسی چهارم","subtitle":"واژه‌های کلیدی و دوست‌داشتنی فارسی چهارم","rows":7,"cols":8,"words":[{"r":0,"c":2,"dir":"across","word":"باغبان","clue":"کسی که از گل‌ها و درختان مراقبت می‌کند","lesson":"درس ۱۰","num":1},{"r":0,"c":2,"dir":"down","word":"بهار","clue":"فصل شکوفه زدن درختان و بازگشت پرستوها","lesson":"درس ۲","num":1},{"r":2,"c":0,"dir":"down","word":"همدلی","clue":"همراهی و درک کردن دوستان","lesson":"درس ۱۵","num":2},{"r":2,"c":6,"dir":"down","word":"ایران","clue":"نام سرزمین زیبا و سربلند ما","lesson":"درس ۶","num":3},{"r":3,"c":0,"dir":"across","word":"مهربانی","clue":"نیکی و محبت کردن به دیگران","lesson":"کل کتاب","num":4},{"r":5,"c":4,"dir":"across","word":"کتاب","clue":"منبع دانایی و داستان‌های آموزنده","lesson":"درس ۴","num":5}]}],"پنجم":[{"id":"g5_cw1","title":"جدول ۱: تماشاخانه و فضل خدا","subtitle":"درس‌های ۱ تا ۳ فارسی پنجم","rows":7,"cols":8,"words":[{"r":0,"c":1,"dir":"across","word":"تالاب","clue":"آبگیر و برکه؛ جایی که آب جمع شود (درس ۱)","lesson":"درس ۱","num":1},{"r":0,"c":5,"dir":"down","word":"برنا","clue":"جوان؛ ز دانش دل پیر ... بود (فردوسی)","lesson":"درس ۳","num":2},{"r":2,"c":3,"dir":"across","word":"دانش","clue":"علم و آگاهی؛ توانا بود هر که دانا بود","lesson":"درس ۳","num":3},{"r":2,"c":3,"dir":"down","word":"درنگ","clue":"توقف و مکث (درس ۱)","lesson":"درس ۱","num":4},{"r":5,"c":1,"dir":"across","word":"زرگر","clue":"رازی در جوانی در کارگاه او کار می‌کرد","lesson":"درس ۳","num":5},{"r":0,"c":1,"dir":"down","word":"تاک","clue":"درخت انگور در شعر رقص باد خنده‌ی گل","lesson":"درس ۱","num":6}]},{"id":"g5_cw2","title":"جدول ۲: بازرگان، چنار و سرود ملی","subtitle":"درس‌های ۴ تا ۶ فارسی پنجم","rows":7,"cols":8,"words":[{"r":0,"c":1,"dir":"across","word":"خاوران","clue":"مشرق؛ سر زد از افق مهر ... (سرود ملی)","lesson":"درس ۶","num":1},{"r":0,"c":2,"dir":"down","word":"ایثار","clue":"ازخودگذشتگی؛ ضامن پیشرفت کشور (درس ۶)","lesson":"درس ۶","num":2},{"r":3,"c":0,"dir":"across","word":"چنار","clue":"درخت دویست‌ساله‌ی ریشه‌دار در شعر ناصرخسرو","lesson":"درس ۵","num":3},{"r":3,"c":0,"dir":"down","word":"چاره","clue":"تدبیر و راه‌حل (واژه‌نامه‌ی کتاب)","lesson":"درس ۴","num":4},{"r":5,"c":0,"dir":"across","word":"رازی","clue":"پزشک و دانشمند بلندآوازه‌ی سازنده‌ی بیمارستان","lesson":"درس ۳","num":5},{"r":0,"c":5,"dir":"down","word":"امام","clue":"پیامت ای ...، استقلال آزادی (سرود ملی)","lesson":"درس ۶","num":6}]},{"id":"g5_cw3","title":"جدول ۳: دفاع از میهن و نام‌آوران","subtitle":"درس‌های ۸ تا ۱۰ فارسی پنجم","rows":7,"cols":8,"words":[{"r":0,"c":1,"dir":"across","word":"فرهنگ","clue":"نام کتاب‌فروش مهربان در درس ۹","lesson":"درس ۹","num":1},{"r":0,"c":1,"dir":"down","word":"فروغ","clue":"روشنایی و پرتو نور (واژه‌نامه‌ی کتاب)","lesson":"درس ۶","num":2},{"r":2,"c":1,"dir":"across","word":"وطن","clue":"میهن و سرزمین مادری (حکایت دهخدا)","lesson":"درس ۸","num":3},{"r":0,"c":5,"dir":"down","word":"گلگون","clue":"سرخرنگ، به رنگ گل سرخ (درس ۸)","lesson":"درس ۸","num":4},{"r":4,"c":1,"dir":"across","word":"ایران","clue":"سرای امید و میهن سرفراز ما","lesson":"درس ۹","num":5},{"r":4,"c":3,"dir":"down","word":"رنگ","clue":"محمود فرشچیان نزد استاد امامی ساختن آن را آموخت","lesson":"درس ۱۰","num":6}]},{"id":"g5_cw4","title":"جدول ۴: خردمندان و راه زندگی","subtitle":"درس‌های ۱۱ تا ۱۵ فارسی پنجم","rows":7,"cols":8,"words":[{"r":0,"c":1,"dir":"across","word":"سیمرغ","clue":"پرنده‌ی افسانه‌ای مهربان که زال را پروراند","lesson":"درس ۱۱","num":1},{"r":0,"c":3,"dir":"down","word":"مراغه","clue":"شهری که خواجه نصیر رصدخانه‌ی بزرگش را ساخت","lesson":"درس ۱۱","num":2},{"r":2,"c":0,"dir":"across","word":"باران","clue":"روزی که ... می‌بارید (عنوان درس ۱۳)","lesson":"درس ۱۳","num":3},{"r":2,"c":0,"dir":"down","word":"بوعلی","clue":"پزشک و دانشمند بزرگ ایرانی (حکایت بانگ گاو)","lesson":"درس ۱۶","num":4},{"r":4,"c":3,"dir":"across","word":"هریسه","clue":"نوعی آش و حلیم در حکایت بوعلی و بانگ گاو","lesson":"درس ۱۱","num":5},{"r":4,"c":6,"dir":"down","word":"سنگ","clue":"مانع سخت‌سر بر سر راه چشمه در شعر بهار","lesson":"درس ۱۶","num":6}]},{"id":"g5_cw5","title":"جدول ۵: علم، کوشش و قناعت","subtitle":"درس‌های ۱۶ و ۱۷ فارسی پنجم","rows":7,"cols":8,"words":[{"r":0,"c":1,"dir":"across","word":"کاجستان","clue":"نامی که ده در پایان شعر دو کاج یافت","lesson":"درس ۱۵","num":1},{"r":0,"c":1,"dir":"down","word":"کوشش","clue":"تلاش پیوسته؛ بسی کند و کاوید و ... نمود","lesson":"درس ۱۶","num":2},{"r":0,"c":4,"dir":"down","word":"ستاره","clue":"نام مادر مهربان بوعلی سینا در درس ۱۶","lesson":"درس ۱۶","num":3},{"r":2,"c":1,"dir":"across","word":"شکرانه","clue":"کاری که برای سپاسگزاری انجام می‌شود (درس ۱۶)","lesson":"درس ۱۶","num":4},{"r":2,"c":6,"dir":"down","word":"همگان","clue":"همه چیز را ... دانند (ابوریحان بیرونی)","lesson":"درس ۱۷","num":5},{"r":5,"c":3,"dir":"across","word":"خارا","clue":"سنگ بسیار سخت در شعر چشمه و سنگ","lesson":"درس ۱۶","num":6}]}]};
const PERSIAN_CW_KEYBOARD = [
['ض','ص','ث','ق','ف','غ','ع','ه','خ','ح','ج'],
['ش','س','ی','ب','ل','ا','آ','ت','ن','م','ک'],
['گ','ظ','ط','ز','ر','ذ','د','پ','و','چ','ژ']
];
function normCwChar(ch) {
const s = String(ch || '').trim();
if (s === 'آ' || s === 'أ' || s === 'إ') return 'ا';
if (s === 'ي' || s === 'ئ') return 'ی';
if (s === 'ك') return 'ک';
if (s === 'ة') return 'ه';
return s;
}
function createCrosswordStageState(gradeKey, puzzleIdx, totalScore = 0, solvedIds = []) {
const list = CROSSWORD_PUZZLES_BY_GRADE[gradeKey] || CROSSWORD_PUZZLES_BY_GRADE['ششم'];
const safeIdx = ((puzzleIdx % list.length) + list.length) % list.length;
const pz = list[safeIdx];
const cellMap = {};
const startNums = {};
pz.words.forEach((wd, wIdx) => {
const dr = wd.dir === 'down' ? 1 : 0;
const dc = wd.dir === 'across' ? 1 : 0;
startNums[`${wd.r}_${wd.c}`] = wd.num;
for (let i = 0; i < wd.word.length; i++) {
const key = `${wd.r + dr * i}_${wd.c + dc * i}`;
if (!cellMap[key]) cellMap[key] = { r: wd.r + dr * i, c: wd.c + dc * i, ans: wd.word[i], words: [] };
cellMap[key].words.push(wIdx);
}
});
const firstWord = pz.words[0];
return {
mode: 'game_play',
gameId: 'crossword',
lobby: false,
gradeKey,
puzzleIdx: safeIdx,
puzzle: pz,
cellMap,
startNums,
entries: {},
lockedCells: {},
wrongCells: {},
activeWordIdx: 0,
cursor: { r: firstWord.r, c: firstWord.c },
freeHintsLeft: 4,
score: totalScore,
solvedIds: solvedIds.slice(),
puzzleCleared: false,
feedback: '',
finished: false,
result: null
};
}
function switchCrosswordPuzzle(newIdx) {
if (!activeStage || activeStage.gameId !== 'crossword') return;
SoundFX.whoosh();
const st = getCurrentStudent();
if (st) { st.crosswordStageIdx = newIdx; DataService.save(DB); }
activeStage = createCrosswordStageState(activeStage.gradeKey, newIdx, activeStage.score || 0, activeStage.solvedIds || []);
renderStudentView();
}
function getCwWordCells(wd) {
const dr = wd.dir === 'down' ? 1 : 0;
const dc = wd.dir === 'across' ? 1 : 0;
const cells = [];
for (let i = 0; i < wd.word.length; i++) {
cells.push({ r: wd.r + dr * i, c: wd.c + dc * i, key: `${wd.r + dr * i}_${wd.c + dc * i}`, ans: wd.word[i] });
}
return cells;
}
function isCwWordSolved(s, wIdx) {
const wd = s.puzzle.words[wIdx];
if (!wd) return false;
const cells = getCwWordCells(wd);
return cells.every(c => normCwChar(s.entries[c.key] || '') === normCwChar(c.ans));
}
function selectCwCell(r, c) {
if (!activeStage || activeStage.gameId !== 'crossword' || activeStage.puzzleCleared) return;
const s = activeStage;
const key = `${r}_${c}`;
const meta = s.cellMap[key];
if (!meta) return;
SoundFX.click();
const sameCell = s.cursor && s.cursor.r === r && s.cursor.c === c;
if (meta.words.length > 1 && sameCell) {
const other = meta.words.find(w => w !== s.activeWordIdx);
if (other !== undefined) s.activeWordIdx = other;
} else if (!meta.words.includes(s.activeWordIdx)) {
s.activeWordIdx = meta.words[0];
}
s.cursor = { r, c };
s.wrongCells = {};
renderStudentView();
}
function selectCwWord(wIdx) {
if (!activeStage || activeStage.gameId !== 'crossword' || activeStage.puzzleCleared) return;
const s = activeStage;
const wd = s.puzzle.words[wIdx];
if (!wd) return;
SoundFX.click();
s.activeWordIdx = wIdx;
const cells = getCwWordCells(wd);
const firstEmpty = cells.find(c => !s.entries[c.key]) || cells[0];
s.cursor = { r: firstEmpty.r, c: firstEmpty.c };
s.wrongCells = {};
renderStudentView();
}
function typeCwLetter(ch) {
if (!activeStage || activeStage.gameId !== 'crossword' || activeStage.puzzleCleared || activeStage.finished) return;
const s = activeStage;
const wd = s.puzzle.words[s.activeWordIdx];
if (!wd || !s.cursor) return;
const key = `${s.cursor.r}_${s.cursor.c}`;
if (!s.cellMap[key]) return;
SoundFX.click();
s.wrongCells = {};
if (!s.lockedCells[key]) {
const ansCh = s.cellMap[key].ans;
s.entries[key] = (normCwChar(ch) === normCwChar(ansCh)) ? ansCh : ch;
}
const cells = getCwWordCells(wd);
const curPos = cells.findIndex(c => c.key === key);
let moved = false;
for (let i = curPos + 1; i < cells.length; i++) {
if (!s.lockedCells[cells[i].key]) {
s.cursor = { r: cells[i].r, c: cells[i].c };
moved = true;
break;
}
}
if (!moved && curPos + 1 < cells.length) {
s.cursor = { r: cells[curPos + 1].r, c: cells[curPos + 1].c };
}
checkCrosswordCompletion();
renderStudentView();
}
function backspaceCwLetter() {
if (!activeStage || activeStage.gameId !== 'crossword' || activeStage.puzzleCleared || activeStage.finished) return;
const s = activeStage;
const wd = s.puzzle.words[s.activeWordIdx];
if (!wd || !s.cursor) return;
const key = `${s.cursor.r}_${s.cursor.c}`;
SoundFX.click();
s.wrongCells = {};
if (s.entries[key] && !s.lockedCells[key]) {
delete s.entries[key];
} else {
const cells = getCwWordCells(wd);
const curPos = cells.findIndex(c => c.key === key);
for (let i = curPos - 1; i >= 0; i--) {
s.cursor = { r: cells[i].r, c: cells[i].c };
if (!s.lockedCells[cells[i].key]) {
delete s.entries[cells[i].key];
break;
}
}
}
renderStudentView();
}
function useCwHint() {
if (!activeStage || activeStage.gameId !== 'crossword' || activeStage.puzzleCleared) return;
const s = activeStage;
const wd = s.puzzle.words[s.activeWordIdx];
if (!wd) return;
const cells = getCwWordCells(wd);
let target = cells.find(c => s.cursor && c.r === s.cursor.r && c.c === s.cursor.c && normCwChar(s.entries[c.key] || '') !== normCwChar(c.ans));
if (!target) target = cells.find(c => normCwChar(s.entries[c.key] || '') !== normCwChar(c.ans));
if (!target) {
const allKeys = Object.keys(s.cellMap);
const anyK = allKeys.find(k => normCwChar(s.entries[k] || '') !== normCwChar(s.cellMap[k].ans));
if (!anyK) return;
target = { r: s.cellMap[anyK].r, c: s.cellMap[anyK].c, key: anyK, ans: s.cellMap[anyK].ans };
}
if (s.freeHintsLeft > 0) {
s.freeHintsLeft -= 1;
} else if (s.score >= 15) {
s.score -= 15;
} else {
SoundFX.error();
showToast('💡 راهنمای رایگان تمام شد!');
return;
}
s.entries[target.key] = target.ans;
s.lockedCells[target.key] = true;
s.cursor = { r: target.r, c: target.c };
s.wrongCells = {};
SoundFX.unlock();
s.feedback = `💡 حرف «${target.ans}» در خانه راهنمایی شد!`;
checkCrosswordCompletion();
renderStudentView();
}
function checkCrosswordErrors() {
if (!activeStage || activeStage.gameId !== 'crossword' || activeStage.puzzleCleared) return;
const s = activeStage;
const wrongs = {};
let wrongCount = 0;
let filledCount = 0;
Object.keys(s.cellMap).forEach(k => {
const val = s.entries[k] || '';
if (val) {
filledCount++;
if (normCwChar(val) !== normCwChar(s.cellMap[k].ans)) {
wrongs[k] = true;
wrongCount++;
}
}
});
s.wrongCells = wrongs;
if (filledCount === 0) {
SoundFX.click();
s.feedback = 'اول چند حرف داخل جدول بنویس تا بررسی کنم!';
} else if (wrongCount === 0) {
SoundFX.unlock();
s.feedback = '✅ عالیه! تمام حروفی که تا الان نوشتی کاملاً درست هستند!';
} else {
SoundFX.error();
s.feedback = `⚠️ ${toFaNum(wrongCount)} خانه قرمز اشتباه است — اصلاحش کن!`;
}
renderStudentView();
}
function checkCrosswordCompletion() {
const s = activeStage;
if (!s || s.gameId !== 'crossword' || s.puzzleCleared) return;
const allKeys = Object.keys(s.cellMap);
const allRight = allKeys.every(k => normCwChar(s.entries[k] || '') === normCwChar(s.cellMap[k].ans));
if (allRight) {
s.puzzleCleared = true;
const pzPoints = 120 + (s.freeHintsLeft * 15);
s.score += pzPoints;
if (!s.solvedIds.includes(s.puzzle.id)) s.solvedIds.push(s.puzzle.id);
const st = getCurrentStudent();
const list = CROSSWORD_PUZZLES_BY_GRADE[s.gradeKey] || CROSSWORD_PUZZLES_BY_GRADE['ششم'];
if (st) {
st.crosswordStageIdx = (s.puzzleIdx + 1) % list.length;
DataService.save(DB);
}
SoundFX.buy();
s.feedback = `🏆 تبریک! کل جدول را درست حل کردی (+${toFaNum(pzPoints)} امتیاز)!`;
}
}
function finishCrosswordGame() {
if (!activeStage || activeStage.gameId !== 'crossword' || activeStage.finished) return;
const st = getCurrentStudent();
const s = activeStage;
let partialPts = 0;
if (!s.puzzleCleared) {
s.puzzle.words.forEach((_, wi) => { if (isCwWordSolved(s, wi)) partialPts += 20; });
}
const finalScore = Math.max(0, (s.score || 0) + partialPts);
const coins = Math.min(85, Math.max(5, Math.floor(finalScore / 4)));
const xp = Math.min(120, Math.max(10, Math.floor(finalScore / 3)));
const rew = awardGameReward(st, 'farsi', coins, xp, 'crossword', finalScore, false);
s.finished = true;
s.result = { score: finalScore, coins: rew.finalCoins, xp: rew.finalXp, newRecord: rew.newRecord, capReached: rew.capReached };
SoundFX.buy();
renderStudentView();
}
document.addEventListener('keydown', (ev) => {
if (!activeStage || activeStage.mode !== 'game_play' || activeStage.gameId !== 'crossword' || activeStage.lobby || activeStage.puzzleCleared || activeStage.finished) return;
if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;
if (ev.key === 'Backspace') {
ev.preventDefault();
backspaceCwLetter();
} else if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(ev.key)) {
const s = activeStage;
if (!s.cursor) return;
const dr = ev.key === 'ArrowDown' ? 1 : (ev.key === 'ArrowUp' ? -1 : 0);
const dc = ev.key === 'ArrowLeft' ? 1 : (ev.key === 'ArrowRight' ? -1 : 0);
const nr = s.cursor.r + dr, nc = s.cursor.c + dc;
if (s.cellMap[`${nr}_${nc}`]) {
ev.preventDefault();
selectCwCell(nr, nc);
}
} else if (/^[\u0621-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]$/.test(ev.key)) {
ev.preventDefault();
typeCwLetter(ev.key);
}
});
const WHEEL_SLICES = [
{ label: '+۴۰ 🪙', color: '#0ea5e9', type: 'coins', val: 40 },
{ label: '+۶۰ ⭐', color: '#22c55e', type: 'xp', val: 60 },
{ label: '+۸۰ 🪙', color: '#f59e0b', type: 'coins', val: 80 },
{ label: '🎟️ ۲ بلیت', color: '#ec4899', type: 'ticket', val: 2 },
{ label: '+۱۵۰ 🪙', color: '#7c3aed', type: 'coins', val: 150 },
{ label: '🧊 ۱ یخ', color: '#0284c7', type: 'ice', val: 1 }
];
function spinDailyLuckyWheel() {
if (!activeStage || activeStage.gameId !== 'wheel' || activeStage.spinning) return;
const st = getCurrentStudent();
ensureStudentPhase2Fields(st);
ensureStudentGameFields(st);
const today = getTodayKey();
if (st.lastWheelDate === today) { SoundFX.error(); showToast('امروز چرخ شانس را چرخانده‌ای! فردا دوباره بیا 🎡'); return; }
if (st.lastActiveDate !== today) { SoundFX.error(); showToast('ابتدا امروز حداقل ۱ تمرین یا مرور درس‌نامه انجام بده تا چرخ شانس باز شود! 📚'); return; }
const winIdx = Math.floor(Math.random() * WHEEL_SLICES.length);
const sliceDeg = 360 / WHEEL_SLICES.length;
const baseTurns = Math.ceil((activeStage.angle || 0) / 360) * 360;
const targetAngle = baseTurns + 360 * 6 + (360 - (winIdx * sliceDeg + sliceDeg / 2));
activeStage.spinning = true;
activeStage.angle = targetAngle;
SoundFX.whoosh();
const btn = document.getElementById('luckyWheelSpinBtn');
if (btn) { btn.disabled = true; btn.textContent = 'در حال چرخش... 🎡'; }
const rotor = document.getElementById('luckyWheelRotor');
if (rotor) {
rotor.style.transition = 'transform 3.9s cubic-bezier(0.14, 0.84, 0.2, 1)';
void rotor.offsetWidth;
requestAnimationFrame(() => {
rotor.style.transform = `rotate(${targetAngle}deg)`;
});
}
[250, 520, 820, 1180, 1600, 2100, 2700, 3300].forEach(ms => {
setTimeout(() => { if (activeStage && activeStage.gameId === 'wheel' && activeStage.spinning) SoundFX.click(); }, ms);
});
setTimeout(() => {
if (!activeStage || activeStage.gameId !== 'wheel') return;
const prize = WHEEL_SLICES[winIdx];
st.lastWheelDate = today;
if (prize.type === 'coins') {
st.coins = (st.coins || 0) + prize.val;
AuditLog.record({
category: 'economy',
severity: 'info',
actorRole: 'student',
actorId: st.id,
actorName: st.name,
classId: st.classId,
actionTitle: '🎡 جایزه چرخه شانس',
details: `${st.name} از چرخه شانس ${toFaNum(prize.val)} سکه برنده شد (موجودی فعلی: ${toFaNum(st.coins)} سکه).`
});
}
else if (prize.type === 'xp') awardStudentRewards(st, null, 0, prize.val);
else if (prize.type === 'ticket') grantGameTicket(st, prize.val);
else if (prize.type === 'ice') st.streakIce = Math.min(3, (st.streakIce || 0) + 1);
DataService.save(DB);
activeStage.spinning = false;
activeStage.finished = true;
activeStage.wonLabel = prize.label;
SoundFX.buy();
renderStudentView();
showToast(`🎉 برنده شدی: ${prize.label}!`);
}, 3900);
}
function renderGamePlayStage(student, teacher) {
const s = activeStage;
const backBar = `
        <div class="stage-topbar">
          <button class="btn-outline" onclick="openGamesHub()">→ بازگشت به زنگ تفریح</button>
          <span class="stat-pill streak-pill">🎟️ ${toFaNum(getStudentGameTickets(student))} بلیت • 🪙 ${toFaNum(student.coins)}</span>
        </div>
      `;
if (s.lobby) {
const meta = GAMES_CATALOG.find(g => g.id === s.gameId);
if (!meta) return renderGamesHub(student, teacher);
const myRec = (student.gameRecords && student.gameRecords[meta.id]) || 0;
return `
          ${backBar}
          <div class="game-card" style="margin-bottom:14px;">
            <div class="game-cover-wrap" style="height:175px; cursor:default;">
              ${getGameCoverSvg(meta.id)}
              <div class="game-cover-overlay">
                <div class="game-cover-top">
                  <span class="game-cover-badge">${meta.badge}</span>
                  <span class="game-cover-badge" style="color:#ffffff;">${myRec ? `بهترین رکورد تو: ${toFaNum(myRec)} ${meta.unit}` : 'هنوز بازی نکردی'}</span>
                </div>
                <div class="game-cover-title" style="font-size:1.25rem;">${meta.name}</div>
              </div>
            </div>
            <div class="game-card-body">
              <p class="section-sub" style="font-size:0.84rem; line-height:1.7;">${meta.desc}</p>
              <button type="button" class="btn-primary" style="${meta.btnColor}" onclick="launchMiniGame('${meta.id}')">${meta.btnText} (مصرف ۱ 🎟️)</button>
            </div>
          </div>
          ${renderPerGameLeaderboard(meta.id, student, teacher)}
        `;
}
if (s.gameId === 'wheel') {
const today = getTodayKey();
const canSpin = student.lastWheelDate !== today && student.lastActiveDate === today;
const n = WHEEL_SLICES.length;
const r = 120, cx = 128, cy = 128;
const slicesSvg = WHEEL_SLICES.map((sl, i) => {
const a0 = ((i * 360 / n) - 90) * Math.PI / 180;
const a1 = (((i + 1) * 360 / n) - 90) * Math.PI / 180;
const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0);
const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1);
const mid = ((i + 0.5) * 360 / n) - 90;
const tx = cx + (r * 0.62) * Math.cos(mid * Math.PI / 180);
const ty = cy + (r * 0.62) * Math.sin(mid * Math.PI / 180);
return `
            <path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${sl.color}" stroke="#ffffff" stroke-width="2.5"/>
            <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#ffffff" font-size="13" font-weight="900" font-family="Vazirmatn,sans-serif" transform="rotate(${mid + 90} ${tx.toFixed(1)} ${ty.toFixed(1)})">${sl.label}</text>
          `;
}).join('');
return `
          ${backBar}
          <div class="game-stage-card" style="text-align:center;">
            <h3 style="font-size:1.1rem; font-weight:900; margin-bottom:4px;">🎡 چرخ شانس روزانه پله پله</h3>
            <p class="section-sub">${student.lastWheelDate === today ? 'جایزه امروزت را گرفته‌ای — فردا برگرد!' : (student.lastActiveDate === today ? 'چرخ را بچرخان و جایزه‌ات را بگیر!' : 'امروز هنوز تمرین نزدی؛ یک تمرین کوتاه انجام بده تا چرخ باز شود 📚')}</p>
            <div class="wheel-stage">
              <div class="wheel-pointer">🔻</div>
              <div id="luckyWheelRotor" class="wheel-rotor" style="transform:rotate(${s.angle}deg);">
                <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                  ${slicesSvg}
                  <circle cx="128" cy="128" r="22" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                  <text x="128" y="133" text-anchor="middle" font-size="18">🎁</text>
                </svg>
              </div>
            </div>
            ${s.wonLabel ? `<div class="alert-box" style="background:var(--primary-soft); color:var(--primary); justify-content:center; margin-bottom:12px;">🎉 جایزه امروز تو: <strong>${escapeHtml(s.wonLabel)}</strong></div>` : ''}
            <button type="button" id="luckyWheelSpinBtn" class="btn-primary" style="max-width:290px;" ${(!canSpin || s.spinning) ? 'disabled' : ''} onclick="spinDailyLuckyWheel()">${s.spinning ? 'در حال چرخش... 🎡' : (canSpin ? '🎡 بچرخان و جایزه ببر!' : 'قفل تا فردا / تکمیل تمرین امروز')}</button>
          </div>
        `;
}
if (s.finished && s.result) {
const r = s.result;
return `
          ${backBar}
          <div class="game-stage-card" style="text-align:center; padding:26px 16px;">
            <div style="font-size:52px; margin-bottom:6px;">${r.newRecord ? '🏆' : '🎉'}</div>
            <h2 style="font-size:1.22rem; font-weight:900; margin-bottom:6px;">${r.newRecord ? 'رکورد جدید ثبت کردی! 🔥' : 'آفرین! بازی تمام شد'}</h2>
            <div class="grid-3" style="max-width:420px; margin:14px auto;">
              <div class="stat-card"><div class="s-label">${s.gameId === 'memory' ? 'تعداد حرکت' : 'امتیاز'}</div><div class="s-val">${toFaNum(s.gameId === 'memory' ? r.moves : r.score)}</div></div>
              <div class="stat-card"><div class="s-label">سکه جایزه</div><div class="s-val" style="color:var(--gold);">+${toFaNum(r.coins)} 🪙</div></div>
              <div class="stat-card"><div class="s-label">تجربه</div><div class="s-val" style="color:var(--sky);">+${toFaNum(r.xp)} ⭐</div></div>
            </div>
            ${r.capReached ? `<p class="section-sub" style="margin-bottom:10px;">سقف سکه روزانه بازی‌ها (۲۲۰ سکه) امروز پر شد؛ فردا دوباره سکه بگیر!</p>` : ''}
            <div style="display:flex; gap:9px; justify-content:center; flex-wrap:wrap; margin-top:10px;">
              <button class="btn-outline" onclick="openGamesHub()">🎮 لیست بازی‌ها</button>
              <button class="btn-primary" style="width:auto;" onclick="launchMiniGame('${s.gameId}')">🔄 بازی مجدد (۱ 🎟️)</button>
            </div>
          </div>
          ${renderPerGameLeaderboard(s.gameId, student, teacher)}
        `;
}
if (s.gameId === 'climb') {
if (s.revivePrompt) {
const rq = s.revivePrompt;
return `
            ${backBar}
            <div class="game-stage-card">
              <div style="text-align:center; margin-bottom:12px;">
                <span class="badge-tag badge-phase">❤️ فرصت جان اضافه!</span>
                <h3 style="font-size:1rem; font-weight:900; margin-top:6px;">اگر این سوال را درست جواب بدی، دوباره روی پله طلایی برمی‌گردی!</h3>
              </div>
              <div class="q-stem">${renderRichHtml(rq.stem)}</div>
              <div class="mcq-list">
                ${rq.options.map((opt, oi) => `<button type="button" class="mcq-opt" onclick="answerClimbRevive(${oi})"><span class="opt-idx">${toFaNum(oi + 1)}</span><span>${renderRichHtml(opt)}</span></button>`).join('')}
              </div>
              <button type="button" class="btn-outline" style="width:100%; margin-top:12px;" onclick="finishTowerClimb()">پایان و ثبت امتیاز (${toFaNum(s.score)})</button>
            </div>
            ${renderPerGameLeaderboard('climb', student, teacher)}
          `;
}
return `
          ${backBar}
          <div class="game-stage-card">
            <div class="game-hud">
              <span>🪜 امتیاز: <strong id="climbScoreEl">${toFaNum(s.score)}</strong></span>
              <span id="climbZoneEl" style="color:var(--sky);">${s.zoneName || '☀️ آسمان آبی'}</span>
              <span>🪙 <strong id="climbCoinsEl">${toFaNum(s.coinsPicked)}</strong></span>
              <button type="button" class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="finishTowerClimb()">پایان</button>
            </div>
            <div class="climb-canvas-wrap">
              <canvas id="towerClimbCanvas" width="360" height="480"></canvas>
            </div>
            <div class="climb-controls">
              <button type="button" class="climb-ctrl-btn" onpointerdown="climbInputState.right=true" onpointerup="climbInputState.right=false" onpointerleave="climbInputState.right=false">➡️ حرکت به راست</button>
              <button type="button" class="climb-ctrl-btn" onpointerdown="climbInputState.left=true" onpointerup="climbInputState.left=false" onpointerleave="climbInputState.left=false">⬅️ حرکت به چپ</button>
            </div>
            <div class="climb-legend">
              <span>🟩 عادی</span>
              <span>🟦 فنر توربو 🚀</span>
              <span>🟧 متحرک</span>
              <span>🟫 شکننده</span>
              <span>💎 الماس +۴۵</span>
              <span>🛡️ سپر نجات</span>
            </div>
          </div>
          ${renderPerGameLeaderboard('climb', student, teacher)}
        `;
}
if (s.gameId === 'math') {
const timePct = Math.max(0, Math.round((s.timeLeft / (s.maxTime || 45)) * 100));
return `
          ${backBar}
          <div class="game-stage-card">
            <div class="game-hud">
              <span>⏱️ <strong id="miniGameTimerEl">${toFaNum(s.timeLeft)}</strong> ثانیه</span>
              <span>⚡ امتیاز: <strong>${toFaNum(s.score)}</strong></span>
              <span>🔥 کومبو ×<strong>${toFaNum(Math.max(1, s.combo))}</strong></span>
              <span>${'❤️'.repeat(Math.max(0, s.lives))}</span>
            </div>
            <div class="game-time-bar"><div id="miniGameTimeBar" class="game-time-fill ${s.timeLeft <= 10 ? 'low' : ''}" style="width:${timePct}%"></div></div>
            <div class="blitz-meteor">
              <div style="font-size:0.78rem; opacity:0.88; font-weight:800; margin-bottom:6px;">☄️ شهاب‌سنگ ریاضی را سریع بزن!</div>
              <div class="blitz-expr">${s.curQ.expr}</div>
            </div>
            <div class="blitz-opts">
              ${s.curQ.opts.map((val, oi) => `<button type="button" class="blitz-opt-btn" onclick="answerMathBlitz(${oi})">${toFaNum(val)}</button>`).join('')}
            </div>
            ${s.feedback ? `<div style="text-align:center; margin-top:12px; font-size:0.84rem; font-weight:900; color:var(--sky);">${s.feedback}</div>` : ''}
          </div>
          ${renderPerGameLeaderboard('math', student, teacher)}
        `;
}
if (s.gameId === 'words') {
const cr = s.curRound;
const builtStr = (s.builtIndices || []).map(i => cr.letters[i]).join('');
const timePct = Math.max(0, Math.round((s.timeLeft / (s.maxTime || 45)) * 100));
return `
          ${backBar}
          <div class="game-stage-card">
            <div class="game-hud">
              <span>⏱️ <strong id="miniGameTimerEl">${toFaNum(s.timeLeft)}</strong> ثانیه</span>
              <span>🔤 امتیاز: <strong>${toFaNum(s.score)}</strong></span>
              <span>🔥 کومبو: ×${toFaNum(Math.max(1, s.combo))}</span>
            </div>
            <div class="game-time-bar"><div id="miniGameTimeBar" class="game-time-fill ${s.timeLeft <= 10 ? 'low' : ''}" style="width:${timePct}%"></div></div>
            ${cr.kind === 'spell' ? `
              <div style="text-align:center; margin:10px 0 14px;">
                <span class="badge-tag badge-open">✍️ شکار املای صحیح</span>
                <h3 style="font-size:1.06rem; font-weight:900; margin-top:8px;">کدام گزینه املای درست کلمه است؟</h3>
              </div>
              <div class="mcq-list" style="max-width:400px; margin:0 auto;">
                ${cr.opts.map((w, wi) => `<button type="button" class="mcq-opt" style="justify-content:center; font-size:1.06rem;" onclick="answerWordSpell(${wi})">${escapeHtml(w)}</button>`).join('')}
              </div>
            ` : `
              <div style="text-align:center; margin:10px 0;">
                <span class="badge-tag badge-phase">🧩 کلمه‌ساز سریع</span>
                <h3 style="font-size:0.98rem; font-weight:900; margin-top:7px;">راهنما: «${escapeHtml(cr.hint)}»</h3>
                <div style="min-height:44px; margin:10px auto; max-width:300px; border-radius:14px; background:var(--bg-card-inner); border:2px dashed var(--sky); display:grid; place-items:center; font-size:1.25rem; font-weight:900; letter-spacing:0.08em;">${escapeHtml(builtStr || '...')}</div>
                <div class="word-letters-row">
                  ${cr.letters.map((ch, ci) => `<button type="button" class="word-tile" ${s.builtIndices.includes(ci) ? 'disabled' : ''} onclick="pickScrambleLetter(${ci})">${escapeHtml(ch)}</button>`).join('')}
                </div>
                <button type="button" class="mini-btn" onclick="SoundFX.click(); activeStage.builtIndices=[]; renderStudentView();">پاک کردن حروف ↺</button>
              </div>
            `}
            ${s.feedback ? `<div style="text-align:center; margin-top:12px; font-size:0.84rem; font-weight:900; color:var(--sky);">${s.feedback}</div>` : ''}
          </div>
          ${renderPerGameLeaderboard('words', student, teacher)}
        `;
}
if (s.gameId === 'amirza') {
const stages = AMIRZA_STAGES_BY_GRADE[s.gradeKey] || AMIRZA_STAGES_BY_GRADE['ششم'];
const targets = s.stage.targets || [];
const coords = getAmirzaNodeCoords((s.wheelLetters || []).length);
const sel = s.selectedIdxs || [];
const previewWord = sel.map(i => s.wheelLetters[i]).join('');
const progPct = Math.round((s.foundWords.length / Math.max(1, targets.length)) * 100);
const nextStageIdx = (s.stageIdx + 1) % stages.length;
return `
          ${backBar}
          <div class="game-stage-card">
            <div class="game-hud">
              <span>🔮 امتیاز: <strong>${toFaNum(s.score)}</strong></span>
              <span>📖 فارسی پایه ${escapeHtml(s.gradeKey)}</span>
              <span>🌟 اضافه: <strong>${toFaNum(s.bonusFound.length)}</strong></span>
              <button type="button" class="mini-btn" style="background:#fee2e2; color:#b91c1c; border-color:#fca5a5;" onclick="finishAmirzaGame()">ثبت و پایان</button>
            </div>
            <div class="game-time-bar"><div class="game-time-fill" style="width:${progPct}%"></div></div>

            <div class="amirza-stage-strip">
              ${stages.map((stItem, si) => `
                <button type="button" class="amirza-stage-chip ${si === s.stageIdx ? 'active' : (s.completedStages.includes(si) ? 'done' : '')}" onclick="switchAmirzaStage(${si})">
                  ${s.completedStages.includes(si) ? '✓ ' : ''}مرحله ${toFaNum(si + 1)}
                </button>
              `).join('')}
            </div>

            <div class="amirza-board-panel">
              <div class="amirza-lesson-tag">✨ مرحله ${toFaNum(s.stageIdx + 1)}: ${escapeHtml(s.stage.title)} • ${escapeHtml(s.stage.lesson)}</div>
              <div class="amirza-slots-grid">
                ${targets.map((t, ti) => {
const isSolved = s.foundWords.includes(t.w);
const rev = s.revealedHints[ti] || [];
return `
                    <div class="amirza-word-box ${isSolved ? 'solved' : ''}" onclick="${isSolved ? '' : `useAmirzaHint(${ti})`}" title="${isSolved ? 'پیدا شد!' : 'برای گرفتن راهنمایی همین کلمه بزن'}">
                      <div class="amirza-word-letters">
                        ${Array.from(t.w).map((ch, ci) => {
const showCh = isSolved || rev.includes(ci);
return `<span class="amirza-slot-cell ${showCh ? 'revealed' : ''}">${showCh ? escapeHtml(ch) : ''}</span>`;
}).join('')}
                      </div>
                      <div class="amirza-word-hint-mini">${escapeHtml(t.h)}</div>
                    </div>
                  `;
}).join('')}
              </div>
            </div>

            ${s.feedback ? `<div style="text-align:center; margin-bottom:8px; font-size:0.86rem; font-weight:900; color:#7e22ce;">${escapeHtml(s.feedback)}</div>` : ''}

            ${s.stageCleared ? `
              <div style="text-align:center; padding:12px 10px; background:#ecfdf5; border:2.5px solid #4ade80; border-radius:20px; margin-bottom:10px;">
                <div style="font-size:36px; margin-bottom:4px;">🏆✨</div>
                <h3 style="font-size:1.05rem; font-weight:900; color:#15803d; margin-bottom:8px;">مرحله ${toFaNum(s.stageIdx + 1)} با موفقیت کامل شد!</h3>
                <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
                  <button type="button" class="btn-primary" style="width:auto; background:#9333ea; border-bottom-color:#6b21a8;" onclick="switchAmirzaStage(${nextStageIdx})">➡️ مرحله بعدی (رایگان در همین دور!)</button>
                  <button type="button" class="btn-primary" style="width:auto;" onclick="finishAmirzaGame()">🏁 پایان و دریافت جایزه</button>
                </div>
              </div>
            ` : `
              <div class="amirza-preview-row">
                <div id="amirzaPreviewPill" class="amirza-preview-pill ${previewWord ? '' : 'empty'}">${escapeHtml(previewWord || 'حروف را بکش یا لمس کن ✨')}</div>
                <div id="amirzaTapBtns" class="${sel.length ? '' : 'hidden'}" style="display:inline-flex; gap:6px;">
                  <button type="button" class="mini-btn green" onclick="submitAmirzaTapWord()">✅ بررسی</button>
                  <button type="button" class="mini-btn" style="background:#fee2e2; color:#b91c1c;" onclick="clearAmirzaSelection()">⌫ پاک</button>
                </div>
              </div>

              <div id="amirzaWheel" class="amirza-wheel-container">
                <svg id="amirzaWheelSvg" class="amirza-wheel-svg" viewBox="0 0 248 248"></svg>
                <button type="button" class="amirza-wheel-center-btn" onclick="shuffleAmirzaLetters()" title="به‌هم زدن ترتیب حروف">🔀</button>
                ${s.wheelLetters.map((ch, idx) => `
                  <div class="amirza-node ${sel.includes(idx) ? 'selected' : ''}" data-idx="${idx}" style="left:${coords[idx].x.toFixed(1)}px; top:${coords[idx].y.toFixed(1)}px;">${escapeHtml(ch)}</div>
                `).join('')}
              </div>

              <div class="amirza-tools">
                <button type="button" class="mini-btn" style="background:#fef3c7; color:#92400e; border-color:#fcd34d;" onclick="useAmirzaHint()">💡 راهنما (${s.freeHintsLeft > 0 ? `${toFaNum(s.freeHintsLeft)} رایگان` : '۱۵ امتیاز'})</button>
                <button type="button" class="mini-btn" style="background:#f3e8ff; color:#7e22ce; border-color:#d8b4fe;" onclick="shuffleAmirzaLetters()">🔀 چرخش حروف</button>
                ${s.bonusFound.length ? `<span class="badge-tag" style="background:#fef9c3; color:#854d0e; border:1.5px solid #fde047;">🌟 کلمات اضافه: ${s.bonusFound.map(w => escapeHtml(w)).join('، ')}</span>` : ''}
              </div>
            `}
          </div>
          ${renderPerGameLeaderboard('amirza', student, teacher)}
        `;
}
if (s.gameId === 'crossword') {
const list = CROSSWORD_PUZZLES_BY_GRADE[s.gradeKey] || CROSSWORD_PUZZLES_BY_GRADE['ششم'];
const pz = s.puzzle;
const activeWd = pz.words[s.activeWordIdx] || pz.words[0];
const activeCellsSet = new Set(getCwWordCells(activeWd).map(c => c.key));
const solvedWordFlags = pz.words.map((_, wi) => isCwWordSolved(s, wi));
const solvedWordsCnt = solvedWordFlags.filter(Boolean).length;
const progPct = Math.round((solvedWordsCnt / Math.max(1, pz.words.length)) * 100);
const solvedCellSet = new Set();
pz.words.forEach((wd, wi) => {
if (solvedWordFlags[wi]) getCwWordCells(wd).forEach(c => solvedCellSet.add(c.key));
});
const nextPzIdx = (s.puzzleIdx + 1) % list.length;
const cellsHtml = [];
for (let r = 0; r < pz.rows; r++) {
for (let c = 0; c < pz.cols; c++) {
const key = `${r}_${c}`;
const meta = s.cellMap[key];
if (!meta) {
cellsHtml.push(`<div class="cw-cell blocked"></div>`);
} else {
const isCur = s.cursor && s.cursor.r === r && s.cursor.c === c;
const isInWd = activeCellsSet.has(key);
const isSolvedC = solvedCellSet.has(key) || !!s.lockedCells[key];
const isWrongC = !!s.wrongCells[key];
const num = s.startNums[key];
const val = s.entries[key] || '';
cellsHtml.push(`
                <div class="cw-cell ${isInWd ? 'in-word' : ''} ${isSolvedC ? 'solved-cell' : ''} ${isCur ? 'active-cell' : ''} ${isWrongC ? 'wrong-cell' : ''}" onclick="selectCwCell(${r}, ${c})">
                  ${num ? `<span class="cw-cell-num">${toFaNum(num)}</span>` : ''}
                  <span>${escapeHtml(val)}</span>
                </div>
              `);
}
}
}
const acrossWords = pz.words.map((w, i) => ({ ...w, idx: i })).filter(w => w.dir === 'across');
const downWords = pz.words.map((w, i) => ({ ...w, idx: i })).filter(w => w.dir === 'down');
return `
          ${backBar}
          <div class="game-stage-card">
            <div class="game-hud">
              <span>🧩 امتیاز: <strong>${toFaNum(s.score)}</strong></span>
              <span>📖 فارسی ${escapeHtml(s.gradeKey)} (${toFaNum(solvedWordsCnt)}/${toFaNum(pz.words.length)} کلمه)</span>
              <button type="button" class="mini-btn" style="background:#fee2e2; color:#b91c1c; border-color:#fca5a5;" onclick="finishCrosswordGame()">ثبت و پایان</button>
            </div>
            <div class="game-time-bar"><div class="game-time-fill" style="width:${progPct}%"></div></div>

            <div class="amirza-stage-strip">
              ${list.map((pItem, pi) => `
                <button type="button" class="amirza-stage-chip ${pi === s.puzzleIdx ? 'active' : (s.solvedIds.includes(pItem.id) ? 'done' : '')}" onclick="switchCrosswordPuzzle(${pi})">
                  ${s.solvedIds.includes(pItem.id) ? '✓ ' : ''}جدول ${toFaNum(pi + 1)}
                </button>
              `).join('')}
            </div>

            <div style="text-align:center; margin-bottom:8px;">
              <strong style="font-size:0.94rem; color:#4c1d95;">${escapeHtml(pz.title)}</strong>
              <span class="section-sub" style="display:block;">${escapeHtml(pz.subtitle)}</span>
            </div>

            <div class="cw-clue-banner">
              <span class="cw-clue-dir">${activeWd.dir === 'across' ? '↔️ افقی' : '↕️ عمودی'} ${toFaNum(activeWd.num)} (${escapeHtml(activeWd.lesson)})</span>
              <div class="cw-clue-text">${escapeHtml(activeWd.clue)} (${toFaNum(activeWd.word.length)} حرفی)</div>
            </div>

            ${s.feedback ? `<div style="text-align:center; margin-bottom:8px; font-size:0.84rem; font-weight:900; color:#7e22ce;">${escapeHtml(s.feedback)}</div>` : ''}

            <div class="cw-grid-wrap">
              <div class="cw-grid" style="grid-template-columns:repeat(${pz.cols}, auto);">
                ${cellsHtml.join('')}
              </div>
            </div>

            ${s.puzzleCleared ? `
              <div style="text-align:center; padding:14px 10px; background:#ecfdf5; border:2.5px solid #4ade80; border-radius:20px; margin:10px 0;">
                <div style="font-size:38px; margin-bottom:4px;">🏆🎉</div>
                <h3 style="font-size:1.05rem; font-weight:900; color:#15803d; margin-bottom:8px;">آفرین! این جدول کامل حل شد!</h3>
                <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
                  <button type="button" class="btn-primary" style="width:auto; background:#059669; border-bottom-color:#047857;" onclick="switchCrosswordPuzzle(${nextPzIdx})">➡️ جدول بعدی (رایگان!)</button>
                  <button type="button" class="btn-primary" style="width:auto;" onclick="finishCrosswordGame()">🏁 پایان و دریافت جایزه</button>
                </div>
              </div>
            ` : `
              <div class="cw-kbd">
                ${PERSIAN_CW_KEYBOARD.map((row) => `
                  <div class="cw-kbd-row">
                    ${row.map(ch => `<button type="button" class="cw-key" onclick="typeCwLetter('${ch}')">${ch}</button>`).join('')}
                  </div>
                `).join('')}
                <div class="cw-kbd-row" style="margin-top:3px;">
                  <button type="button" class="cw-key key-hint" onclick="useCwHint()">💡 راهنما (${s.freeHintsLeft > 0 ? toFaNum(s.freeHintsLeft) : '۱۵'})</button>
                  <button type="button" class="cw-key" style="flex:1.8; max-width:110px; background:#e0f2fe; border-color:#7dd3fc; border-bottom-color:#0284c7; color:#0369a1; font-size:0.78rem;" onclick="checkCrosswordErrors()">🔍 بررسی جدول</button>
                  <button type="button" class="cw-key key-wide" onclick="backspaceCwLetter()">⌫ پاک کردن</button>
                </div>
              </div>
            `}

            <div class="cw-clues-grid">
              <div class="cw-clues-col">
                <h4>↔️ سرنخ‌های افقی (راست به چپ)</h4>
                ${acrossWords.map(w => `
                  <button type="button" class="cw-clue-item ${s.activeWordIdx === w.idx ? 'active' : ''} ${solvedWordFlags[w.idx] ? 'solved' : ''}" onclick="selectCwWord(${w.idx})">
                    <strong>${toFaNum(w.num)}.</strong>
                    <span>${escapeHtml(w.clue)} <small style="opacity:0.75;">(${escapeHtml(w.lesson)})</small></span>
                  </button>
                `).join('')}
              </div>
              <div class="cw-clues-col">
                <h4>↕️ سرنخ‌های عمودی (بالا به پایین)</h4>
                ${downWords.map(w => `
                  <button type="button" class="cw-clue-item ${s.activeWordIdx === w.idx ? 'active' : ''} ${solvedWordFlags[w.idx] ? 'solved' : ''}" onclick="selectCwWord(${w.idx})">
                    <strong>${toFaNum(w.num)}.</strong>
                    <span>${escapeHtml(w.clue)} <small style="opacity:0.75;">(${escapeHtml(w.lesson)})</small></span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
          ${renderPerGameLeaderboard('crossword', student, teacher)}
        `;
}
if (s.gameId === 'memory') {
const progPct = Math.round((s.matchedPairs / 6) * 100);
return `
          ${backBar}
          <div class="game-stage-card">
            <div class="game-hud">
              <span>🃏 جفت‌های پیداشده: <strong>${toFaNum(s.matchedPairs)} / ۶</strong></span>
              <span>👆 تعداد حرکت: <strong>${toFaNum(s.moves)}</strong></span>
            </div>
            <div class="game-time-bar"><div class="game-time-fill" style="width:${progPct}%"></div></div>
            <p class="section-sub" style="text-align:center; margin-bottom:10px;">هر دو کارتی که از نظر علمی به هم مربوط هستند را پیدا کن!</p>
            <div class="mem-grid">
              ${s.cards.map((c, ci) => {
const isOpen = c.matched || s.flippedIdxs.includes(ci);
return `<button type="button" class="mem-card ${c.matched ? 'matched' : (isOpen ? 'open' : '')}" onclick="flipMemoryCard(${ci})">${isOpen ? escapeHtml(c.text) : '<span class="mem-card-back-ico">🔬</span>'}</button>`;
}).join('')}
            </div>
          </div>
          ${renderPerGameLeaderboard('memory', student, teacher)}
        `;
}
return '';
}
