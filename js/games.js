/* === PELEPELE ACADEMY MODULAR BUNDLE: games.js (v7.2 — All 6 Phases Complete: Badars + Fun & Competition Live) === */
const GAMES_HUB_VERSION = 2;
const GAME_DAILY_COIN_CAP = 220;

window.PeleGames = window.PeleGames || {};

let _gamesHubCategoryFilter = 'all';
const _activeGameIntervals = new Set();
const _activeGameTimeouts = new Set();
const _activeGameRafs = new Set();
const _activeGameCleanups = [];

const GAME_CATEGORIES = [
  {
    id: 'badars',
    title: 'بادرس (بازی با درس)',
    shortTitle: 'بادرس',
    icon: '📚',
    badge: 'بازی با درس • پایه‌های ۴ تا ۶',
    subtitle: 'بازی با درس؛ تمرین مفهومی ریاضی و فارسی منطبق با کتاب درسی به‌صورت تعاملی و جذاب',
    themeCls: 'gh-sec-badars'
  },
  {
    id: 'fun',
    title: 'سرگرمی و رقابت',
    shortTitle: 'سرگرمی و رقابت',
    icon: '🎮',
    badge: 'فکری، کلمه‌محور و دوئل کلاسی',
    subtitle: 'تقویت هوش، دایره واژگان و رقابت دوستانه نوبتی با هم‌کلاسی‌ها',
    themeCls: 'gh-sec-fun'
  }
];

const GAMES_CATALOG = [
  {
    id: 'fraction_scale',
    category: 'badars',
    name: 'ترازوی کسر و اعشار',
    shortName: 'ترازوی کسر',
    icon: '⚖️',
    subjectId: 'math',
    subjectTag: 'ریاضی • پایه‌های ۴ تا ۶',
    badge: '⚖️ ریاضی مفهومی',
    phaseTag: 'آماده بازی • جدید',
    status: 'ready',
    scriptPath: 'js/games/fraction-scale.js',
    desc: 'کسرها، عددهای مخلوط و اعداد اعشاری را روی ترازوی تعاملی هم‌وزن و مقایسه کن و استاد کسرها شو!',
    skills: ['کسرهای مساوی', 'مقایسه کسر و اعشار', 'عدد مخلوط'],
    btnText: '⚖️ شروع ترازو',
    accent: '#0284c7',
    accentLip: '#0369a1',
    unit: 'امتیاز',
    lowerIsBetter: false,
    requiresTicket: true
  },
  {
    id: 'math_workshop',
    category: 'badars',
    name: 'کارگاه تقسیم چکشی و ضرب',
    shortName: 'تقسیم چکشی',
    icon: '🔨',
    subjectId: 'math',
    subjectTag: 'ریاضی • پایه‌های ۴ تا ۶',
    badge: '🔨 کارگاه محاسبات',
    phaseTag: 'آماده بازی • جدید',
    status: 'ready',
    scriptPath: 'js/games/math-workshop.js',
    desc: 'تقسیم چکشی و ضرب چندرقمی را مرحله‌به‌مرحله روی تخته هوشمند حل کن و خطای هر رقم را همان لحظه ببین!',
    skills: ['تقسیم چکشی', 'ضرب چندرقمی', 'باقی‌مانده و تقریب'],
    btnText: '🔨 ورود به کارگاه',
    accent: '#059669',
    accentLip: '#047857',
    unit: 'امتیاز',
    lowerIsBetter: false,
    requiresTicket: true
  },
  {
    id: 'farsi_game',
    category: 'badars',
    name: 'واژه‌ساز و املای فارسی',
    shortName: 'واژه‌ساز فارسی',
    icon: '✍️',
    subjectId: 'farsi',
    subjectTag: 'فارسی • پایه‌های ۴ تا ۶',
    badge: '✍️ استاد فارسی',
    phaseTag: 'آماده بازی • جدید',
    status: 'ready',
    scriptPath: 'js/games/farsi-game.js',
    desc: 'واژه‌آموزی، شکار املای صحیح، هم‌معنی و متضاد و جمله‌سازی دقیقاً بر اساس کتاب فارسی پایه‌ی خودت!',
    skills: ['املای صحیح', 'هم‌معنی و متضاد', 'جمله‌سازی درسی'],
    btnText: '✍️ شروع چالش فارسی',
    accent: '#db2777',
    accentLip: '#9d174d',
    unit: 'امتیاز',
    lowerIsBetter: false,
    requiresTicket: true
  },
  {
    id: 'amirza',
    category: 'fun',
    name: 'آمیرزای پله‌پله',
    shortName: 'آمیرزا',
    icon: '🔮',
    subjectId: 'farsi',
    subjectTag: 'فکری • کلمه‌سازی',
    badge: '🔮 نسخه جدید',
    phaseTag: 'آماده بازی • نسخه جدید',
    status: 'ready',
    scriptPath: 'js/games/amirza.js',
    desc: 'بازطراحی کامل با گرافیک فانتزی تمیز، چرخ حروف فوق‌العاده روان در موبایل و دسکتاپ و مراحل استاندارد!',
    skills: ['چرخ حروف روان', 'مراحل استاندارد', 'کلمات جایزه'],
    btnText: '🔮 شروع آمیرزا',
    accent: '#7c3aed',
    accentLip: '#5b21b6',
    unit: 'امتیاز',
    lowerIsBetter: false,
    requiresTicket: true
  },
  {
    id: 'crossword',
    category: 'fun',
    name: 'جدول کلمات متقاطع',
    shortName: 'جدول کلمات',
    icon: '🧩',
    subjectId: 'farsi',
    subjectTag: 'فکری • جدول فارسی',
    badge: '🧩 نسخه جدید',
    phaseTag: 'آماده بازی • نسخه جدید',
    status: 'ready',
    scriptPath: 'js/games/crossword.js',
    desc: 'جدول کلمات دسته‌بندی‌شده با کیبورد فارسی روان، حرکت هوشمند بین خانه‌ها و سرنخ‌های دقیق و جذاب!',
    skills: ['کیبورد فارسی روان', 'حرکت هوشمند', 'مراحل موضوعی'],
    btnText: '🧩 حل جدول',
    accent: '#ea580c',
    accentLip: '#c2410c',
    unit: 'امتیاز',
    lowerIsBetter: false,
    requiresTicket: true
  },
  {
    id: 'brain_duel',
    category: 'fun',
    name: 'دوئل مغزها',
    shortName: 'دوئل مغزها',
    icon: '⚔️',
    subjectId: null,
    subjectTag: 'رقابت نوبتی کلاسی',
    badge: '⚔️ نبرد هم‌کلاسی‌ها',
    phaseTag: 'آماده رقابت • آنلاین نوبتی',
    status: 'ready',
    scriptPath: 'js/games/brain-duel.js',
    desc: 'دوئل نوبتی با هم‌کلاسی‌ها! اول نفر اول سوالات را جواب می‌دهد، سپس نفر دوم همان سوالات یکسان را پاسخ می‌دهد تا برنده مشخص شود!',
    skills: ['رقابت نوبتی', 'سوالات یکسان', 'رتبه‌بندی دوئل'],
    btnText: '⚔️ ورود به میدان',
    accent: '#dc2626',
    accentLip: '#991b1b',
    unit: 'برد',
    lowerIsBetter: false,
    requiresTicket: false
  }
];

function getGameMetaById(gameId) {
  return GAMES_CATALOG.find(g => g.id === gameId) || null;
}

function getGameCoverSvg(gameId) {
  if (gameId === 'fraction_scale') {
    return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gh_fs" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c4a6e"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient>
      </defs>
      <rect width="360" height="160" fill="url(#gh_fs)"/>
      <circle cx="56" cy="34" r="42" fill="rgba(255,255,255,0.10)"/><circle cx="312" cy="130" r="52" fill="rgba(253,224,71,0.14)"/>
      <rect x="174" y="54" width="12" height="72" rx="6" fill="#fde047" stroke="#92400e" stroke-width="2.2"/>
      <rect x="142" y="122" width="76" height="14" rx="7" fill="#f59e0b" stroke="#92400e" stroke-width="2.2"/>
      <g transform="rotate(-6 180 58)">
        <rect x="82" y="53" width="196" height="10" rx="5" fill="#fef08a" stroke="#92400e" stroke-width="2"/>
        <line x1="104" y1="63" x2="90" y2="96" stroke="#fde68a" stroke-width="2.5"/>
        <line x1="104" y1="63" x2="118" y2="96" stroke="#fde68a" stroke-width="2.5"/>
        <path d="M74 96 Q104 114 134 96 Z" fill="#facc15" stroke="#92400e" stroke-width="2"/>
        <rect x="84" y="68" width="40" height="28" rx="8" fill="#ffffff" stroke="#0369a1" stroke-width="2.2"/>
        <text x="104" y="80" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="900" font-family="Vazirmatn,sans-serif">۱</text>
        <line x1="94" y1="83" x2="114" y2="83" stroke="#0369a1" stroke-width="2"/>
        <text x="104" y="94" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="900" font-family="Vazirmatn,sans-serif">۲</text>
        <line x1="256" y1="63" x2="242" y2="96" stroke="#fde68a" stroke-width="2.5"/>
        <line x1="256" y1="63" x2="270" y2="96" stroke="#fde68a" stroke-width="2.5"/>
        <path d="M226 96 Q256 114 286 96 Z" fill="#facc15" stroke="#92400e" stroke-width="2"/>
        <rect x="234" y="70" width="44" height="26" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
        <text x="256" y="88" text-anchor="middle" fill="#047857" font-size="14" font-weight="900" font-family="Vazirmatn,sans-serif">۰/۵</text>
      </g>
      <circle cx="180" cy="58" r="9" fill="#ffffff" stroke="#92400e" stroke-width="2.5"/>
      <path d="M46 98 L49 90 L52 98 L60 101 L52 104 L49 112 L46 104 L38 101 Z" fill="#fef08a"/>
      <path d="M312 42 L314 36 L316 42 L322 44 L316 46 L314 52 L312 46 L306 44 Z" fill="#ffffff"/>
    </svg>`);
  }
  if (gameId === 'math_workshop') {
    return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gh_mw" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#10b981"/></linearGradient>
      </defs>
      <rect width="360" height="160" fill="url(#gh_mw)"/>
      <rect x="36" y="20" width="288" height="118" rx="18" fill="#0f172a" fill-opacity="0.34" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
      <path d="M184 36 L184 114 M184 72 L276 72" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
      <text x="142" y="64" text-anchor="middle" fill="#ffffff" font-size="24" font-weight="900" font-family="Vazirmatn,sans-serif">۴۸۶</text>
      <text x="226" y="62" text-anchor="middle" fill="#a7f3d0" font-size="22" font-weight="900" font-family="Vazirmatn,sans-serif">۱۲</text>
      <text x="226" y="102" text-anchor="middle" fill="#fde047" font-size="24" font-weight="900" font-family="Vazirmatn,sans-serif">۴۰</text>
      <rect x="108" y="76" width="60" height="24" rx="7" fill="rgba(52,211,153,0.24)" stroke="#6ee7b7" stroke-width="1.8"/>
      <text x="138" y="93" text-anchor="middle" fill="#ecfdf5" font-size="14" font-weight="900" font-family="Vazirmatn,sans-serif">− ۴۸</text>
      <g transform="translate(66,54)">
        <circle cx="0" cy="0" r="18" fill="#f59e0b" stroke="#fef08a" stroke-width="2.5"/>
        <text x="0" y="7" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="900">×</text>
      </g>
      <circle cx="298" cy="40" r="4" fill="#fef08a"/><circle cx="72" cy="112" r="3.2" fill="#a7f3d0"/>
    </svg>`);
  }
  if (gameId === 'farsi_game') {
    return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gh_fa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#831843"/><stop offset="52%" stop-color="#db2777"/><stop offset="100%" stop-color="#f97316"/></linearGradient>
      </defs>
      <rect width="360" height="160" fill="url(#gh_fa)"/>
      <circle cx="54" cy="36" r="40" fill="rgba(255,255,255,0.12)"/><circle cx="316" cy="126" r="48" fill="rgba(254,240,138,0.14)"/>
      <g transform="translate(64,40) rotate(-8)">
        <rect width="48" height="48" rx="13" fill="#ffffff" stroke="#fde047" stroke-width="3"/>
        <text x="24" y="33" text-anchor="middle" fill="#be185d" font-size="24" font-weight="900" font-family="Vazirmatn,sans-serif">ف</text>
      </g>
      <g transform="translate(124,28) rotate(4)">
        <rect width="50" height="50" rx="13" fill="#fef08a" stroke="#ffffff" stroke-width="3"/>
        <text x="25" y="34" text-anchor="middle" fill="#7c2d12" font-size="25" font-weight="900" font-family="Vazirmatn,sans-serif">ا</text>
      </g>
      <g transform="translate(188,38) rotate(-5)">
        <rect width="48" height="48" rx="13" fill="#ffffff" stroke="#38bdf8" stroke-width="3"/>
        <text x="24" y="33" text-anchor="middle" fill="#4c1d95" font-size="24" font-weight="900" font-family="Vazirmatn,sans-serif">ر</text>
      </g>
      <g transform="translate(248,30) rotate(9)">
        <rect width="48" height="48" rx="13" fill="#dcfce7" stroke="#ffffff" stroke-width="3"/>
        <text x="24" y="32" text-anchor="middle" fill="#15803d" font-size="23" font-weight="900" font-family="Vazirmatn,sans-serif">✓</text>
      </g>
      <rect x="92" y="102" width="176" height="22" rx="11" fill="rgba(15,23,42,0.34)" stroke="rgba(255,255,255,0.35)" stroke-width="1.6"/>
      <text x="180" y="117" text-anchor="middle" fill="#fef08a" font-size="11.5" font-weight="900" font-family="Vazirmatn,sans-serif">املا • هم‌معنی • متضاد • واژه‌آموزی</text>
    </svg>`);
  }
  if (gameId === 'amirza') {
    return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gh_am" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b0764"/><stop offset="52%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#ec4899"/></linearGradient>
      </defs>
      <rect width="360" height="160" fill="url(#gh_am)"/>
      <circle cx="52" cy="34" r="36" fill="rgba(253,224,71,0.16)"/><circle cx="318" cy="128" r="46" fill="rgba(255,255,255,0.12)"/>
      <circle cx="248" cy="82" r="54" fill="#fef3c7" stroke="#f59e0b" stroke-width="5"/>
      <polyline points="248,46 279,68 248,118 217,68" fill="none" stroke="#ec4899" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="248" cy="46" r="15" fill="#ec4899" stroke="#ffffff" stroke-width="2.5"/><text x="248" y="52" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">م</text>
      <circle cx="279" cy="68" r="15" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/><text x="279" y="74" text-anchor="middle" fill="#4c1d95" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">ع</text>
      <circle cx="248" cy="118" r="15" fill="#ec4899" stroke="#ffffff" stroke-width="2.5"/><text x="248" y="124" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">ر</text>
      <circle cx="217" cy="68" r="15" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/><text x="217" y="74" text-anchor="middle" fill="#4c1d95" font-size="15" font-weight="900" font-family="Vazirmatn,sans-serif">ف</text>
      <circle cx="217" cy="100" r="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2.2"/><text x="217" y="106" text-anchor="middle" fill="#4c1d95" font-size="14" font-weight="900" font-family="Vazirmatn,sans-serif">ت</text>
      <g transform="translate(30,44)">
        <rect x="0" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="14" y="21" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="Vazirmatn,sans-serif">ت</text>
        <rect x="32" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="46" y="21" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="Vazirmatn,sans-serif">ف</text>
        <rect x="64" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="78" y="21" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="Vazirmatn,sans-serif">ر</text>
        <rect x="96" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="110" y="21" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="Vazirmatn,sans-serif">ع</text>
        <rect x="128" y="0" width="28" height="30" rx="7" fill="#22c55e" stroke="#fff" stroke-width="2"/><text x="142" y="21" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="Vazirmatn,sans-serif">م</text>
      </g>
      <path d="M56 106 L59 97 L62 106 L71 109 L62 112 L59 121 L56 112 L47 109 Z" fill="#fef08a"/>
    </svg>`);
  }
  if (gameId === 'crossword') {
    return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gh_cw" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9a3412"/><stop offset="52%" stop-color="#ea580c"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
      </defs>
      <rect width="360" height="160" fill="url(#gh_cw)"/>
      <circle cx="315" cy="36" r="36" fill="rgba(254,240,138,0.20)"/>
      <g transform="translate(86,18)">
        <rect x="96" y="0" width="32" height="32" rx="7" fill="#fef08a" stroke="#92400e" stroke-width="2.4"/><text x="112" y="22" text-anchor="middle" fill="#78350f" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">د</text>
        <rect x="96" y="36" width="32" height="32" rx="7" fill="#ffffff" stroke="#7c2d12" stroke-width="2.4"/><text x="112" y="58" text-anchor="middle" fill="#431407" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ا</text>
        <rect x="96" y="72" width="32" height="32" rx="7" fill="#fef08a" stroke="#92400e" stroke-width="2.4"/><text x="112" y="94" text-anchor="middle" fill="#78350f" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ن</text>
        <rect x="96" y="108" width="32" height="32" rx="7" fill="#ffffff" stroke="#7c2d12" stroke-width="2.4"/><text x="112" y="130" text-anchor="middle" fill="#431407" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ش</text>
        <rect x="132" y="36" width="32" height="32" rx="7" fill="#ffffff" stroke="#7c2d12" stroke-width="2.4"/><text x="148" y="58" text-anchor="middle" fill="#431407" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ی</text>
        <rect x="60" y="36" width="32" height="32" rx="7" fill="#7c3aed" stroke="#ffffff" stroke-width="2.4"/><text x="76" y="58" text-anchor="middle" fill="#ffffff" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">ر</text>
        <rect x="24" y="36" width="32" height="32" rx="7" fill="#ffffff" stroke="#7c2d12" stroke-width="2.4"/><text x="40" y="58" text-anchor="middle" fill="#431407" font-size="17" font-weight="900" font-family="Vazirmatn,sans-serif">؟</text>
      </g>
      <path d="M52 44 L55 36 L58 44 L66 47 L58 50 L55 58 L52 50 L44 47 Z" fill="#fef08a"/>
    </svg>`);
  }
  return uniquifySvg(`<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gh_bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="48%" stop-color="#991b1b"/><stop offset="100%" stop-color="#dc2626"/></linearGradient>
    </defs>
    <rect width="360" height="160" fill="url(#gh_bd)"/>
    <polygon points="0,0 194,0 154,160 0,160" fill="#1d4ed8" fill-opacity="0.52"/>
    <polyline points="196,0 164,74 188,78 156,160 202,68 178,64 210,0" fill="#fde047" stroke="#ffffff" stroke-width="1.8"/>
    <g transform="translate(88,78)">
      <circle cx="0" cy="0" r="32" fill="#0ea5e9" stroke="#ffffff" stroke-width="3.5"/>
      <text x="0" y="9" text-anchor="middle" fill="#ffffff" font-size="24" font-weight="900">🧠</text>
    </g>
    <g transform="translate(272,78)">
      <circle cx="0" cy="0" r="32" fill="#ef4444" stroke="#ffffff" stroke-width="3.5"/>
      <text x="0" y="9" text-anchor="middle" fill="#ffffff" font-size="24" font-weight="900">⚡</text>
    </g>
    <circle cx="180" cy="78" r="24" fill="#0f172a" stroke="#fde047" stroke-width="3.5"/>
    <text x="180" y="85" text-anchor="middle" fill="#fde047" font-size="16" font-weight="900" font-family="system-ui,sans-serif">VS</text>
  </svg>`);
}

function stopActiveGameLoops() {
  _activeGameRafs.forEach(id => { try { cancelAnimationFrame(id); } catch (e) {} });
  _activeGameRafs.clear();
  _activeGameIntervals.forEach(id => { try { clearInterval(id); } catch (e) {} });
  _activeGameIntervals.clear();
  _activeGameTimeouts.forEach(id => { try { clearTimeout(id); } catch (e) {} });
  _activeGameTimeouts.clear();
  while (_activeGameCleanups.length) {
    const fn = _activeGameCleanups.pop();
    try { if (typeof fn === 'function') fn(); } catch (e) {}
  }
  if (activeStage && activeStage.gameId) {
    const mod = window.PeleGames[activeStage.gameId];
    if (mod && typeof mod.cleanup === 'function') {
      try { mod.cleanup(); } catch (e) {}
    }
  }
}

function mountActiveGameStage() {
  if (!activeStage || activeStage.mode !== 'game_play') return;
  if (activeStage.lobby || activeStage.loading || activeStage.loadError || activeStage.finished) return;
  const mod = window.PeleGames[activeStage.gameId];
  if (mod && typeof mod.mount === 'function') {
    try { mod.mount(PeleGameSDK.getContext()); } catch (e) {}
  }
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

function getGameClassLeaderboard(gameId, teacher) {
  const meta = getGameMetaById(gameId);
  if (!meta || !teacher) return [];
  const classmates = (DB.students || []).filter(s => s.classId === teacher.id);
  const rows = classmates.map(st => {
    const val = Number((st.gameRecords && st.gameRecords[gameId]) || 0);
    return { student: st, val };
  }).filter(r => r.val > 0);
  rows.sort((a, b) => meta.lowerIsBetter ? (a.val - b.val) : (b.val - a.val));
  return rows;
}

function getStudentTotalGameScore(student) {
  if (!student || !student.gameRecords) return 0;
  return GAMES_CATALOG.reduce((sum, g) => sum + Math.max(0, Number(student.gameRecords[g.id] || 0)), 0);
}

function renderPerGameLeaderboard(gameId, student, teacher) {
  const meta = getGameMetaById(gameId);
  if (!meta || !teacher) return '';
  const rows = getGameClassLeaderboard(gameId, teacher);
  const myPos = rows.findIndex(r => r.student.id === student.id);
  const myRec = (student.gameRecords && student.gameRecords[gameId]) || 0;
  return `
    <div class="gh-lb-card">
      <div class="card-header" style="margin-bottom:10px;">
        <div>
          <div class="card-title" style="font-size:0.96rem;">🏆 جدول قهرمانان «${escapeHtml(meta.name)}»</div>
          <div class="section-sub">برترین رکوردهای کلاس ${escapeHtml(teacher.className)} ${meta.lowerIsBetter ? '(عدد کمتر = بهتر)' : `(بر اساس بیشترین ${meta.unit})`}</div>
        </div>
        <span class="badge-tag badge-open">${myPos !== -1 ? `رتبه تو: ${toFaNum(myPos + 1)}` : (myRec ? `رکورد تو: ${toFaNum(myRec)}` : 'هنوز رکورد نزدی')}</span>
      </div>
      ${rows.length ? rows.slice(0, 10).map((r, idx) => {
        const st = r.student;
        const pos = idx + 1;
        const rankCls = pos === 1 ? 'r1' : (pos === 2 ? 'r2' : (pos === 3 ? 'r3' : ''));
        const medal = pos === 1 ? '🥇' : (pos === 2 ? '🥈' : (pos === 3 ? '🥉' : toFaNum(pos)));
        return `
          <div class="gh-lb-row ${st.id === student.id ? 'me' : ''}" onclick="openProfileModal('${st.id}')">
            <div class="gh-lb-row-left">
              <div class="gh-lb-rank ${rankCls}">${medal}</div>
              ${renderAvatar(st.avatarConfig, 'gh-lb-av')}
              <div style="min-width:0;">
                <div style="font-size:0.86rem; font-weight:900; line-height:1.35;">
                  <span class="${getFontClass(st.nameStyle)}">${escapeHtml(st.name)}</span>
                  ${st.id === student.id ? '<span class="badge-tag badge-open" style="margin-right:4px; font-size:0.66rem;">شما</span>' : ''}
                </div>
              </div>
            </div>
            <span class="gh-lb-score">${toFaNum(r.val)} ${meta.unit}</span>
          </div>
        `;
      }).join('') : `
        <div class="gh-lb-empty">
          <div style="font-size:28px; margin-bottom:4px;">🏅</div>
          <div>${meta.status === 'ready' ? 'هنوز هیچ‌کس در کلاس این بازی را انجام نداده! اولین قهرمان باش!' : 'به‌محض فعال شدن این بازی، رکوردهای کلاس اینجا ثبت می‌شوند!'}</div>
        </div>
      `}
    </div>
  `;
}

function awardGameReward(st, subjectId, rawCoins, rawXp, gameKey, scoreVal, lowerIsBetter = false, extra = {}) {
  ensureStudentGameFields(st);
  const capLeft = Math.max(0, GAME_DAILY_COIN_CAP - (st.gameDailyCoins.earned || 0));
  const coinsToGive = Math.min(capLeft, Math.max(0, Math.round(rawCoins || 0)));
  st.gameDailyCoins.earned = (st.gameDailyCoins.earned || 0) + coinsToGive;
  const rew = awardStudentRewards(st, subjectId || null, coinsToGive, Math.max(0, Math.round(rawXp || 0)));
  let newRecord = false;
  if (gameKey && typeof scoreVal === 'number' && scoreVal > 0) {
    const prev = Number(st.gameRecords[gameKey] || 0);
    if (lowerIsBetter ? (prev === 0 || scoreVal < prev) : (scoreVal > prev)) {
      st.gameRecords[gameKey] = scoreVal;
      newRecord = true;
    }
  }
  if (!st.gameStats || typeof st.gameStats !== 'object') {
    st.gameStats = { played: 0, wins: 0, totalGameScore: 0 };
  }
  st.gameStats.played = (st.gameStats.played || 0) + 1;
  if (extra.isWin) st.gameStats.wins = (st.gameStats.wins || 0) + 1;
  st.gameStats.totalGameScore = getStudentTotalGameScore(st);
  if (extra.progressUpdate && gameKey) {
    if (!st.gameProgress || typeof st.gameProgress !== 'object') st.gameProgress = {};
    st.gameProgress[gameKey] = { ...(st.gameProgress[gameKey] || {}), ...extra.progressUpdate };
  }
  DataService.save(DB);
  return { ...rew, newRecord, capReached: capLeft === 0 && (rawCoins || 0) > 0 };
}

const PeleGameSDK = {
  version: GAMES_HUB_VERSION,
  register(gameId, moduleImpl) {
    if (!gameId || !moduleImpl) return;
    window.PeleGames[gameId] = moduleImpl;
  },
  getCatalog() {
    return GAMES_CATALOG;
  },
  getMeta(gameId) {
    return getGameMetaById(gameId);
  },
  getContext() {
    const student = getCurrentStudent();
    const teacher = getCurrentTeacher();
    return {
      student,
      teacher,
      gradeKey: getGradeKey(teacher?.grade || 'ششم'),
      isGuest: typeof isGuestMode === 'function' ? isGuestMode() : false,
      stage: activeStage,
      state: activeStage ? (activeStage.state || (activeStage.state = {})) : {}
    };
  },
  setInterval(fn, ms) {
    const id = setInterval(fn, ms);
    _activeGameIntervals.add(id);
    return id;
  },
  setTimeout(fn, ms) {
    const id = setTimeout(() => {
      _activeGameTimeouts.delete(id);
      fn();
    }, ms);
    _activeGameTimeouts.add(id);
    return id;
  },
  requestRaf(fn) {
    const id = requestAnimationFrame((ts) => {
      _activeGameRafs.delete(id);
      fn(ts);
    });
    _activeGameRafs.add(id);
    return id;
  },
  onCleanup(fn) {
    if (typeof fn === 'function') _activeGameCleanups.push(fn);
  },
  playSfx(kind = 'click') {
    if (typeof SoundFX === 'undefined') return;
    if (kind === 'correct' || kind === 'unlock') { SoundFX.unlock(); return; }
    if (kind === 'wrong' || kind === 'error') { SoundFX.error(); return; }
    if (kind === 'win' || kind === 'buy') { SoundFX.buy(); return; }
    if (kind === 'whoosh') { SoundFX.whoosh(); return; }
    SoundFX.click();
  },
  award(opts = {}) {
    const st = getCurrentStudent();
    if (!st) return { finalCoins: 0, finalXp: 0, newRecord: false, capReached: false };
    const meta = getGameMetaById(opts.gameId);
    return awardGameReward(
      st,
      opts.subjectId !== undefined ? opts.subjectId : (meta ? meta.subjectId : null),
      opts.coins || 0,
      opts.xp || 0,
      opts.gameId,
      opts.score || 0,
      opts.lowerIsBetter !== undefined ? opts.lowerIsBetter : !!(meta && meta.lowerIsBetter),
      { isWin: !!opts.isWin, progressUpdate: opts.progressUpdate || null }
    );
  },
  finish(resultObj = {}) {
    if (!activeStage || activeStage.mode !== 'game_play') return;
    stopActiveGameLoops();
    activeStage.finished = true;
    activeStage.result = resultObj;
    this.playSfx('win');
    this.rerender();
  },
  rerender() {
    if (typeof renderStudentView === 'function') renderStudentView();
  },
  exitToHub() {
    openGamesHub();
  },
  renderLeaderboard(gameId) {
    return renderPerGameLeaderboard(gameId, getCurrentStudent(), getCurrentTeacher());
  },
  renderFinishCard(result, meta) {
    const r = result || {};
    const unit = (meta && meta.unit) || 'امتیاز';
    const replayLabel = meta && meta.requiresTicket === false ? '🔄 بازی مجدد' : '🔄 بازی مجدد (۱ 🎟️)';
    return `
      <div class="gh-stage-card" style="text-align:center; padding:28px 16px;">
        <div style="font-size:54px; margin-bottom:8px;">${r.newRecord ? '🏆' : '🎉'}</div>
        <h2 style="font-size:1.22rem; font-weight:900; margin-bottom:6px;">${escapeHtml(r.headline || (r.newRecord ? 'رکورد جدید ثبت کردی! 🔥' : 'آفرین! بازی تمام شد'))}</h2>
        ${r.subline ? `<p class="section-sub" style="margin-bottom:12px;">${escapeHtml(r.subline)}</p>` : ''}
        <div class="grid-3" style="max-width:440px; margin:14px auto;">
          <div class="stat-card"><div class="s-label">${escapeHtml(r.metricLabel || unit)}</div><div class="s-val">${toFaNum(r.score || 0)}</div></div>
          <div class="stat-card"><div class="s-label">سکه جایزه</div><div class="s-val" style="color:var(--gold);">+${toFaNum(r.coins || 0)} 🪙</div></div>
          <div class="stat-card"><div class="s-label">تجربه</div><div class="s-val" style="color:var(--sky);">+${toFaNum(r.xp || 0)} ⭐</div></div>
        </div>
        ${r.capReached ? `<p class="section-sub" style="margin-bottom:10px;">سقف سکه روزانه بازی‌ها (${toFaNum(GAME_DAILY_COIN_CAP)} سکه) امروز پر شد؛ فردا دوباره سکه بگیر!</p>` : ''}
        <div style="display:flex; gap:9px; justify-content:center; flex-wrap:wrap; margin-top:12px;">
          <button type="button" class="btn-outline" onclick="openGamesHub()">🎮 بازگشت به سالن بازی‌ها</button>
          <button type="button" class="btn-primary" style="width:auto;" onclick="launchMiniGame('${meta ? meta.id : ''}')">${replayLabel}</button>
        </div>
      </div>
    `;
  }
};

function setGamesHubFilter(catId) {
  SoundFX.click();
  _gamesHubCategoryFilter = catId;
  renderStudentView({ preserveScroll: true });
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

function openGameLobby(gameId) {
  const st = getCurrentStudent();
  const teacher = getCurrentTeacher();
  const meta = getGameMetaById(gameId);
  if (!st || !teacher || !meta) return;
  ensureStudentGameFields(st);
  const access = checkGamesAccess(st, teacher);
  if (!access.ok) { SoundFX.error(); showToast(access.reason); return; }
  stopActiveGameLoops();
  SoundFX.whoosh();
  activeStage = { mode: 'game_play', gameId, lobby: true, loading: false, loadError: '' };
  renderStudentView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function launchMiniGame(gameId) {
  const meta = getGameMetaById(gameId);
  const st = getCurrentStudent();
  const teacher = getCurrentTeacher();
  if (!meta || !st || !teacher) return;
  ensureStudentGameFields(st);
  const access = checkGamesAccess(st, teacher);
  if (!access.ok) { SoundFX.error(); showToast(access.reason); return; }

  if (meta.status !== 'ready') {
    SoundFX.click();
    showToast(`🛠️ بازی «${meta.name}» در حال ساخت است (${meta.phaseTag})!`);
    openGameLobby(gameId);
    return;
  }

  if (!consumeGuestAction(`شروع بازی ${meta.name}`)) return;

  if (meta.requiresTicket !== false && (st.gameTickets || 0) <= 0) {
    SoundFX.error();
    showToast('🎟️ بلیت بازی نداری! یک تمرین یا مرور درس‌نامه انجام بده تا +۱ بلیت بگیری.');
    return;
  }

  stopActiveGameLoops();

  if (!window.PeleGames[gameId]) {
    activeStage = { mode: 'game_play', gameId, lobby: false, loading: true, loadError: '' };
    renderStudentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const ok = await ModuleLoader.ensure(meta.scriptPath);
    if (!activeStage || activeStage.mode !== 'game_play' || activeStage.gameId !== gameId) return;

    if (!ok || !window.PeleGames[gameId]) {
      SoundFX.error();
      activeStage.loading = false;
      activeStage.loadError = `بارگذاری فایل بازی «${meta.name}» ناموفق بود. اتصال اینترنت را بررسی کن و دوباره تلاش کن.`;
      renderStudentView();
      return;
    }
  }

  if (meta.requiresTicket !== false) {
    st.gameTickets = Math.max(0, (st.gameTickets || 0) - 1);
    DataService.save(DB);
  }

  SoundFX.unlock();
  activeStage = {
    mode: 'game_play',
    gameId,
    lobby: false,
    loading: false,
    loadError: '',
    finished: false,
    result: null,
    state: {}
  };

  const mod = window.PeleGames[gameId];
  if (mod && typeof mod.init === 'function') {
    try { mod.init(PeleGameSDK.getContext()); } catch (e) {
      activeStage.loadError = 'خطا در راه‌اندازی اولیه بازی. لطفاً دوباره تلاش کن.';
    }
  }
  renderStudentView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderGameHubCard(g, student, teacher) {
  const recs = student.gameRecords || {};
  const myRec = Number(recs[g.id] || 0);
  const lb = getGameClassLeaderboard(g.id, teacher);
  const champ = lb.length ? lb[0] : null;
  const isReady = g.status === 'ready';
  const catCls = g.category === 'badars' ? 'is-badars' : 'is-fun';
  const btnStyle = isReady ? `background:${g.accent}; border-bottom-color:${g.accentLip};` : '';

  return `
    <article class="gh-card ${catCls} ${isReady ? 'is-ready' : 'is-soon'}">
      <div class="gh-card-cover" onclick="openGameLobby('${g.id}')" title="مشاهده جزئیات و جدول قهرمانان">
        ${getGameCoverSvg(g.id)}
        <div class="gh-card-overlay">
          <div class="gh-card-top-row">
            <span class="gh-pill-dark">${g.badge}</span>
            <span class="gh-status-pill ${isReady ? 'ready' : 'soon'}">${isReady ? '🟢 آماده بازی' : `🛠️ ${g.phaseTag}`}</span>
          </div>
          <div class="gh-card-title-row">
            <h4 class="gh-card-title">${escapeHtml(g.name)}</h4>
            <span class="gh-card-subtag">${escapeHtml(g.subjectTag)}</span>
          </div>
        </div>
      </div>

      <div class="gh-card-body">
        <p class="gh-card-desc">${escapeHtml(g.desc)}</p>

        <div class="gh-skill-chips">
          ${(g.skills || []).map(sk => `<span class="gh-skill-chip">${escapeHtml(sk)}</span>`).join('')}
        </div>

        <div class="gh-meta-strip">
          <span>👑 قهرمان کلاس: <strong>${champ ? `${escapeHtml(champ.student.name.split(' ')[0])} (${toFaNum(champ.val)})` : 'هنوز ثبت نشده'}</strong></span>
          <span class="gh-my-rec">${myRec ? `رکورد تو: ${toFaNum(myRec)}` : 'بدون رکورد'}</span>
        </div>

        <div class="gh-card-actions">
          ${isReady ? `
            <button type="button" class="btn-primary gh-play-btn" style="${btnStyle}" onclick="launchMiniGame('${g.id}')">
              ${g.btnText}${g.requiresTicket !== false ? ' (۱ 🎟️)' : ''}
            </button>
          ` : `
            <button type="button" class="gh-soon-btn" onclick="openGameLobby('${g.id}')">
              ✨ پیش‌نمایش (${escapeHtml(g.phaseTag)})
            </button>
          `}
          <button type="button" class="btn-outline gh-lb-btn" onclick="openGameLobby('${g.id}')" title="جدول امتیازات بازی">🏆</button>
        </div>
      </div>
    </article>
  `;
}

function renderGamesHub(student, teacher) {
  ensureStudentGameFields(student);
  const access = checkGamesAccess(student, teacher);

  if (!access.ok) {
    return `
      <div class="stage-topbar">
        <button type="button" class="btn-outline" onclick="exitActiveStage()">→ بازگشت به خانه</button>
        <span class="badge-tag badge-lock">🔒 زنگ تفریح قفل است</span>
      </div>
      <div class="card gh-lock-card">
        <div style="font-size:52px; margin-bottom:10px;">🔒</div>
        <h3 style="font-size:1.1rem; font-weight:900; margin-bottom:8px;">بخش بازی و سرگرمی فعلاً قفل است</h3>
        <p class="section-sub" style="max-width:420px; margin:0 auto 16px; line-height:1.8;">${escapeHtml(access.reason)}</p>
        <button type="button" class="btn-primary" style="max-width:260px;" onclick="exitActiveStage()">🏠 رفتن به صفحه خانه</button>
      </div>
    `;
  }

  const readyCount = GAMES_CATALOG.filter(g => g.status === 'ready').length;
  const totalGameScore = getStudentTotalGameScore(student);
  const badarsCount = GAMES_CATALOG.filter(g => g.category === 'badars').length;
  const funCount = GAMES_CATALOG.filter(g => g.category === 'fun').length;
  const visibleCats = _gamesHubCategoryFilter === 'all'
    ? GAME_CATEGORIES
    : GAME_CATEGORIES.filter(c => c.id === _gamesHubCategoryFilter);

  return `
    <div class="stage-topbar">
      <button type="button" class="btn-outline" onclick="exitActiveStage()">→ بازگشت به خانه</button>
      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
        <span class="stat-pill streak-pill">🎟️ ${toFaNum(student.gameTickets)} بلیت</span>
        <span class="stat-pill coin-pill">🪙 ${toFaNum(student.coins)}</span>
      </div>
    </div>

    <section class="gh-hero">
      <div class="gh-hero-main">
        <div>
          <div class="gh-hero-eyebrow">✨ نسل جدید سالن بازی آکادمی پله‌پله • پایه ${escapeHtml(teacher.grade)}</div>
          <h2 class="gh-hero-title">🎮 زنگ تفریح و بازی‌های آموزشی</h2>
          <p class="gh-hero-sub">بازی‌های باکیفیت و هدفمند در دو بخش «بادرس (بازی با درس)» و «سرگرمی و رقابت» — سبک، سریع و هماهنگ با امتیازهای کلاس!</p>
        </div>
        <div class="gh-hero-stats">
          <div class="gh-hero-stat">
            <span>🎟️ بلیت بازی</span>
            <strong>${toFaNum(student.gameTickets)}</strong>
          </div>
          <div class="gh-hero-stat">
            <span>🏆 امتیاز بازی</span>
            <strong>${toFaNum(totalGameScore)}</strong>
          </div>
          <div class="gh-hero-stat">
            <span>🚀 بازی آماده</span>
            <strong>${toFaNum(readyCount)} از ${toFaNum(GAMES_CATALOG.length)}</strong>
          </div>
        </div>
      </div>
      <div class="gh-hero-foot">
        <span>⚡ روزی ۲ بلیت رایگان + ۱ بلیت هدیه با هر تمرین یا مرور درس‌نامه</span>
        <span>🛡️ سقف جایزه روزانه: ${toFaNum(student.gameDailyCoins?.earned || 0)} / ${toFaNum(GAME_DAILY_COIN_CAP)} 🪙</span>
      </div>
    </section>

    <div class="gh-filter-bar" role="tablist" aria-label="دسته‌بندی بازی‌ها">
      <button type="button" class="gh-filter-tab ${_gamesHubCategoryFilter === 'all' ? 'active' : ''}" onclick="setGamesHubFilter('all')">
        🌟 همه بازی‌ها <span class="gh-filter-cnt">${toFaNum(GAMES_CATALOG.length)}</span>
      </button>
      <button type="button" class="gh-filter-tab ${_gamesHubCategoryFilter === 'badars' ? 'active' : ''}" onclick="setGamesHubFilter('badars')">
        📚 بادرس <span class="gh-filter-cnt">${toFaNum(badarsCount)}</span>
      </button>
      <button type="button" class="gh-filter-tab ${_gamesHubCategoryFilter === 'fun' ? 'active' : ''}" onclick="setGamesHubFilter('fun')">
        🎮 سرگرمی و رقابت <span class="gh-filter-cnt">${toFaNum(funCount)}</span>
      </button>
    </div>

    ${visibleCats.map(cat => {
      const catGames = GAMES_CATALOG.filter(g => g.category === cat.id);
      return `
        <section class="gh-section ${cat.themeCls}">
          <div class="gh-sec-head">
            <div class="gh-sec-title-wrap">
              <span class="gh-sec-ico">${cat.icon}</span>
              <div>
                <h3 class="gh-sec-title">${cat.title}</h3>
                <p class="gh-sec-sub">${cat.subtitle}</p>
              </div>
            </div>
            <span class="gh-sec-badge">${cat.badge}</span>
          </div>
          <div class="gh-grid">
            ${catGames.map(g => renderGameHubCard(g, student, teacher)).join('')}
          </div>
        </section>
      `;
    }).join('')}
  `;
}

function renderGamePlayStage(student, teacher) {
  const s = activeStage;
  const meta = getGameMetaById(s.gameId);
  if (!meta) return renderGamesHub(student, teacher);

  const backBar = `
    <div class="stage-topbar">
      <button type="button" class="btn-outline" onclick="openGamesHub()">→ بازگشت به زنگ تفریح</button>
      <span class="stat-pill streak-pill">🎟️ ${toFaNum(getStudentGameTickets(student))} بلیت • 🪙 ${toFaNum(student.coins)}</span>
    </div>
  `;

  if (s.loading) {
    return `
      ${backBar}
      ${renderPeleLoaderCard(`در حال بارگذاری «${meta.name}»...`, 'ماژول بازی به‌صورت سبک و فقط همین یک‌بار دانلود می‌شود')}
    `;
  }

  if (s.loadError) {
    return `
      ${backBar}
      <div class="card gh-lock-card">
        <div style="font-size:46px; margin-bottom:8px;">📡</div>
        <h3 style="font-size:1.05rem; font-weight:900; margin-bottom:6px;">خطا در بارگذاری بازی</h3>
        <p class="section-sub" style="max-width:400px; margin:0 auto 14px; line-height:1.75;">${escapeHtml(s.loadError)}</p>
        <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="btn-primary" style="width:auto;" onclick="launchMiniGame('${meta.id}')">🔄 تلاش مجدد</button>
          <button type="button" class="btn-outline" onclick="openGamesHub()">بازگشت به سالن بازی‌ها</button>
        </div>
      </div>
    `;
  }

  if (s.lobby) {
    const myRec = Number((student.gameRecords && student.gameRecords[meta.id]) || 0);
    const isReady = meta.status === 'ready';
    const catInfo = GAME_CATEGORIES.find(c => c.id === meta.category);
    const btnStyle = isReady ? `background:${meta.accent}; border-bottom-color:${meta.accentLip};` : '';
    return `
      ${backBar}
      <div class="gh-lobby-card">
        <div class="gh-card-cover gh-lobby-cover">
          ${getGameCoverSvg(meta.id)}
          <div class="gh-card-overlay">
            <div class="gh-card-top-row">
              <span class="gh-pill-dark">${catInfo ? `${catInfo.icon} بخش ${catInfo.shortTitle}` : meta.badge}</span>
              <span class="gh-status-pill ${isReady ? 'ready' : 'soon'}">${isReady ? '🟢 آماده بازی' : `🛠️ ${meta.phaseTag}`}</span>
            </div>
            <div class="gh-card-title-row">
              <h2 class="gh-card-title" style="font-size:1.25rem;">${escapeHtml(meta.name)}</h2>
              <span class="gh-card-subtag">${escapeHtml(meta.subjectTag)} • ${myRec ? `بهترین رکورد تو: ${toFaNum(myRec)} ${meta.unit}` : 'هنوز رکورد نزدی'}</span>
            </div>
          </div>
        </div>
        <div class="gh-lobby-body">
          <p class="gh-card-desc" style="font-size:0.86rem;">${escapeHtml(meta.desc)}</p>
          <div class="gh-skill-chips">
            ${(meta.skills || []).map(sk => `<span class="gh-skill-chip">${escapeHtml(sk)}</span>`).join('')}
          </div>
          ${isReady ? `
            <button type="button" class="btn-primary" style="margin-top:6px; ${btnStyle}" onclick="launchMiniGame('${meta.id}')">
              ${meta.btnText}${meta.requiresTicket !== false ? ' (مصرف ۱ 🎟️)' : ' (رایگان)'}
            </button>
          ` : `
            <div class="gh-roadmap-notice">
              <span class="gh-roadmap-ico">🚧</span>
              <div>
                <strong>این بازی در حال ساخت است (${escapeHtml(meta.phaseTag)})</strong>
                <p>در آپدیت بعدی آکادمی پله‌پله، این بازی با گرافیک اختصاصی و اتصال کامل به امتیازهای کلاس باز خواهد شد!</p>
              </div>
            </div>
          `}
        </div>
      </div>
      ${renderPerGameLeaderboard(meta.id, student, teacher)}
    `;
  }

  if (s.finished && s.result) {
    return `
      ${backBar}
      ${PeleGameSDK.renderFinishCard(s.result, meta)}
      ${renderPerGameLeaderboard(meta.id, student, teacher)}
    `;
  }

  const mod = window.PeleGames[s.gameId];
  if (mod && typeof mod.render === 'function') {
    const stageBody = mod.render(PeleGameSDK.getContext());
    return `
      ${backBar}
      ${stageBody}
      ${mod.hideLeaderboard ? '' : renderPerGameLeaderboard(meta.id, student, teacher)}
    `;
  }

  return renderGamesHub(student, teacher);
}
