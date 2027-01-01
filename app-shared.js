/* === PELEPELE ACADEMY MODULAR BUNDLE: app-shared.js (Lazy-Load Architecture) === */
const RANKS = [
{
id: 1,
minXp: 0,
maxXp: 499,
unlockDesc: 'ساخت کاراکتر پایه (پوست، چشم، بینی، دهان و لباس ساده)',
svg: `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="wd_base" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9a6337"/><stop offset="50%" stop-color="#7c4a21"/><stop offset="100%" stop-color="#4e2c11"/></linearGradient>
            <linearGradient id="wd_rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#334155"/></linearGradient>
          </defs>
          <!-- Outer worn iron rim -->
          <path d="M50 6 L88 18 V56 C88 80 71 97 50 106 C29 97 12 80 12 56 V18 Z" fill="url(#wd_rim)" stroke="#1e293b" stroke-width="2.5"/>
          <!-- Wooden Planks -->
          <path d="M50 12 L82 22 V55 C82 76 67 91 50 99 C33 91 18 76 18 55 V22 Z" fill="url(#wd_base)"/>
          <!-- Vertical Plank Seams -->
          <path d="M35 17 V90 M50 12 V99 M65 17 V90" stroke="#3b1f0b" stroke-width="2" opacity="0.7"/>
          <!-- Wood Grain Lines -->
          <path d="M24 30 Q28 45 25 65 M42 22 Q45 50 41 80 M57 25 Q60 55 58 84 M73 30 Q70 52 74 72" stroke="#b47b49" stroke-width="1.3" fill="none" opacity="0.5"/>
          <!-- Realistic Deep Cracks -->
          <path d="M18 38 L34 46 L29 55 L41 61" stroke="#231004" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M82 54 L67 60 L72 69 L58 75" stroke="#231004" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M50 12 L46 27 L53 33" stroke="#231004" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <!-- Corner Iron Rivets -->
          <circle cx="24" cy="25" r="2.8" fill="#94a3b8" stroke="#1e293b" stroke-width="1"/>
          <circle cx="76" cy="25" r="2.8" fill="#94a3b8" stroke="#1e293b" stroke-width="1"/>
          <circle cx="50" cy="91" r="2.8" fill="#94a3b8" stroke="#1e293b" stroke-width="1"/>
        </svg>`
},
{
id: 2,
minXp: 500,
maxXp: 1499,
unlockDesc: 'موهای فشن، عینک درس‌خون، هودی و لباس‌های ورزشی + شفق قطبی',
svg: `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="st_rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="50%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#334155"/></linearGradient>
            <linearGradient id="st_in" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="48%" stop-color="#64748b"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
          </defs>
          <!-- Metallic Outer Rim -->
          <path d="M50 5 L89 18 V56 C89 81 72 98 50 107 C28 98 11 81 11 56 V18 Z" fill="url(#st_rim)" stroke="#1e293b" stroke-width="2.2"/>
          <!-- Brushed Steel Body -->
          <path d="M50 13 L81 24 V55 C81 76 67 90 50 98 C33 90 19 76 19 55 V24 Z" fill="url(#st_in)"/>
          <!-- Center Bevel Split -->
          <path d="M50 13 L81 24 V55 C81 76 67 90 50 98 Z" fill="rgba(15,23,42,0.22)"/>
          <!-- Steel Cross Emblem -->
          <path d="M50 26 L56 48 L74 54 L56 60 L50 82 L44 60 L26 54 L44 48 Z" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
          <!-- Diagonal Gloss -->
          <polygon points="22,26 42,19 25,68 19,54" fill="rgba(255,255,255,0.26)"/>
          <!-- Rivets -->
          <circle cx="25" cy="27" r="2.4" fill="#f8fafc"/><circle cx="75" cy="27" r="2.4" fill="#cbd5e1"/>
          <circle cx="25" cy="68" r="2.4" fill="#cbd5e1"/><circle cx="75" cy="68" r="2.4" fill="#94a3b8"/>
        </svg>`
},
{
id: 3,
minXp: 1500,
maxXp: 3499,
unlockDesc: 'عینک آفتابی، کلاه کپ، چشم ستاره‌ای، پیراهن تیمی + فونت یخی',
svg: `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gd_halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef08a" stop-opacity="0.7"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>
            <linearGradient id="gd_rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef9c3"/><stop offset="45%" stop-color="#facc15"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
            <linearGradient id="gd_body" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="55%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/></linearGradient>
          </defs>
          <!-- Golden Light Halo -->
          <circle cx="50" cy="56" r="48" fill="url(#gd_halo)"/>
          <!-- Shield Rim -->
          <path d="M50 4 L90 17 V55 C90 81 72 99 50 108 C28 99 10 81 10 55 V17 Z" fill="url(#gd_rim)" stroke="#78350f" stroke-width="2.2"/>
          <!-- Inner Gold Plate -->
          <path d="M50 13 L82 23 V54 C82 75 67 90 50 98 C33 90 18 75 18 54 V23 Z" fill="url(#gd_body)"/>
          <path d="M50 13 L82 23 V54 C82 75 67 90 50 98 Z" fill="rgba(120,53,15,0.2)"/>
          <!-- Radiant Sun Star -->
          <polygon points="50,24 56,42 75,42 60,53 66,72 50,61 34,72 40,53 25,42 44,42" fill="#fef9c3" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="50" cy="50" r="6" fill="#ffffff"/>
        </svg>`
},
{
id: 4,
minXp: 3500,
maxXp: 6999,
unlockDesc: 'عینک پیکسلی و سایبری، لباس فضانوردی و کت‌وشلوار + فونت نورانی',
svg: `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="el_halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.8"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0"/></radialGradient>
            <linearGradient id="el_rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="45%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
            <linearGradient id="el_in" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></linearGradient>
          </defs>
          <!-- Electric Blue Aura -->
          <circle cx="50" cy="56" r="49" fill="url(#el_halo)"/>
          <!-- Outer Electric Shield -->
          <path d="M50 4 L90 17 V55 C90 81 72 99 50 108 C28 99 10 81 10 55 V17 Z" fill="url(#el_rim)" stroke="#e0f2fe" stroke-width="2"/>
          <path d="M50 13 L81 23 V54 C81 75 67 90 50 98 C33 90 19 75 19 54 V23 Z" fill="url(#el_in)"/>
          <!-- Glowing Lightning Bolt Center -->
          <polygon points="56,22 33,56 49,56 43,86 68,49 52,49" fill="#ffffff" stroke="#bae6fd" stroke-width="1.6"/>
          <!-- Crackling Electric Arcs around edges -->
          <path d="M8 34 L16 39 L11 46 M92 34 L84 40 L89 48 M20 88 L27 83 L24 94 M80 88 L73 82 L77 94" stroke="#e0f2fe" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </svg>`
},
{
id: 5,
minXp: 7000,
maxXp: 11999,
unlockDesc: 'شنل ابرقهرمانی، کلاه جادوگر، پوست رباتی + فونت طلایی و آتیشی',
svg: `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="pr_halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#c084fc" stop-opacity="0.78"/><stop offset="100%" stop-color="#6b21a8" stop-opacity="0"/></radialGradient>
            <linearGradient id="pr_rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5d0fe"/><stop offset="45%" stop-color="#a855f7"/><stop offset="100%" stop-color="#4c1d95"/></linearGradient>
            <linearGradient id="pr_body" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7e22ce"/><stop offset="55%" stop-color="#581c87"/><stop offset="100%" stop-color="#2e1065"/></linearGradient>
          </defs>
          <!-- Purple Mystic Halo -->
          <circle cx="50" cy="56" r="49" fill="url(#pr_halo)"/>
          <!-- Ornate Winged Purple Rim -->
          <path d="M50 3 L62 12 L90 16 L88 56 C88 82 72 99 50 109 C28 99 12 82 12 56 L10 16 L38 12 Z" fill="url(#pr_rim)" stroke="#f5d0fe" stroke-width="1.8"/>
          <path d="M50 12 L81 22 V55 C81 76 67 91 50 99 C33 91 19 76 19 55 V22 Z" fill="url(#pr_body)"/>
          <!-- Intricate Filigree Lines -->
          <path d="M26 30 Q50 42 74 30 M26 70 Q50 58 74 70" stroke="#d8b4fe" stroke-width="2" fill="none" opacity="0.8"/>
          <!-- Glowing Amethyst Crystal Center -->
          <polygon points="50,24 66,52 50,82 34,52" fill="#e879f9" stroke="#ffffff" stroke-width="2"/>
          <polygon points="50,24 66,52 50,52" fill="#ffffff" opacity="0.5"/>
          <polygon points="50,52 34,52 50,82" fill="#7e22ce" opacity="0.5"/>
        </svg>`
},
{
id: 6,
minXp: 12000,
maxXp: 19999,
unlockDesc: 'تاج پادشاهی، زره شوالیه، چشم لیزری + پس‌زمینه کهکشانی 🌌',
svg: `<svg viewBox="0 0 100 118" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="lv_smoke" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#000000" stop-opacity="0.94"/><stop offset="70%" stop-color="#18181b" stop-opacity="0.58"/><stop offset="100%" stop-color="#000000" stop-opacity="0"/></radialGradient>
            <linearGradient id="lv_body" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#27272a"/><stop offset="50%" stop-color="#09090b"/><stop offset="100%" stop-color="#000000"/></linearGradient>
            <linearGradient id="lv_magma" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="45%" stop-color="#f97316"/><stop offset="100%" stop-color="#dc2626"/></linearGradient>
            <linearGradient id="sk_bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="70%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
          </defs>
          <!-- Black Ash & Dark Smoke Aura -->
          <circle cx="50" cy="56" r="50" fill="url(#lv_smoke)"/>
          <!-- Floating Black Ash Particles -->
          <circle class="ash-p1" cx="14" cy="24" r="3" fill="#18181b"/>
          <circle class="ash-p2" cx="86" cy="28" r="2.6" fill="#09090b"/>
          <circle class="ash-p3" cx="22" cy="14" r="2.2" fill="#f97316"/>
          <circle class="ash-p1" cx="79" cy="16" r="2.2" fill="#ef4444"/>
          <!-- Jagged Obsidian Black Shield -->
          <path d="M50 5 L90 18 L86 58 C84 82 70 97 50 106 C30 97 16 82 14 58 L10 18 Z" fill="url(#lv_body)" stroke="#3f3f46" stroke-width="2.4"/>
          <!-- Molten Lava Cracks around edges -->
          <path d="M20 26 L32 38 L24 54 L34 68 M80 26 L68 38 L76 54 L66 68 M50 86 V105" stroke="url(#lv_magma)" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Scary Skull in the Center -->
          <path d="M50 24 C34 24 26 35 26 48 C26 57 31 63 36 66 L37 78 C37 82 41 85 50 85 C59 85 63 82 63 78 L64 66 C69 63 74 57 74 48 C74 35 66 24 50 24 Z" fill="url(#sk_bone)" stroke="#09090b" stroke-width="2.2"/>
          <!-- Skull Forehead Crack -->
          <path d="M54 25 L50 35 L54 40" stroke="#334155" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          <!-- Angry Deep Eye Sockets -->
          <path d="M32 45 L46 49 L44 58 C38 60 32 56 32 45 Z" fill="#09090b"/>
          <path d="M68 45 L54 49 L56 58 C62 60 68 56 68 45 Z" fill="#09090b"/>
          <!-- Glowing Scary Red Eyes -->
          <circle cx="39" cy="52" r="3.8" fill="#ef4444"/>
          <circle cx="39" cy="52" r="1.6" fill="#fef08a"/>
          <circle cx="61" cy="52" r="3.8" fill="#ef4444"/>
          <circle cx="61" cy="52" r="1.6" fill="#fef08a"/>
          <!-- Nasal Cavity -->
          <path d="M50 57 L46.5 65 H53.5 Z" fill="#09090b"/>
          <!-- Grimacing Teeth -->
          <path d="M39 72 H61 M43 72 V82 M48 72 V83 M52 72 V83 M57 72 V82" stroke="#09090b" stroke-width="2" stroke-linecap="round"/>
          <!-- Animated Dripping Lava Drops -->
          <path class="lava-drip-1" d="M50 101 C53 106 53 111 50 111 C47 111 47 106 50 101 Z" fill="#f97316"/>
          <path class="lava-drip-2" d="M35 90 C37.5 95 37.5 99 35 99 C32.5 99 32.5 95 35 90 Z" fill="#ef4444"/>
          <path class="lava-drip-1" d="M67 88 C69.5 93 69.5 97 67 97 C64.5 97 64.5 93 67 88 Z" fill="#fb923c"/>
        </svg>`
},
{
id: 7,
minXp: 20000,
maxXp: Infinity,
unlockDesc: 'بالاترین رنک افسانه‌ای • سپر سفید طلایی بال‌دار نورانی + پس‌زمینه طلایی',
svg: `<svg viewBox="0 0 140 116" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="wg_glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef9c3" stop-opacity="0.72"/><stop offset="55%" stop-color="#facc15" stop-opacity="0.32"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>
            <linearGradient id="wg_gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="45%" stop-color="#eab308"/><stop offset="100%" stop-color="#92400e"/></linearGradient>
            <linearGradient id="wg_wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#78350f"/></linearGradient>
            <linearGradient id="wg_pearl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#cbd5e1"/></linearGradient>
          </defs>
          <!-- Soft Luminous Golden-White Halo behind shield -->
          <circle cx="70" cy="58" r="54" fill="url(#wg_glow)"/>
          <!-- Left Golden Wing -->
          <g stroke="#78350f" stroke-width="1.6" stroke-linejoin="round">
            <path d="M36 42 C24 24 10 18 4 22 C8 32 16 39 28 46 Z" fill="url(#wg_wing)"/>
            <path d="M34 52 C20 40 9 39 5 44 C11 52 20 56 32 58 Z" fill="url(#wg_gold)"/>
            <path d="M35 63 C22 57 14 58 11 63 C17 69 25 71 36 69 Z" fill="url(#wg_wing)"/>
            <path d="M38 73 C28 71 21 74 19 78 C25 81 32 81 40 78 Z" fill="url(#wg_gold)"/>
          </g>
          <!-- Right Golden Wing -->
          <g stroke="#78350f" stroke-width="1.6" stroke-linejoin="round">
            <path d="M104 42 C116 24 130 18 136 22 C132 32 124 39 112 46 Z" fill="url(#wg_wing)"/>
            <path d="M106 52 C120 40 131 39 135 44 C129 52 120 56 108 58 Z" fill="url(#wg_gold)"/>
            <path d="M105 63 C118 57 126 58 129 63 C123 69 115 71 104 69 Z" fill="url(#wg_wing)"/>
            <path d="M102 73 C112 71 119 74 121 78 C115 81 108 81 100 78 Z" fill="url(#wg_gold)"/>
          </g>
          <!-- Outer Sculpted Gold Shield Rim -->
          <path d="M70 8 L108 21 V58 C108 83 92 100 70 110 C48 100 32 83 32 58 V21 Z" fill="url(#wg_gold)" stroke="#78350f" stroke-width="2.2"/>
          <!-- Crisp Pearl-White Inner Shield -->
          <path d="M70 16 L100 26 V57 C100 77 86 92 70 100 C54 92 40 77 40 57 V26 Z" fill="url(#wg_pearl)" stroke="#b45309" stroke-width="1.8"/>
          <path d="M70 16 L100 26 V57 C100 77 86 92 70 100 Z" fill="rgba(148, 163, 184, 0.14)"/>
          <!-- Golden Cross & Crown -->
          <path d="M70 20 V95 M44 50 H96" stroke="url(#wg_gold)" stroke-width="4.2" stroke-linecap="round"/>
          <polygon points="57,26 61,15 70,22 79,15 83,26" fill="url(#wg_gold)" stroke="#78350f" stroke-width="1.4"/>
          <!-- Luminous Center Diamond -->
          <polygon points="70,35 84,50 70,67 56,50" fill="url(#wg_gold)" stroke="#78350f" stroke-width="1.5"/>
          <polygon points="70,41 77,50 70,60 63,50" fill="#ffffff" stroke="#f59e0b" stroke-width="1"/>
          <!-- Gentle Twinkling Light Stars -->
          <path d="M26 16 L28 11 L30 16 L35 18 L30 20 L28 25 L26 20 L21 18 Z" fill="#fef9c3"/>
          <path d="M112 86 L113.5 82 L115 86 L119 87.5 L115 89 L113.5 93 L112 89 L108 87.5 Z" fill="#fef08a"/>
        </svg>`
}
];
const RARITY_META = {
common:    { label: 'معمولی',    cls: 'r-common' },
rare:      { label: '💎 کمیاب',   cls: 'r-rare' },
epic:      { label: '⚡ حماسی',   cls: 'r-epic' },
legendary: { label: '👑 افسانه‌ای', cls: 'r-legendary' }
};
function getItemRarity(item) {
if (item && item.rarity && RARITY_META[item.rarity]) return item.rarity;
const r = Number(item?.minRank || 1);
if (r >= 6) return 'legendary';
if (r >= 4) return 'epic';
if (r >= 2) return 'rare';
return 'common';
}
const AVATAR_PART_CATS = [
{ id: 'outfit',  label: '👕 لباس و استایل' },
{ id: 'hair',    label: '💇 مدل مو' },
{ id: 'hat',     label: '🎩 کلاه، تاج و حجاب' },
{ id: 'eyes',    label: '👀 چشم‌های زنده' },
{ id: 'skin',    label: '🧑 چهره و پوست' },
{ id: 'glasses', label: '🕶️ عینک و هدست' },
{ id: 'mouth',   label: '👄 لبخند و دهان' },
{ id: 'nose',    label: '👃 بینی و برچسب' },
{ id: 'pet',     label: '🦉 همراه کوچک' },
{ id: 'frame',   label: '✨ قاب دور آواتار' },
{ id: 'bg',      label: '🎨 پس‌زمینه آواتار' }
];
const AVATAR_PARTS = {
bg: [
{ id: 'bg_sky',       name: 'آبی آسمانی',      price: 0,    minRank: 1, rarity: 'common',    svg: '<defs><linearGradient id="abg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="55%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#bae6fd"/></linearGradient></defs><rect width="120" height="120" fill="url(#abg)"/><circle cx="95" cy="24" r="16" fill="rgba(255,255,255,0.22)"/><circle cx="24" cy="96" r="22" fill="rgba(255,255,255,0.12)"/>' },
{ id: 'bg_mint',      name: 'سبز زمردی',       price: 250,  minRank: 1, rarity: 'common',    svg: '<defs><linearGradient id="abg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#047857"/><stop offset="60%" stop-color="#10b981"/><stop offset="100%" stop-color="#6ee7b7"/></linearGradient></defs><rect width="120" height="120" fill="url(#abg)"/><circle cx="26" cy="28" r="20" fill="rgba(255,255,255,0.16)"/><circle cx="98" cy="84" r="18" fill="rgba(255,255,255,0.12)"/>' },
{ id: 'bg_clouds',    name: 'آسمان ابرهای پنبه‌ای ☁️', price: 400, minRank: 1, rarity: 'common', svg: '<defs><linearGradient id="abg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient></defs><rect width="120" height="120" fill="url(#abg)"/><circle cx="22" cy="30" r="14" fill="rgba(255,255,255,0.75)"/><circle cx="34" cy="32" r="11" fill="rgba(255,255,255,0.75)"/><circle cx="96" cy="24" r="12" fill="rgba(255,255,255,0.7)"/><circle cx="106" cy="27" r="9" fill="rgba(255,255,255,0.7)"/>' },
{ id: 'bg_sunset',    name: 'غروب طلایی 🌅',   price: 550,  minRank: 2, rarity: 'rare',      svg: '<defs><linearGradient id="abg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#be123c"/><stop offset="52%" stop-color="#f97316"/><stop offset="100%" stop-color="#fde047"/></linearGradient></defs><rect width="120" height="120" fill="url(#abg)"/><circle cx="60" cy="68" r="32" fill="rgba(254,240,138,0.42)"/>' },
{ id: 'bg_sakura_av', name: 'باغ شکوفه بهاری 🌸', price: 700, minRank: 2, rarity: 'rare',    svg: '<defs><linearGradient id="abg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#831843"/><stop offset="55%" stop-color="#ec4899"/><stop offset="100%" stop-color="#fbcfe8"/></linearGradient></defs><rect width="120" height="120" fill="url(#abg)"/><g fill="#fff1f2" opacity="0.85"><ellipse cx="22" cy="26" rx="5" ry="2.8" transform="rotate(-25 22 26)"/><ellipse cx="98" cy="34" rx="5" ry="2.8" transform="rotate(20 98 34)"/><ellipse cx="86" cy="18" rx="4" ry="2.2" transform="rotate(-10 86 18)"/></g>' },
{ id: 'bg_royal',     name: 'بنفش سلطنتی 🔮',  price: 900,  minRank: 3, rarity: 'rare',      svg: '<defs><radialGradient id="abg" cx="50%" cy="35%" r="70%"><stop offset="0%" stop-color="#c084fc"/><stop offset="55%" stop-color="#6d28d9"/><stop offset="100%" stop-color="#2e1065"/></radialGradient></defs><rect width="120" height="120" fill="url(#abg)"/><circle class="av-live-sparkle" cx="24" cy="24" r="2.5" fill="#fef08a"/><circle class="av-live-sparkle" cx="98" cy="30" r="2" fill="#ffffff"/>' },
{ id: 'bg_neon',      name: 'شهر نئونی سایبری 🌆', price: 1300, minRank: 3, rarity: 'epic',  svg: '<defs><linearGradient id="abg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090d16"/><stop offset="60%" stop-color="#312e81"/><stop offset="100%" stop-color="#db2777"/></linearGradient></defs><rect width="120" height="120" fill="url(#abg)"/><g stroke="#22d3ee" stroke-width="1" opacity="0.5"><line x1="0" y1="88" x2="120" y2="88"/><line x1="0" y1="102" x2="120" y2="102"/><line x1="60" y1="75" x2="10" y2="120"/><line x1="60" y1="75" x2="110" y2="120"/></g><circle cx="60" cy="48" r="24" fill="rgba(244,114,182,0.34)"/>' },
{ id: 'bg_crimson',   name: 'آتشفشان سوزان 🔥', price: 1600, minRank: 4, rarity: 'epic',     svg: '<defs><radialGradient id="abg" cx="50%" cy="85%" r="75%"><stop offset="0%" stop-color="#fde047"/><stop offset="40%" stop-color="#ea580c"/><stop offset="78%" stop-color="#7f1d1d"/><stop offset="100%" stop-color="#1c0505"/></radialGradient></defs><rect width="120" height="120" fill="url(#abg)"/><circle class="av-live-sparkle" cx="25" cy="38" r="2.2" fill="#fef08a"/><circle class="av-live-sparkle" cx="95" cy="32" r="2.4" fill="#fb923c"/>' },
{ id: 'bg_dark',      name: 'شب کهکشانی 🌌',   price: 2200, minRank: 5, rarity: 'epic',      svg: '<defs><radialGradient id="abg" cx="30%" cy="25%" r="80%"><stop offset="0%" stop-color="#4c1d95"/><stop offset="55%" stop-color="#0f172a"/><stop offset="100%" stop-color="#020617"/></radialGradient></defs><rect width="120" height="120" fill="url(#abg)"/><circle class="av-live-sparkle" cx="22" cy="24" r="2.3" fill="#fff"/><circle class="av-live-sparkle" cx="96" cy="28" r="2.7" fill="#fde047"/><circle cx="88" cy="86" r="1.9" fill="#38bdf8"/><circle cx="28" cy="76" r="1.6" fill="#f472b6"/>' },
{ id: 'bg_gold_av',   name: 'تلالو طلایی افسانه‌ای ✨', price: 3200, minRank: 6, rarity: 'legendary', svg: '<defs><radialGradient id="abg" cx="50%" cy="30%" r="75%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="45%" stop-color="#eab308"/><stop offset="100%" stop-color="#713f12"/></radialGradient></defs><rect width="120" height="120" fill="url(#abg)"/><path class="av-live-sparkle" d="M22,28 L24,21 L26,28 L33,30 L26,32 L24,39 L22,32 L15,30 Z" fill="#ffffff"/><path class="av-live-sparkle" d="M96,22 L97.5,17 L99,22 L104,23.5 L99,25 L97.5,30 L96,25 L91,23.5 Z" fill="#fef08a"/>' }
],
skin: [
{ id: 'skin_light',     name: 'چهره روشن',        price: 0,    minRank: 1, rarity: 'common',    c0: '#fff2e2', c1: '#ffd9b8', c2: '#e9ad80', cheek: '#fb7185' },
{ id: 'skin_warm',      name: 'چهره گندمی',       price: 0,    minRank: 1, rarity: 'common',    c0: '#fde0c2', c1: '#efba8d', c2: '#cc8f5d', cheek: '#f43f5e' },
{ id: 'skin_porcelain', name: 'چهره مهتابی',      price: 300,  minRank: 1, rarity: 'common',    c0: '#ffffff', c1: '#ffe8d8', c2: '#eac1a8', cheek: '#fda4af' },
{ id: 'skin_tan',       name: 'چهره برنزه',       price: 450,  minRank: 2, rarity: 'rare',      c0: '#ecc196', c1: '#d4935e', c2: '#a66938', cheek: '#e11d48' },
{ id: 'skin_deep',      name: 'چهره سبزه تیره',   price: 450,  minRank: 2, rarity: 'rare',      c0: '#bd855b', c1: '#975e38', c2: '#6b3e1f', cheek: '#be123c' },
{ id: 'skin_golden',    name: 'چهره طلایی درخشان ✨', price: 1650, minRank: 4, rarity: 'epic',  c0: '#fef9c3', c1: '#facc15', c2: '#b45309', cheek: '#f97316' },
{ id: 'skin_robot',     name: 'ربات نقره‌ای 🤖',  price: 2200, minRank: 4, rarity: 'epic',      c0: '#f8fafc', c1: '#cbd5e1', c2: '#64748b', cheek: '#38bdf8', extraSvg: '<path d="M40 33 L44 38 M80 33 L76 38 M35 66 H41 M79 66 H85" stroke="#475569" stroke-width="1.4" opacity="0.55"/>' },
{ id: 'skin_cyber',     name: 'سایبورگ نئونی ⚡', price: 2800, minRank: 5, rarity: 'epic',      c0: '#e0f2fe', c1: '#93c5fd', c2: '#1d4ed8', cheek: '#22d3ee', extraSvg: '<path d="M35 45 L42 45 L45 48 M85 45 L78 45 L75 48" stroke="#06b6d4" stroke-width="1.7" fill="none"/>' },
{ id: 'skin_alien',     name: 'فضایی فیروزه‌ای 👽', price: 3200, minRank: 6, rarity: 'legendary', c0: '#cffafe', c1: '#5eead4', c2: '#0f766e', cheek: '#a855f7' },
{ id: 'skin_galaxy',    name: 'چهره کیهانی جادویی 🌌', price: 4200, minRank: 6, rarity: 'legendary', c0: '#e9d5ff', c1: '#a855f7', c2: '#4c1d95', cheek: '#f472b6', extraSvg: '<circle cx="43" cy="39" r="1.2" fill="#fef08a"/><circle cx="77" cy="42" r="1.4" fill="#ffffff"/>' }
],
eyes: [
{ id: 'eye_classic', name: 'چشم قهوه‌ای زنده',   price: 0,    minRank: 1, rarity: 'common',    svg: '<ellipse cx="48" cy="54" rx="6.2" ry="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><ellipse cx="72" cy="54" rx="6.2" ry="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><circle cx="48.5" cy="54.2" r="4" fill="#451a03"/><circle cx="71.5" cy="54.2" r="4" fill="#451a03"/><circle cx="48.5" cy="54.2" r="2.2" fill="#0f172a"/><circle cx="71.5" cy="54.2" r="2.2" fill="#0f172a"/><circle cx="50.2" cy="52" r="1.6" fill="#ffffff"/><circle cx="73.2" cy="52" r="1.6" fill="#ffffff"/><circle cx="47" cy="56" r="0.8" fill="#ffffff" opacity="0.7"/><circle cx="70" cy="56" r="0.8" fill="#ffffff" opacity="0.7"/><path d="M41 44 Q48 40 55 44 M65 44 Q72 40 79 44" stroke="#292524" stroke-width="2.4" fill="none" stroke-linecap="round"/>' },
{ id: 'eye_happy',   name: 'چشم خندان مهربون',   price: 350,  minRank: 1, rarity: 'common',    svg: '<path d="M41 55 Q48 46 55 55 M65 55 Q72 46 79 55" stroke="#0f172a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M41 44 Q48 40 55 44 M65 44 Q72 40 79 44" stroke="#475569" stroke-width="2" fill="none" stroke-linecap="round"/>' },
{ id: 'eye_emerald', name: 'چشم زمردی سبز 💚',   price: 550,  minRank: 1, rarity: 'common',    svg: '<ellipse cx="48" cy="54" rx="6.4" ry="6.6" fill="#ffffff" stroke="#064e3b" stroke-width="1.5"/><ellipse cx="72" cy="54" rx="6.4" ry="6.6" fill="#ffffff" stroke="#064e3b" stroke-width="1.5"/><circle cx="48.5" cy="54" r="4.3" fill="#10b981"/><circle cx="71.5" cy="54" r="4.3" fill="#10b981"/><circle cx="48.5" cy="54" r="2.2" fill="#064e3b"/><circle cx="71.5" cy="54" r="2.2" fill="#064e3b"/><circle cx="50.3" cy="51.8" r="1.7" fill="#ffffff"/><circle cx="73.3" cy="51.8" r="1.7" fill="#ffffff"/><path d="M41 44 Q48 40 55 44 M65 44 Q72 40 79 44" stroke="#1e293b" stroke-width="2.3" fill="none" stroke-linecap="round"/>' },
{ id: 'eye_ocean',   name: 'چشم آبی اقیانوسی 💙', price: 650, minRank: 2, rarity: 'rare',      svg: '<ellipse cx="48" cy="54" rx="6.4" ry="6.6" fill="#ffffff" stroke="#0c4a6e" stroke-width="1.5"/><ellipse cx="72" cy="54" rx="6.4" ry="6.6" fill="#ffffff" stroke="#0c4a6e" stroke-width="1.5"/><circle cx="48.5" cy="54" r="4.3" fill="#0ea5e9"/><circle cx="71.5" cy="54" r="4.3" fill="#0ea5e9"/><circle cx="48.5" cy="54" r="2.2" fill="#0c4a6e"/><circle cx="71.5" cy="54" r="2.2" fill="#0c4a6e"/><circle cx="50.3" cy="51.8" r="1.7" fill="#ffffff"/><circle cx="73.3" cy="51.8" r="1.7" fill="#ffffff"/><path d="M41 44 Q48 40 55 44 M65 44 Q72 40 79 44" stroke="#1e293b" stroke-width="2.3" fill="none" stroke-linecap="round"/>' },
{ id: 'eye_wink',    name: 'چشمک شیطون 😉',      price: 750,  minRank: 2, rarity: 'rare',      svg: '<ellipse cx="48" cy="54" rx="6.2" ry="6.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/><circle cx="48.5" cy="54" r="4" fill="#334155"/><circle cx="48.5" cy="54" r="2.2" fill="#0f172a"/><circle cx="50.2" cy="52" r="1.6" fill="#ffffff"/><path d="M65 54 Q72 48 79 54" stroke="#0f172a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M41 44 Q48 40 55 44 M65 44 Q72 41 79 45" stroke="#334155" stroke-width="2.2" fill="none" stroke-linecap="round"/>' },
{ id: 'eye_anime',   name: 'چشم انیمه‌ای درخشان ✨', price: 1100, minRank: 2, rarity: 'rare',   svg: '<ellipse cx="48" cy="54" rx="7" ry="7.6" fill="#ffffff" stroke="#1e1b4b" stroke-width="1.8"/><ellipse cx="72" cy="54" rx="7" ry="7.6" fill="#ffffff" stroke="#1e1b4b" stroke-width="1.8"/><ellipse cx="48.4" cy="54.8" rx="4.9" ry="5.5" fill="#4f46e5"/><ellipse cx="71.6" cy="54.8" rx="4.9" ry="5.5" fill="#4f46e5"/><ellipse cx="48.4" cy="56.4" rx="3.4" ry="2.6" fill="#38bdf8"/><ellipse cx="71.6" cy="56.4" rx="3.4" ry="2.6" fill="#38bdf8"/><circle cx="48.4" cy="54" r="2.1" fill="#0f172a"/><circle cx="71.6" cy="54" r="2.1" fill="#0f172a"/><circle cx="50.8" cy="51.2" r="2.1" fill="#ffffff"/><circle cx="74" cy="51.2" r="2.1" fill="#ffffff"/><circle cx="46.2" cy="56.8" r="1.1" fill="#ffffff"/><circle cx="69.4" cy="56.8" r="1.1" fill="#ffffff"/><path d="M40 43 Q48 39 56 43 M64 43 Q72 39 80 43" stroke="#1e1b4b" stroke-width="2.3" fill="none" stroke-linecap="round"/>' },
{ id: 'eye_fierce',  name: 'چشم مصمم قهرمان',    price: 1200, minRank: 3, rarity: 'rare',      svg: '<path d="M41 51 L55 53.5 C55 58 49 60 45 59 C41 58 40 55 41 51 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/><path d="M79 51 L65 53.5 C65 58 71 60 75 59 C79 58 80 55 79 51 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/><circle cx="48.5" cy="55" r="3.4" fill="#0f172a"/><circle cx="71.5" cy="55" r="3.4" fill="#0f172a"/><circle cx="49.7" cy="53.8" r="1.2" fill="#fff"/><circle cx="72.7" cy="53.8" r="1.2" fill="#fff"/><path d="M40 45 L56 50 M80 45 L64 50" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>' },
{ id: 'eye_star',    name: 'چشم ستاره‌ای طلایی ⭐', price: 1600, minRank: 3, rarity: 'epic',    svg: '<ellipse cx="48" cy="54" rx="6.6" ry="6.6" fill="#fef9c3" stroke="#b45309" stroke-width="1.5"/><ellipse cx="72" cy="54" rx="6.6" ry="6.6" fill="#fef9c3" stroke="#b45309" stroke-width="1.5"/><polygon points="48,47.5 49.8,52 54.5,52 50.8,54.8 52.2,59.5 48,56.6 43.8,59.5 45.2,54.8 41.5,52 46.2,52" fill="#f59e0b" stroke="#92400e" stroke-width="0.9"/><polygon points="72,47.5 73.8,52 78.5,52 74.8,54.8 76.2,59.5 72,56.6 67.8,59.5 69.2,54.8 65.5,52 70.2,52" fill="#f59e0b" stroke="#92400e" stroke-width="0.9"/>' },
{ id: 'eye_cyber',   name: 'چشم سایبری نئونی',   price: 2200, minRank: 4, rarity: 'epic',      svg: '<rect x="40" y="49" width="16" height="9" rx="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/><circle cx="48" cy="53.5" r="3" fill="#22d3ee"/><circle cx="49" cy="52.5" r="1.1" fill="#ffffff"/><rect x="64" y="49" width="16" height="9" rx="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/><circle cx="72" cy="53.5" r="3" fill="#22d3ee"/><circle cx="73" cy="52.5" r="1.1" fill="#ffffff"/>' },
{ id: 'eye_galaxy',  name: 'چشم کهکشانی بنفش 🌌', price: 2900, minRank: 5, rarity: 'epic',     svg: '<ellipse cx="48" cy="54" rx="6.6" ry="6.8" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.6"/><ellipse cx="72" cy="54" rx="6.6" ry="6.8" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.6"/><circle cx="48" cy="54" r="4" fill="#a855f7"/><circle cx="72" cy="54" r="4" fill="#a855f7"/><circle cx="50" cy="51.8" r="1.7" fill="#fef08a"/><circle cx="74" cy="51.8" r="1.7" fill="#fef08a"/><circle cx="46" cy="56" r="1.1" fill="#38bdf8"/><circle cx="70" cy="56" r="1.1" fill="#38bdf8"/>' },
{ id: 'eye_laser',   name: 'چشم لیزری افسانه‌ای 🔥', price: 3800, minRank: 6, rarity: 'legendary', svg: '<ellipse cx="48" cy="54" rx="6.2" ry="4.8" fill="#450a0a" stroke="#f97316" stroke-width="1.4"/><circle cx="48" cy="54" r="3.4" fill="#ef4444"/><circle cx="48" cy="54" r="1.5" fill="#fef08a"/><ellipse cx="72" cy="54" rx="6.2" ry="4.8" fill="#450a0a" stroke="#f97316" stroke-width="1.4"/><circle cx="72" cy="54" r="3.4" fill="#ef4444"/><circle cx="72" cy="54" r="1.5" fill="#fef08a"/><path d="M40 45 L56 49.5 M80 45 L64 49.5" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>' }
],
nose: [
{ id: 'nose_small',    name: 'بینی ظریف طبیعی',    price: 0,    minRank: 1, rarity: 'common', svg: '<path d="M60 57 Q56.5 63.5 61 65.5" stroke="#9a5b32" stroke-width="2.1" fill="none" stroke-linecap="round" opacity="0.72"/>' },
{ id: 'nose_round',    name: 'بینی گرد بانمک',     price: 300,  minRank: 1, rarity: 'common', svg: '<ellipse cx="60" cy="63" rx="4.4" ry="3.2" fill="rgba(180,83,9,0.2)" stroke="#92400e" stroke-width="1.5"/><circle cx="59" cy="62" r="1.1" fill="rgba(255,255,255,0.55)"/>' },
{ id: 'nose_freckles', name: 'کک‌ومک بانمک ✨',    price: 450,  minRank: 1, rarity: 'common', svg: '<path d="M60 57 Q57 63 61 65" stroke="#9a5b32" stroke-width="2" fill="none" opacity="0.7"/><g fill="#b45309" opacity="0.55"><circle cx="42" cy="63" r="1.1"/><circle cx="46" cy="65" r="1"/><circle cx="39" cy="66" r="1"/><circle cx="78" cy="63" r="1.1"/><circle cx="74" cy="65" r="1"/><circle cx="81" cy="66" r="1"/></g>' },
{ id: 'nose_sharp',    name: 'بینی قلمی',          price: 550,  minRank: 2, rarity: 'rare',   svg: '<path d="M60 53 L56.5 64 L63 65" stroke="#78350f" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.78"/>' },
{ id: 'nose_star',     name: 'برچسب ستاره گونه ⭐', price: 850,  minRank: 2, rarity: 'rare',   svg: '<path d="M60 57 Q57 63 61 65" stroke="#9a5b32" stroke-width="2" fill="none" opacity="0.7"/><polygon points="79,61 80.5,64.5 84,64.5 81.2,66.6 82.2,70 79,68 75.8,70 76.8,66.6 74,64.5 77.5,64.5" fill="#facc15" stroke="#b45309" stroke-width="0.9"/>' },
{ id: 'nose_band',     name: 'چسب زخم انیمه‌ای 🩹', price: 1100, minRank: 3, rarity: 'rare',   svg: '<path d="M60 57 Q58 63 61 65" stroke="#92400e" stroke-width="2" fill="none"/><rect x="48" y="59" width="24" height="7" rx="3.2" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" transform="rotate(-7 60 62)"/><rect x="56" y="60.3" width="8" height="4.4" rx="1.2" fill="#fde68a" transform="rotate(-7 60 62)"/>' },
{ id: 'nose_clown',    name: 'بینی دلقکی براق 🔴', price: 1500, minRank: 4, rarity: 'epic',   svg: '<circle cx="60" cy="63" r="6.2" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/><circle cx="57.8" cy="60.8" r="2" fill="#fecaca"/>' }
],
mouth: [
{ id: 'mouth_smile',  name: 'لبخند مهربون',      price: 0,    minRank: 1, rarity: 'common',    svg: '<path d="M50 72 Q60 80 70 72" stroke="#7c2d12" stroke-width="2.9" fill="none" stroke-linecap="round"/><path d="M55 76.8 Q60 79 65 76.8" stroke="#f43f5e" stroke-width="1.4" fill="none" opacity="0.5" stroke-linecap="round"/>' },
{ id: 'mouth_grin',   name: 'خنده بزرگ 😀',     price: 400,  minRank: 1, rarity: 'common',    svg: '<path d="M48 70.5 Q60 84 72 70.5 Z" fill="#991b1b" stroke="#7c2d12" stroke-width="2"/><path d="M49.5 71 Q60 74.5 70.5 71 L69 75 Q60 76.5 51 75 Z" fill="#ffffff"/><ellipse cx="60" cy="79" rx="5" ry="2.2" fill="#fb7185"/>' },
{ id: 'mouth_cat',    name: 'لبخند گربه‌ای :3',  price: 550,  minRank: 1, rarity: 'common',    svg: '<path d="M50 73 Q55 78 60 73 Q65 78 70 73" stroke="#7c2d12" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
{ id: 'mouth_smirk',  name: 'لبخند باحال 😏',   price: 750,  minRank: 2, rarity: 'rare',      svg: '<path d="M51 74 Q62 76.5 71 69" stroke="#7c2d12" stroke-width="3" fill="none" stroke-linecap="round"/>' },
{ id: 'mouth_tongue', name: 'شیطنت و زبان 😜',  price: 850,  minRank: 2, rarity: 'rare',      svg: '<path d="M49 71.5 Q60 78.5 71 71.5" stroke="#7c2d12" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M55 74.5 Q60 85 65 74.5 Z" fill="#fb7185" stroke="#be123c" stroke-width="1.4"/><line x1="60" y1="75" x2="60" y2="80" stroke="#be123c" stroke-width="1.1"/>' },
{ id: 'mouth_surp',   name: 'متعجب 😮',         price: 900,  minRank: 2, rarity: 'rare',      svg: '<ellipse cx="60" cy="74.5" rx="5.2" ry="6.2" fill="#881337" stroke="#4c0519" stroke-width="1.8"/><ellipse cx="60" cy="78" rx="3" ry="1.8" fill="#fb7185"/>' },
{ id: 'mouth_bubble', name: 'آدامس بادکنکی 🫧', price: 1350, minRank: 3, rarity: 'rare',      svg: '<path d="M52 73 Q60 77 68 73" stroke="#7c2d12" stroke-width="2.2" fill="none"/><circle cx="67" cy="76" r="8.2" fill="rgba(244,114,182,0.85)" stroke="#db2777" stroke-width="1.6"/><ellipse cx="64.5" cy="73.2" rx="2.5" ry="1.5" fill="#ffffff" opacity="0.85" transform="rotate(-25 64.5 73.2)"/>' },
{ id: 'mouth_stache', name: 'سبیل پهلوانی',      price: 1650, minRank: 3, rarity: 'epic',      svg: '<path d="M41 72 C46 64 55 65 60 70 C65 65 74 64 79 72 C72 76 65 74 60 71.5 C55 74 48 76 41 72 Z" fill="#1c1917"/><path d="M53 76.5 Q60 80 67 76.5" stroke="#7c2d12" stroke-width="2.2" fill="none" stroke-linecap="round"/>' },
{ id: 'mouth_beard',  name: 'ریش و لبخند',      price: 2200, minRank: 4, rarity: 'epic',      svg: '<path d="M35 61 C35 80 47 87 60 87 C73 87 85 80 85 61 C79 70 70 72 60 72 C50 72 41 70 35 61 Z" fill="#292524"/><path d="M52 74 Q60 80.5 68 74" stroke="#ffffff" stroke-width="2.9" fill="none" stroke-linecap="round"/>' },
{ id: 'mouth_fangs',  name: 'نیشخند قهرمان 😈', price: 3200, minRank: 5, rarity: 'legendary', svg: '<path d="M47 71 Q60 83 73 71 Z" fill="#450a0a" stroke="#1c1917" stroke-width="2"/><polygon points="50.5,71 53.5,77.5 56,71" fill="#ffffff"/><polygon points="64,71 66.5,77.5 69.5,71" fill="#ffffff"/>' }
],
hair: [
{ id: 'hair_none',     name: 'بدون مو',                price: 0,    minRank: 1, rarity: 'common',    svg: '', backSvg: '' },
{ id: 'hair_short',    name: 'موی کوتاه پسرانه شیک',    price: 0,    minRank: 1, rarity: 'common',    svg: '<path d="M32 49 C30 24 45 16 60 16 C75 16 90 24 88 49 C82 37 74 32 64 31 L58 37 L53 31 C44 32 37 37 32 49 Z" fill="#27272a"/><path d="M44 23 Q58 19 73 24" stroke="rgba(255,255,255,0.22)" stroke-width="2.5" fill="none" stroke-linecap="round"/>', backSvg: '' },
{ id: 'hair_long',     name: 'موی بلند ابریشمی',       price: 0,    minRank: 1, rarity: 'common',    svg: '<path d="M30 53 C29 22 45 15 60 15 C75 15 91 22 90 53 C83 37 73 32 60 32 C47 32 37 37 30 53 Z" fill="#451a03"/><path d="M42 23 Q60 18 78 24" stroke="rgba(253,186,116,0.3)" stroke-width="2.6" fill="none" stroke-linecap="round"/>', backSvg: '<path d="M25 46 C22 72 21 98 28 115 L92 115 C99 98 98 72 95 46 C92 20 77 13 60 13 C43 13 28 20 25 46 Z" fill="#3b1806"/>' },
{ id: 'hair_braids',   name: 'موی بافته‌شده دوگوشی',   price: 450,  minRank: 1, rarity: 'common',    svg: '<path d="M31 50 C30 23 45 16 60 16 C75 16 90 23 89 50 C82 36 72 32 60 32 C48 32 38 36 31 50 Z" fill="#5c2409"/><path d="M44 22 Q60 18 76 23" stroke="rgba(255,255,255,0.2)" stroke-width="2.3" fill="none"/>', backSvg: '<g fill="#451a03"><ellipse cx="26" cy="64" rx="7.5" ry="11"/><ellipse cx="25" cy="80" rx="6.8" ry="10"/><ellipse cx="26" cy="95" rx="5.8" ry="8"/><ellipse cx="94" cy="64" rx="7.5" ry="11"/><ellipse cx="95" cy="80" rx="6.8" ry="10"/><ellipse cx="94" cy="95" rx="5.8" ry="8"/><circle cx="26" cy="101" r="4" fill="#ec4899"/><circle cx="94" cy="101" r="4" fill="#ec4899"/></g>' },
{ id: 'hair_fade',     name: 'مدل فید مدرن و تمیز',   price: 600,  minRank: 1, rarity: 'common',    svg: '<path d="M33 44 C33 22 46 15 60 15 C74 15 87 22 87 44 C82 34 73 29 60 29 C47 29 38 34 33 44 Z" fill="#18181b"/><path d="M35 39 L44 35" stroke="#fde68a" stroke-width="1.6" opacity="0.65"/><path d="M48 21 Q62 17 75 22" stroke="rgba(255,255,255,0.25)" stroke-width="2.5" fill="none" stroke-linecap="round"/>', backSvg: '' },
{ id: 'hair_spiky',    name: 'موی سیخ‌سیخی قهرمانی',   price: 700,  minRank: 2, rarity: 'rare',      svg: '<path d="M31 48 L27 29 L41 24 L47 11 L59 21 L70 9 L76 23 L91 27 L89 48 C82 36 72 32 60 32 C48 32 38 36 31 48 Z" fill="#18181b"/><path d="M48 16 L54 24 M69 14 L66 24" stroke="#38bdf8" stroke-width="2" opacity="0.55" stroke-linecap="round"/>', backSvg: '' },
{ id: 'hair_bob',      name: 'موی چتری عروسکی',        price: 750,  minRank: 2, rarity: 'rare',      svg: '<path d="M29 48 C29 21 45 15 60 15 C75 15 91 21 91 48 L82 39 L76 44 L66 36 L56 44 L44 36 L37 44 Z" fill="#1e1b4b"/><path d="M42 23 Q60 18 78 23" stroke="rgba(165,180,252,0.35)" stroke-width="2.6" fill="none"/>', backSvg: '<path d="M25 48 C24 72 27 86 36 91 L84 91 C93 86 96 72 95 48 C92 21 77 14 60 14 C43 14 28 21 25 48 Z" fill="#1e1b4b"/>' },
{ id: 'hair_curly',    name: 'موی فرفری طلایی ✨',     price: 900,  minRank: 2, rarity: 'rare',      svg: '<g fill="#ca8a04" stroke="#854d0e" stroke-width="1.2"><circle cx="36" cy="35" r="10"/><circle cx="49" cy="24" r="11.5"/><circle cx="64" cy="22" r="11.5"/><circle cx="78" cy="28" r="10.5"/><circle cx="86" cy="40" r="8.5"/><circle cx="33" cy="44" r="7.5"/></g><circle cx="52" cy="20" r="3" fill="#fef08a" opacity="0.5"/>', backSvg: '' },
{ id: 'hair_wave',     name: 'موی موج‌دار فشن 🌊',     price: 1150, minRank: 3, rarity: 'rare',      svg: '<path d="M31 49 C29 24 44 14 62 15 C79 16 91 25 89 48 C81 36 72 30 61 32 C50 34 40 31 31 49 Z" fill="#7c2d12"/><path d="M42 25 Q58 17 76 26" stroke="#fdba74" stroke-width="2.6" fill="none" opacity="0.45"/>', backSvg: '' },
{ id: 'hair_ponytail', name: 'دم‌اسبی پرانرژی',        price: 1250, minRank: 3, rarity: 'rare',      svg: '<path d="M31 50 C30 23 45 16 60 16 C75 16 90 23 89 50 C82 36 72 32 60 32 C48 32 38 36 31 50 Z" fill="#3b1806"/>', backSvg: '<path d="M80 28 C102 24 114 48 104 78 C98 64 92 52 82 46 Z" fill="#3b1806"/><circle cx="86" cy="34" r="5" fill="#f43f5e"/>' },
{ id: 'hair_frost',    name: 'موی یخی نقره‌ای ❄️',    price: 2100, minRank: 4, rarity: 'epic',      svg: '<path d="M30 49 L28 29 L42 22 L52 12 L64 20 L76 11 L83 25 L92 31 L89 49 C81 36 71 32 60 32 C48 32 38 36 30 49 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/>', backSvg: '' },
{ id: 'hair_flame',    name: 'موی شعله‌ای آتشین 🔥',   price: 3400, minRank: 5, rarity: 'legendary', svg: '<path d="M31 48 L26 27 L40 23 L48 8 L60 19 L72 6 L79 22 L94 26 L89 48 C81 35 71 31 60 31 C49 31 39 35 31 48 Z" fill="#f97316" stroke="#b91c1c" stroke-width="1.5"/><path d="M44 26 L50 14 L59 24 L70 13 L76 26" fill="#fde047" opacity="0.8"/>', backSvg: '' }
],
hat: [
{ id: 'hat_none',       name: 'بدون کلاه / پوشش',       price: 0,    minRank: 1, rarity: 'common',    svg: '', backSvg: '' },
{ id: 'hat_maqnaeh',    name: 'مقنعه سرمه‌ای مدرسه',    price: 0,    minRank: 1, rarity: 'common',    svg: '<path d="M29 50 C29 21 44 14 60 14 C76 14 91 21 91 50 C89 74 79 86 60 88 C41 86 31 74 29 50 Z M36 53 C36 70 46 80 60 80 C74 80 84 70 84 53 C84 37 74 27 60 27 C46 27 36 37 36 53 Z" fill="#1e3a8a" fill-rule="evenodd"/><path d="M35 80 C44 92 52 104 60 112 C68 104 76 92 85 80 L99 118 H21 Z" fill="#1e3a8a" stroke="#172554" stroke-width="1.5"/>', backSvg: '<path d="M23 52 C23 21 42 12 60 12 C78 12 97 21 97 52 L103 120 H17 Z" fill="#172554"/>' },
{ id: 'hat_scarf',      name: 'روسری رنگی شاد 🌸',     price: 350,  minRank: 1, rarity: 'common',    svg: '<path d="M28 51 C28 21 44 14 60 14 C76 14 92 21 92 51 C90 74 79 86 60 88 C41 86 30 74 28 51 Z M36 53 C36 70 46 80 60 80 C74 80 84 70 84 53 C84 37 74 27 60 27 C46 27 36 37 36 53 Z" fill="#ec4899" fill-rule="evenodd"/><path d="M38 81 Q60 96 82 81 L89 109 Q60 119 31 109 Z" fill="#db2777"/><circle cx="79" cy="40" r="4.2" fill="#fde047"/>', backSvg: '<path d="M23 52 C23 21 42 12 60 12 C78 12 97 21 97 52 L100 116 H20 Z" fill="#be185d"/>' },
{ id: 'hat_bow',        name: 'پاپیون و گل‌سر 🎀',      price: 450,  minRank: 1, rarity: 'common',    svg: '<g transform="translate(81,27) rotate(18)"><ellipse cx="-10" cy="0" rx="10" ry="6.5" fill="#ec4899" stroke="#9d174d" stroke-width="1.5"/><ellipse cx="10" cy="0" rx="10" ry="6.5" fill="#ec4899" stroke="#9d174d" stroke-width="1.5"/><circle cx="0" cy="0" r="4.2" fill="#fde047" stroke="#9d174d" stroke-width="1.3"/></g>', backSvg: '' },
{ id: 'hat_headband',   name: 'هدبند اسپرت آبی',        price: 600,  minRank: 2, rarity: 'rare',      svg: '<path d="M30 36 Q60 26 90 36 L89 43 Q60 35 31 43 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/><circle cx="60" cy="34" r="3.4" fill="#ffffff"/>', backSvg: '' },
{ id: 'hat_headphones', name: 'هدفون گیمری نئونی 🎧',   price: 1100, minRank: 2, rarity: 'rare',      svg: '<path d="M29 54 C29 22 44 13 60 13 C76 13 91 22 91 54" fill="none" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round"/><path d="M33 44 C33 22 45 16 60 16 C75 16 87 22 87 44" fill="none" stroke="#38bdf8" stroke-width="2"/><rect x="23" y="45" width="11" height="22" rx="5" fill="#0f172a" stroke="#22d3ee" stroke-width="2"/><rect x="86" y="45" width="11" height="22" rx="5" fill="#0f172a" stroke="#22d3ee" stroke-width="2"/><circle cx="28.5" cy="56" r="2.8" fill="#e879f9"/><circle cx="91.5" cy="56" r="2.8" fill="#e879f9"/>', backSvg: '' },
{ id: 'hat_cap',        name: 'کلاه کپ اسپرت 🧢',       price: 1350, minRank: 3, rarity: 'rare',      svg: '<path d="M30 37 C31 17 45 11 60 11 C75 11 89 17 90 37 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2"/><path d="M25 36 Q60 28 99 38 Q84 44 60 41 Q38 40 25 36 Z" fill="#0369a1"/><polygon points="60,18 62,23 67,23 63,26 64.5,31 60,28 55.5,31 57,26 53,23 58,23" fill="#fde047"/>', backSvg: '' },
{ id: 'hat_grad',       name: 'کلاه فارغ‌التحصیلی 🎓',  price: 1550, minRank: 3, rarity: 'rare',      svg: '<polygon points="60,7 96,21 60,34 24,21" fill="#1e293b" stroke="#0f172a" stroke-width="2"/><path d="M39 27 V36 Q60 42 81 36 V27" fill="#334155"/><path d="M90 23 V42" stroke="#facc15" stroke-width="2.4"/><circle cx="90" cy="43" r="3.4" fill="#facc15"/>', backSvg: '' },
{ id: 'hat_ninja',      name: 'هدبند نینجا 🥷',         price: 1700, minRank: 3, rarity: 'epic',      svg: '<path d="M30 35 Q60 28 90 35 L90 43 Q60 38 30 43 Z" fill="#dc2626"/><rect x="50" y="32.5" width="20" height="9" rx="2.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/><circle cx="54" cy="37" r="1.1" fill="#475569"/><circle cx="66" cy="37" r="1.1" fill="#475569"/>', backSvg: '' },
{ id: 'hat_pirate',     name: 'کلاه کاپیتان دریا 🏴‍☠️', price: 2300, minRank: 4, rarity: 'epic',      svg: '<path d="M22 36 C25 14 44 10 60 15 C76 10 95 14 98 36 Q60 28 22 36 Z" fill="#18181b" stroke="#facc15" stroke-width="2"/><circle cx="60" cy="23" r="5" fill="#ffffff"/><circle cx="58.3" cy="22.5" r="1.2" fill="#0f172a"/><circle cx="61.7" cy="22.5" r="1.2" fill="#0f172a"/>', backSvg: '' },
{ id: 'hat_wizard',     name: 'کلاه جادوگر کیهانی 🧙',  price: 2900, minRank: 5, rarity: 'epic',      svg: '<ellipse cx="60" cy="31" rx="40" ry="7.5" fill="#4c1d95" stroke="#a855f7" stroke-width="2"/><path d="M35 30 L63 1 L85 30 Z" fill="#5b21b6" stroke="#c084fc" stroke-width="2"/><path d="M39 28 Q60 24 81 28" stroke="#facc15" stroke-width="3.6" fill="none"/><polygon points="60,11 62,16.5 67.5,16.5 63,20 64.5,25.5 60,22 55.5,25.5 57,20 52.5,16.5 58,16.5" fill="#fde047"/>', backSvg: '' },
{ id: 'hat_astro_helm', name: 'کلاه فضانوردی شیشه‌ای 👩‍🚀', price: 3200, minRank: 4, rarity: 'epic',  svg: '<circle cx="60" cy="54" r="35" fill="rgba(186,230,253,0.20)" stroke="#e2e8f0" stroke-width="3.5"/><path d="M36 36 Q46 25 60 24" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/><circle cx="94" cy="48" r="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/>', backSvg: '' },
{ id: 'hat_crown',      name: 'تاج پادشاهی طلایی 👑',   price: 4500, minRank: 6, rarity: 'legendary', svg: '<polygon points="35,29 38,7 51,19 60,4 69,19 82,7 85,29" fill="#facc15" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/><rect x="35" y="25" width="50" height="5" rx="2" fill="#eab308" stroke="#92400e" stroke-width="1.4"/><circle cx="60" cy="19" r="3.4" fill="#ef4444"/><circle cx="46" cy="21" r="2.4" fill="#38bdf8"/><circle cx="74" cy="21" r="2.4" fill="#38bdf8"/>', backSvg: '' }
],
frame: [
{ id: 'fr_none',     name: 'قاب ساده',                price: 0,    minRank: 1, rarity: 'common',    cls: '' },
{ id: 'fr_leaf',     name: 'قاب برگ‌بو طلایی 🌿',     price: 650,  minRank: 2, rarity: 'rare',      cls: 'fr-leaf' },
{ id: 'fr_ice',      name: 'قاب کریستال یخی ❄️',      price: 1200, minRank: 3, rarity: 'rare',      cls: 'fr-ice' },
{ id: 'fr_cyber',    name: 'قاب نئون سایبری 🕹️',     price: 1750, minRank: 3, rarity: 'epic',      cls: 'fr-cyber' },
{ id: 'fr_electric', name: 'قاب رعدوبرق ⚡',          price: 2100, minRank: 4, rarity: 'epic',      cls: 'fr-electric' },
{ id: 'fr_fire',     name: 'قاب حلقه آتشین 🔥',       price: 3400, minRank: 5, rarity: 'epic',      cls: 'fr-fire' },
{ id: 'fr_rainbow',  name: 'قاب رنگین‌کمان زنده 🌈',  price: 3900, minRank: 5, rarity: 'legendary', cls: 'fr-rainbow' },
{ id: 'fr_galaxy',   name: 'قاب کهکشان بنفش 🌌',      price: 4800, minRank: 6, rarity: 'legendary', cls: 'fr-galaxy' },
{ id: 'fr_diamond',  name: 'قاب الماس افسانه‌ای 💎',  price: 7500, minRank: 7, rarity: 'legendary', cls: 'fr-diamond' }
],
pet: [
{ id: 'pet_none',    name: 'بدون همراه',           price: 0,    minRank: 1, rarity: 'common',    svg: '' },
{ id: 'pet_cat',     name: 'گربه نارنجی بانمک 🐱', price: 550,  minRank: 1, rarity: 'common',    svg: '<svg viewBox="0 0 40 40"><polygon points="7,16 11,4 18,12" fill="#fb923c"/><polygon points="33,16 29,4 22,12" fill="#fb923c"/><circle cx="20" cy="22" r="13.5" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/><circle cx="15" cy="20" r="2.4" fill="#0f172a"/><circle cx="15.7" cy="19.3" r="0.8" fill="#fff"/><circle cx="25" cy="20" r="2.4" fill="#0f172a"/><circle cx="25.7" cy="19.3" r="0.8" fill="#fff"/><polygon points="18,24 22,24 20,26.8" fill="#ec4899"/><path d="M16 28.5 Q20 31.5 24 28.5" fill="none" stroke="#7c2d12" stroke-width="1.5" stroke-linecap="round"/></svg>' },
{ id: 'pet_bunny',   name: 'خرگوش سفید 🐰',        price: 700,  minRank: 1, rarity: 'common',    svg: '<svg viewBox="0 0 40 40"><ellipse cx="14" cy="11" rx="4" ry="9.5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3"/><ellipse cx="14" cy="11" rx="2" ry="6" fill="#fbcfe8"/><ellipse cx="26" cy="11" rx="4" ry="9.5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3"/><ellipse cx="26" cy="11" rx="2" ry="6" fill="#fbcfe8"/><circle cx="20" cy="24" r="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/><circle cx="15.5" cy="22.5" r="2" fill="#0f172a"/><circle cx="24.5" cy="22.5" r="2" fill="#0f172a"/><ellipse cx="20" cy="26" rx="2.2" ry="1.5" fill="#f472b6"/></svg>' },
{ id: 'pet_owl',     name: 'جغد دانا 🦉',          price: 950,  minRank: 2, rarity: 'rare',      svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="14" fill="#92400e" stroke="#451a03" stroke-width="1.5"/><circle cx="14.5" cy="19" r="5.2" fill="#fef3c7"/><circle cx="25.5" cy="19" r="5.2" fill="#fef3c7"/><circle cx="14.5" cy="19" r="2.5" fill="#0f172a"/><circle cx="25.5" cy="19" r="2.5" fill="#0f172a"/><polygon points="17.5,23.5 22.5,23.5 20,28.5" fill="#f59e0b"/></svg>' },
{ id: 'pet_panda',   name: 'پاندای مهربون 🐼',     price: 1200, minRank: 2, rarity: 'rare',      svg: '<svg viewBox="0 0 40 40"><circle cx="10" cy="12" r="5" fill="#18181b"/><circle cx="30" cy="12" r="5" fill="#18181b"/><circle cx="20" cy="22" r="13.5" fill="#ffffff" stroke="#334155" stroke-width="1.4"/><ellipse cx="14.5" cy="20.5" rx="4" ry="4.8" fill="#18181b" transform="rotate(-15 14.5 20.5)"/><ellipse cx="25.5" cy="20.5" rx="4" ry="4.8" fill="#18181b" transform="rotate(15 25.5 20.5)"/><circle cx="15" cy="20" r="1.4" fill="#ffffff"/><circle cx="25" cy="20" r="1.4" fill="#ffffff"/><ellipse cx="20" cy="25.5" rx="2.5" ry="1.8" fill="#18181b"/></svg>' },
{ id: 'pet_fox',     name: 'روباه زرنگ 🦊',        price: 1600, minRank: 3, rarity: 'rare',      svg: '<svg viewBox="0 0 40 40"><polygon points="6,16 9,4 18,12" fill="#ea580c"/><polygon points="34,16 31,4 22,12" fill="#ea580c"/><polygon points="7,17 20,34 33,17 20,10" fill="#f97316" stroke="#7c2d12" stroke-width="1.5"/><polygon points="13,24 20,34 27,24 20,26" fill="#ffffff"/><circle cx="15" cy="19" r="2.2" fill="#0f172a"/><circle cx="25" cy="19" r="2.2" fill="#0f172a"/><circle cx="20" cy="27" r="2" fill="#0f172a"/></svg>' },
{ id: 'pet_bot',     name: 'ربات پرنده هوشمند 🤖', price: 2400, minRank: 4, rarity: 'epic',      svg: '<svg viewBox="0 0 40 40"><line x1="20" y1="4" x2="20" y2="10" stroke="#38bdf8" stroke-width="2.2"/><circle cx="20" cy="4" r="2.7" fill="#38bdf8"/><rect x="7" y="10" width="26" height="22" rx="7" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/><rect x="11" y="15" width="18" height="9" rx="4" fill="#0f172a"/><circle cx="16" cy="19.5" r="2.4" fill="#22d3ee"/><circle cx="24" cy="19.5" r="2.4" fill="#22d3ee"/><path d="M15 28 H25" stroke="#334155" stroke-width="2" stroke-linecap="round"/></svg>' },
{ id: 'pet_unicorn', name: 'تک‌شاخ جادویی 🦄',     price: 3100, minRank: 5, rarity: 'epic',      svg: '<svg viewBox="0 0 40 40"><polygon points="20,2 16,13 24,13" fill="#facc15" stroke="#b45309" stroke-width="1.2"/><circle cx="20" cy="23" r="12.5" fill="#ffffff" stroke="#c084fc" stroke-width="1.6"/><path d="M11 15 Q20 10 29 15" fill="none" stroke="#ec4899" stroke-width="3.2" stroke-linecap="round"/><circle cx="15.5" cy="22" r="2.1" fill="#4c1d95"/><circle cx="24.5" cy="22" r="2.1" fill="#4c1d95"/><path d="M17 28 Q20 30.5 23 28" fill="none" stroke="#ec4899" stroke-width="1.6" stroke-linecap="round"/></svg>' },
{ id: 'pet_phoenix', name: 'ققنوس آتشین 🔥',       price: 3800, minRank: 5, rarity: 'legendary', svg: '<svg viewBox="0 0 40 40"><path d="M8 22 Q4 12 14 14 Q20 4 26 14 Q36 12 32 22 Q28 34 20 35 Q12 34 8 22 Z" fill="#f97316" stroke="#b91c1c" stroke-width="1.5"/><circle cx="15.5" cy="20" r="2.3" fill="#fef08a"/><circle cx="24.5" cy="20" r="2.3" fill="#fef08a"/><polygon points="18,24 22,24 20,29" fill="#fde047"/></svg>' },
{ id: 'pet_dragon',  name: 'اژدهای افسانه‌ای 🐉',  price: 4400, minRank: 6, rarity: 'legendary', svg: '<svg viewBox="0 0 40 40"><polygon points="8,14 4,5 15,11" fill="#facc15"/><polygon points="32,14 36,5 25,11" fill="#facc15"/><circle cx="20" cy="22" r="13" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/><circle cx="15" cy="19" r="2.6" fill="#fef08a"/><circle cx="15" cy="19" r="1.2" fill="#dc2626"/><circle cx="25" cy="19" r="2.6" fill="#fef08a"/><circle cx="25" cy="19" r="1.2" fill="#dc2626"/><path d="M14 27 Q20 31 26 27" fill="none" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/></svg>' }
],
glasses: [
{ id: 'gl_none',  name: 'بدون عینک',            price: 0,    minRank: 1, rarity: 'common',    svg: '' },
{ id: 'gl_nerd',  name: 'عینک گرد باهوش 👓',    price: 550,  minRank: 1, rarity: 'common',    svg: '<circle cx="48" cy="54" r="9.6" fill="rgba(255,255,255,0.22)" stroke="#1e293b" stroke-width="2.6"/><circle cx="72" cy="54" r="9.6" fill="rgba(255,255,255,0.22)" stroke="#1e293b" stroke-width="2.6"/><path d="M57.6 54 H62.4 M33 52 L38.4 53 M87 52 L81.6 53" stroke="#1e293b" stroke-width="2.6"/>' },
{ id: 'gl_cat',   name: 'عینک فشن گربه‌ای',     price: 850,  minRank: 2, rarity: 'rare',      svg: '<path d="M35 49 Q47 45 57 52 Q56 62 46 61 Q36 60 35 49 Z" fill="rgba(236,72,153,0.24)" stroke="#be185d" stroke-width="2.4"/><path d="M85 49 Q73 45 63 52 Q64 62 74 61 Q84 60 85 49 Z" fill="rgba(236,72,153,0.24)" stroke="#be185d" stroke-width="2.4"/><line x1="57" y1="53" x2="63" y2="53" stroke="#be185d" stroke-width="2.4"/>' },
{ id: 'gl_heart', name: 'عینک قلبی صورتی 💖',   price: 1100, minRank: 2, rarity: 'rare',      svg: '<path d="M48 61 C40 56 38 48 43 46 C46 45 48 48 48 48 C48 48 50 45 53 46 C58 48 56 56 48 61 Z" fill="rgba(244,63,94,0.65)" stroke="#be123c" stroke-width="1.8"/><path d="M72 61 C64 56 62 48 67 46 C70 45 72 48 72 48 C72 48 74 45 77 46 C82 48 80 56 72 61 Z" fill="rgba(244,63,94,0.65)" stroke="#be123c" stroke-width="1.8"/><line x1="56" y1="51" x2="64" y2="51" stroke="#be123c" stroke-width="2.2"/>' },
{ id: 'gl_sun',   name: 'عینک آفتابی خفن 🕶️',   price: 1300, minRank: 3, rarity: 'rare',      svg: '<rect x="36" y="47" width="22" height="13.5" rx="4.5" fill="#09090b" stroke="#475569" stroke-width="2"/><rect x="62" y="47" width="22" height="13.5" rx="4.5" fill="#09090b" stroke="#475569" stroke-width="2"/><line x1="58" y1="51.5" x2="62" y2="51.5" stroke="#475569" stroke-width="2.6"/><path d="M40 50 L47 57 M66 50 L73 57" stroke="rgba(255,255,255,0.48)" stroke-width="2" stroke-linecap="round"/>' },
{ id: 'gl_pixel', name: 'عینک پیکسلی 8-Bit',    price: 2100, minRank: 4, rarity: 'epic',      svg: '<path d="M34 48 H86 V54 H81 V58 H63 V54 H57 V58 H39 V54 H34 Z" fill="#09090b"/><rect x="41" y="50" width="4" height="3" fill="#fff"/><rect x="47" y="52" width="4" height="3" fill="#fff"/><rect x="65" y="50" width="4" height="3" fill="#fff"/><rect x="71" y="52" width="4" height="3" fill="#fff"/>' },
{ id: 'gl_cyber', name: 'عینک سایبری نئونی',    price: 2600, minRank: 4, rarity: 'epic',      svg: '<polygon points="34,47 86,47 82,60 64,60 60,55 56,60 38,60" fill="rgba(6,182,212,0.84)" stroke="#e0f2fe" stroke-width="2.2"/><path d="M40 51 H72" stroke="#ffffff" stroke-width="2.3" opacity="0.75" stroke-linecap="round"/>' },
{ id: 'gl_vr',    name: 'هدست واقعیت مجازی 🥽', price: 3100, minRank: 5, rarity: 'epic',      svg: '<rect x="31" y="44" width="58" height="20" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/><rect x="36" y="48" width="48" height="12" rx="5" fill="#0f172a"/><path d="M41 54 H79" stroke="#22d3ee" stroke-width="3" stroke-linecap="round"/><circle cx="77" cy="54" r="2.2" fill="#e879f9"/>' },
{ id: 'gl_gold',  name: 'عینک ستاره‌ای طلایی ⭐', price: 3600, minRank: 5, rarity: 'legendary', svg: '<polygon points="48,43 51,50 58,50 52,55 54,62 48,58 42,62 44,55 38,50 45,50" fill="rgba(250,204,21,0.8)" stroke="#b45309" stroke-width="2"/><polygon points="72,43 75,50 82,50 76,55 78,62 72,58 66,62 68,55 62,50 69,50" fill="rgba(250,204,21,0.8)" stroke="#b45309" stroke-width="2"/><line x1="56" y1="53" x2="64" y2="53" stroke="#b45309" stroke-width="2.5"/>' }
],
outfit: [
{ id: 'out_tee',       name: 'تی‌شرت اسپرت سبز',       price: 0,    minRank: 1, rarity: 'common',    svg: '<path d="M18 122 C20 92 38 85 60 85 C82 85 100 92 102 122 Z" fill="#16a34a" stroke="#14532d" stroke-width="2"/><path d="M23 102 L38 96 M97 102 L82 96" stroke="#bbf7d0" stroke-width="3.5" stroke-linecap="round"/><path d="M47 85 Q60 96 73 85" fill="none" stroke="#ffffff" stroke-width="3.4"/>' },
{ id: 'out_uniform',   name: 'روپوش شیک مدرسه 🎒',     price: 350,  minRank: 1, rarity: 'common',    svg: '<path d="M18 122 C20 92 38 85 60 85 C82 85 100 92 102 122 Z" fill="#1e3a8a" stroke="#172554" stroke-width="2"/><polygon points="48,85 60,104 72,85" fill="#ffffff"/><polygon points="48,85 38,97 53,101" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/><polygon points="72,85 82,97 67,101" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/><circle cx="60" cy="109" r="2.2" fill="#fde047"/><circle cx="60" cy="117" r="2.2" fill="#fde047"/>' },
{ id: 'out_denim',     name: 'کاپشن جین مدرن 👖',      price: 550,  minRank: 1, rarity: 'common',    svg: '<path d="M18 122 C20 92 38 85 60 85 C82 85 100 92 102 122 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/><rect x="48" y="86" width="24" height="36" fill="#f8fafc"/><path d="M46 86 L43 122 M74 86 L77 122" stroke="#1d4ed8" stroke-width="4"/><circle cx="43" cy="102" r="2" fill="#facc15"/><circle cx="77" cy="102" r="2" fill="#facc15"/><path d="M47 86 L36 96 L46 101 M73 86 L84 96 L74 101" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.3"/>' },
{ id: 'out_hoodie',    name: 'هودی دو رنگ اسپرت',      price: 750,  minRank: 2, rarity: 'rare',      svg: '<path d="M17 122 C19 91 36 85 60 85 C84 85 101 91 103 122 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/><path d="M42 86 Q60 102 78 86" fill="none" stroke="#38bdf8" stroke-width="4.5"/><line x1="52" y1="96" x2="52" y2="114" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/><line x1="68" y1="96" x2="68" y2="114" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/><circle cx="52" cy="115" r="2.2" fill="#38bdf8"/><circle cx="68" cy="115" r="2.2" fill="#38bdf8"/>' },
{ id: 'out_red',       name: 'پیراهن فوتبالی قرمز ۱۰', price: 850,  minRank: 2, rarity: 'rare',      svg: '<path d="M18 122 C20 92 36 86 60 86 C84 86 100 92 102 122 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/><path d="M22 102 L40 90 M98 102 L80 90" stroke="#ffffff" stroke-width="3"/><path d="M48 86 L60 97 L72 86" fill="none" stroke="#fde047" stroke-width="3.5"/><text x="60" y="116" text-anchor="middle" fill="#fde047" font-size="16" font-weight="900" font-family="sans-serif">10</text>' },
{ id: 'out_blue',      name: 'پیراهن فوتبالی آبی ۷',   price: 850,  minRank: 2, rarity: 'rare',      svg: '<path d="M18 122 C20 92 36 86 60 86 C84 86 100 92 102 122 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/><path d="M22 102 L40 90 M98 102 L80 90" stroke="#38bdf8" stroke-width="3"/><path d="M48 86 L60 97 L72 86" fill="none" stroke="#ffffff" stroke-width="3.5"/><text x="60" y="116" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="900" font-family="sans-serif">7</text>' },
{ id: 'out_varsity',   name: 'ژاکت کالج و دانشگاه 🧥', price: 1100, minRank: 2, rarity: 'rare',      svg: '<path d="M17 122 C19 92 36 85 60 85 C84 85 101 92 103 122 Z" fill="#f5f5f4" stroke="#991b1b" stroke-width="2"/><path d="M36 86 H84 L86 122 H34 Z" fill="#b91c1c"/><line x1="60" y1="90" x2="60" y2="122" stroke="#f5f5f4" stroke-width="2.5"/><text x="47" y="109" text-anchor="middle" fill="#fde047" font-size="13" font-weight="900" font-family="sans-serif">P</text><circle cx="60" cy="99" r="1.8" fill="#fde047"/><circle cx="60" cy="110" r="1.8" fill="#fde047"/>' },
{ id: 'out_doctor',    name: 'روپوش پزشک با گوشی 🩺',  price: 1350, minRank: 2, rarity: 'rare',      svg: '<path d="M17 122 C19 91 36 85 60 85 C84 85 101 91 103 122 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><polygon points="50,86 60,115 70,86" fill="#38bdf8"/><path d="M44 87 C42 106 49 112 53 108" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/><path d="M76 87 C78 106 71 112 67 108" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/><circle cx="72" cy="110" r="4.5" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/><rect x="34" y="106" width="12" height="9" rx="2" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/><path d="M39 109 V113 M37 111 H41" stroke="#ef4444" stroke-width="1.6"/>' },
{ id: 'out_scientist', name: 'روپوش دانشمند خلاق 🧪',   price: 1500, minRank: 3, rarity: 'rare',      svg: '<path d="M17 122 C19 91 36 85 60 85 C84 85 101 91 103 122 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><polygon points="48,86 60,114 72,86" fill="#7c3aed"/><polygon points="57,91 63,91 64,113 60,118 56,113" fill="#22c55e"/><rect x="74" y="101" width="11" height="14" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/><rect x="78" y="96" width="4" height="10" rx="2" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>' },
{ id: 'out_pilot',     name: 'کاپشن خلبانی چرم ✈️',    price: 1850, minRank: 3, rarity: 'epic',      svg: '<path d="M17 122 C19 91 36 85 60 85 C84 85 101 91 103 122 Z" fill="#78350f" stroke="#451a03" stroke-width="2"/><path d="M40 86 Q60 100 80 86 L74 98 Q60 104 46 98 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><line x1="60" y1="99" x2="60" y2="122" stroke="#facc15" stroke-width="2.2"/><path d="M72 106 L82 103 L79 109 Z" fill="#fde047"/>' },
{ id: 'out_gamer',     name: 'هودی گیمری نئونی 🎮',    price: 2050, minRank: 3, rarity: 'epic',      svg: '<path d="M17 122 C19 91 36 85 60 85 C84 85 101 91 103 122 Z" fill="#0f172a" stroke="#22d3ee" stroke-width="2.2"/><path d="M42 86 Q60 101 78 86" fill="none" stroke="#e879f9" stroke-width="4"/><path d="M24 108 L40 98 M96 108 L80 98" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round"/><rect x="50" y="103" width="20" height="12" rx="5" fill="#1e293b" stroke="#e879f9" stroke-width="1.5"/><circle cx="55" cy="109" r="1.8" fill="#22d3ee"/><circle cx="65" cy="109" r="1.8" fill="#f43f5e"/>' },
{ id: 'out_suit',      name: 'کت و شلوار رسمی 👔',     price: 2200, minRank: 4, rarity: 'epic',      svg: '<path d="M17 122 C19 92 36 86 60 86 C84 86 101 92 103 122 Z" fill="#0f172a"/><polygon points="47,86 60,115 73,86" fill="#ffffff"/><polygon points="57,90 63,90 65,113 60,119 55,113" fill="#ef4444"/><polygon points="47,86 40,103 55,109" fill="#1e293b"/><polygon points="73,86 80,103 65,109" fill="#1e293b"/><polygon points="75,107 84,107 82,111 76,111" fill="#facc15"/>' },
{ id: 'out_ninja',     name: 'لباس نینجای شب 🥷',      price: 2450, minRank: 4, rarity: 'epic',      svg: '<path d="M16 122 C18 91 36 85 60 85 C84 85 102 91 104 122 Z" fill="#18181b" stroke="#3f3f46" stroke-width="2"/><path d="M36 87 L84 122 M84 87 L36 122" stroke="#dc2626" stroke-width="5"/><circle cx="60" cy="104" r="5" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>' },
{ id: 'out_astro',     name: 'لباس فضانوردی NASA 🚀',  price: 2700, minRank: 4, rarity: 'epic',      svg: '<path d="M15 122 C17 91 36 85 60 85 C84 85 103 91 105 122 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/><path d="M41 87 Q60 97 79 87" fill="none" stroke="#ef4444" stroke-width="4.5"/><rect x="46" y="100" width="28" height="15" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/><circle cx="53" cy="107.5" r="2.7" fill="#0ea5e9"/><circle cx="60" cy="107.5" r="2.7" fill="#22c55e"/><circle cx="67" cy="107.5" r="2.7" fill="#ef4444"/>' },
{ id: 'out_wizard',    name: 'ردای جادوگر ستاره‌ای 🧙', price: 3100, minRank: 5, rarity: 'epic',     svg: '<path d="M15 122 C18 90 36 85 60 85 C84 85 102 90 105 122 Z" fill="#4c1d95" stroke="#c084fc" stroke-width="2.2"/><path d="M46 86 L60 122 L74 86" fill="#6d28d9" stroke="#facc15" stroke-width="2"/><polygon points="60,96 64,104 60,112 56,104" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/><circle cx="40" cy="106" r="2" fill="#fde047"/><circle cx="80" cy="108" r="2" fill="#fde047"/>' },
{ id: 'out_hero',      name: 'شنل ابرقهرمانی 🦸',      price: 3600, minRank: 5, rarity: 'legendary', svg: '<path d="M10 122 L25 86 H95 L110 122 Z" fill="#dc2626"/><path d="M21 122 C23 93 38 87 60 87 C82 87 97 93 99 122 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.5"/><polygon points="60,93 71,103 60,117 49,103" fill="#facc15" stroke="#ffffff" stroke-width="1.6"/><polygon points="61,97 56,105 60,105 58.5,112 64.5,103.5 60.5,103.5" fill="#dc2626"/>' },
{ id: 'out_armor',     name: 'زره طلایی شوالیه 🛡️',    price: 4900, minRank: 6, rarity: 'legendary', svg: '<path d="M15 122 C17 91 36 85 60 85 C84 85 103 91 105 122 Z" fill="#334155" stroke="#facc15" stroke-width="3"/><path d="M22 94 L42 86 L46 104 L24 108 Z M98 94 L78 86 L74 104 L96 108 Z" fill="#facc15" stroke="#92400e" stroke-width="1.6"/><path d="M60 90 V122" stroke="#facc15" stroke-width="4"/><polygon points="60,98 66,105 60,113 54,105" fill="#ef4444" stroke="#fef08a" stroke-width="1.4"/>' },
{ id: 'out_royal',     name: 'ردای مخمل سلطنتی 👑',    price: 6200, minRank: 6, rarity: 'legendary', svg: '<path d="M12 122 C16 90 35 84 60 84 C85 84 104 90 108 122 Z" fill="#7f1d1d" stroke="#facc15" stroke-width="2.5"/><path d="M32 86 Q60 104 88 86 L94 101 Q60 116 26 101 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><circle cx="44" cy="95" r="2" fill="#0f172a"/><circle cx="60" cy="100" r="2" fill="#0f172a"/><circle cx="76" cy="95" r="2" fill="#0f172a"/><circle cx="60" cy="112" r="5.5" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>' }
]
};
const _charSvgCache = new Map();
function buildCharacterSvg(cfg) {
const cacheKey = (!cfg || cfg.blank) ? 'blank' : `${cfg.bg}|${cfg.skin}|${cfg.eyes}|${cfg.nose}|${cfg.mouth}|${cfg.hair}|${cfg.hat || 'hat_none'}|${cfg.glasses}|${cfg.outfit}`;
if (_charSvgCache.has(cacheKey)) return _charSvgCache.get(cacheKey);
const _out = _buildCharacterSvgUncached(cfg);
if (_charSvgCache.size > 260) _charSvgCache.clear();
_charSvgCache.set(cacheKey, _out);
return _out;
}
function _buildCharacterSvgUncached(cfg) {
if (!cfg || cfg.blank) {
return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bl_bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient>
            <linearGradient id="bl_fig" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#e2e8f0"/></linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#bl_bg)"/>
          <path d="M20 122 C22 93 38 83 60 83 C82 83 98 93 100 122 Z" fill="url(#bl_fig)" stroke="#64748b" stroke-width="2"/>
          <ellipse cx="60" cy="52" rx="23" ry="25" fill="url(#bl_fig)" stroke="#64748b" stroke-width="2"/>
        </svg>`;
}
const bg = (AVATAR_PARTS.bg.find(x => x.id === cfg.bg) || AVATAR_PARTS.bg[0]).svg;
const sk = AVATAR_PARTS.skin.find(x => x.id === cfg.skin) || AVATAR_PARTS.skin[0];
const ey = (AVATAR_PARTS.eyes.find(x => x.id === cfg.eyes) || AVATAR_PARTS.eyes[0]).svg;
const ns = (AVATAR_PARTS.nose.find(x => x.id === cfg.nose) || AVATAR_PARTS.nose[0]).svg;
const mt = (AVATAR_PARTS.mouth.find(x => x.id === cfg.mouth) || AVATAR_PARTS.mouth[0]).svg;
const hrObj = AVATAR_PARTS.hair.find(x => x.id === cfg.hair) || AVATAR_PARTS.hair[0];
const hatObj = AVATAR_PARTS.hat.find(x => x.id === (cfg.hat || 'hat_none')) || AVATAR_PARTS.hat[0];
const gl = (AVATAR_PARTS.glasses.find(x => x.id === cfg.glasses) || AVATAR_PARTS.glasses[0]).svg;
const ot = (AVATAR_PARTS.outfit.find(x => x.id === cfg.outfit) || AVATAR_PARTS.outfit[0]).svg;
const hideHairForHijab = hatObj.id === 'hat_maqnaeh' || hatObj.id === 'hat_scarf';
const c0 = sk.c0 || sk.c1;
return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="sk3d" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="${c0}"/>
            <stop offset="56%" stop-color="${sk.c1}"/>
            <stop offset="100%" stop-color="${sk.c2}"/>
          </radialGradient>
          <radialGradient id="blushL" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${sk.cheek}" stop-opacity="0.48"/>
            <stop offset="100%" stop-color="${sk.cheek}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        ${bg}
        ${hideHairForHijab ? (hatObj.backSvg || '') : (hrObj.backSvg || '')}
        <g class="av-live-body">
          ${ot}
        </g>
        <g class="av-live-head">
          <rect x="51" y="75" width="18" height="17" rx="7" fill="${sk.c2}"/>
          <ellipse cx="60" cy="83" rx="10" ry="4" fill="rgba(15,23,42,0.18)"/>
          <ellipse cx="32.5" cy="56" rx="6.2" ry="7.8" fill="${sk.c2}" stroke="rgba(15,23,42,0.15)" stroke-width="1.2"/>
          <path d="M31.5 53 Q34.5 56 32 59" fill="none" stroke="rgba(15,23,42,0.22)" stroke-width="1.4" stroke-linecap="round"/>
          <ellipse cx="87.5" cy="56" rx="6.2" ry="7.8" fill="${sk.c2}" stroke="rgba(15,23,42,0.15)" stroke-width="1.2"/>
          <path d="M88.5 53 Q85.5 56 88 59" fill="none" stroke="rgba(15,23,42,0.22)" stroke-width="1.4" stroke-linecap="round"/>
          <ellipse cx="60" cy="54" rx="27.5" ry="30.5" fill="url(#sk3d)" stroke="rgba(15,23,42,0.18)" stroke-width="1.8"/>
          <ellipse cx="52" cy="36" rx="9" ry="4.5" fill="#ffffff" opacity="0.24" transform="rotate(-12 52 36)"/>
          <ellipse cx="42" cy="64" rx="7" ry="4.2" fill="url(#blushL)"/>
          <ellipse cx="78" cy="64" rx="7" ry="4.2" fill="url(#blushL)"/>
          ${sk.extraSvg || ''}
          <g class="av-live-eyes">${ey}</g>
          ${ns}
          ${mt}
          ${hideHairForHijab ? '' : (hrObj.svg || '')}
          ${gl}
          ${hatObj.svg || ''}
        </g>
      </svg>`;
}
const SHOP_BUNDLES = [
{
id: 'bun_doctor',
name: 'پکیج پزشک و دانشمند آینده 🩺',
desc: 'ظاهر حرفه‌ای پزشک با عینک باهوش، جغد دانا و پس‌زمینه اقیانوس!',
bannerPreview: 'ocean',
discountPct: 28,
minRank: 2,
rarity: 'rare',
items: [
{ kind: 'part', cat: 'outfit', id: 'out_doctor' },
{ kind: 'part', cat: 'glasses', id: 'gl_nerd' },
{ kind: 'part', cat: 'pet', id: 'pet_owl' },
{ kind: 'banner', id: 'ocean' }
]
},
{
id: 'bun_gamer',
name: 'پکیج گیمر نئونی حرفه‌ای 🎮',
desc: 'هودی گیمری، هدفون نئونی، قاب سایبری + پس‌زمینه سایبری و فونت نورانی!',
bannerPreview: 'cyber',
discountPct: 30,
minRank: 3,
rarity: 'epic',
items: [
{ kind: 'part', cat: 'outfit', id: 'out_gamer' },
{ kind: 'part', cat: 'hat', id: 'hat_headphones' },
{ kind: 'part', cat: 'frame', id: 'fr_cyber' },
{ kind: 'banner', id: 'cyber' },
{ kind: 'font', id: 'glow' }
]
},
{
id: 'bun_astro',
name: 'پکیج فضانورد کهکشانی 🚀',
desc: 'لباس و کلاه فضانوردی شیشه‌ای همراه با ربات پرنده و پس‌زمینه شب کهکشانی!',
bannerPreview: 'galaxy',
discountPct: 30,
minRank: 4,
rarity: 'epic',
items: [
{ kind: 'part', cat: 'outfit', id: 'out_astro' },
{ kind: 'part', cat: 'hat', id: 'hat_astro_helm' },
{ kind: 'part', cat: 'pet', id: 'pet_bot' },
{ kind: 'part', cat: 'bg', id: 'bg_dark' }
]
},
{
id: 'bun_legend',
name: 'پکیج افسانه طلایی 👑',
desc: 'ردای مخمل سلطنتی، تاج طلایی، اژدهای افسانه‌ای و فونت طلایی براق!',
bannerPreview: 'gold',
discountPct: 35,
minRank: 6,
rarity: 'legendary',
items: [
{ kind: 'part', cat: 'outfit', id: 'out_royal' },
{ kind: 'part', cat: 'hat', id: 'hat_crown' },
{ kind: 'part', cat: 'pet', id: 'pet_dragon' },
{ kind: 'font', id: 'gold' }
]
}
];
const BANNER_THEMES = [
{ id: 'default', name: 'آبی زمردی کلاسیک',    cls: 'anim-bg-default', price: 0,    minRank: 1, rarity: 'common',    desc: 'پس‌زمینه روشن و تمیز با نورهای نرم' },
{ id: 'ocean',   name: 'موج‌های اقیانوس 🌊',  cls: 'anim-bg-ocean',   price: 650,  minRank: 1, rarity: 'common',    desc: 'موج‌های زنده دریا و حباب‌های شناور' },
{ id: 'sakura',  name: 'بارش شکوفه بهاری 🌸', cls: 'anim-bg-sakura',  price: 850,  minRank: 2, rarity: 'rare',      desc: 'گلبرگ‌های صورتی در حال بارش روی آسمان غروب' },
{ id: 'aurora',  name: 'شفق قطبی زنده 🌈',    cls: 'anim-bg-aurora',  price: 1100, minRank: 2, rarity: 'rare',      desc: 'پرده نورهای سبز و بنفش قطبی در شب پرستاره' },
{ id: 'ice',     name: 'بوران و برف یخی ❄️',  cls: 'anim-bg-ice',     price: 1500, minRank: 3, rarity: 'rare',      desc: 'دانه‌های برف در حال بارش و درخشش کریستال یخ' },
{ id: 'cyber',   name: 'شبکه نئونی سایبری 🕹️', cls: 'anim-bg-cyber',   price: 2100, minRank: 3, rarity: 'epic',      desc: 'خطوط لیزری نئونی و اسکنر دیجیتال آینده' },
{ id: 'thunder', name: 'طوفان رعدوبرق ⚡',    cls: 'anim-bg-thunder', price: 2600, minRank: 4, rarity: 'epic',      desc: 'آذرخش‌های واقعی، ابر طوفانی و رگبار باران' },
{ id: 'fire',    name: 'شعله‌های زنده آتش 🔥', cls: 'anim-bg-fire',    price: 4200, minRank: 5, rarity: 'epic',      desc: 'زبانه‌های واقعی آتش و جرقه‌های سوزان در حال صعود' },
{ id: 'galaxy',  name: 'کهکشان و شهاب‌سنگ 🌌', cls: 'anim-bg-galaxy',  price: 6000, minRank: 6, rarity: 'legendary', desc: 'سحابی کیهانی، ستاره‌های چشمک‌زن و عبور شهاب‌سنگ' },
{ id: 'gold',    name: 'تلالو طلایی سلطنتی ✨', cls: 'anim-bg-gold',   price: 9000, minRank: 7, rarity: 'legendary', desc: 'پرتوهای نور خورشید و درخشش الماس‌های طلایی' }
];
const NAME_FONTS = [
{ id: 'normal',  name: 'ساده و تمیز',       cls: 'font-normal',  price: 0,    minRank: 1, rarity: 'common' },
{ id: 'emerald', name: 'فونت زمردی درخشان 💚', cls: 'font-emerald', price: 950,  minRank: 2, rarity: 'rare' },
{ id: 'ice',     name: 'فونت یخی بلوری ❄️',  cls: 'font-ice',     price: 1400, minRank: 3, rarity: 'rare' },
{ id: 'glow',    name: 'فونت نئون نورانی ✨', cls: 'font-glow',    price: 2200, minRank: 4, rarity: 'epic' },
{ id: 'royal',   name: 'فونت سلطنتی بنفش 🔮', cls: 'font-royal',   price: 2800, minRank: 4, rarity: 'epic' },
{ id: 'fire',    name: 'فونت آتیشی سوزان 🔥', cls: 'font-fire',    price: 3600, minRank: 5, rarity: 'epic' },
{ id: 'rainbow', name: 'فونت رنگین‌کمانی 🌈', cls: 'font-rainbow', price: 4000, minRank: 5, rarity: 'legendary' },
{ id: 'gold',    name: 'فونت طلایی براق 👑',  cls: 'font-gold',    price: 4500, minRank: 6, rarity: 'legendary' }
];
const LEARNING_BANK = {
math: {
0: {
notes: [
'در الگوهای عددی، ابتدا رابطه‌ی بین عددهای پشت‌سرهم را پیدا کن (جمع، تفریق، ضرب یا عددهای مربعی مثل ۱، ۴، ۹، ۱۶).',
'در الگوهای شکلی، شماره شکل را با تعداد مربع‌ها یا چوب‌کبریت‌ها مقایسه کن تا فرمول شکل nام را بسازی.',
'بخش‌پذیری بر ۲: یکان زوج باشد. بخش‌پذیری بر ۳: مجموع رقم‌ها بر ۳ بخش‌پذیر باشد. بخش‌پذیری بر ۵: یکان ۰ یا ۵ باشد.',
'عددی که هم بر ۲ و هم بر ۳ بخش‌پذیر باشد، حتماً بر ۶ نیز بخش‌پذیر است.'
],
flashcards: [
{ q: 'شرط بخش‌پذیری یک عدد بر ۳ چیست؟', a: 'مجموع رقم‌های آن عدد بر ۳ بخش‌پذیر باشد (مثلاً ۴۱۲۲ → ۴+۱+۲+۲=۹).' },
{ q: 'عددی که هم بر ۲ و هم بر ۵ بخش‌پذیر باشد، رقم یکانش چیست؟', a: 'حتماً رقم یکان آن صفر (۰) است.' },
{ q: 'در الگوی ۱، ۴، ۹، ۱۶، ... عدد پنجم کدام است؟', a: '۲۵ (زیرا ۵ × ۵ = ۲۵ است؛ این الگوی اعداد مربعی است).' },
{ q: 'کوچک‌ترین عدد سه‌رقمی بخش‌پذیر بر ۳ کدام است؟', a: '۱۰۲ (زیرا ۱ + ۰ + ۲ = ۳).' }
],
questions: [
{ id: 'm0_1', diff: 'easy', type: 'mcq', stem: 'در الگوی عددی «۳، ۷، ۱۱، ۱۵، ...» عدد بعدی کدام است؟', options: ['۱۸', '۱۹', '۲۰', '۱۷'], ans: 1, exp: 'در این الگو هر بار ۴ واحد به عدد قبلی اضافه می‌شود؛ پس ۱۵ + ۴ = ۱۹.' },
{ id: 'm0_2', diff: 'easy', type: 'mcq', stem: 'کدام عدد هم بر ۲ و هم بر ۵ بخش‌پذیر است؟', options: ['۴۵', '۳۲', '۷۰', '۲۷'], ans: 2, exp: 'عددی که هم بر ۲ و هم بر ۵ بخش‌پذیر باشد باید یکانش ۰ باشد؛ بنابراین ۷۰ درست است.' },
{ id: 'm0_3', diff: 'medium', type: 'text', stem: 'عدد ششم در الگوی اعداد مربعی (۱، ۴، ۹، ۱۶، ۲۵، ...) چند است؟ (فقط عدد را بنویس)', accepted: ['36', 'سی و شش'], exp: 'در الگوی اعداد مربعی هر شماره در خودش ضرب می‌شود: ۶ × ۶ = ۳۶.' },
{ id: 'm0_4', diff: 'medium', type: 'mcq', stem: 'کدام عدد بر ۹ بخش‌پذیر است؟', options: ['۴۱۲', '۵۳۱', '۶۲۲', '۳۱۴'], ans: 1, exp: 'مجموع رقم‌های ۵۳۱ برابر ۵+۳+۱=۹ است که بر ۹ بخش‌پذیر می‌باشد.' },
{ id: 'm0_5', diff: 'hard', type: 'mcq', stem: 'اگر در عدد سه‌رقمی ۴□۵ به‌جای مربع بزرگ‌ترین رقم ممکن را بگذاریم تا بر ۳ بخش‌پذیر شود، آن رقم چند است؟', options: ['۶', '۹', '۳', '۸'], ans: 1, exp: '۴ + ۵ = ۹ است. برای بخش‌پذیری بر ۳ می‌توانیم ۰، ۳، ۶ یا ۹ بگذاریم که بزرگ‌ترین آن ۹ است.' }
]
},
1: {
notes: [
'برای ضرب دو کسر، صورت را در صورت و مخرج را در مخرج ضرب می‌کنیم (بهتر است قبل از ضرب ساده کنیم).',
'برای تقسیم دو کسر، کسر اول را می‌نویسیم، علامت تقسیم را به ضرب تبدیل می‌کنیم و کسر دوم را معکوس می‌کنیم.',
'برای جمع و تفریق کسرها، ابتدا باید مخرج‌ها را مشترک (مساوی) کنیم و سپس صورت‌ها را جمع یا کم کنیم.',
'عدد مخلوط را قبل از ضرب و تقسیم، حتماً به کسر بزرگ‌تر از واحد تبدیل کن.'
],
flashcards: [
{ q: 'معکوس کسر ۳/۵ کدام است؟', a: '۵/۳ (جای صورت و مخرج عوض می‌شود).' },
{ q: 'حاصل ضرب هر کسر در معکوس خودش چند است؟', a: 'همیشه برابر با ۱ است.' },
{ q: 'برای تقسیم کسرها چه کار می‌کنیم؟', a: 'کسر اول را ثابت نگه می‌داریم و در معکوس کسر دوم ضرب می‌کنیم.' },
{ q: 'کسر ۲/۳ از ۱۸ چند می‌شود؟', a: '۱۲ (۱۸ تقسیم بر ۳ می‌شود ۶، سپس ۶ × ۲ = ۱۲).' }
],
questions: [
{ id: 'm1_1', diff: 'easy', type: 'mcq', stem: 'حاصل ضرب ۲/۳ × ۳/۵ برابر کدام است؟', options: ['۲/۵', '۵/۸', '۶/۸', '۱/۵'], ans: 0, exp: 'عدد ۳ در صورت و مخرج با هم ساده می‌شوند و ۲/۵ باقی می‌ماند.' },
{ id: 'm1_2', diff: 'easy', type: 'mcq', stem: 'معکوس عدد ۴ کدام کسر است؟', options: ['۴/۱', '۱/۴', '۰٫۴', '۲/۴'], ans: 1, exp: 'مخرج عدد ۴ برابر ۱ است (۴/۱)، پس معکوس آن ۱/۴ می‌شود.' },
{ id: 'm1_3', diff: 'medium', type: 'text', stem: '۳/۴ از عدد ۲۰ چند می‌شود؟ (عدد را بنویس)', accepted: ['15', 'پانزده'], exp: '۲۰ تقسیم بر ۴ برابر ۵ است و ۵ × ۳ = ۱۵ می‌شود.' },
{ id: 'm1_4', diff: 'medium', type: 'mcq', stem: 'حاصل تقسیم ۳/۴ ÷ ۱/۲ کدام است؟', options: ['۳/۸', '۳/۲', '۲/۳', '۱/۴'], ans: 1, exp: '۳/۴ × ۲/۱ = ۶/۴ که با ساده کردن برابر ۳/۲ می‌شود.' },
{ id: 'm1_5', diff: 'hard', type: 'mcq', stem: 'علی ۲/۵ پولش را کتاب خرید و ۱۸ هزار تومان برایش باقی ماند. کل پول علی چقدر بوده است؟', options: ['۳۰ هزار تومان', '۴۵ هزار تومان', '۲۵ هزار تومان', '۳۶ هزار تومان'], ans: 0, exp: 'وقتی ۲/۵ خرج شده، ۳/۵ باقی مانده که برابر ۱۸ هزار تومان است. پس هر ۱/۵ برابر ۶ هزار تومان و کل پول (۵/۵) برابر ۳۰ هزار تومان است.' }
]
},
2: {
notes: [
'در جمع و تفریق اعداد اعشاری، ممیزها باید دقیقاً زیر هم قرار بگیرند.',
'هرگاه عدد اعشاری در ۱۰ ضرب شود، ممیز یک رقم به راست می‌رود و در تقسیم بر ۱۰ یک رقم به چپ می‌رود.',
'قرار دادن صفر در سمت راست آخرین رقم اعشاری، مقدار عدد را تغییر نمی‌دهد (مثلاً ۰٫۵ = ۰٫۵۰).'
],
flashcards: [
{ q: 'حاصل ۳٫۴۵ × ۱۰ چند می‌شود؟', a: '۳۴٫۵ (ممیز یک رقم به سمت راست حرکت می‌کند).' },
{ q: 'کسر ۳/۴ به صورت اعشاری چگونه نوشته می‌شود؟', a: '۰٫۷۵ (صورت و مخرج را در ۲۵ ضرب می‌کنیم تا مخرج ۱۰۰ شود).' }
],
questions: [
{ id: 'm2_1', diff: 'easy', type: 'mcq', stem: 'حاصل جمع ۲٫۵ + ۱٫۳۵ کدام است؟', options: ['۳٫۴۰', '۳٫۸۵', '۴٫۸۵', '۳٫۶۰'], ans: 1, exp: '۲٫۵۰ + ۱٫۳۵ = ۳٫۸۵ (ممیزها زیر هم قرار می‌گیرند).' },
{ id: 'm2_2', diff: 'medium', type: 'text', stem: 'حاصل ۴٫۲ × ۱۰ چند است؟', accepted: ['42', 'چهل و دو'], exp: 'در ضرب در ۱۰، ممیز یک رقم به راست می‌رود و عدد ۴۲ به دست می‌آید.' },
{ id: 'm2_3', diff: 'hard', type: 'mcq', stem: 'کدام عدد از بقیه بزرگ‌تر است؟', options: ['۰٫۴۵', '۰٫۵', '۰٫۴۹۹', '۰٫۰۹'], ans: 1, exp: '۰٫۵ برابر ۰٫۵۰۰ است که از ۰٫۴۹۹ و ۰٫۴۵ بزرگ‌تر است.' }
]
}
},
farsi: {
0: {
notes: [
'درس «معرفت آفریدگار» از حکایت‌های پندآموز درباره شناخت خداوند از راه نشانه‌های آفرینش است.',
'تشبیه یعنی مانند کردن چیزی به چیز دیگر برای زیبایی سخن (مثل: درختان مانند نگهبانان سبز هستند).',
'کلمه‌های هم‌خانواده حروف اصلی مشترک دارند و از نظر معنا به هم مربوط‌اند (مثل: علم، عالم، معلم، تعلیم).'
],
flashcards: [
{ q: 'معنی کلمه «معرفت» چیست؟', a: 'شناختن، آگاهی و دانایی عمیق.' },
{ q: 'کدام کلمه‌ها با «شکر» هم‌خانواده‌اند؟', a: 'شاکر، تشکر، شکرانه، مشکور.' },
{ q: 'متضاد کلمه «آشکار» چیست؟', a: 'پنهان / نهان.' }
],
questions: [
{ id: 'f0_1', diff: 'easy', type: 'mcq', stem: 'معنی واژه‌ی «معرفت» کدام است؟', options: ['فراموشی', 'شناخت و آگاهی', 'شجاعت', 'ثروت'], ans: 1, exp: 'معرفت به معنای شناخت، آگاهی و پی بردن به حقیقت است.' },
{ id: 'f0_2', diff: 'easy', type: 'text', stem: 'متضاد کلمه «آشکار» را بنویس:', accepted: ['پنهان', 'نهان', 'مخفی'], exp: 'متضاد «آشکار»، «پنهان» یا «نهان» است.' },
{ id: 'f0_3', diff: 'medium', type: 'mcq', stem: 'کدام گزینه با کلمه «علم» هم‌خانواده نیست؟', options: ['معلم', 'عالم', 'عمل', 'تعلیم'], ans: 2, exp: 'در کلمه «عمل» ترتیب حروف اصلی (ع-م-ل) با «علم» (ع-ل-م) متفاوت است و هم‌خانواده نیست.' },
{ id: 'f0_4', diff: 'hard', type: 'text', stem: 'در جمله «مادر مانند خورشید خانه را گرم می‌کند»، از کدام آرایه ادبی استفاده شده است؟', accepted: ['تشبیه'], exp: 'زیرا مادر با کمک واژه «مانند» به خورشید تشبیه شده است.' }
]
},
1: {
notes: [
'در فصل «دانایی و هوشیاری»، یاد می‌گیریم قبل از باور کردن هر خبری باید تحقیق و فکر کنیم.',
'نهاد کسی یا چیزی است که درباره آن خبر می‌دهیم و فعل در پایان جمله می‌آید و انجام کار را نشان می‌دهد.',
'کنایه‌ها جمله‌هایی هستند که معنای دوم و غیرمستقیم دارند (مثل «آب از دستش نمی‌چکد» یعنی خسیس است).'
],
flashcards: [
{ q: 'معنی کنایه «پا به فرار گذاشتن» چیست؟', a: 'فرار کردن و گریختن سریع.' },
{ q: 'نهاد در جمله «دانش‌آموزان باهوش تمرین را حل کردند» چیست؟', a: 'دانش‌آموزان باهوش.' },
{ q: 'مترادف واژه «هوشیار» چیست؟', a: 'آگاه، بیدار، زیرک.' }
],
questions: [
{ id: 'f1_1', diff: 'easy', type: 'mcq', stem: 'کدام واژه مترادف «هوشیار» است؟', options: ['خواب‌آلود', 'آگاه و زیرک', 'خسته', 'غمگین'], ans: 1, exp: 'هوشیار به معنای آگاه، بیدار و زیرک است.' },
{ id: 'f1_2', diff: 'medium', type: 'text', stem: 'فعل جمله «پرندگان در آسمان آبی پرواز می‌کردند» را بنویس:', accepted: ['پرواز می کردند', 'پرواز میکردند'], exp: '«پرواز می‌کردند» فعل مرکب جمله است که انجام کار را نشان می‌دهد.' },
{ id: 'f1_3', diff: 'hard', type: 'mcq', stem: 'کنایه «دندان روی جگر گذاشتن» به چه معناست؟', options: ['غذا خوردن', 'صبر و تحمل کردن', 'عصبانی شدن', 'خندیدن'], ans: 1, exp: 'دندان روی جگر گذاشتن کنایه از صبر و شکیبایی در برابر سختی‌هاست.' }
]
}
},
science: {
0: {
notes: [
'مراحل روش علمی: ۱. مشاهده ۲. پرسش ۳. فرضیه (حدس علمی) ۴. آزمایش و جمع‌آوری اطلاعات ۵. نتیجه‌گیری.',
'فرضیه یک حدس هوشمندانه بر اساس مشاهدات است که ممکن است با آزمایش درست یا نادرست بودن آن مشخص شود.',
'در یک آزمایش علمی استاندارد، در هر مرحله فقط باید یک عامل (متغیر) را تغییر دهیم.'
],
flashcards: [
{ q: 'اولین مرحله در روش علمی چیست؟', a: 'مشاهده دقیق با استفاده از حواس و ابزارها.' },
{ q: 'فرضیه چیست؟', a: 'یک پیش‌بینی یا حدس علمی که برای پاسخ به پرسش مطرح می‌شود و نیاز به آزمایش دارد.' },
{ q: 'در یک آزمایش عادلانه چند عامل را هم‌زمان تغییر می‌دهیم؟', a: 'فقط یک عامل را تغییر می‌دهیم و بقیه عوامل را ثابت نگه می‌داریم.' }
],
questions: [
{ id: 's0_1', diff: 'easy', type: 'mcq', stem: 'اولین گام برای حل یک مسئله به روش علمی کدام است؟', options: ['نتیجه‌گیری', 'مشاهده', 'یادداشت‌برداری', 'تغییر متغیرها'], ans: 1, exp: 'همه پژوهش‌های علمی با مشاهده دقیق آغاز می‌شوند.' },
{ id: 's0_2', diff: 'medium', type: 'text', stem: 'به حدس و پیش‌بینی علمی که قبل از انجام آزمایش بیان می‌کنیم چه می‌گویند؟', accepted: ['فرضیه', 'فرضیه سازی'], exp: 'حدس علمی قابل آزمایش را «فرضیه» می‌نامند.' },
{ id: 's0_3', diff: 'hard', type: 'mcq', stem: 'اگر بخواهیم ببینیم آیا نور روی رشد لوبیا اثر دارد یا نه، کدام مورد باید در دو گلدان متفاوت باشد؟', options: ['مقدار آب', 'نوع خاک', 'میزان نور', 'اندازه گلدان'], ans: 2, exp: 'فقط عاملی که می‌خواهیم اثرش را بسنجیم (میزان نور) باید تغییر کند و بقیه عوامل ثابت بمانند.' }
]
},
1: {
notes: [
'تغییر فیزیکی تغییری است که در آن جنس ماده عوض نمی‌شود (مثل ذوب شدن یخ، پاره کردن کاغذ، حل شدن نمک در آب).',
'تغییر شیمیایی تغییری است که در آن ماده یا مواد جدید با خواص تازه تولید می‌شود (مثل سوختن کاغذ، زنگ زدن آهن، پختن تخم‌مرغ).',
'بازیافت کاغذ باعث حفظ درختان جنگل، صرفه‌جویی در آب و انرژی و کاهش زباله می‌شود.'
],
flashcards: [
{ q: 'تفاوت اصلی تغییر فیزیکی و شیمیایی چیست؟', a: 'در تغییر فیزیکی جنس ماده عوض نمی‌شود، اما در تغییر شیمیایی ماده جدید تولید می‌شود.' },
{ q: 'سوختن چوب چه نوع تغییری است؟', a: 'تغییر شیمیایی (چوب به خاکستر و دود تبدیل می‌شود).' },
{ q: 'تبخیر آب چه نوع تغییری است؟', a: 'تغییر فیزیکی (جنس ماده همچنان آب است، فقط حالتش عوض شده).' }
],
questions: [
{ id: 's1_1', diff: 'easy', type: 'mcq', stem: 'کدام‌یک از موارد زیر یک «تغییر فیزیکی» است؟', options: ['زنگ زدن آهن', 'سوختن کاغذ', 'ذوب شدن یخ', 'فاسد شدن شیر'], ans: 2, exp: 'در ذوب شدن یخ فقط حالت آب از جامد به مایع عوض می‌شود و جنس ماده تغییر نمی‌کند.' },
{ id: 's1_2', diff: 'medium', type: 'text', stem: 'تغییری که در آن ماده جدیدی با خواص تازه به وجود می‌آید، چه نوع تغییری نام دارد؟', accepted: ['شیمیایی', 'تغییر شیمیایی'], exp: 'به این نوع تغییر، «تغییر شیمیایی» می‌گویند.' },
{ id: 's1_3', diff: 'hard', type: 'mcq', stem: 'کدام مورد نشانه‌ی یک تغییر شیمیایی نیست؟', options: ['تولید گاز و بو', 'تغییر رنگ دائمی', 'خرد شدن گچ به پودر', 'تولید نور و گرما هنگام سوختن'], ans: 2, exp: 'خرد شدن گچ فقط شکل و اندازه آن را تغییر می‌دهد و یک تغییر فیزیکی است.' }
]
}
},
hedyeh: {
0: {
notes: [
'درس «مثل فرات و کارون» (ویرایش ۱۴۰۵) درباره ایثار، همبستگی و ارزش بخشش و مهربانی است.',
'همان‌طور که رودهای پرآب زمین را زنده می‌کنند، کمک به دیگران و ایثار باعث سرزندگی جامعه می‌شود.',
'خداوند بخشندگان و کسانی که در راه خدمت به مردم گام برمی‌دارند را بسیار دوست دارد.'
],
flashcards: [
{ q: 'پیام اصلی درس «مثل فرات و کارون» چیست؟', a: 'الگو گرفتن از رودهای بخشنده در مهربانی، ایثار و خدمت به دیگران.' },
{ q: 'ایثار به چه معناست؟', a: 'مقدم داشتن نیاز و آسایش دیگران بر خواسته‌ی خود.' }
],
questions: [
{ id: 'h0_1', diff: 'easy', type: 'mcq', stem: 'مهم‌ترین پیام درس «مثل فرات و کارون» کدام است؟', options: ['بخشش، ایثار و خدمت به دیگران', 'سفر به شهرهای مختلف', 'ساختن سد روی رودها', 'جمع‌آوری ثروت'], ans: 0, exp: 'این درس ما را به بخشندگی، ایثار و جاری بودن در مسیر خیر مانند رودهای پرآب دعوت می‌کند.' },
{ id: 'h0_2', diff: 'medium', type: 'text', stem: 'به اینکه انسان نیاز دیگران را بر نیاز خود مقدم بداند چه می‌گویند؟', accepted: ['ایثار', 'فداکاری', 'گذشت'], exp: 'مقدم داشتن نیاز دیگران بر خود «ایثار» نام دارد.' },
{ id: 'h0_3', diff: 'hard', type: 'mcq', stem: 'کدام رفتار نمونه‌ی واقعی ایثار در مدرسه است؟', options: ['فقط به فکر نمره خود بودن', 'کمک به هم‌کلاسی که در درسی مشکل دارد حتی در زمان استراحت', 'تقلب رساندن در امتحان', 'مسابقه دادن بدون رعایت قانون'], ans: 1, exp: 'صرف وقت برای کمک واقعی به یادگیری هم‌کلاسی، نمونه‌ی زیبایی از ایثار و مهربانی است.' }
]
},
1: {
notes: [
'درس «پنجره‌ای به روشنایی» درباره خواندن قرآن با تدبر و عمل کردن به پیام‌های آن است.',
'قرآن کتاب هدایت است و مانند نوری راه درست زندگی را به ما نشان می‌دهد.',
'احترام به قرآن، با وضو بودن هنگام لمس آیات و گوش دادن با دقت به تلاوت آن از آداب قرآن است.'
],
flashcards: [
{ q: 'بهترین راه بهره‌بردن از قرآن کریم چیست؟', a: 'تلاوت همراه با درک معنا و عمل کردن به دستورات آن در زندگی.' },
{ q: 'برای لمس خط قرآن چه چیزی واجب است؟', a: 'داشتن وضو (طاهر بودن).' }
],
questions: [
{ id: 'h1_1', diff: 'easy', type: 'mcq', stem: 'برای لمس نوشته‌های قرآن کریم چه چیزی لازم است؟', options: ['داشتن وضو', 'بلند خواندن', 'ایستادن', 'رو به شمال بودن'], ans: 0, exp: 'مسّ (لمس) خط قرآن بدون وضو جایز نیست و باید با وضو باشد.' },
{ id: 'h1_2', diff: 'medium', type: 'text', stem: 'نام کتاب آسمانی مسلمانان که پیامبر اسلام (ص) برای هدایت مردم آورد چیست؟', accepted: ['قران', 'قران کریم', 'قرآن', 'قرآن کریم'], exp: 'قرآن کریم کتاب آسمانی و راهنمای زندگی مسلمانان است.' }
]
}
},
social: {
0: {
notes: [
'دوست خوب کسی است که ما را به کارهای نیک، درس خواندن و راستگویی تشویق کند.',
'در تصمیم‌گیری درست باید ابتدا مشکل را بشناسیم، راه‌حل‌ها را بررسی کنیم، با بزرگ‌ترها مشورت کنیم و بهترین راه را برگزینیم.',
'مشورت کردن با پدر، مادر و معلم احتمال اشتباه در تصمیم‌گیری را بسیار کم می‌کند.'
],
flashcards: [
{ q: 'مهم‌ترین ویژگی یک دوست خوب چیست؟', a: 'راستگویی، امانت‌داری و تشویق به کارهای خوب.' },
{ q: 'چرا قبل از تصمیم‌های مهم مشورت می‌کنیم؟', a: 'تا از تجربه دیگران استفاده کنیم و بهترین تصمیم را بگیریم.' }
],
questions: [
{ id: 'so0_1', diff: 'easy', type: 'mcq', stem: 'کدام کار باعث می‌شود در تصمیم‌گیری‌های مهم کمتر اشتباه کنیم؟', options: ['عجله کردن', 'مشورت با والدین و معلم', 'نادیده گرفتن نتایج کار', 'تقلید چشم‌بسته از دیگران'], ans: 1, exp: 'مشورت کردن با افراد باتجربه مثل والدین و معلم، بهترین راه برای تصمیم‌گیری درست است.' },
{ id: 'so0_2', diff: 'medium', type: 'text', stem: 'به کمک گرفتن از فکر و تجربه دیگران قبل از انجام یک کار چه می‌گویند؟', accepted: ['مشورت', 'همفکری', 'رایزنی'], exp: 'به این کار «مشورت» یا «هم‌فکری» می‌گویند.' }
]
},
1: {
notes: [
'کشاورزی در ایران به دو روش اصلی آبی (با آب رود، چاه و قنات) و دیمی (فقط با آب باران) انجام می‌شود.',
'منابع انرژی به دو دسته تقسیم می‌شوند: تجدیدناپذیر (نفت، گاز، زغال‌سنگ) و تجدیدپذیر (خورشید، باد، آب).',
'صرفه‌جویی در مصرف آب و برق وظیفه‌ای همگانی برای حفظ منابع کشور برای نسل‌های آینده است.'
],
flashcards: [
{ q: 'کشاورزی دیمی چیست؟', a: 'کشاورزی که فقط با استفاده از آب باران و بدون آبیاری دستی انجام می‌شود.' },
{ q: 'دو نمونه انرژی تجدیدپذیر نام ببر.', a: 'انرژی خورشیدی و انرژی بادی (یا آبی).' }
],
questions: [
{ id: 'so1_1', diff: 'easy', type: 'mcq', stem: 'کدام منبع انرژی «تجدیدپذیر» است؟', options: ['نفت خام', 'گاز طبیعی', 'انرژی خورشیدی', 'زغال‌سنگ'], ans: 2, exp: 'انرژی خورشید، باد و آب تمام‌نشدنی و تجدیدپذیر هستند.' },
{ id: 'so1_2', diff: 'medium', type: 'text', stem: 'به نوعی از کشاورزی که فقط به آب باران وابسته است چه نوع کشاورزی می‌گویند؟', accepted: ['دیمی', 'کشاورزی دیمی'], exp: 'کشاورزی وابسته به باران را «کشاورزی دیمی» می‌نامند.' }
]
}
}
};
function normalizePersian(str) {
return String(str || '')
.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
.replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/ة/g, 'ه')
.replace(/[أإآ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ی')
.replace(/[\u064B-\u065F\u0670]/g, '')
.replace(/[\u200C\u200B.,،؛:!؟?\-_()«»"']/g, ' ')
.replace(/\s+/g, ' ')
.trim()
.toLowerCase();
}
function levenshtein(a, b) {
const m = a.length, n = b.length;
if (m === 0) return n;
if (n === 0) return m;
const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
for (let i = 0; i <= m; i++) dp[i][0] = i;
for (let j = 0; j <= n; j++) dp[0][j] = j;
for (let i = 1; i <= m; i++) {
for (let j = 1; j <= n; j++) {
const cost = a[i - 1] === b[j - 1] ? 0 : 1;
dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
}
}
return dp[m][n];
}
const FA_STOPWORDS = new Set([
'از','به','در','با','که','را','و','یا','تا','بر','بی','هم','اما','ولی','اگر','چون','زیرا','برای','روی','توی','پیش','پس','اندر','درون',
'است','هست','نیست','بود','شد','شود','می','این','آن','یک','هر','همه','هیچ','چه','چرا','چگونه','کجا','خود','او','ما','شما','آنها','ایشان','من','تو',
'های','ها','تر','ترین','کند','کنند','کنیم','کرد','کردند','دارد','دارند','داشت','باشد','باشند','باید','نباید','میشود','میکند','یعنی','مثل','مانند','شبیه','درباره','مورد','بسیار','خیلی','فقط','تنها','بیشتر','کمتر','همیشه','دیگر','همان','همین','باعث'
]);
function stemFaToken(tok) {
let t = tok;
if (t.length > 5 && (t.startsWith('می') || t.startsWith('نمی'))) t = t.slice(t.startsWith('نمی') ? 3 : 2);
const suffixes = ['هایشان','هایمان','هایتان','هایش','هایم','هایت','ترین','هایی','های','تان','مان','شان','است','اند','یم','ید','ند','ان','ها','تر','ام','ات','اش','یی','ای','ی'];
for (const sf of suffixes) {
if (t.length - sf.length >= 3 && t.endsWith(sf)) { t = t.slice(0, -sf.length); break; }
}
return t;
}
function faTokensMatch(uTok, tTok) {
if (!uTok || !tTok) return false;
if (uTok === tTok) return true;
const us = stemFaToken(uTok), ts = stemFaToken(tTok);
if (us === ts) return true;
if (us.length >= 3 && ts.length >= 3 && (us.includes(ts) || ts.includes(us))) return true;
const maxLen = Math.max(us.length, ts.length);
if (maxLen >= 4) {
const d = levenshtein(us, ts);
if (maxLen <= 6 && d <= 1) return true;
if (maxLen >= 7 && d <= 2) return true;
}
return false;
}
function parseUserNumberSmart(raw) {
if (raw === null || raw === undefined) return null;
let s = toEnDigits(String(raw)).trim()
.replace(/[−–—]/g, '-')
.replace(/[\/٫،,]/g, '.')
.replace(/\s+/g, '');
if (/^\d+(\.\d+)?[+-]$/.test(s)) s = s.slice(-1) + s.slice(0, -1);
return /^[+-]?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : null;
}
function isolateBidiNumbersInText(txt) {
return String(txt || '').replace(
/(?<![\w\u0600-\u06FF&#])([+−\-]?[0-9۰-۹]+(?:[\/.٫،,:×÷+−\-=][0-9۰-۹]+)*[%٪]?)(?![\w\u0600-\u06FF;])/g,
'<bdi class="bidi-num">$1</bdi>'
);
}
function formatMathFractionsSegment(segment, isDecimalOnlyContext, inMathBox = false) {
const raw = String(segment || '').replace(/[⁄／]/g, '/');
if (!raw.includes('/')) return inMathBox ? raw : isolateBidiNumbersInText(raw);
const fracRe = /(?<![0-9۰-۹\/\\])(?:([0-9۰-۹]{1,3})\s+)?([0-9۰-۹]{1,6})\s*\/\s*([0-9۰-۹]{1,6})(?![0-9۰-۹\/])/g;
let out = '';
let lastIdx = 0;
let m;
while ((m = fracRe.exec(raw)) !== null) {
const wholeRaw = m[1] || '';
const numRaw = m[2];
const denRaw = m[3];
const numEn = toEnDigits(numRaw);
const denEn = toEnDigits(denRaw);
const before = raw.slice(lastIdx, m.index);
out += inMathBox ? before : isolateBidiNumbersInText(before);
const looksLikeZeroDec = (numEn === '0' || /^0\d/.test(numEn) || denEn === '0');
const treatAsDecimal = looksLikeZeroDec || (isDecimalOnlyContext && !wholeRaw);
if (treatAsDecimal) {
if (wholeRaw) out += `<bdi class="bidi-num">${wholeRaw}</bdi> `;
out += `<bdi class="bidi-num">${numRaw}٫${denRaw}</bdi>`;
} else if (wholeRaw) {
out += `<span class="mixed-frac"><span class="whole">${wholeRaw}</span><span class="frac"><span class="num">${numRaw}</span><span class="den">${denRaw}</span></span></span>`;
} else {
out += `<span class="frac"><span class="num">${numRaw}</span><span class="den">${denRaw}</span></span>`;
}
lastIdx = m.index + m[0].length;
}
const tail = raw.slice(lastIdx);
out += inMathBox ? tail : isolateBidiNumbersInText(tail);
return out;
}
function renderRichHtml(str) {
const s = String(str || '');
const plainCtx = s.replace(/<[^>]+>/g, ' ');
const isDecimalOnlyContext = /(عدد\s*اعشاری|اعداد\s*اعشاری|ممیز)/.test(plainCtx) && !/(کسر|معکوس|مخرج|صورت|مخلوط|ساده|نسبت)/.test(plainCtx);
if (!/[<>]/.test(s)) {
return formatMathFractionsSegment(escapeHtml(s), isDecimalOnlyContext, false);
}
const clean = s
.replace(/<script[\s\S]*?<\/script>/gi, '')
.replace(/\son\w+\s*=\s*(['"]).*?\1/gi, '')
.replace(/javascript:/gi, '');
const parts = clean.split(/(<[^>]+>)/g);
let mathDepth = 0;
let fracOrSvgDepth = 0;
return parts.map(part => {
if (!part) return '';
if (part.startsWith('<')) {
if (/^<svg\b/i.test(part)) fracOrSvgDepth++;
else if (/^<\/svg>/i.test(part) && fracOrSvgDepth > 0) fracOrSvgDepth--;
else if (/^<span[^>]+class=["'][^"']*\b(frac|mixed-frac|coord)\b/i.test(part)) fracOrSvgDepth++;
else if (/^<span[^>]+class=["'][^"']*\bmath\b/i.test(part)) mathDepth++;
else if (/^<\/span>/i.test(part)) {
if (fracOrSvgDepth > 0) fracOrSvgDepth--;
else if (mathDepth > 0) mathDepth--;
}
return part;
}
if (fracOrSvgDepth > 0) return part;
return formatMathFractionsSegment(part, isDecimalOnlyContext, mathDepth > 0);
}).join('');
}
function gradePersianAnswer(userRaw, question) {
const userNorm = normalizePersian(userRaw);
if (!userNorm) return { ok: false, typoForgiven: false };
const acceptedList = question.accepted || [];
if (question.gradingMode === 'numeric') {
const uNum = parseUserNumberSmart(userRaw);
const uSlash = toEnDigits(String(userRaw)).replace(/\s+/g, '');
for (const acc of acceptedList) {
const aSlash = toEnDigits(String(acc)).replace(/\s+/g, '');
if (uSlash === aSlash) return { ok: true, typoForgiven: false };
if (uNum !== null) {
const aNum = parseUserNumberSmart(acc);
if (aNum !== null && Math.abs(uNum - aNum) < 1e-6) return { ok: true, typoForgiven: false };
}
}
}
if (question.type === 'desc' || question.gradingMode === 'desc') {
const badReplies = ['نمیدونم','نمی دانم','بلد نیستم','نبلدم','هیچی','هیچ','خالی','ندانم','نمیدانم','نمی دونم'];
if (badReplies.some(b => userNorm === b || userNorm === b.replace(/\s+/g, ''))) {
return { ok: false, typoForgiven: false };
}
const uTokens = userNorm.split(' ').filter(Boolean);
const uMeaningful = uTokens.filter(t => t.length >= 2 && !FA_STOPWORDS.has(t));
if (!uMeaningful.length) return { ok: false, typoForgiven: false };
const promptClean = String(question.stem || '').replace(/<[^>]*>/g, ' ');
const promptTokens = normalizePersian(promptClean).split(' ').filter(t => t.length >= 2 && !FA_STOPWORDS.has(t));
const phraseMatches = (phrase) => {
const np = normalizePersian(phrase);
if (!np) return false;
if (userNorm.includes(np)) return true;
const pTokens = np.split(' ').filter(Boolean);
if (pTokens.length === 1) return uTokens.some(ut => faTokensMatch(ut, pTokens[0]));
return pTokens.every(pt => uTokens.some(ut => faTokensMatch(ut, pt)));
};
if (Array.isArray(question.conceptGroups) && question.conceptGroups.length > 0) {
let hits = 0;
for (const grp of question.conceptGroups) {
if (grp.some(kw => phraseMatches(kw))) hits++;
}
const rawNeeded = question.minGroups || Math.min(2, question.conceptGroups.length);
const needed = rawNeeded <= 2 ? 1 : Math.max(2, rawNeeded - 1);
if (hits >= needed) return { ok: true, typoForgiven: false };
}
const refText = `${acceptedList[0] || ''} ${question.exp || ''}`;
const refTokens = normalizePersian(refText).split(' ')
.filter(t => t.length >= 2 && !FA_STOPWORDS.has(t) && !promptTokens.some(pt => faTokensMatch(t, pt)));
const uniqRef = [];
for (const rt of refTokens) if (!uniqRef.some(ex => faTokensMatch(rt, ex))) uniqRef.push(rt);
if (uniqRef.length > 0) {
let matched = 0;
for (const rt of uniqRef) if (uMeaningful.some(ut => faTokensMatch(ut, rt))) matched++;
if ((uniqRef.length <= 3 && matched >= 1) || matched >= 2 || (matched >= 1 && matched / uniqRef.length >= 0.22)) {
return { ok: true, typoForgiven: false };
}
}
return { ok: false, typoForgiven: false };
}
const userCompact = userNorm.replace(/\s+/g, '');
const uTokens = userNorm.split(' ').filter(Boolean);
for (const acc of acceptedList) {
const accNorm = normalizePersian(acc);
const accCompact = accNorm.replace(/\s+/g, '');
if (!accNorm) continue;
if (userNorm === accNorm || userCompact === accCompact) return { ok: true, typoForgiven: false };
if (accNorm.length >= 3 && userNorm.includes(accNorm)) return { ok: true, typoForgiven: false };
const maxLen = Math.max(userCompact.length, accCompact.length);
const dist = levenshtein(userCompact, accCompact);
if ((maxLen >= 4 && dist <= 1) || (maxLen >= 8 && dist <= 2)) return { ok: true, typoForgiven: true };
const aTokens = accNorm.split(' ').filter(t => t.length >= 2 && !FA_STOPWORDS.has(t));
if (aTokens.length > 0 && aTokens.every(at => uTokens.some(ut => faTokensMatch(ut, at)))) {
return { ok: true, typoForgiven: false };
}
}
return { ok: false, typoForgiven: false };
}
function formatAssignmentCountdown(asg) {
if (!asg || !asg.dueTimestamp) return null;
const diffMs = Number(asg.dueTimestamp) - Date.now();
if (diffMs <= 0) return { expired: true, text: '⏰ مهلت تحویل تمام شد', cls: 'asg-timer-urgent' };
const totalSec = Math.floor(diffMs / 1000);
const pad2 = n => (n < 10 ? '۰' : '') + toFaNum(n);
if (totalSec > 86400) {
const days = Math.floor(totalSec / 86400);
return { expired: false, text: `⏳ ${toFaNum(days)} روز مانده`, cls: 'asg-timer-days' };
}
if (totalSec > 3600) {
const h = Math.floor(totalSec / 3600);
const m = Math.floor((totalSec % 3600) / 60);
return { expired: false, text: `⏱️ ${toFaNum(h)} ساعت و ${toFaNum(m)} دقیقه مانده`, cls: 'asg-timer-hours' };
}
const m = Math.floor(totalSec / 60);
const sec = totalSec % 60;
return { expired: false, text: `🚨 ${pad2(m)}:${pad2(sec)} تا پایان مهلت!`, cls: 'asg-timer-urgent' };
}
function isAssignmentExpired(asg) {
return !!(asg && asg.dueTimestamp && Date.now() > Number(asg.dueTimestamp));
}
function getStreakBonusPercent(st) {
return Math.max(0, Number(st?.streak || 0));
}
const MISTAKE_TTL_MS = 7 * 24 * 3600 * 1000;
function getMistakeAddedTs(m) {
if (m && typeof m.addedTs === 'number' && m.addedTs > 0) return m.addedTs;
if (m && m.addedAt) {
const parsed = Date.parse(m.addedAt + 'T00:00:00');
if (!isNaN(parsed)) return parsed;
}
return Date.now();
}
function ensureStudentPhase2Fields(st) {
if (!Array.isArray(st.mistakes)) st.mistakes = [];
const nowMs = Date.now();
const beforeLen = st.mistakes.length;
st.mistakes = st.mistakes.filter(m => {
const ts = getMistakeAddedTs(m);
if (!m.addedTs) m.addedTs = ts;
return (nowMs - ts) < MISTAKE_TTL_MS;
});
if (st.mistakes.length !== beforeLen && typeof DB !== 'undefined' && DB && Array.isArray(DB.students)) {
try { localStorage.setItem(DB_KEY, JSON.stringify(DB)); } catch (e) {}
}
st.mistakesCount = st.mistakes.length;
if (!st.dailyPractice || typeof st.dailyPractice !== 'object') st.dailyPractice = {};
if (!st.dailySim || typeof st.dailySim !== 'object') st.dailySim = {};
if (!st.reviewedLessons || typeof st.reviewedLessons !== 'object') st.reviewedLessons = {};
if (!Array.isArray(st.completedAssignments)) st.completedAssignments = [];
if (!st.subjectXp) st.subjectXp = { math: 0, farsi: 0, science: 0, hedyeh: 0, social: 0 };
if (!Array.isArray(st.reports)) st.reports = [];
if (typeof st.streakIce !== 'number') st.streakIce = 1;
if (typeof st.streakFrozen !== 'boolean') st.streakFrozen = false;
const today = getTodayKey();
const yest = getYesterdayKey();
if (st.lastActiveDate && st.lastActiveDate !== today && st.lastActiveDate !== yest && !st.streakFrozen) {
if ((st.streak || 0) > 0 && st.streakIce > 0) {
st.streakFrozen = true;
} else if ((st.streak || 0) > 0) {
st.streak = 0;
}
}
}
function recordDailyStreak(st) {
ensureStudentPhase2Fields(st);
const today = getTodayKey();
if (st.lastActiveDate === today) return { streakBonusCoins: 0, streakBonusXp: 0, isNewDay: false };
if (st.streakFrozen) {
st.streakFrozen = false;
if (st.streakIce > 0) st.streakIce--;
st.streak = (st.streak || 1) + 1;
} else if (st.lastActiveDate === getYesterdayKey()) {
st.streak = (st.streak || 0) + 1;
} else {
st.streak = 1;
}
st.lastActiveDate = today;
const bonusCoins = Math.min(50, st.streak * 5);
const bonusXp = Math.min(100, st.streak * 10);
return { streakBonusCoins: bonusCoins, streakBonusXp: bonusXp, isNewDay: true };
}
function awardStudentRewards(st, subjectId, baseCoins, baseXp, sourceLabel = '') {
ensureStudentPhase2Fields(st);
const oldRank = getRankInfo(st.xp).current.id;
const mult = 1 + (getStreakBonusPercent(st) / 100);
const finalCoins = Math.max(0, Math.round(baseCoins * mult));
const finalXp = Math.max(0, Math.round(baseXp * mult));
st.coins = (st.coins || 0) + finalCoins;
st.xp = (st.xp || 0) + finalXp;
if (subjectId && st.subjectXp[subjectId] !== undefined) {
st.subjectXp[subjectId] += finalXp;
}
const newRank = getRankInfo(st.xp).current.id;
if ((finalCoins > 0 || finalXp > 0) && typeof AuditLog !== 'undefined') {
const modeMap = {
practice: 'تمرین', sim_run: 'شبیه‌ساز امتحان', main_exam_run: 'آزمون اصلی',
mistakes_drill: 'دفترچه اشتباهات', notes: 'مرور درس‌نامه و فلش‌کارت', game_play: 'زنگ تفریح و بازی'
};
const inferredSrc = sourceLabel || (activeStage && modeMap[activeStage.mode]) || 'فعالیت آموزشی';
const subjObj = subjectId ? (SUBJECTS.find(x => x.id === subjectId) || null) : null;
const suspicious = finalCoins >= 400 || finalXp >= 800;
AuditLog.record({
category: 'economy',
severity: suspicious ? 'alert' : 'info',
actorRole: 'student',
actorId: st.id,
actorName: st.name,
classId: st.classId,
actionTitle: suspicious ? '🚨 دریافت سکه/امتیاز غیرعادی' : 'دریافت سکه و امتیاز',
details: `${st.name} از بخش «${inferredSrc}${subjObj ? ' (' + subjObj.name + ')' : ''}» مقدار ${toFaNum(finalCoins)} سکه و ${toFaNum(finalXp)} تجربه گرفت. (موجودی فعلی: ${toFaNum(st.coins)} سکه | ${toFaNum(st.xp)} XP)`
});
}
return {
rankedUp: newRank > oldRank,
newRank,
finalCoins,
finalXp,
streakBonusPct: getStreakBonusPercent(st)
};
}
function addMistakeToNotebook(st, q, subjectId, chapterIdx) {
ensureStudentPhase2Fields(st);
const existing = st.mistakes.find(m => m.qid === q.id);
if (existing) {
existing.wrongCount = (existing.wrongCount || 1) + 1;
existing.consecutiveCorrect = 0;
existing.addedAt = getTodayKey();
existing.addedTs = Date.now();
} else {
st.mistakes.unshift({
qid: q.id,
subjectId,
chapterIdx,
wrongCount: 1,
consecutiveCorrect: 0,
addedAt: getTodayKey(),
addedTs: Date.now(),
qSnapshot: {
id: q.id, type: q.type, diff: q.diff || 'medium', gradingMode: q.gradingMode || '',
topic: q.topic || '', stem: q.stem, options: q.options || null, ans: q.ans,
isTf: !!q.isTf, tfAns: q.tfAns, svgHtml: q.svgHtml || '',
tableData: q.tableData || null, pairs: q.pairs || null, shuffledRight: q.shuffledRight || null,
accepted: q.accepted || null, conceptGroups: q.conceptGroups || null, minGroups: q.minGroups || 1,
exp: q.exp || '', detailedExp: q.detailedExp || ''
}
});
}
st.mistakesCount = st.mistakes.length;
}
function findQuestionById(qid, mistakeObj = null) {
if (mistakeObj && mistakeObj.qSnapshot && mistakeObj.qSnapshot.stem) {
return { q: applyQuestionOverride(mistakeObj.qSnapshot), subjectId: mistakeObj.subjectId || 'math', chapterIdx: mistakeObj.chapterIdx || 0 };
}
const primaryBank = getCurrentInfiniteBank();
const banksToCheck = [primaryBank, window.AKBARI_INFINITE_BANK, window.AKBARI_INFINITE_BANK_G5, window.AKBARI_INFINITE_BANK_G4].filter((b, i, arr) => b && arr.indexOf(b) === i);
for (const b of banksToCheck) {
const f = b.findStaticQuestionById(qid);
if (f) return f;
}
for (const subjId of Object.keys(LEARNING_BANK)) {
const chMap = LEARNING_BANK[subjId];
for (const chKey of Object.keys(chMap)) {
const found = (chMap[chKey].questions || []).find(q => q.id === qid);
if (found) return { q: found, subjectId: subjId, chapterIdx: Number(chKey) };
}
}
return null;
}
function getChapterContent(subjectId, chapterIdx) {
const chNum = Number(chapterIdx) + 1;
const bank = getCurrentInfiniteBank();
if (bank) {
const nf = bank.getChapterNotesAndFlashcards(subjectId, chNum);
const baseCnt = bank.countChapterBase(subjectId, chNum);
const fallbackLocal = LEARNING_BANK[subjectId] && LEARNING_BANK[subjectId][chapterIdx];
const notes = (nf && nf.notes && nf.notes.length) ? nf.notes : ((fallbackLocal && fallbackLocal.notes) || ['محتوای این فصل بر اساس تمرین کلاسی معلم است.']);
const flashcards = (nf && nf.flashcards && nf.flashcards.length) ? nf.flashcards : ((fallbackLocal && fallbackLocal.flashcards) || []);
const questions = baseCnt > 0 ? bank.generateForChapters(subjectId, [chNum], 10, 'all', currentSession?.id || '') : [];
return { notes, flashcards, questions, hasInfiniteBank: baseCnt > 0 };
}
const subjBank = LEARNING_BANK[subjectId] || {};
if (subjBank[chapterIdx]) return subjBank[chapterIdx];
const availableKeys = Object.keys(subjBank);
if (availableKeys.length) return subjBank[availableKeys[0]];
return { notes: ['محتوای این فصل به‌زودی اضافه می‌شود.'], flashcards: [], questions: [] };
}
function collectUnlockedQuestions(teacher, subjectId, diff, requestedCount = 15) {
const locks = (teacher.chapterLocks && teacher.chapterLocks[subjectId]) || [];
const unlockedNums = [];
locks.forEach((isOpen, idx) => { if (isOpen === true) unlockedNums.push(idx + 1); });
const bank = getCurrentInfiniteBank(teacher?.grade);
if (bank && unlockedNums.length > 0) {
const cnt = Math.max(1, Number(requestedCount) || 15);
const gen = bank.generateForChapters(subjectId, unlockedNums, cnt, diff || 'all', currentSession?.id || '');
if (gen.length) return applyOverridesToList(gen, teacher);
}
const subjBank = LEARNING_BANK[subjectId] || {};
let pool = [];
Object.keys(subjBank).forEach(chKey => {
const chIdx = Number(chKey);
if (locks[chIdx] === true) {
(subjBank[chKey].questions || []).forEach(q => {
pool.push({ ...q, subjectId, chapterIdx: chIdx });
});
}
});
if (diff && diff !== 'all') {
const exactDiff = pool.filter(q => q.diff === diff);
if (exactDiff.length >= 2) pool = exactDiff;
}
for (let i = pool.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[pool[i], pool[j]] = [pool[j], pool[i]];
}
return pool;
}
function openStudentExamsListModal(studentId) {
SoundFX.click();
const st = DB.students.find(s => s.id === studentId);
if (!st) return;
const allReports = st.reports || [];
const reps = filterReportsByPeriodAndSubject(allReports, teacherReportSubject, teacherReportMonth);
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:14px;">
          <div>
            <h3 style="font-size:1rem; font-weight:900;">📋 امتحانات ${escapeHtml(st.name)}</h3>
            <span class="section-sub">روی هر امتحان بزن تا سوالات و پاسخ‌هایش باز شود</span>
          </div>
          <button class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>
        <div style="max-height:58vh; overflow-y:auto;">
          ${reps.map(r => {
const realIdx = allReports.indexOf(r);
const dg = getDescriptiveGrade(r.percent);
return `
              <div class="chapter-card" style="margin-bottom:8px; cursor:pointer;" onclick="openReportDetailModal('${st.id}', ${realIdx})">
                <div class="chapter-info">
                  <h4>${escapeHtml(r.title)}</h4>
                  <span>${escapeHtml(r.date || '')} ${r.month ? `• ماه ${r.month}` : ''} • ${toFaNum(r.percent)}٪</span>
                </div>
                <span class="badge-tag ${dg.cls}">${dg.label}</span>
              </div>
            `;
}).join('')}
        </div>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function openReportDetailModal(studentId, reportIdx) {
SoundFX.click();
const st = DB.students.find(s => s.id === studentId);
if (!st || !st.reports || !st.reports[reportIdx]) return;
const rep = st.reports[reportIdx];
const dg = getDescriptiveGrade(rep.percent);
const subj = SUBJECTS.find(s => s.id === rep.subjectId);
const details = rep.details || [];
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
          <div>
            <h3 style="font-size:1rem; font-weight:900;">📋 جزئیات امتحان ${escapeHtml(st.name)}</h3>
            <span class="section-sub">${escapeHtml(rep.title)} • ${escapeHtml(rep.date || '')} ${rep.month ? `(${rep.month})` : ''}</span>
          </div>
          <button class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>

        <div class="grid-3" style="margin-bottom:14px;">
          <div class="stat-card" style="text-align:center; padding:10px;"><div class="s-label">درصد</div><div class="s-val" style="font-size:1.1rem;">${toFaNum(rep.percent)}٪</div></div>
          <div class="stat-card" style="text-align:center; padding:10px;"><div class="s-label">ارزیابی</div><div style="margin-top:4px;"><span class="badge-tag ${dg.cls}">${dg.label}</span></div></div>
          <div class="stat-card" style="text-align:center; padding:10px;"><div class="s-label">پاسخ درست</div><div class="s-val" style="font-size:1.1rem;">${rep.total ? `${toFaNum(rep.correct)}/${toFaNum(rep.total)}` : '—'}</div></div>
        </div>

        ${details.length ? `
          <div style="max-height:50vh; overflow-y:auto; padding-left:4px;">
            ${details.map((d, i) => `
              <div class="explain-box ${d.ok ? 'ok' : 'bad'}" style="margin-top:0; margin-bottom:9px; padding:11px 12px;">
                <div class="explain-title" style="font-size:0.86rem;">${d.ok ? '✅' : '❌'} سوال ${toFaNum(i + 1)}: ${renderRichHtml(d.stem)}</div>
                <div style="font-size:0.81rem;">پاسخ دانش‌آموز: <strong>${renderRichHtml(d.userAnsText)}</strong> ${d.typoForgiven ? '<span class="badge-tag badge-open">بخشش ۱ غلط املایی</span>' : ''}</div>
                ${!d.ok ? `<div style="font-size:0.81rem;">پاسخ صحیح: <strong>${renderRichHtml(d.correctAnsText)}</strong></div>` : ''}
                ${d.exp ? `<div style="font-size:0.78rem; margin-top:4px; opacity:0.9;">💡 ${renderRichHtml(d.exp)}</div>` : ''}
                <div style="margin-top:6px;">
                  <button type="button" class="mini-btn" style="padding:4px 9px; font-size:0.73rem; background:var(--bg-surface);" onclick="SoundFX.click(); const bx=document.getElementById('mdDet_${i}'); if(bx){ bx.classList.toggle('hidden'); this.textContent = bx.classList.contains('hidden') ? '🔍 جواب جزئی‌تر' : '🔼 بستن جزئیات'; }">🔍 جواب جزئی‌تر</button>
                  <div id="mdDet_${i}" class="detailed-exp-box hidden">${renderRichHtml(resolveDetailedExp(d))}</div>
                </div>
                ${currentSession?.role === 'teacher' ? `
                  <div>
                    <button class="override-btn" onclick="teacherToggleAnswerGrade('${st.id}', ${reportIdx}, ${i})">
                      ${d.ok ? '✖️ تغییر به غلط (بازبینی معلم)' : '✔️ تأیید و تغییر به درست (بازبینی معلم)'}
                    </button>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        ` : `<p class="section-sub" style="text-align:center; padding:16px 0;">جزئیات سوال‌به‌سوال برای این آزمون ثبت نشده است.</p>`}
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function buildProgressChartSvg(points, chartTitle) {
const W = 540, H = 220, padL = 40, padR = 22, padT = 22, padB = 42;
const plotW = W - padL - padR;
const plotH = H - padT - padB;
if (!points.length) {
return `<div style="text-align:center; padding:26px 10px; color:var(--text-muted); font-size:0.84rem; font-weight:700;">هنوز آزمونی در این فیلتر ثبت نشده تا نمودار رسم شود.</div>`;
}
const yOf = val => padT + plotH - (Math.max(0, Math.min(100, val)) / 100) * plotH;
const xOf = idx => points.length === 1 ? padL + plotW / 2 : padL + (idx / (points.length - 1)) * plotW;
const coords = points.map((p, i) => ({ x: xOf(i), y: yOf(p.val), ...p }));
const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;
const uid = 'ch' + (++svgUidCounter);
const gridLines = [0, 40, 60, 80, 100].map(v => {
const y = yOf(v).toFixed(1);
const col = v === 80 ? '#16a34a' : v === 60 ? '#0ea5e9' : v === 40 ? '#f59e0b' : '#94a3b8';
return `
          <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${col}" stroke-opacity="0.28" stroke-dasharray="${v === 0 || v === 100 ? '0' : '5 4'}" stroke-width="1.2"/>
          <text x="${padL - 6}" y="${Number(y) + 4}" text-anchor="end" fill="#64748b" font-size="10.5" font-weight="800" font-family="Vazirmatn,sans-serif">${toFaNum(v)}٪</text>
        `;
}).join('');
const dotsHtml = coords.map(c => `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="5.5" fill="#0ea5e9" stroke="#ffffff" stroke-width="2.5"/>
        <text x="${c.x.toFixed(1)}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="900" font-family="Vazirmatn,sans-serif">${toFaNum(c.val)}٪</text>
        <text x="${c.x.toFixed(1)}" y="${H - 14}" text-anchor="middle" fill="#64748b" font-size="9.5" font-weight="700" font-family="Vazirmatn,sans-serif">${escapeHtml(c.label)}</text>
      `).join('');
return `
        <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff; border-radius:16px; border:1.5px solid #e2e8f0;">
          <defs>
            <linearGradient id="${uid}_area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#16a34a" stop-opacity="0.03"/>
            </linearGradient>
          </defs>
          ${gridLines}
          ${coords.length > 1 ? `<path d="${areaPath}" fill="url(#${uid}_area)"/>` : ''}
          ${coords.length > 1 ? `<path d="${linePath}" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
          ${dotsHtml}
        </svg>
      `;
}
function filterReportsByPeriodAndSubject(reports, subjectId, month) {
return (reports || []).filter(r => {
const okSubj = !subjectId || subjectId === 'all' || (r.subjectId || 'math') === subjectId;
const okMonth = !month || month === 'all' || r.month === month;
return okSubj && okMonth;
});
}
const QUESTION_TYPE_CATALOG = [
{ id: 'mcq',    icon: '☑️', label: 'تستی (۴گزینه‌ای)' },
{ id: 'desc',   icon: '✍️', label: 'تشریحی / کوتاه' },
{ id: 'tf',     icon: '⚖️', label: 'صحیح و غلط' },
{ id: 'fill',   icon: '🧩', label: 'جای خالی' },
{ id: 'table',  icon: '📊', label: 'جدولی' },
{ id: 'match',  icon: '🔗', label: 'وصل کنید' },
{ id: 'visual', icon: '📐', label: 'شکلی / تصویری' }
];
function getQuestionTypeBadgeLabel(q) {
if (!q) return 'سوال';
if (q.type === 'tf' || q.isTf) return '⚖️ صحیح و غلط';
if (q.type === 'fill') return '🧩 جای خالی';
if (q.type === 'table') return '📊 جدولی';
if (q.type === 'match') return '🔗 وصل کنید';
if (q.type === 'visual') return '📐 شکلی / تصویری';
if (q.type === 'desc') return '✍️ تشریحی';
if (q.type === 'mcq') return '☑️ چهارگزینه‌ای';
return '✏️ پاسخ کوتاه';
}
function sumTypeCounts(tc) {
if (!tc || typeof tc !== 'object') return 0;
return QUESTION_TYPE_CATALOG.reduce((s, item) => s + Math.max(0, Number(tc[item.id] || 0)), 0);
}
function formatTypeCountsSummary(tc) {
if (!tc || typeof tc !== 'object') return '';
const parts = QUESTION_TYPE_CATALOG
.filter(item => Number(tc[item.id] || 0) > 0)
.map(item => `${toFaNum(tc[item.id])} ${item.label.split(' ')[0]}`);
return parts.join(' • ');
}
function renderTypeCountsGridHtml(prefix, initialCounts = null, onChangeJs = '') {
const counts = initialCounts || { mcq: 0, desc: 0, tf: 0, fill: 0, table: 0, match: 0, visual: 0 };
return `
        <div class="qtype-mix-grid" id="${prefix}TypeCountsGrid">
          ${QUESTION_TYPE_CATALOG.map(t => {
const val = Math.max(0, Number(counts[t.id] || 0));
return `
              <div class="qtype-stepper-card ${val > 0 ? 'has-val' : ''}" id="${prefix}_card_${t.id}">
                <div class="qtype-stepper-lbl">${t.icon} ${t.label}</div>
                <div class="qtype-stepper-ctrl">
                  <button type="button" class="qtype-step-btn" onclick="stepQTypeCount('${prefix}', '${t.id}', -1, ${onChangeJs ? "'" + onChangeJs.replace(/'/g, "\'") + "'" : 'null'})">−</button>
                  <input type="number" min="0" max="30" id="${prefix}_qt_${t.id}" class="qtype-num-inp" value="${val > 0 ? val : ''}" placeholder="۰" oninput="syncQTypeCardState('${prefix}', '${t.id}'); ${onChangeJs}" />
                  <button type="button" class="qtype-step-btn" onclick="stepQTypeCount('${prefix}', '${t.id}', 1, ${onChangeJs ? "'" + onChangeJs.replace(/'/g, "\'") + "'" : 'null'})">+</button>
                </div>
              </div>
            `;
}).join('')}
        </div>
      `;
}
function stepQTypeCount(prefix, typeId, delta, callbackExpr = null) {
SoundFX.click();
const inp = document.getElementById(`${prefix}_qt_${typeId}`);
if (!inp) return;
const cur = Math.max(0, Math.min(30, (Number(inp.value) || 0) + delta));
inp.value = cur > 0 ? cur : '';
syncQTypeCardState(prefix, typeId);
if (callbackExpr) {
try { (new Function(callbackExpr))(); } catch (e) {}
}
}
function syncQTypeCardState(prefix, typeId) {
const inp = document.getElementById(`${prefix}_qt_${typeId}`);
const card = document.getElementById(`${prefix}_card_${typeId}`);
if (inp && card) card.classList.toggle('has-val', (Number(inp.value) || 0) > 0);
const totEl = document.getElementById(`${prefix}TypeTotalBadge`);
if (totEl) {
const sum = sumTypeCounts(readTypeCountsFromDom(prefix));
totEl.textContent = sum > 0 ? `جمع انتخابی: ${toFaNum(sum)} سوال` : 'حالت خودکار (بر اساس تعداد کل)';
}
}
function readTypeCountsFromDom(prefix) {
const out = {};
QUESTION_TYPE_CATALOG.forEach(t => {
const inp = document.getElementById(`${prefix}_qt_${t.id}`);
out[t.id] = Math.max(0, Math.min(30, Number(toEnDigits(inp ? inp.value : 0)) || 0));
});
return out;
}
function stripHtmlPlain(s) {
return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
function shuffleArrCopy(arr) {
const copy = (arr || []).slice();
for (let i = copy.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[copy[i], copy[j]] = [copy[j], copy[i]];
}
return copy;
}
function buildSmartTrueFalseQuestion(q, seedIdx) {
if (!q) return null;
const makeTrue = (seedIdx % 2 === 0);
if (q.type === 'mcq' && Array.isArray(q.options) && q.options.length >= 2) {
const plain = stripHtmlPlain(q.stem);
if (!/کدام[‌\s]*(گزینه|مورد|یک|جمله)|همه موارد|نیست/.test(plain)) {
const correctOpt = stripHtmlPlain(q.options[q.ans] || '');
const wrongIdx = q.options.findIndex((_, oi) => oi !== q.ans);
const wrongOpt = stripHtmlPlain(q.options[wrongIdx] || '');
if (correctOpt && wrongOpt && correctOpt.length <= 65 && wrongOpt.length <= 65) {
const picked = makeTrue ? correctOpt : wrongOpt;
const base = plain.replace(/[؟?]$/, '').trim();
let stmt = '';
if (/چیست$|کدام است$|چند است$|چه نام دارد$|چگونه است$/.test(base)) {
stmt = base
.replace(/چیست$/, `«${picked}» است.`)
.replace(/کدام است$/, `«${picked}» است.`)
.replace(/چند است$/, `برابر «${picked}» است.`)
.replace(/چه نام دارد$/, `«${picked}» نام دارد.`)
.replace(/چگونه است$/, `به صورت «${picked}» است.`);
} else {
stmt = `پاسخ پرسش «${base}» برابر با «${picked}» است.`;
}
return {
...q,
id: (q.id || 'q') + '_tf_' + seedIdx,
type: 'tf',
isTf: true,
tfAns: makeTrue,
options: ['صحیح (درست)', 'غلط (نادرست)'],
ans: makeTrue ? 0 : 1,
accepted: makeTrue ? ['صحیح', 'درست'] : ['غلط', 'نادرست'],
stem: stmt,
exp: makeTrue
? `این جمله صحیح است. ${q.exp || ''}`
: `این جمله غلط است؛ پاسخ درست «${correctOpt}» می‌باشد. ${q.exp || ''}`
};
}
}
}
if (q.accepted && q.accepted[0]) {
const plain = stripHtmlPlain(q.stem).replace(/[؟?:]$/, '').trim();
const ansVal = stripHtmlPlain(q.accepted[0]);
if (plain.length <= 120 && ansVal.length <= 50) {
return {
...q,
id: (q.id || 'q') + '_tf_' + seedIdx,
type: 'tf',
isTf: true,
tfAns: true,
options: ['صحیح (درست)', 'غلط (نادرست)'],
ans: 0,
accepted: ['صحیح', 'درست'],
stem: `در پاسخ به «${plain}»، عبارت «${ansVal}» صحیح است.`,
exp: q.exp || `پاسخ درست «${ansVal}» است.`
};
}
}
return null;
}
function buildSmartFillQuestion(q, seedIdx) {
if (!q) return null;
let ans = '';
if (q.type === 'mcq' && Array.isArray(q.options) && q.options[q.ans] !== undefined) {
ans = stripHtmlPlain(q.options[q.ans]);
} else if (Array.isArray(q.accepted) && q.accepted[0]) {
ans = stripHtmlPlain(q.accepted[0]);
}
const plain = stripHtmlPlain(q.stem);
if (!ans || ans.length > 48 || /کدام[‌\s]*(گزینه|مورد|یک از)|همه موارد|نیست/.test(plain)) return null;
let base = plain.replace(/[؟?:]$/, '').trim();
let fillStem = '';
if (/چیست$|کدام است$|چند است$|چه نام دارد$|چند می‌شود$|کدام عدد است$/.test(base)) {
fillStem = base
.replace(/چیست$/, '.................. است.')
.replace(/کدام است$/, '.................. است.')
.replace(/چند است$/, 'برابر .................. است.')
.replace(/چند می‌شود$/, 'برابر .................. می‌شود.')
.replace(/کدام عدد است$/, 'عدد .................. است.')
.replace(/چه نام دارد$/, '.................. نام دارد.');
} else if (base.includes('....') || base.includes('___') || base.includes('□')) {
fillStem = base.replace(/□/g, '..................');
} else {
fillStem = `${base}: ..................`;
}
const acceptedArr = Array.isArray(q.accepted) && q.accepted.length ? q.accepted.slice() : [ans];
if (!acceptedArr.includes(ans)) acceptedArr.unshift(ans);
return {
...q,
id: (q.id || 'q') + '_fill_' + seedIdx,
type: 'fill',
options: null,
ans: null,
accepted: acceptedArr,
stem: fillStem,
exp: q.exp || `پاسخ جای خالی: ${ans}`
};
}
function generateVisualQuestion(subjectId, chapterIdx, seedIdx, gradeStr = 'ششم') {
const s = seedIdx % 6;
if (subjectId === 'math') {
const templates = [
() => {
const parts = [4, 5, 6, 8][seedIdx % 4];
const shaded = Math.max(1, (seedIdx % (parts - 1)) + 1);
const cellW = Math.floor(240 / parts);
const rects = Array.from({ length: parts }, (_, i) =>
`<rect x="${12 + i * cellW}" y="18" width="${cellW}" height="52" fill="${i < shaded ? '#38bdf8' : '#f8fafc'}" stroke="#0f172a" stroke-width="2"/>`
).join('');
const fracStr = `${toFaNum(shaded)}/${toFaNum(parts)}`;
const wrong1 = `${toFaNum(parts - shaded)}/${toFaNum(parts)}`;
const wrong2 = `${toFaNum(shaded)}/${toFaNum(parts + 1)}`;
const wrong3 = `${toFaNum(parts)}/${toFaNum(shaded)}`;
return {
stem: 'با توجه به شکل زیر، بخش رنگ‌شده چه کسری از کل شکل را نشان می‌دهد؟',
svgHtml: `<svg viewBox="0 0 264 88" width="264" height="88" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`,
options: [fracStr, wrong1, wrong2, wrong3],
ans: 0,
accepted: [`${shaded}/${parts}`, fracStr],
exp: `شکل به ${toFaNum(parts)} قسمت مساوی تقسیم شده و ${toFaNum(shaded)} قسمت آن رنگ شده است؛ پس کسر برابر ${fracStr} است.`
};
},
() => {
const w = [6, 8, 9, 10][seedIdx % 4];
const h = [3, 4, 5, 4][(seedIdx + 1) % 4];
const askArea = seedIdx % 2 === 0;
const val = askArea ? (w * h) : (2 * (w + h));
const unit = askArea ? 'سانتی‌متر مربع' : 'سانتی‌متر';
return {
stem: `با توجه به اندازه‌های روی مستطیل زیر، <strong>${askArea ? 'مساحت' : 'محیط'}</strong> این مستطیل چند ${unit} است؟`,
svgHtml: `<svg viewBox="0 0 250 118" width="250" height="118" xmlns="http://www.w3.org/2000/svg">
                <rect x="44" y="24" width="156" height="72" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
                <text x="122" y="17" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${toFaNum(w)} cm</text>
                <text x="220" y="65" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${toFaNum(h)} cm</text>
                <rect x="44" y="84" width="12" height="12" fill="none" stroke="#0284c7" stroke-width="1.8"/>
              </svg>`,
options: [toFaNum(val), toFaNum(val + 4), toFaNum(askArea ? 2 * (w + h) : w * h), toFaNum(Math.max(2, val - 2))],
ans: 0,
accepted: [String(val), toFaNum(val)],
exp: askArea
? `مساحت مستطیل = طول × عرض = ${toFaNum(w)} × ${toFaNum(h)} = ${toFaNum(val)} سانتی‌متر مربع.`
: `محیط مستطیل = (طول + عرض) × ۲ = (${toFaNum(w)} + ${toFaNum(h)}) × ۲ = ${toFaNum(val)} سانتی‌متر.`
};
},
() => {
const types = [
{ deg: 90, name: 'راست (قائمه)', x2: 110, y2: 20, arc: '<rect x="110" y="76" width="14" height="14" fill="none" stroke="#ef4444" stroke-width="2"/>' },
{ deg: 45, name: 'تند (حاده)', x2: 168, y2: 32, arc: '<path d="M 142 90 A 32 32 0 0 0 133 67" fill="none" stroke="#16a34a" stroke-width="2.5"/>' },
{ deg: 135, name: 'باز (منفرجه)', x2: 52, y2: 32, arc: '<path d="M 142 90 A 32 32 0 0 0 87 67" fill="none" stroke="#f59e0b" stroke-width="2.5"/>' }
];
const t = types[seedIdx % types.length];
const opts = ['تند (حاده)', 'راست (قائمه)', 'باز (منفرجه)', 'نیم‌صفحه (۱۸۰ درجه)'];
return {
stem: 'زاویه‌ای که در شکل زیر رسم شده است چه نوع زاویه‌ای می‌باشد؟',
svgHtml: `<svg viewBox="0 0 220 112" width="220" height="112" xmlns="http://www.w3.org/2000/svg">
                <line x1="110" y1="90" x2="195" y2="90" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
                <line x1="110" y1="90" x2="${t.x2}" y2="${t.y2}" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>
                ${t.arc}
                <circle cx="110" cy="90" r="4.5" fill="#ef4444"/>
              </svg>`,
options: opts,
ans: opts.indexOf(t.name),
accepted: [t.name],
exp: `زاویه نشان‌داده‌شده در شکل برابر ${toFaNum(t.deg)} درجه و از نوع «${t.name}» است.`
};
},
() => {
const b = [6, 8, 10][seedIdx % 3];
const h = [4, 5, 6][(seedIdx + 1) % 3];
const area = (b * h) / 2;
return {
stem: `با توجه به مثلث زیر (قاعده ${toFaNum(b)} و ارتفاع ${toFaNum(h)} سانتی‌متر)، مساحت مثلث چقدر است؟`,
svgHtml: `<svg viewBox="0 0 240 120" width="240" height="120" xmlns="http://www.w3.org/2000/svg">
                <polygon points="35,95 205,95 120,22" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>
                <line x1="120" y1="22" x2="120" y2="95" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5,4"/>
                <text x="120" y="113" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">قاعده = ${toFaNum(b)}</text>
                <text x="155" y="64" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">ارتفاع = ${toFaNum(h)}</text>
              </svg>`,
options: [toFaNum(area), toFaNum(b * h), toFaNum(area + b), toFaNum(b + h)],
ans: 0,
accepted: [String(area), toFaNum(area)],
exp: `مساحت مثلث = (قاعده × ارتفاع) ÷ ۲ = (${toFaNum(b)} × ${toFaNum(h)}) ÷ ۲ = ${toFaNum(area)}.`
};
}
];
const t = templates[s % templates.length]();
return { id: `vis_m_${chapterIdx}_${seedIdx}_${Date.now()}`, type: 'visual', diff: 'medium', subjectId, chapterIdx, ...t };
}
if (subjectId === 'science') {
const sciTemplates = [
() => ({
stem: 'در مدار الکتریکی زیر کلید باز است. با بسته شدن کلید چه اتفاقی می‌افتد و چرا؟',
svgHtml: `<svg viewBox="0 0 260 118" width="260" height="118" xmlns="http://www.w3.org/2000/svg">
              <rect x="24" y="20" width="212" height="78" rx="12" fill="none" stroke="#334155" stroke-width="3"/>
              <rect x="16" y="42" width="16" height="34" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
              <text x="44" y="64" font-size="11" font-weight="900" fill="#92400e">باتری</text>
              <circle cx="130" cy="20" r="15" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
              <text x="130" y="24" text-anchor="middle" font-size="11" font-weight="900" fill="#854d0e">لامپ</text>
              <rect x="108" y="92" width="44" height="12" fill="#ffffff"/>
              <line x1="110" y1="98" x2="144" y2="82" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
              <circle cx="110" cy="98" r="3.5" fill="#0f172a"/><circle cx="150" cy="98" r="3.5" fill="#0f172a"/>
              <text x="130" y="114" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">کلید</text>
            </svg>`,
options: ['لامپ روشن می‌شود زیرا مدار بسته و جریان برق برقرار می‌شود', 'لامپ خاموش می‌ماند چون باتری قطع می‌شود', 'سیم‌ها ذوب می‌شوند', 'هیچ تغییری رخ نمی‌دهد'],
ans: 0,
accepted: ['لامپ روشن میشود', 'روشن میشود'],
exp: 'با بستن کلید، مدار الکتریکی کامل (بسته) می‌شود و جریان الکتریکی از باتری به لامپ می‌رسد.'
}),
() => ({
stem: 'با توجه به شکل دو آهن‌ربای زیر که قطب‌های هم‌نام (N و N) روبه‌روی هم قرار گرفته‌اند، چه نیرویی بین آن‌ها ایجاد می‌شود؟',
svgHtml: `<svg viewBox="0 0 260 80" width="260" height="80" xmlns="http://www.w3.org/2000/svg">
              <rect x="18" y="22" width="48" height="34" fill="#2563eb" stroke="#0f172a" stroke-width="2"/>
              <rect x="66" y="22" width="48" height="34" fill="#ef4444" stroke="#0f172a" stroke-width="2"/>
              <text x="42" y="44" text-anchor="middle" fill="#fff" font-weight="900" font-size="15">S</text>
              <text x="90" y="44" text-anchor="middle" fill="#fff" font-weight="900" font-size="15">N</text>
              <rect x="146" y="22" width="48" height="34" fill="#ef4444" stroke="#0f172a" stroke-width="2"/>
              <rect x="194" y="22" width="48" height="34" fill="#2563eb" stroke="#0f172a" stroke-width="2"/>
              <text x="170" y="44" text-anchor="middle" fill="#fff" font-weight="900" font-size="15">N</text>
              <text x="218" y="44" text-anchor="middle" fill="#fff" font-weight="900" font-size="15">S</text>
              <text x="130" y="45" text-anchor="middle" fill="#0f172a" font-weight="900" font-size="18">↔</text>
            </svg>`,
options: ['نیروی دافعه (یکدیگر را دفع می‌کنند)', 'نیروی جاذبه (یکدیگر را جذب می‌کنند)', 'هیچ نیرویی وارد نمی‌شود', 'آهن‌رباها بی‌خاصیت می‌شوند'],
ans: 0,
accepted: ['دافعه', 'یکدیگر را دفع میکنند'],
exp: 'قطب‌های هم‌نام آهن‌ربا (N و N یا S و S) یکدیگر را دفع می‌کنند.'
}),
() => ({
stem: 'در چرخه آب زیر، مرحله‌ای که با علامت «؟» نشان داده شده (تبدیل آب دریا به بخار بر اثر گرمای خورشید) چه نام دارد؟',
svgHtml: `<svg viewBox="0 0 260 116" width="260" height="116" xmlns="http://www.w3.org/2000/svg">
              <circle cx="42" cy="30" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
              <path d="M168 38 Q160 22 178 22 Q188 12 204 20 Q222 20 220 38 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
              <rect x="14" y="84" width="232" height="24" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
              <text x="130" y="100" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">آب دریا</text>
              <path d="M115 78 L115 44" stroke="#ef4444" stroke-width="3" marker-end="url(#arr)"/>
              <polygon points="115,36 109,47 121,47" fill="#ef4444"/>
              <circle cx="136" cy="60" r="13" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
              <text x="136" y="65" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="900">؟</text>
            </svg>`,
options: ['تبخیر', 'میعان', 'انجماد', 'ذوب'],
ans: 0,
accepted: ['تبخیر'],
exp: 'تبدیل مایع به بخار بر اثر گرمای خورشید در چرخه آب، «تبخیر» نام دارد.'
})
];
const t = sciTemplates[s % sciTemplates.length]();
return { id: `vis_s_${chapterIdx}_${seedIdx}_${Date.now()}`, type: 'visual', diff: 'medium', subjectId, chapterIdx, ...t };
}
const otherTemplates = [
() => ({
stem: 'با توجه به قطب‌نمای جغرافیایی زیر، جهتی که با علامت «؟» مشخص شده کدام جهت اصلی است؟',
svgHtml: `<svg viewBox="0 0 220 120" width="220" height="120" xmlns="http://www.w3.org/2000/svg">
            <circle cx="110" cy="60" r="44" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5"/>
            <line x1="110" y1="22" x2="110" y2="98" stroke="#334155" stroke-width="2"/>
            <line x1="72" y1="60" x2="148" y2="60" stroke="#334155" stroke-width="2"/>
            <polygon points="110,20 104,34 116,34" fill="#ef4444"/>
            <text x="110" y="14" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">شمال</text>
            <text x="110" y="116" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">جنوب</text>
            <text x="172" y="65" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">شرق</text>
            <circle cx="48" cy="60" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="48" y="65" text-anchor="middle" font-size="14" font-weight="900" fill="#b45309">؟</text>
          </svg>`,
options: ['غرب (مغرب)', 'شرق (مشرق)', 'شمال شرقی', 'جنوب شرقی'],
ans: 0,
accepted: ['غرب', 'مغرب'],
exp: 'در نقشه و قطب‌نما، جهت مقابل شرق (سمت چپ) «غرب» نام دارد.'
}),
() => ({
stem: 'در نمودار زیر سهم دو نوع منبع انرژی نشان داده شده است. کدام گزینه نمونه‌ای از «انرژی تجدیدپذیر» (بخش سبز) است؟',
svgHtml: `<svg viewBox="0 0 250 100" width="250" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="24" width="95" height="52" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="67" y="47" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">تجدیدپذیر</text>
            <text x="67" y="65" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">☀️ 🌬️ 💧</text>
            <rect x="135" y="24" width="95" height="52" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
            <text x="182" y="47" text-anchor="middle" font-size="12" font-weight="900" fill="#b91c1c">تجدیدناپذیر</text>
            <text x="182" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">نفت، گاز، زغال</text>
          </svg>`,
options: ['انرژی خورشیدی و بادی', 'نفت خام', 'زغال‌سنگ', 'گاز طبیعی'],
ans: 0,
accepted: ['خورشید', 'باد', 'انرژی خورشیدی'],
exp: 'انرژی خورشید، باد و آب تمام‌نشدنی و تجدیدپذیر هستند.'
})
];
const t = otherTemplates[s % otherTemplates.length]();
return { id: `vis_o_${chapterIdx}_${seedIdx}_${Date.now()}`, type: 'visual', diff: 'easy', subjectId, chapterIdx, ...t };
}
function generateTableQuestion(subjectId, chapterIdx, seedIdx, chapterCards = []) {
if (subjectId === 'math') {
const kind = seedIdx % 3;
if (kind === 0) {
const factor = [2, 3, 4, 5][seedIdx % 4];
const a1 = 2, a2 = 4, a3 = 6;
return {
id: `tbl_m_${chapterIdx}_${seedIdx}_${Date.now()}`,
type: 'table', diff: 'medium', subjectId, chapterIdx,
stem: 'جدول تناسب زیر را با دقت کامل کنید:',
tableData: {
headers: ['تعداد دفتر', toFaNum(a1), toFaNum(a2), toFaNum(a3)],
rows: [
['قیمت (هزار تومان)', toFaNum(a1 * factor), null, null]
],
answers: { '0_2': String(a2 * factor), '0_3': String(a3 * factor) }
},
accepted: [`${a2 * factor} و ${a3 * factor}`],
exp: `در این جدول تناسب هر عدد ردیف بالا در ${toFaNum(factor)} ضرب می‌شود: ${toFaNum(a2 * factor)} و ${toFaNum(a3 * factor)}.`
};
}
if (kind === 1) {
return {
id: `tbl_m_${chapterIdx}_${seedIdx}_${Date.now()}`,
type: 'table', diff: 'medium', subjectId, chapterIdx,
stem: 'جدول تبدیل کسر و عدد اعشاری زیر را کامل کنید:',
tableData: {
headers: ['کسر', 'عدد اعشاری', 'درصد'],
rows: [
['۱/۲', '۰٫۵', null],
['۱/۴', null, '۲۵٪']
],
answers: { '0_2': '۵۰٪', '1_1': '۰٫۲۵' },
altAnswers: { '0_2': ['50', '50%', '۵۰', '۵۰٪', '50 درصد'], '1_1': ['0.25', '۰٫۲۵', '۰/۲۵', '0/25'] }
},
accepted: ['۵۰٪ و ۰٫۲۵'],
exp: '۱/۲ برابر ۵۰٪ و ۱/۴ برابر ۰٫۲۵ (بیست‌وپنج صدم) است.'
};
}
return {
id: `tbl_m_${chapterIdx}_${seedIdx}_${Date.now()}`,
type: 'table', diff: 'easy', subjectId, chapterIdx,
stem: 'جدول محیط و مساحت مربع زیر را کامل کنید:',
tableData: {
headers: ['اندازه ضلع مربع', 'محیط مربع', 'مساحت مربع'],
rows: [
['۳ سانتی‌متر', '۱۲', null],
['۵ سانتی‌متر', null, '۲۵']
],
answers: { '0_2': '9', '1_1': '20' },
altAnswers: { '0_2': ['9', '۹'], '1_1': ['20', '۲۰'] }
},
accepted: ['۹ و ۲۰'],
exp: 'مساحت مربع ضلع ۳ برابر ۳×۳=۹ و محیط مربع ضلع ۵ برابر ۵×۴=۲۰ است.'
};
}
if (subjectId === 'farsi') {
const sets = [
{
stem: 'جدول واژه‌آموزی (متضاد کلمات) زیر را کامل کنید:',
headers: ['کلمه', 'متضاد'],
rows: [['آشکار', null], ['روشنایی', null]],
answers: { '0_1': 'پنهان', '1_1': 'تاریکی' },
altAnswers: { '0_1': ['پنهان', 'نهان', 'مخفی'], '1_1': ['تاریکی', 'ظلمت', 'سیاهی'] },
exp: 'متضاد آشکار «پنهان/نهان» و متضاد روشنایی «تاریکی» است.'
},
{
stem: 'جدول هم‌معنی (مترادف) زیر را کامل کنید:',
headers: ['واژه', 'مترادف / معنی'],
rows: [['هوشیار', null], ['معرفت', null]],
answers: { '0_1': 'آگاه', '1_1': 'شناخت' },
altAnswers: { '0_1': ['آگاه', 'بیدار', 'زیرک'], '1_1': ['شناخت', 'آگاهی', 'دانایی'] },
exp: 'هوشیار به معنی «آگاه/زیرک» و معرفت به معنی «شناخت» است.'
}
];
const chosen = sets[seedIdx % sets.length];
return {
id: `tbl_f_${chapterIdx}_${seedIdx}_${Date.now()}`,
type: 'table', diff: 'easy', subjectId, chapterIdx,
stem: chosen.stem,
tableData: { headers: chosen.headers, rows: chosen.rows, answers: chosen.answers, altAnswers: chosen.altAnswers },
accepted: [Object.values(chosen.answers).join('، ')],
exp: chosen.exp
};
}
const generalTables = {
science: {
stem: 'جدول مقایسه تغییرات فیزیکی و شیمیایی زیر را کامل کنید (بنویسید «فیزیکی» یا «شیمیایی»):',
headers: ['پدیده / تغییر', 'نوع تغییر'],
rows: [['ذوب شدن یخ', null], ['سوختن کاغذ', null], ['زنگ زدن آهن', null]],
answers: { '0_1': 'فیزیکی', '1_1': 'شیمیایی', '2_1': 'شیمیایی' },
altAnswers: { '0_1': ['فیزیکی', 'تغییر فیزیکی'], '1_1': ['شیمیایی', 'تغییر شیمیایی'], '2_1': ['شیمیایی', 'تغییر شیمیایی'] },
exp: 'ذوب شدن یخ فیزیکی است، اما سوختن کاغذ و زنگ زدن آهن تغییر شیمیایی هستند.'
},
social: {
stem: 'جدول منابع انرژی زیر را کامل کنید (بنویسید «تجدیدپذیر» یا «تجدیدناپذیر»):',
headers: ['منبع انرژی', 'نوع منبع'],
rows: [['انرژی خورشیدی', null], ['نفت خام', null], ['انرژی بادی', null]],
answers: { '0_1': 'تجدیدپذیر', '1_1': 'تجدیدناپذیر', '2_1': 'تجدیدپذیر' },
altAnswers: { '0_1': ['تجدیدپذیر', 'تجدید پذیر'], '1_1': ['تجدیدناپذیر', 'تجدید ناپذیر'], '2_1': ['تجدیدپذیر', 'تجدید پذیر'] },
exp: 'خورشید و باد تجدیدپذیر هستند و نفت خام تجدیدناپذیر است.'
},
hedyeh: {
stem: 'جدول مفاهیم دینی و اخلاقی زیر را با کلمات مناسب کامل کنید:',
headers: ['توضیح', 'مفهوم مناسب'],
rows: [['مقدم داشتن نیاز دیگران بر خود', null], ['کتاب آسمانی مسلمانان', null]],
answers: { '0_1': 'ایثار', '1_1': 'قرآن' },
altAnswers: { '0_1': ['ایثار', 'فداکاری', 'گذشت'], '1_1': ['قرآن', 'قران', 'قرآن کریم'] },
exp: 'مقدم داشتن نیاز دیگران بر خود «ایثار» و کتاب آسمانی مسلمانان «قرآن» است.'
}
};
const gt = generalTables[subjectId] || generalTables.science;
return {
id: `tbl_g_${chapterIdx}_${seedIdx}_${Date.now()}`,
type: 'table', diff: 'medium', subjectId, chapterIdx,
stem: gt.stem,
tableData: { headers: gt.headers, rows: gt.rows, answers: gt.answers, altAnswers: gt.altAnswers },
accepted: [Object.values(gt.answers).join('، ')],
exp: gt.exp
};
}
function generateMatchQuestion(subjectId, chapterIdx, seedIdx, poolQs = [], chapterCards = []) {
const pairs = [];
const seenL = new Set();
(chapterCards || []).forEach(c => {
if (pairs.length >= 4) return;
const l = stripHtmlPlain(c.q).replace(/[؟?]$/, '');
const r = stripHtmlPlain(c.a);
if (l.length >= 4 && l.length <= 60 && r.length >= 2 && r.length <= 60 && !seenL.has(l)) {
seenL.add(l);
pairs.push({ left: l, right: r });
}
});
if (pairs.length < 3) {
for (const q of (poolQs || [])) {
if (pairs.length >= 4) break;
const l = stripHtmlPlain(q.stem).replace(/[؟?]$/, '');
const r = q.type === 'mcq' && Array.isArray(q.options) ? stripHtmlPlain(q.options[q.ans] || '') : stripHtmlPlain((q.accepted || [])[0] || '');
if (l.length >= 5 && l.length <= 62 && r.length >= 1 && r.length <= 52 && !/کدام گزینه/.test(l) && !seenL.has(l)) {
seenL.add(l);
pairs.push({ left: l, right: r });
}
}
}
if (pairs.length < 3) {
const defaults = {
math: [
{ left: 'معکوس کسر ۳/۵', right: '۵/۳' },
{ left: 'شرط بخش‌پذیری بر ۵', right: 'یکان ۰ یا ۵ باشد' },
{ left: 'مساحت مستطیل', right: 'طول × عرض' },
{ left: 'عدد پنجم الگوی مربعی', right: '۲۵' }
],
farsi: [
{ left: 'معنی واژه «معرفت»', right: 'شناخت و آگاهی' },
{ left: 'متضاد «آشکار»', right: 'پنهان' },
{ left: 'مترادف «هوشیار»', right: 'آگاه و زیرک' }
],
science: [
{ left: 'ذوب شدن یخ', right: 'تغییر فیزیکی' },
{ left: 'سوختن کاغذ', right: 'تغییر شیمیایی' },
{ left: 'اولین مرحله روش علمی', right: 'مشاهده دقیق' }
],
hedyeh: [
{ left: 'مقدم داشتن نیاز دیگران', right: 'ایثار' },
{ left: 'شرط لمس خط قرآن', right: 'داشتن وضو' },
{ left: 'کتاب هدایت مسلمانان', right: 'قرآن کریم' }
],
social: [
{ left: 'انرژی خورشیدی', right: 'تجدیدپذیر' },
{ left: 'کشاورزی وابسته به باران', right: 'کشاورزی دیمی' },
{ left: 'کمک گرفتن از تجربه دیگران', right: 'مشورت' }
]
};
const fb = defaults[subjectId] || defaults.science;
for (const p of fb) {
if (pairs.length >= 3) break;
if (!seenL.has(p.left)) { seenL.add(p.left); pairs.push(p); }
}
}
const finalPairs = pairs.slice(0, 4);
const shuffledRight = shuffleArrCopy(finalPairs.map(p => p.right));
return {
id: `mtc_${subjectId}_${chapterIdx}_${seedIdx}_${Date.now()}`,
type: 'match',
diff: 'medium',
subjectId,
chapterIdx,
stem: 'هر مورد از ستون سمت راست را به پاسخ مناسب آن در ستون سمت چپ وصل کنید:',
pairs: finalPairs,
shuffledRight,
accepted: [finalPairs.map(p => `${p.left} ← ${p.right}`).join(' | ')],
exp: finalPairs.map(p => `• ${p.left} ⟵ ${p.right}`).join('  |  ')
};
}
function generateTypedQuestionsForSelection(teacher, subjectId, chapterIdxs, diff, typeCounts, fallbackTotal = 10, seedTag = '') {
const chList = Array.isArray(chapterIdxs) && chapterIdxs.length ? chapterIdxs.map(Number) : [0];
const chNums = chList.map(i => i + 1);
const tcSum = sumTypeCounts(typeCounts);
const totalWanted = tcSum > 0 ? tcSum : Math.min(50, Math.max(1, Number(fallbackTotal) || 10));
const bank = getCurrentInfiniteBank(teacher?.grade);
const poolSize = Math.max(totalWanted * 3, 45);
let rawPool = [];
if (bank) {
rawPool = bank.generateForChapters(subjectId, chNums, poolSize, diff || 'all', seedTag || '');
}
if (!rawPool.length) {
chList.forEach(ci => {
const c = getChapterContent(subjectId, ci);
(c.questions || []).forEach(q => rawPool.push({ ...q, subjectId, chapterIdx: ci }));
});
}
rawPool = applyOverridesToList(rawPool, teacher);
const seen = new Set();
const uniquePool = [];
rawPool.forEach(q => {
if (!q || !q.stem) return;
const k = normalizeQuestionStemKey(q.stem);
if (!seen.has(k)) { seen.add(k); uniquePool.push(q); }
});
if (tcSum <= 0) {
return shuffleArrCopy(uniquePool).slice(0, totalWanted);
}
const chapterCards = [];
chList.forEach(ci => {
const c = getChapterContent(subjectId, ci);
(c.flashcards || []).forEach(fc => chapterCards.push(fc));
});
const usedKeys = new Set();
const takeKey = (q) => normalizeQuestionStemKey(q.origStem || q.stem || q.id);
const result = [];
const nativeMcq = shuffleArrCopy(uniquePool.filter(q => q.type === 'mcq'));
const nativeDesc = shuffleArrCopy(uniquePool.filter(q => q.type === 'desc' || q.type === 'text'));
const needMcq = Math.max(0, Number(typeCounts.mcq || 0));
for (let i = 0; i < nativeMcq.length && result.filter(x => x.type === 'mcq').length < needMcq; i++) {
const q = nativeMcq[i];
const k = takeKey(q);
if (usedKeys.has(k)) continue;
usedKeys.add(k);
result.push({ ...q, type: 'mcq' });
}
const needDesc = Math.max(0, Number(typeCounts.desc || 0));
let gotDesc = 0;
for (const q of nativeDesc) {
if (gotDesc >= needDesc) break;
const k = takeKey(q);
if (usedKeys.has(k)) continue;
usedKeys.add(k);
result.push({ ...q, type: q.type === 'desc' ? 'desc' : 'text', pdfLines: q.type === 'desc' ? 3 : 2 });
gotDesc++;
}
if (gotDesc < needDesc) {
for (const q of nativeMcq) {
if (gotDesc >= needDesc) break;
const k = takeKey(q);
if (usedKeys.has(k)) continue;
const conv = convertMcqToStandardOpenQuestion(q, subjectId);
if (conv) {
usedKeys.add(k);
result.push(conv);
gotDesc++;
}
}
}
const needTf = Math.max(0, Number(typeCounts.tf || 0));
let gotTf = 0, tfSeed = 0;
for (const q of [...nativeMcq, ...nativeDesc]) {
if (gotTf >= needTf) break;
const k = takeKey(q);
if (usedKeys.has(k)) continue;
const tf = buildSmartTrueFalseQuestion(q, tfSeed++);
if (tf) {
usedKeys.add(k);
result.push(tf);
gotTf++;
}
}
const needFill = Math.max(0, Number(typeCounts.fill || 0));
let gotFill = 0, fillSeed = 0;
for (const q of [...nativeDesc, ...nativeMcq]) {
if (gotFill >= needFill) break;
const k = takeKey(q);
if (usedKeys.has(k)) continue;
const fl = buildSmartFillQuestion(q, fillSeed++);
if (fl) {
usedKeys.add(k);
result.push(fl);
gotFill++;
}
}
const needTable = Math.max(0, Number(typeCounts.table || 0));
for (let i = 0; i < needTable; i++) {
result.push(generateTableQuestion(subjectId, chList[i % chList.length], i, chapterCards));
}
const needMatch = Math.max(0, Number(typeCounts.match || 0));
for (let i = 0; i < needMatch; i++) {
const subPool = uniquePool.slice(i * 4);
result.push(generateMatchQuestion(subjectId, chList[i % chList.length], i, subPool.length ? subPool : uniquePool, chapterCards.slice(i * 3)));
}
const needVisual = Math.max(0, Number(typeCounts.visual || 0));
for (let i = 0; i < needVisual; i++) {
result.push(generateVisualQuestion(subjectId, chList[i % chList.length], i, teacher?.grade || 'ششم'));
}
return result;
}
function isQuestionAnswerFilled(q, ans) {
if (ans === null || ans === undefined) return false;
if (q.type === 'mcq' || q.type === 'tf' || (q.type === 'visual' && Array.isArray(q.options))) {
return typeof ans === 'number' && !isNaN(ans);
}
if (q.type === 'table') {
if (!ans || typeof ans !== 'object') return false;
const keys = Object.keys(q.tableData?.answers || {});
return keys.length > 0 && keys.some(k => String(ans[k] || '').trim() !== '');
}
if (q.type === 'match') {
if (!ans || typeof ans !== 'object') return false;
return (q.pairs || []).some((_, i) => String(ans[i] || '').trim() !== '');
}
return String(ans).trim() !== '';
}
function evaluateQuestionAnswer(q, userAns) {
if (!q) return { ok: false, typoForgiven: false, userAnsText: 'بی‌پاسخ', correctAnsText: '' };
if (q.type === 'tf' || q.isTf) {
const opts = q.options || ['صحیح (درست)', 'غلط (نادرست)'];
const correctIdx = typeof q.ans === 'number' ? q.ans : (q.tfAns === false ? 1 : 0);
const ok = (userAns === correctIdx);
return {
ok, typoForgiven: false,
userAnsText: typeof userAns === 'number' ? (opts[userAns] || 'بی‌پاسخ') : 'بی‌پاسخ',
correctAnsText: opts[correctIdx]
};
}
if (q.type === 'mcq' || (q.type === 'visual' && Array.isArray(q.options))) {
const ok = userAns === q.ans;
return {
ok, typoForgiven: false,
userAnsText: typeof userAns === 'number' ? stripHtmlPlain(q.options[userAns] || 'بی‌پاسخ') : 'بی‌پاسخ',
correctAnsText: stripHtmlPlain(q.options[q.ans] || '')
};
}
if (q.type === 'table' && q.tableData && q.tableData.answers) {
const ansObj = (userAns && typeof userAns === 'object') ? userAns : {};
const keys = Object.keys(q.tableData.answers);
let allOk = keys.length > 0;
const userParts = [];
const corrParts = [];
keys.forEach(k => {
const uVal = String(ansObj[k] || '').trim();
const expVal = q.tableData.answers[k];
const altList = (q.tableData.altAnswers && q.tableData.altAnswers[k]) || [expVal];
const g = gradePersianAnswer(uVal, { type: 'text', accepted: altList, stem: q.stem });
if (!g.ok) allOk = false;
userParts.push(uVal || '—');
corrParts.push(expVal);
});
return {
ok: allOk, typoForgiven: false,
userAnsText: userParts.join(' ، '),
correctAnsText: corrParts.join(' ، ')
};
}
if (q.type === 'match' && Array.isArray(q.pairs)) {
const ansObj = (userAns && typeof userAns === 'object') ? userAns : {};
let allOk = q.pairs.length > 0;
const userParts = [];
const corrParts = [];
q.pairs.forEach((p, i) => {
const picked = String(ansObj[i] || '').trim();
if (normalizePersian(picked) !== normalizePersian(p.right)) allOk = false;
userParts.push(`${p.left}: ${picked || '—'}`);
corrParts.push(`${p.left}: ${p.right}`);
});
return {
ok: allOk, typoForgiven: false,
userAnsText: userParts.join(' | '),
correctAnsText: corrParts.join(' | ')
};
}
const g = gradePersianAnswer(String(userAns || ''), q);
return {
ok: g.ok,
typoForgiven: g.typoForgiven,
userAnsText: String(userAns || '').trim() || 'بی‌پاسخ',
correctAnsText: (q.accepted || [])[0] || ''
};
}
function renderInteractiveQuestionBody(q, mode, curAns, answered = false, selectedOpt = null) {
const isMain = mode === 'main_exam';
const isMistake = mode === 'mistakes';
const visualTop = (q.type === 'visual' && q.svgHtml)
? `<div class="q-visual-frame">${q.svgHtml}</div>` : '';
if (q.type === 'tf' || q.isTf) {
const opts = q.options || ['صحیح (درست)', 'غلط (نادرست)'];
const correctIdx = typeof q.ans === 'number' ? q.ans : (q.tfAns === false ? 1 : 0);
return `
          ${visualTop}
          <div class="tf-btn-row">
            ${opts.map((opt, oi) => {
let cls = '';
if (isMain) { if (curAns === oi) cls = 'selected'; }
else if (answered) {
if (oi === correctIdx) cls = 'correct';
else if (oi === selectedOpt) cls = 'wrong';
}
const clickJs = isMain
? `setMainExamAnswer(${oi}, true)`
: (isMistake ? `submitMistakeMcq(${oi})` : `submitPracticeMcq(${oi})`);
return `<button type="button" class="tf-choice-btn ${cls}" ${!isMain && answered ? 'disabled' : ''} onclick="${clickJs}">${oi === 0 ? '✅ ' : '❌ '}${escapeHtml(opt)}</button>`;
}).join('')}
          </div>
        `;
}
if ((q.type === 'mcq' || q.type === 'visual') && Array.isArray(q.options) && q.options.length) {
return `
          ${visualTop}
          <div class="mcq-list">
            ${q.options.map((opt, oi) => {
let cls = '';
if (isMain) { if (curAns === oi) cls = 'selected'; }
else if (answered) {
if (oi === q.ans) cls = 'correct';
else if (oi === selectedOpt) cls = 'wrong';
}
const clickJs = isMain
? `setMainExamAnswer(${oi}, true)`
: (isMistake ? `submitMistakeMcq(${oi})` : `submitPracticeMcq(${oi})`);
return `
                <button type="button" class="mcq-opt ${cls}" ${!isMain && answered ? 'disabled' : ''} onclick="${clickJs}">
                  <span class="opt-idx">${toFaNum(oi + 1)}</span>
                  <span>${renderRichHtml(opt)}</span>
                </button>
              `;
}).join('')}
          </div>
        `;
}
if (q.type === 'table' && q.tableData) {
const ansObj = (curAns && typeof curAns === 'object') ? curAns : {};
const tableHtml = `
          <div class="table-wrap">
            <table class="q-table-interactive">
              <thead><tr>${(q.tableData.headers || []).map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${(q.tableData.rows || []).map((row, ri) => `
                  <tr>
                    ${row.map((cell, ci) => {
if (cell !== null) return `<td><strong>${renderRichHtml(cell)}</strong></td>`;
const key = `${ri}_${ci}`;
const v = ansObj[key] || '';
if (isMain) {
return `<td><input type="text" class="q-table-cell-inp" value="${escapeHtml(v)}" placeholder="؟" oninput="setMainExamComplexCell('${key}', this.value)" autocomplete="off" /></td>`;
}
return `<td><input type="text" id="pracTbl_${key}" class="q-table-cell-inp" value="${escapeHtml(v)}" placeholder="؟" ${answered ? 'disabled' : ''} autocomplete="off" /></td>`;
}).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
if (isMain) return tableHtml;
return `
          <form onsubmit="submitPracticeComplex(event, 'table')">
            ${tableHtml}
            ${!answered ? `<button type="submit" class="btn-primary" style="margin-top:8px;">✅ بررسی پاسخ‌های جدول</button>` : ''}
          </form>
        `;
}
if (q.type === 'match' && Array.isArray(q.pairs)) {
const ansObj = (curAns && typeof curAns === 'object') ? curAns : {};
const rightOpts = Array.isArray(q.shuffledRight) && q.shuffledRight.length ? q.shuffledRight : q.pairs.map(p => p.right);
const rowsHtml = `
          <div class="q-match-list">
            ${q.pairs.map((p, i) => {
const selVal = ansObj[i] || '';
const selectCtrl = isMain
? `<select class="q-match-select" onchange="setMainExamComplexCell('${i}', this.value)">
                     <option value="">-- انتخاب پاسخ همتا --</option>
                     ${rightOpts.map(ro => `<option value="${escapeHtml(ro)}" ${selVal === ro ? 'selected' : ''}>${escapeHtml(ro)}</option>`).join('')}
                   </select>`
: `<select id="pracMatch_${i}" class="q-match-select" ${answered ? 'disabled' : ''}>
                     <option value="">-- انتخاب پاسخ همتا --</option>
                     ${rightOpts.map(ro => `<option value="${escapeHtml(ro)}" ${selVal === ro ? 'selected' : ''}>${escapeHtml(ro)}</option>`).join('')}
                   </select>`;
return `
                <div class="q-match-row">
                  <div class="q-match-left">${toFaNum(i + 1)}) ${renderRichHtml(p.left)}</div>
                  ${selectCtrl}
                </div>
              `;
}).join('')}
          </div>
        `;
if (isMain) return rowsHtml;
return `
          <form onsubmit="submitPracticeComplex(event, 'match')">
            ${rowsHtml}
            ${!answered ? `<button type="submit" class="btn-primary" style="margin-top:8px;">✅ بررسی تطبیق و وصل کردن</button>` : ''}
          </form>
        `;
}
const ph = q.type === 'fill'
? 'کلمه یا عدد جای خالی را بنویس...'
: (q.type === 'desc' ? 'پاسخ تشریحی خودت را به زبان ساده بنویس...' : 'پاسخ خودت را اینجا بنویس...');
const strVal = typeof curAns === 'string' ? curAns : '';
if (isMain) {
return `
          ${visualTop}
          ${q.type === 'desc'
? `<textarea class="input-field" rows="3" placeholder="${ph}" oninput="setMainExamAnswer(this.value, false)">${escapeHtml(strVal)}</textarea>`
: `<input type="text" class="input-field" placeholder="${ph}" value="${escapeHtml(strVal)}" oninput="setMainExamAnswer(this.value, false)" autocomplete="off" />`}
        `;
}
const inpId = isMistake ? 'mistakeTextInput' : 'practiceTextInput';
const subFn = isMistake ? 'submitMistakeText(event)' : 'submitPracticeText(event)';
return `
        ${visualTop}
        <form onsubmit="${subFn}">
          ${q.type === 'desc'
? `<textarea id="${inpId}" class="input-field" rows="3" placeholder="${ph}" ${answered ? 'disabled' : ''}>${escapeHtml(strVal)}</textarea>`
: `<input type="text" id="${inpId}" class="input-field" placeholder="${ph}" value="${escapeHtml(strVal)}" ${answered ? 'disabled' : ''} autocomplete="off" />`}
          ${!answered ? `<button type="submit" class="btn-primary" style="margin-top:10px;">✅ بررسی پاسخ با تصحیح هوشمند</button>` : ''}
        </form>
      `;
}
function estimateQuestionPrintUnits(q) {
const plainStem = String(q.stem || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
let units = 1.05;
if (plainStem.length > 90) units += 0.45;
if (plainStem.length > 180) units += 0.55;
if (/poem-box/.test(String(q.stem || ''))) units += 0.5;
if (q.type === 'mcq' && Array.isArray(q.options)) {
const maxOptLen = q.options.reduce((mx, o) => Math.max(mx, String(o || '').replace(/<[^>]+>/g, '').length), 0);
if (maxOptLen > 32) units += 0.55;
if (maxOptLen > 60) units += 0.45;
} else {
units += (q.type === 'desc' ? 0.95 : 0.45);
}
return units;
}
function convertMcqToStandardOpenQuestion(q, subjectId) {
let stem = String(q.stem || '').trim();
const plain = stem.replace(/<[^>]+>/g, '');
if (/کدام[‌\s]*(گزینه|مورد|یک از|عبارت|جمله|شماره)|همه موارد|هیچ[‌\s]*کدام/.test(plain)) {
return null;
}
stem = stem
.replace(/کدام است؟?/g, subjectId === 'math' ? 'چند است؟' : 'چیست؟')
.replace(/برابر کدام است؟?/g, 'چند می‌شود؟ (با راه‌حل بنویسید)')
.replace(/کدام عدد است؟?/g, 'چه عددی است؟');
return {
...q,
type: subjectId === 'math' ? 'desc' : 'text',
options: null,
pdfConverted: true,
pdfLines: subjectId === 'math' ? 3 : 2,
stem
};
}
function convertMcqToTrueFalseQuestion(q, idxSeed) {
if (!Array.isArray(q.options) || q.options.length < 2) return null;
const plain = String(q.stem || '').replace(/<[^>]+>/g, '').trim();
if (/کدام[‌\s]*(گزینه|مورد|یک|جمله)|همه موارد|نیست/.test(plain)) return null;
const correctOpt = String(q.options[q.ans] || '').replace(/<[^>]+>/g, '').trim();
if (!correctOpt || correctOpt.length > 55) return null;
const makeTrue = (idxSeed % 2 === 0);
const wrongIdx = q.options.findIndex((_, oi) => oi !== q.ans);
const pickedOpt = makeTrue ? correctOpt : String(q.options[wrongIdx] || correctOpt).replace(/<[^>]+>/g, '').trim();
let base = plain.replace(/[؟?]$/, '').trim();
if (/چیست$|کدام است$|چند است$|چه نام دارد$/.test(base)) {
const stmt = base
.replace(/چیست$/, `«${pickedOpt}» است.`)
.replace(/کدام است$/, `«${pickedOpt}» است.`)
.replace(/چند است$/, `برابر «${pickedOpt}» است.`)
.replace(/چه نام دارد$/, `«${pickedOpt}» نام دارد.`);
return { ...q, type: 'tf', options: null, stem: stmt };
}
return null;
}
function curateStandardExamQuestions(pool, subjectId, desiredCount) {
const target = Math.max(1, Number(desiredCount) || 10);
const seenStems = new Set();
const unique = [];
(pool || []).forEach(q => {
if (!q || !q.stem) return;
const k = normalizeQuestionStemKey(q.stem);
if (!seenStems.has(k)) { seenStems.add(k); unique.push(q); }
});
const nativeDesc = unique.filter(q => q.type === 'desc');
const nativeText = unique.filter(q => q.type === 'text');
const nativeMcq  = unique.filter(q => q.type === 'mcq');
const maxMcq = target <= 3 ? (nativeDesc.length + nativeText.length >= target ? 0 : 1) : Math.max(1, Math.round(target * 0.20));
const wantTf = (subjectId === 'science' || subjectId === 'hedyeh' || subjectId === 'social') && target >= 6
? Math.min(3, Math.max(1, Math.round(target * 0.18)))
: 0;
const selectedOpen = [];
const selectedTf = [];
const selectedMcq = [];
const usedIds = new Set();
const takeId = (q) => q.id || normalizeQuestionStemKey(q.stem);
const openNeed = target - maxMcq - wantTf;
for (const q of [...nativeDesc, ...nativeText]) {
if (selectedOpen.length >= openNeed) break;
usedIds.add(takeId(q));
selectedOpen.push({ ...q, pdfLines: q.type === 'desc' ? (subjectId === 'math' ? 4 : 3) : 2 });
}
if (selectedOpen.length < openNeed) {
for (const q of nativeMcq) {
if (selectedOpen.length >= openNeed) break;
const k = takeId(q);
if (usedIds.has(k)) continue;
const conv = convertMcqToStandardOpenQuestion(q, subjectId);
if (conv) {
usedIds.add(k);
selectedOpen.push(conv);
}
}
}
if (wantTf > 0) {
let seed = 0;
for (const q of nativeMcq) {
if (selectedTf.length >= wantTf) break;
const k = takeId(q);
if (usedIds.has(k)) continue;
const tf = convertMcqToTrueFalseQuestion(q, seed++);
if (tf) {
usedIds.add(k);
selectedTf.push(tf);
}
}
}
for (const q of nativeMcq) {
if (selectedMcq.length >= maxMcq) break;
const k = takeId(q);
if (usedIds.has(k)) continue;
usedIds.add(k);
selectedMcq.push(q);
}
for (const q of [...nativeDesc, ...nativeText, ...nativeMcq]) {
if (selectedOpen.length + selectedTf.length + selectedMcq.length >= target) break;
const k = takeId(q);
if (usedIds.has(k)) continue;
usedIds.add(k);
if (q.type === 'mcq') selectedMcq.push(q);
else selectedOpen.push(q);
}
const ordered = [];
if (selectedTf.length) {
ordered.push({ isSectionHeader: true, title: 'بخش اول: درستی یا نادرستی جمله‌های زیر را مشخص کنید (صحیح / غلط).' });
selectedTf.forEach(q => ordered.push(q));
}
if (selectedOpen.length) {
const secNum = selectedTf.length ? 'بخش دوم' : 'بخش اول';
const openTitle = subjectId === 'math'
? `${secNum}: مسائل و سوالات تشریحی و محاسباتی (راه‌حل را کامل بنویسید).`
: (subjectId === 'farsi'
? `${secNum}: سوالات لغت، دانش زبانی و پاسخ کوتاه / تشریحی.`
: `${secNum}: سوالات پاسخ کوتاه و تشریحی (با دقت پاسخ دهید).`);
ordered.push({ isSectionHeader: true, title: openTitle });
selectedOpen.forEach(q => ordered.push(q));
}
if (selectedMcq.length) {
const secNum = (selectedTf.length && selectedOpen.length) ? 'بخش سوم' : ((selectedTf.length || selectedOpen.length) ? 'بخش دوم' : 'بخش اول');
ordered.push({ isSectionHeader: true, title: `${secNum}: سوالات چهارگزینه‌ای (دور گزینه صحیح خط بکشید).` });
selectedMcq.forEach(q => ordered.push(q));
}
return {
items: ordered,
stats: { total: selectedTf.length + selectedOpen.length + selectedMcq.length, open: selectedOpen.length, tf: selectedTf.length, mcq: selectedMcq.length }
};
}
function renderWorksheetQuestionHtml(q, idx) {
if (q.isSectionHeader) {
return `<div style="margin:10px 0 8px; padding:6px 11px; border-radius:9px; background:#f0fdfa; border:1.5px solid #0f766e; color:#0f766e; font-weight:900; font-size:0.86rem; page-break-after:avoid; break-after:avoid;">📌 ${escapeHtml(q.title)}</div>`;
}
const letters = ['الف', 'ب', 'ج', 'د'];
if (q.type === 'tf') {
return `
          <div class="q-print-item" style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
            <div class="q-print-stem" style="margin-bottom:0; flex:1;">${toFaNum(idx)}) ${renderRichHtml(q.stem)}</div>
            <div style="white-space:nowrap; font-size:0.82rem; font-weight:800;">صحیح ☐ &nbsp;&nbsp; غلط ☐</div>
          </div>
        `;
}
if (q.type === 'mcq' && Array.isArray(q.options)) {
const maxOptLen = q.options.reduce((mx, o) => Math.max(mx, String(o || '').replace(/<[^>]+>/g, '').length), 0);
const cols = maxOptLen > 42 ? '1fr' : '1fr 1fr';
return `
          <div class="q-print-item">
            <div class="q-print-stem">${toFaNum(idx)}) ${renderRichHtml(q.stem)}</div>
            <div class="q-print-opts" style="grid-template-columns:${cols};">
              ${q.options.map((o, oi) => `<div>☐ <strong>${letters[oi] || toFaNum(oi + 1)})</strong> ${renderRichHtml(o)}</div>`).join('')}
            </div>
          </div>
        `;
}
const linesCount = q.pdfLines || (q.type === 'desc' ? 3 : 2);
return `
        <div class="q-print-item">
          <div class="q-print-stem">${toFaNum(idx)}) ${renderRichHtml(q.stem)}</div>
          ${Array.from({ length: linesCount }).map(() => `<div class="q-print-line"></div>`).join('')}
        </div>
      `;
}
function buildPaginatedWorksheetA4Pages(qs, firstPageHeaderHtml, runningTitle, footerBrand, signRowHtml) {
let qCounter = 0;
const itemsHtml = (qs || []).map((q) => {
if (!q.isSectionHeader) qCounter++;
return renderWorksheetQuestionHtml(q, qCounter);
}).join('') || '<p style="text-align:center; padding:30px;">سوالی یافت نشد.</p>';
return `
        <div class="a4-flow-sheet">
          ${firstPageHeaderHtml}
          <div class="a4-questions-flow">${itemsHtml}</div>
          ${signRowHtml}
          <div class="a4-page-footer">
            <span>${escapeHtml(footerBrand)}</span>
            <span>${escapeHtml(runningTitle)}</span>
          </div>
        </div>
      `;
}
function openPrintablePdfWindow(docTitle, pagesHtml, isPrePaginated = false) {
const win = window.open('', '_blank');
if (!win) {
SoundFX.error();
showToast('⚠️ مرورگر پنجره چاپ را مسدود کرد؛ لطفاً Pop-up را مجاز کن.');
return;
}
const wrappedContent = isPrePaginated
? pagesHtml
: `<div class="a4-page"><div class="a4-page-body">${pagesHtml}</div><div class="a4-page-footer"><span>پلتفرم آموزشی پله پله</span><span>صفحه ۱ از ۱</span></div></div>`;
const printDoc = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(docTitle)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;700;800;900&amp;display=swap" rel="stylesheet">
  <style>
    @page { size: A4 portrait; margin: 10mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Vazirmatn', Tahoma, sans-serif; background: #e2e8f0; color: #0f172a; padding: 14px; line-height: 1.65; }
    .bidi-num { unicode-bidi: isolate; direction: ltr; display: inline-block; font-variant-numeric: tabular-nums; }
    .math { direction: ltr; unicode-bidi: isolate; display: inline-block; font-weight: 900; padding: 0 5px; background: #eff6ff; border-radius: 6px; border: 1px solid #bfdbfe; }
    .frac { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 3px; line-height: 1.1; font-weight: 900; direction: ltr; unicode-bidi: isolate; }
    .frac .num { border-bottom: 1.8px solid currentColor; padding: 0 4px 1px; font-size: 0.9em; }
    .frac .den { padding: 1px 4px 0; font-size: 0.9em; }
    .coord { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 3px; padding: 1px 5px; border-right: 1.8px solid currentColor; border-left: 1.8px solid currentColor; border-radius: 4px; line-height: 1.18; font-weight: 900; direction: ltr; unicode-bidi: isolate; font-size: 0.9em; }
    .poem-box { display: block; margin: 7px auto; padding: 7px 12px; border-radius: 10px; background: #f0f9ff; border: 1px solid #bae6fd; text-align: center; font-weight: 800; }

    .print-bar { width: 210mm; max-width: 100%; margin: 0 auto 12px; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
    .print-tip { font-size: 0.8rem; color: #334155; font-weight: 700; }
    .p-btn { border: none; border-radius: 11px; padding: 10px 18px; background: #0f766e; color: #fff; font-family: inherit; font-weight: 900; cursor: pointer; font-size: 0.9rem; }

    .a4-page, .a4-flow-sheet {
      width: 210mm;
      max-width: 100%;
      margin: 0 auto 16px;
      background: #ffffff;
      border: 1.5px solid #cbd5e1;
      border-radius: 6px;
      padding: 11mm 13mm 10mm;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.14);
    }
    .a4-page {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    thead { display: table-header-group; }
    .a4-page-body { flex: 1; }
    .a4-page-footer {
      margin-top: 10px;
      padding-top: 6px;
      border-top: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      font-size: 0.74rem;
      font-weight: 700;
      color: #64748b;
    }

    .bismillah { text-align: center; font-size: 0.88rem; font-weight: 800; color: #475569; margin-bottom: 5px; }
    .pdf-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2.5px solid #0f766e; padding-bottom: 10px; margin-bottom: 12px; gap: 10px; }
    .pdf-header h1 { font-size: 1.18rem; font-weight: 900; color: #0f766e; }
    .pdf-header p { font-size: 0.8rem; color: #475569; font-weight: 700; }
    .pdf-running-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #0f766e; padding-bottom: 6px; margin-bottom: 12px; font-size: 0.82rem; font-weight: 900; color: #0f766e; }
    .meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
    .meta-box { background: #f8fafc; border: 1.2px solid #cbd5e1; border-radius: 9px; padding: 7px 10px; text-align: center; }
    .meta-box span { display: block; font-size: 0.71rem; color: #64748b; font-weight: 700; }
    .meta-box strong { font-size: 0.88rem; font-weight: 900; color: #0f172a; }

    .q-print-item {
      margin-bottom: 10px;
      padding: 9px 12px;
      border: 1.2px solid #cbd5e1;
      border-radius: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .q-print-stem { font-weight: 900; font-size: 0.88rem; margin-bottom: 6px; line-height: 1.75; }
    .q-print-opts { display: grid; gap: 6px; font-size: 0.82rem; font-weight: 600; }
    .q-print-line { border-bottom: 1.3px dotted #64748b; height: 22px; margin-bottom: 4px; }

    table { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 0.82rem; }
    th, td { border: 1.2px solid #cbd5e1; padding: 6.5px 8px; text-align: right; }
    th { background: #0f766e; color: #fff; font-weight: 800; }
    tr { page-break-inside: avoid; break-inside: avoid; }
    tr:nth-child(even) td { background: #f8fafc; }
    .pill { display: inline-block; padding: 2px 9px; border-radius: 99px; font-size: 0.72rem; font-weight: 900; }
    .vg { background: #dcfce7; color: #15803d; }
    .g  { background: #e0f2fe; color: #0369a1; }
    .a  { background: #fef3c7; color: #b45309; }
    .n  { background: #fee2e2; color: #b91c1c; }
    .summary-box { background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 12px; padding: 11px 14px; margin-bottom: 16px; font-size: 0.84rem; font-weight: 700; }
    .sign-row { display: flex; justify-content: space-between; margin-top: 18px; padding-top: 10px; border-top: 1.5px dashed #94a3b8; font-size: 0.8rem; font-weight: 800; color: #334155; page-break-inside: avoid; break-inside: avoid; }

    @media print {
      body { background: #fff !important; padding: 0 !important; }
      .print-bar { display: none !important; }
      .a4-page, .a4-flow-sheet {
        width: 100% !important;
        min-height: auto !important;
        margin: 0 !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        padding: 0 !important;
      }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span class="print-tip">📄 اندازه استاندارد برگه: <strong>A4 عمودی</strong> (در تنظیمات چاپ روی A4 قرار دارد)</span>
    <button class="p-btn" onclick="window.print()">🖨️ چاپ / ذخیره به صورت PDF (A4)</button>
  </div>
  ${wrappedContent}
</body>
</html>`;
win.document.open();
win.document.write(printDoc);
win.document.close();
setTimeout(() => { try { win.focus(); win.print(); } catch (e) {} }, 500);
}
function pdfGradePill(pct) {
if (pct >= 80) return '<span class="pill vg">خیلی خوب</span>';
if (pct >= 60) return '<span class="pill g">خوب</span>';
if (pct >= 40) return '<span class="pill a">قابل قبول</span>';
return '<span class="pill n">نیاز به تلاش</span>';
}
function printStudentFullPdf(studentId, month) {
if (isGuestMode()) { openGuestLockedModal('چاپ PDF کارنامه دانش‌آموز'); return; }
SoundFX.click();
const st = DB.students.find(s => s.id === studentId);
if (!st) return;
const teacher = DB.teachers.find(t => t.id === st.classId);
const periodLabel = month === 'all' ? 'از ابتدای سال تا الان' : `ماه ${month}`;
let totalSum = 0, totalCnt = 0;
const subjRows = SUBJECTS.map(subj => {
const reps = filterReportsByPeriodAndSubject(st.reports, subj.id, month);
const avg = reps.length ? Math.round(reps.reduce((a, b) => a + b.percent, 0) / reps.length) : null;
if (avg !== null) { totalSum += avg; totalCnt++; }
return `<tr>
          <td><strong>${subj.icon} ${subj.name}</strong></td>
          <td>${toFaNum(reps.length)} آزمون</td>
          <td>${avg !== null ? toFaNum(avg) + '٪' : '—'}</td>
          <td>${avg !== null ? pdfGradePill(avg) : 'آزمونی ثبت نشده'}</td>
        </tr>`;
}).join('');
const overallAvg = totalCnt ? Math.round(totalSum / totalCnt) : null;
const body = `
        <div class="bismillah">باسمه تعالی</div>
        <div class="pdf-header">
          <div>
            <h1>کارنامه جامع تحصیلی (همه دروس)</h1>
            <p>${escapeHtml(teacher.school)} • پایه ${escapeHtml(teacher.grade)} (کلاس ${escapeHtml(teacher.className)})</p>
          </div>
          <div style="text-align:left;">
            <p>دانش‌آموز: <strong>${escapeHtml(st.name)}</strong></p>
            <p>بازه: ${escapeHtml(periodLabel)}</p>
          </div>
        </div>
        <div class="meta-grid">
          <div class="meta-box"><span>معدل درصدی کل</span><strong>${overallAvg !== null ? toFaNum(overallAvg) + '٪' : '—'}</strong></div>
          <div class="meta-box"><span>سطح توصیفی کل</span><strong>${overallAvg !== null ? getDescriptiveGrade(overallAvg).label : '—'}</strong></div>
          <div class="meta-box"><span>زنجیره تمرین / تجربه</span><strong>${toFaNum(st.streak)} روز • ${toFaNum(st.xp)} XP</strong></div>
        </div>
        <table>
          <thead><tr><th>نام درس</th><th>تعداد آزمون</th><th>میانگین درصد</th><th>ارزیابی توصیفی</th></tr></thead>
          <tbody>${subjRows}</tbody>
        </table>
        <div class="summary-box">
          👨‍👩‍👦 <strong>گزارش به اولیا:</strong>
          ${overallAvg !== null
? `عملکرد ${escapeHtml(st.name)} در بازه «${periodLabel}» در سطح «${getDescriptiveGrade(overallAvg).label}» با میانگین ${toFaNum(overallAvg)}٪ ارزیابی می‌شود.`
: `در بازه «${periodLabel}» هنوز آزمونی برای این دانش‌آموز ثبت نشده است.`}
        </div>
        <div class="sign-row">
          <span>امضای آموزگار: ${escapeHtml(teacher.name)}</span>
          <span>امضای ولی دانش‌آموز</span>
        </div>
      `;
openPrintablePdfWindow(`کارنامه جامع ${st.name} - ${periodLabel}`, body, false);
}
function buildStudentProgressPoints(student, subjectId, month) {
const list = filterReportsByPeriodAndSubject(student.reports, subjectId, month).slice().reverse();
return list.map((r, idx) => ({
label: r.month ? `${r.month} (${toFaNum(idx + 1)})` : `آزمون ${toFaNum(idx + 1)}`,
val: r.percent
}));
}
function handleHeaderLogoClick() {
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) return;
if (!currentSession) return;
if (currentSession.role === 'student') setStudentTab('home');
else setTeacherTab('overview');
}
function openSidebar() {
if (!currentSession) return;
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) {
SoundFX.error();
showToast('🔒 حین آزمون اصلی منو قفل است!');
return;
}
SoundFX.whoosh();
renderSidebarContent();
document.getElementById('sidebarBackdrop')?.classList.add('open');
const sb = document.getElementById('appSidebar');
if (sb) { sb.classList.add('open'); sb.setAttribute('aria-hidden', 'false'); }
}
function renderSidebarContent() {
const body = document.getElementById('sidebarNavBody');
const footer = document.getElementById('sidebarDesignerFooter');
if (!body || !footer) return;
const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
const isStudent = currentSession?.role === 'student';
const isTeacher = currentSession?.role === 'teacher';
const teacher = getCurrentTeacher();
const isAdmin = isTeacher && !!teacher?.isAdmin;
let navHtml = '';
if (isStudent) {
const st = getCurrentStudent();
const tickets = getStudentGameTickets(st);
const streakVal = st?.streak || 0;
navHtml = `
          ${st ? `
            <div class="sidebar-user-card" onclick="closeSidebar(true); setStudentTab('profile');" title="رفتن به پروفایل من">
              <div class="sidebar-user-top">
                ${renderAvatar(st.avatarConfig, 'sidebar-user-av')}
                <div class="sidebar-user-meta">
                  <div class="sidebar-user-name">${escapeHtml(st.name)}</div>
                  <div class="sidebar-user-sub">${escapeHtml(teacher?.school || 'پله پله')} • کلاس ${escapeHtml(teacher?.className || '')}</div>
                </div>
                ${renderRankShield(st.xp, 'sm')}
              </div>
              <div class="sidebar-user-pills">
                <span class="sb-mini-stat s-coin">🪙 ${toFaNum(st.coins || 0)}</span>
                <span class="sb-mini-stat s-streak">🔥 ${toFaNum(streakVal)} روز</span>
                <span class="sb-mini-stat s-ticket">🎟️ ${toFaNum(tickets)} بلیت</span>
              </div>
            </div>
          ` : ''}

          <div class="sidebar-section-lbl">دسترسی سریع</div>
          <button type="button" class="sidebar-item-btn ${!activeStage && studentTab === 'home' ? 'active' : ''}" onclick="closeSidebar(true); setStudentTab('home');">
            <span class="sidebar-item-main"><span class="sb-ico-badge">${uiIcon('home', 'sm')}</span><span>خانه و کتاب‌ها</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${activeStage && (activeStage.mode === 'games_hub' || activeStage.mode === 'game_play') ? 'active' : ''}" onclick="closeSidebar(true); openGamesHub();">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-indigo">${uiIcon('games', 'sm')}</span><span>زنگ تفریح و بازی‌ها</span></span>
            <span class="badge-tag badge-phase" style="font-size:0.7rem;">🎟️ ${toFaNum(tickets)}</span>
          </button>
          <button type="button" class="sidebar-item-btn ${!activeStage && studentTab === 'exam' ? 'active' : ''}" onclick="closeSidebar(true); setStudentTab('exam');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-green">${uiIcon('exam', 'sm')}</span><span>آزمون اصلی</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${!activeStage && studentTab === 'report' ? 'active' : ''}" onclick="closeSidebar(true); setStudentTab('report');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-teal">${uiIcon('report', 'sm')}</span><span>کارنامه و پیشرفت</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${!activeStage && studentTab === 'leaderboard' ? 'active' : ''}" onclick="closeSidebar(true); setStudentTab('leaderboard');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-gold">${uiIcon('trophy', 'sm')}</span><span>جدول امتیازات</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${!activeStage && studentTab === 'profile' ? 'active' : ''}" onclick="closeSidebar(true); setStudentTab('profile');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-indigo">${uiIcon('shop', 'sm')}</span><span>پروفایل و فروشگاه</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${activeStage?.mode === 'streak_hub' ? 'active' : ''}" onclick="closeSidebar(true); openStreakPage();">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-flame">${uiIcon('flame', 'sm')}</span><span>زنجیره روزانه</span></span>
            <span class="badge-tag badge-phase" style="font-size:0.7rem;">${toFaNum(streakVal)} روز</span>
          </button>

          <div class="sidebar-section-lbl">پشتیبانی، تنظیمات و راهنما</div>
          ${(() => {
const myTix = typeof getMySupportTickets === 'function' ? getMySupportTickets() : [];
const repliedCnt = myTix.filter(t => t.status === 'replied' && !localStorage.getItem('pelle_seen_sup_' + t.id + '_' + (t.repliedAt || ''))).length;
return `<button type="button" class="sidebar-item-btn" onclick="closeSidebar(true); openSupportModal();">
              <span class="sidebar-item-main"><span class="sb-ico-badge ic-green">${uiIcon('support', 'sm')}</span><span>پشتیبانی و پیام به مدیریت</span></span>
              ${repliedCnt > 0 ? `<span class="badge-tag badge-open" style="font-size:0.7rem;">${toFaNum(repliedCnt)} پاسخ جدید</span>` : '<span class="sb-chevron">‹</span>'}
            </button>`;
})()}
          <button type="button" class="sidebar-item-btn" onclick="toggleTheme()">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-slate">${uiIcon(isDark ? 'sun' : 'moon', 'sm')}</span><span>ظاهر برنامه</span></span>
            <span class="sb-status-chip">${isDark ? 'تاریک' : 'روشن'}</span>
          </button>
          <button type="button" class="sidebar-item-btn" onclick="SoundFX.setEnabled(!SoundFX.enabled); renderSidebarContent(); showToast(SoundFX.enabled ? 'صداهای سایت روشن شد 🔊' : 'صداهای سایت خاموش شد 🔇');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-slate">${uiIcon(SoundFX.enabled ? 'soundOn' : 'soundOff', 'sm')}</span><span>صداهای سایت</span></span>
            <span class="sb-status-chip ${SoundFX.enabled ? 'on' : ''}">${SoundFX.enabled ? 'روشن' : 'خاموش'}</span>
          </button>
          <button type="button" class="sidebar-item-btn" onclick="closeSidebar(true); openOnboardingGuide(0, true);">
            <span class="sidebar-item-main"><span class="sb-ico-badge">${uiIcon('compass', 'sm')}</span><span>راهنمای تعاملی سایت</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn danger" onclick="closeSidebar(true); logout();">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-red">${uiIcon('logout', 'sm')}</span><span>خروج از حساب</span></span>
            <span class="sb-chevron">‹</span>
          </button>
        `;
} else if (isTeacher) {
const myStudents = DB.students.filter(s => s.classId === teacher?.id);
const onlineCount = myStudents.filter(s => typeof isStudentOnlineNow === 'function' && isStudentOnlineNow(s)).length;
navHtml = `
          ${teacher ? `
            <div class="sidebar-user-card" onclick="closeSidebar(true); setTeacherTab('overview');">
              <div class="sidebar-user-top">
                <div class="sidebar-teacher-badge">${uiIcon('teacher', 'lg')}</div>
                <div class="sidebar-user-meta">
                  <div class="sidebar-user-name">${escapeHtml(teacher.name)}</div>
                  <div class="sidebar-user-sub">${escapeHtml(teacher.school)} • کلاس ${escapeHtml(teacher.className)}</div>
                </div>
              </div>
              <div class="sidebar-user-pills cols-2">
                <span class="sb-mini-stat s-teal">👥 ${toFaNum(myStudents.length)} دانش‌آموز</span>
                <span class="sb-mini-stat s-green">🟢 ${toFaNum(onlineCount)} آنلاین</span>
              </div>
            </div>
          ` : ''}

          <div class="sidebar-section-lbl">مدیریت پنل معلم</div>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'overview' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('overview');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-teal">${uiIcon('home', 'sm')}</span><span>خانه (میز کار معلم)</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'online' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('online');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-green"><span class="live-dot"></span></span><span>آنلاین‌های کلاس</span></span>
            <span class="badge-tag badge-open" style="font-size:0.7rem;">${toFaNum(onlineCount)}</span>
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'students' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('students');">
            <span class="sidebar-item-main"><span class="sb-ico-badge">${uiIcon('students', 'sm')}</span><span>لیست دانش‌آموزان</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'leaderboard' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('leaderboard');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-gold">${uiIcon('trophy', 'sm')}</span><span>جدول امتیازات کلاس</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'chapters' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('chapters');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-gold">${uiIcon('unlock', 'sm')}</span><span>دسترسی فصل‌ها و بازی</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'exams' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('exams');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-indigo">${uiIcon('exam', 'sm')}</span><span>آزمون اصلی و تکالیف</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'exam_builder' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('exam_builder');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-gold">${uiIcon('printer', 'sm')}</span><span>آزمون‌ساز (PDF)</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'reports' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('reports');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-teal">${uiIcon('report', 'sm')}</span><span>کارنامه‌ها و پیشرفت</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          ${isAdmin ? (() => {
const pendQA = typeof getAllAdminQuestionAppeals === 'function'
? getAllAdminQuestionAppeals().filter(a => !a.closedByTeacher && a.status === 'pending').length : 0;
const pendSup = typeof getAllSupportTickets === 'function'
? getAllSupportTickets().filter(t => t.status === 'pending').length : 0;
const alertLogs = (DB.auditLogs || []).filter(l => l.severity === 'alert').length;
return `
          <div class="sidebar-section-lbl">مدیریت کل (فقط ادمین)</div>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'admin_q_appeals' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('admin_q_appeals');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-red">${uiIcon('flag', 'sm')}</span><span>اعتراضات سوالات</span></span>
            ${pendQA > 0 ? `<span class="badge-tag badge-phase" style="font-size:0.7rem;">${toFaNum(pendQA)}</span>` : '<span class="sb-chevron">‹</span>'}
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'admin_support' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('admin_support');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-green">${uiIcon('support', 'sm')}</span><span>پشتیبانی و تیکت‌ها</span></span>
            ${pendSup > 0 ? `<span class="badge-tag badge-phase" style="font-size:0.7rem;">${toFaNum(pendSup)}</span>` : '<span class="sb-chevron">‹</span>'}
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'admin_logs' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('admin_logs');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-indigo">${uiIcon('shield', 'sm')}</span><span>لاگ فعالیت‌ها و امنیت</span></span>
            ${alertLogs > 0 ? `<span class="badge-tag grade-n" style="font-size:0.7rem;">🚨 ${toFaNum(alertLogs)}</span>` : '<span class="sb-chevron">‹</span>'}
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'admin_classes' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('admin_classes');">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-gold">${uiIcon('school', 'sm')}</span><span>مدیریت کلاس‌ها</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn ${teacherTab === 'admin_cloud' ? 'active' : ''}" onclick="closeSidebar(true); setTeacherTab('admin_cloud');">
            <span class="sidebar-item-main"><span class="sb-ico-badge">${uiIcon('cloud', 'sm')}</span><span>سرور و اتصال ابری</span></span>
            <span class="sb-chevron">‹</span>
          </button>`;
})() : (() => {
const myTix = typeof getMySupportTickets === 'function' ? getMySupportTickets() : [];
const repliedCnt = myTix.filter(t => t.status === 'replied' && !localStorage.getItem('pelle_seen_sup_' + t.id + '_' + (t.repliedAt || ''))).length;
return `
          <div class="sidebar-section-lbl">پشتیبانی</div>
          <button type="button" class="sidebar-item-btn" onclick="closeSidebar(true); openSupportModal();">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-green">${uiIcon('support', 'sm')}</span><span>پشتیبانی و پیام به مدیریت</span></span>
            ${repliedCnt > 0 ? `<span class="badge-tag badge-open" style="font-size:0.7rem;">${toFaNum(repliedCnt)} پاسخ جدید</span>` : '<span class="sb-chevron">‹</span>'}
          </button>`;
})()}

          <div class="sidebar-section-lbl">تنظیمات و راهنما</div>
          <button type="button" class="sidebar-item-btn" onclick="toggleTheme()">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-slate">${uiIcon(isDark ? 'sun' : 'moon', 'sm')}</span><span>ظاهر پنل</span></span>
            <span class="sb-status-chip">${isDark ? 'تاریک' : 'روشن'}</span>
          </button>
          <button type="button" class="sidebar-item-btn" onclick="closeSidebar(true); openTeacherOnboardingGuide(0, true);">
            <span class="sidebar-item-main"><span class="sb-ico-badge">${uiIcon('compass', 'sm')}</span><span>راهنمای پنل معلم</span></span>
            <span class="sb-chevron">‹</span>
          </button>
          <button type="button" class="sidebar-item-btn danger" onclick="closeSidebar(true); logout();">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-red">🚪</span><span>خروج از پنل</span></span>
            <span class="sb-chevron">‹</span>
          </button>
        `;
} else {
navHtml = `
          <div class="sidebar-section-lbl">سامانه آموزشی پله پله</div>
          <div style="padding:12px 13px; border-radius:15px; background:var(--bg-surface); border:1.5px solid var(--border-soft); font-size:0.8rem; font-weight:700; color:var(--text-muted); line-height:1.7;">
            برای ورود به کلاس، کد ۴ رقمی دانش‌آموز یا رمز معلم را در صفحه ورود وارد کنید.
          </div>
          <button type="button" class="sidebar-item-btn" style="margin-top:6px;" onclick="toggleTheme()">
            <span class="sidebar-item-main"><span class="sb-ico-badge ic-slate">${isDark ? '☀️' : '🌙'}</span><span>ظاهر برنامه</span></span>
            <span class="sb-status-chip">${isDark ? 'تاریک' : 'روشن'}</span>
          </button>
        `;
}
body.innerHTML = navHtml;
const cfg = getDesignerContact();
const shadLabel = isPlaceholderDesignerId(cfg.shadId) ? 'ثبت آیدی شاد' : '@' + cfg.shadId;
const baleLabel = isPlaceholderDesignerId(cfg.baleId) ? 'ثبت آیدی بله' : '@' + cfg.baleId;
const shadSvg = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="shadGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#shadGrad)"/>
        <path d="M16 32 C16 21 24 14 35 14 C45 14 52 21 52 30 C52 39 45 45 36 45 H27 L17 51 L20 42 C17.5 39.5 16 36 16 32 Z" fill="#ffffff"/>
        <circle cx="29" cy="27" r="2.6" fill="#0284c7"/>
        <circle cx="39" cy="27" r="2.6" fill="#0284c7"/>
        <path d="M27 33 Q34 39 41 33" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
const baleSvg = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="baleGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#baleGrad)"/>
        <path d="M19 31 C19 21 26 15 35 15 C44 15 50 21 50 29 C50 38 43 44 34 44 C31 44 28 43.3 25.5 42 L16 47 L19.8 38.5 C19.3 36.2 19 33.7 19 31 Z" fill="#ffffff"/>
        <path d="M27 30 L32 35 L42 24" fill="none" stroke="#059669" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
footer.innerHTML = `
        <div class="designer-head">
          <span class="designer-title">👨‍💻 تماس با طراح سایت</span>
          ${isAdmin ? `<button type="button" class="mini-btn" style="padding:3px 8px; font-size:0.7rem;" onclick="openEditDesignerContactModal()">✏️ ویرایش</button>` : ''}
        </div>
        <div class="designer-sub">برای ارسال پیام مستقیم (پی‌وی) روی آیکون برنامه بزنید:</div>
        <div class="designer-apps-grid">
          <button type="button" class="designer-app-btn shad" onclick="openDesignerChat('shad')" title="ورود به پی‌وی طراح در شاد">
            <span class="designer-app-icon">${shadSvg}</span>
            <span class="designer-app-name">شاد</span>
            <span class="designer-app-id">${escapeHtml(shadLabel)}</span>
          </button>
          <button type="button" class="designer-app-btn bale" onclick="openDesignerChat('bale')" title="ورود به پی‌وی طراح در بله">
            <span class="designer-app-icon">${baleSvg}</span>
            <span class="designer-app-name">بله</span>
            <span class="designer-app-id">${escapeHtml(baleLabel)}</span>
          </button>
        </div>
      `;
}
document.addEventListener('keydown', (ev) => {
if (ev.key === 'Escape' && document.getElementById('appSidebar')?.classList.contains('open')) {
closeSidebar();
}
});
function getAllSupportTickets() {
return (Array.isArray(DB.supportTickets) ? DB.supportTickets : [])
.filter(t => t && t.id && !t.deletedByAdmin)
.sort((a, b) => String(b.id).localeCompare(String(a.id)));
}
function getMySupportTickets() {
if (!currentSession) return [];
return getAllSupportTickets().filter(t => t.senderId === currentSession.id);
}
function openSupportModal() {
if (isGuestMode()) { openGuestLockedModal('ارسال تیکت پشتیبانی'); return; }
SoundFX.click();
if (!currentSession) return;
const isTeacher = currentSession.role === 'teacher';
const sender = isTeacher ? getCurrentTeacher() : getCurrentStudent();
const cls = getCurrentTeacher();
if (!sender) return;
const myTickets = getMySupportTickets();
myTickets.forEach(t => {
if (t.status === 'replied' && t.repliedAt) {
localStorage.setItem('pelle_seen_sup_' + t.id + '_' + t.repliedAt, '1');
}
});
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
          <div>
            <h3 style="font-size:1.05rem; font-weight:900;">🎧 پشتیبانی و ارسال پیام به مدیریت</h3>
            <span class="section-sub">پیام شما مستقیم و محرمانه فقط برای مدیر اصلی سایت ارسال می‌شود</span>
          </div>
          <button type="button" class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>

        <form onsubmit="submitSupportTicket(event)" style="margin-bottom:16px;">
          <div class="form-group">
            <label class="form-label" for="supportTitleInput">عنوان پیام / مشکل:</label>
            <input type="text" id="supportTitleInput" class="input-field" maxlength="90" placeholder="مثلاً: مشکل در نمایش سوال، پیشنهاد جدید، خطا در کارنامه..." required />
          </div>
          <div class="form-group">
            <label class="form-label" for="supportDescInput">توضیحات کامل:</label>
            <textarea id="supportDescInput" class="input-field" rows="3" maxlength="800" placeholder="توضیح بده دقیقاً چه مشکلی پیش اومده یا چه پیشنهادی داری..." required></textarea>
          </div>
          <button type="submit" id="submitSupportBtn" class="btn-primary ${isTeacher ? 'btn-teacher' : ''}">📨 ارسال پیام به پشتیبانی</button>
        </form>

        <div style="border-top:2px dashed var(--border-soft); padding-top:12px;">
          <div style="font-size:0.88rem; font-weight:900; margin-bottom:8px;">📋 پیام‌های قبلی من (${toFaNum(myTickets.length)})</div>
          ${!myTickets.length
? '<p class="section-sub">هنوز پیامی برای پشتیبانی ارسال نکرده‌اید.</p>'
: `<div style="max-height:34vh; overflow-y:auto; padding-left:2px;">
                ${myTickets.map(tk => {
const stBadge = tk.status === 'replied'
? '<span class="badge-tag badge-open">✅ پاسخ داده شد</span>'
: (tk.status === 'closed'
? '<span class="badge-tag badge-lock">✔️ بررسی شد</span>'
: '<span class="badge-tag grade-a">⏳ در انتظار بررسی</span>');
return `
                    <div class="support-ticket-card ${tk.status}" style="padding:11px; margin-bottom:8px;">
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
                        <strong style="font-size:0.85rem;">${escapeHtml(tk.title)}</strong>
                        ${stBadge}
                      </div>
                      <div style="font-size:0.8rem; font-weight:700; margin-bottom:4px; white-space:pre-line;">${escapeHtml(tk.message)}</div>
                      <div class="section-sub" style="font-size:0.7rem;">🕒 ${escapeHtml(tk.createdAt || '')}</div>
                      ${tk.adminReply ? `<div class="appeal-reply-box" style="margin-top:7px;">👑 پاسخ مدیریت: ${escapeHtml(tk.adminReply)}</div>` : ''}
                    </div>
                  `;
}).join('')}
              </div>`}
        </div>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
async function submitSupportTicket(e) {
e.preventDefault();
if (!currentSession) return;
const isTeacher = currentSession.role === 'teacher';
const sender = isTeacher ? getCurrentTeacher() : getCurrentStudent();
const cls = getCurrentTeacher();
if (!sender) return;
const title = (document.getElementById('supportTitleInput')?.value || '').trim();
const message = (document.getElementById('supportDescInput')?.value || '').trim();
if (!title || !message) { SoundFX.error(); showToast('لطفاً عنوان و توضیحات را کامل بنویسید.'); return; }
const btn = document.getElementById('submitSupportBtn');
setBtnLoading(btn, true, 'در حال ارسال...');
const timeStr = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
const ticket = {
id: 'sup_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
appealKind: 'support',
senderRole: isTeacher ? 'teacher' : 'student',
senderId: sender.id,
senderName: sender.name,
classId: cls ? cls.id : sender.id,
className: cls ? cls.className : '',
school: cls ? cls.school : '',
grade: cls ? cls.grade : '',
title,
message,
status: 'pending',
adminReply: '',
createdAt: `${getCurrentJalaliDateStr()} ساعت ${timeStr}`,
repliedAt: ''
};
if (!Array.isArray(DB.supportTickets)) DB.supportTickets = [];
DB.supportTickets.unshift(ticket);
localStorage.setItem(DB_KEY, JSON.stringify(DB));
await CloudSync.pushAppealRecord(ticket.classId, ticket, 'support');
AuditLog.record({
category: 'security',
severity: 'info',
actorRole: ticket.senderRole,
actorId: ticket.senderId,
actorName: ticket.senderName,
classId: ticket.classId,
actionTitle: 'ارسال پیام پشتیبانی',
details: `${ticket.senderName} (${isTeacher ? 'معلم' : 'دانش‌آموز'}) تیکت پشتیبانی با عنوان «${title}» ثبت کرد.`
});
SoundFX.unlock();
closeActionModal(false);
showToast('🎧 پیام شما با موفقیت برای مدیریت ارسال شد!');
}
function describeCurrentStudentActivity() {
const s = activeStage;
if (s) {
const subj = SUBJECTS.find(x => x.id === s.subjectId) || SUBJECTS[0];
const chSummary = Array.isArray(s.selectedChapters) && s.selectedChapters.length
? formatChaptersSummary(subj, s.selectedChapters)
: (typeof s.chapterIdx === 'number' ? (subj.chapters[s.chapterIdx] || `فصل ${toFaNum(s.chapterIdx + 1)}`) : '');
if (s.mode === 'main_exam_run') {
if (s.finished) return { icon: '🏆', category: 'exam', text: `اتمام آزمون اصلی «${s.roomTitle}»` };
return { icon: '🎯', category: 'exam', text: `در حال آزمون اصلی «${s.roomTitle}» (سوال ${toFaNum((s.idx || 0) + 1)} از ${toFaNum((s.questions || []).length)})` };
}
if (s.mode === 'sim_run') {
if (s.finished) return { icon: '🏁', category: 'exam', text: `اتمام شبیه‌ساز ${subj.name}` };
const chPart = chSummary ? ` (${chSummary})` : '';
return { icon: '⚡', category: 'exam', text: `در حال شبیه‌ساز ${subj.name}${chPart} — سوال ${toFaNum((s.idx || 0) + 1)} از ${toFaNum((s.questions || []).length)}` };
}
if (s.mode === 'sim_setup') {
return { icon: '⚡', category: 'exam', text: `تنظیمات شبیه‌ساز امتحان ${subj.name}` };
}
if (s.mode === 'practice') {
if (s.finished) return { icon: '✅', category: 'study', text: `اتمام تمرین ${subj.name}` };
const chPart = chSummary ? ` (${chSummary})` : '';
return { icon: '📝', category: 'study', text: `در حال تمرین ${subj.name}${chPart} — سوال ${toFaNum((s.idx || 0) + 1)} از ${toFaNum((s.questions || []).length)}` };
}
if (s.mode === 'practice_setup') {
const chPart = chSummary ? ` (${chSummary})` : '';
return { icon: '📝', category: 'study', text: `انتخاب سوالات تمرین ${subj.name}${chPart}` };
}
if (s.mode === 'notes') {
const chPart = chSummary ? ` (${chSummary})` : '';
if (s.subTab === 'flashcards') return { icon: '🃏', category: 'study', text: `در حال مرور فلش‌کارت ${subj.name}${chPart}` };
return { icon: '📘', category: 'study', text: `در حال مطالعه درس‌نامه ${subj.name}${chPart}` };
}
if (s.mode === 'mistakes_list' || s.mode === 'mistakes_drill') {
return { icon: '📒', category: 'study', text: 'در حال مرور دفترچه اشتباهات' };
}
if (s.mode === 'streak_hub') {
return { icon: '🔥', category: 'browse', text: 'در صفحه زنجیره تمرین روزانه' };
}
if (s.mode === 'games_hub' || s.mode === 'game_play') {
if (s.gameId === 'amirza') return { icon: '🔮', category: 'browse', text: 'در حال بازی آمیرزای پله‌پله (فارسی)' };
if (s.gameId === 'crossword') return { icon: '🧩', category: 'browse', text: 'در حال حل جدول کلمات کتاب فارسی' };
return { icon: '🎮', category: 'browse', text: 'در زنگ تفریح و بازی‌های آموزشی' };
}
if (s.mode === 'report_q_review') {
return { icon: '🔍', category: 'study', text: 'در حال بررسی سوالات کارنامه' };
}
}
if (studentTab === 'home') {
const curSubj = SUBJECTS.find(x => x.id === selectedSubject) || SUBJECTS[0];
return { icon: '🏠', category: 'browse', text: `در صفحه خانه (مشاهده کتاب ${curSubj.name})` };
}
if (studentTab === 'exam') return { icon: '🎯', category: 'exam', text: 'در صفحه ورود به آزمون اصلی' };
if (studentTab === 'report') return { icon: '📊', category: 'browse', text: 'در حال مشاهده کارنامه‌ها و پیشرفت' };
if (studentTab === 'leaderboard') return { icon: '🏆', category: 'browse', text: 'در حال مشاهده جدول امتیازات' };
if (studentTab === 'profile') {
if (profileSubTab === 'shop') return { icon: '🛍️', category: 'browse', text: 'در فروشگاه کاراکتر و سکه' };
if (profileSubTab === 'ranks') return { icon: '🛡️', category: 'browse', text: 'در حال مشاهده مسیر ۷ سپر رنک' };
if (profileSubTab === 'settings') return { icon: '⚙️', category: 'browse', text: 'در تنظیمات پروفایل' };
return { icon: '👤', category: 'browse', text: 'در پروفایل شخصی' };
}
return { icon: '🎓', category: 'browse', text: 'آنلاین در سایت' };
}
function formatRelativeSeen(ts) {
if (!ts) return 'ثبت نشده';
const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts)) / 1000));
if (diffSec < 22) return 'همین الان';
if (diffSec < 60) return `${toFaNum(diffSec)} ثانیه پیش`;
const mins = Math.floor(diffSec / 60);
if (mins < 60) return `${toFaNum(mins)} دقیقه پیش`;
const hrs = Math.floor(mins / 60);
if (hrs < 24) return `${toFaNum(hrs)} ساعت پیش`;
return `${toFaNum(Math.floor(hrs / 24))} روز پیش`;
}
function isStudentOnlineNow(st) {
if (!st || !st.liveStatus || st.liveStatus.offline) return false;
const at = Number(st.liveStatus.at || 0);
return at > 0 && (Date.now() - at) < 65000;
}
const Q_APPEAL_TITLES = [
'صورت سوال اشتباه یا گنگ است',
'جواب ثبت‌شده در سایت غلط است',
'گزینه صحیح بین گزینه‌ها نیست',
'این سوال در کتاب درسی نیست',
'اعداد یا فرمول سوال به‌هم‌ریخته است',
'سایر مشکلات سوال'
];
function normalizeQuestionStemKey(stem) {
return normalizePersian(String(stem || '').replace(/<[^>]*>/g, ' '));
}
function isQuestionAppealObject(a) {
if (!a || typeof a !== 'object') return false;
return a.appealKind === 'question' || !!a.questionSnapshot || String(a.topic || '').startsWith('[سوال]');
}
let adminQAppealSubjectFilter = 'all';
let adminQAppealStatusFilter = 'open';
function getAllAdminQuestionAppeals() {
const map = new Map();
const addOne = (a) => {
if (!a || !a.id) return;
const prev = map.get(a.id);
if (!prev) {
map.set(a.id, a);
} else {
const score = (x) => (x.closedByTeacher ? 8 : 0) + (x.editedQuestion ? 4 : 0) + (x.status === 'replied' || x.status === 'rejected' ? 2 : 0) + (x.teacherReply ? 1 : 0);
if (score(a) >= score(prev)) map.set(a.id, a);
}
};
(DB.adminQuestionAppeals || []).forEach(addOne);
(DB.teachers || []).forEach(t => {
(t.questionAppeals || []).forEach(addOne);
(t.appeals || []).filter(isQuestionAppealObject).forEach(addOne);
});
(DB.students || []).forEach(st => {
(st.questionAppeals || []).forEach(addOne);
});
return Array.from(map.values()).filter(a => !a.deletedByStudent).sort((a, b) => String(b.id).localeCompare(String(a.id)));
}
function getMergedQuestionAppeals(teacher) {
if (!teacher || !teacher.isAdmin) return [];
return getAllAdminQuestionAppeals();
}
function getStudentQuestionAppeals(student, teacher) {
if (!student) return [];
const map = new Map();
const addOne = (ap) => {
if (!ap || !ap.id || ap.deletedByStudent || ap.studentId !== student.id) return;
const prev = map.get(ap.id);
map.set(ap.id, prev ? { ...prev, ...ap } : { ...ap });
};
(student.questionAppeals || []).forEach(addOne);
if (teacher) {
(teacher.questionAppeals || []).forEach(addOne);
(teacher.appeals || []).filter(isQuestionAppealObject).forEach(addOne);
}
(DB.adminQuestionAppeals || []).forEach(addOne);
return Array.from(map.values()).sort((a, b) => String(b.id).localeCompare(String(a.id)));
}
function getGradeAppealsOnly(teacher) {
if (!teacher) return [];
return (teacher.appeals || []).filter(a => !isQuestionAppealObject(a) && !a.deletedByStudent);
}
function applyQuestionOverride(q, teacherObj = null) {
if (!q || typeof q !== 'object') return q;
const teacher = teacherObj || (typeof getCurrentTeacher === 'function' ? getCurrentTeacher() : null);
const adminT = (typeof DB !== 'undefined' && DB && Array.isArray(DB.teachers))
? DB.teachers.find(t => t.isAdmin || t.id === 't_akbari')
: null;
const tMap = (teacher && teacher.questionOverrides && typeof teacher.questionOverrides === 'object') ? teacher.questionOverrides : null;
const gMap = (adminT && adminT.questionOverrides && typeof adminT.questionOverrides === 'object') ? adminT.questionOverrides : null;
if (!tMap && !gMap) return q;
const sKey = 'st:' + normalizeQuestionStemKey(q.origStem || q.stem);
const idKey = q.id ? ('id:' + q.id) : '';
const ov = (tMap && ((idKey && tMap[idKey]) || tMap[sKey])) || (gMap && ((idKey && gMap[idKey]) || gMap[sKey])) || null;
if (!ov) return q;
return {
...q,
origStem: q.origStem || q.stem,
stem: ov.stem !== undefined ? ov.stem : q.stem,
options: Array.isArray(ov.options) ? ov.options.slice() : q.options,
ans: ov.ans !== undefined && ov.ans !== null ? Number(ov.ans) : q.ans,
accepted: Array.isArray(ov.accepted) ? ov.accepted.slice() : q.accepted,
exp: ov.exp !== undefined ? ov.exp : q.exp,
detailedExp: ov.detailedExp !== undefined ? ov.detailedExp : q.detailedExp,
editedByTeacher: true
};
}
function applyOverridesToList(list, teacherObj = null) {
if (!Array.isArray(list)) return [];
return list.map(q => applyQuestionOverride(q, teacherObj));
}
function openQuestionAppealModal(ev, explicitSource = '') {
if (ev && ev.stopPropagation) ev.stopPropagation();
if (isGuestMode()) { openGuestLockedModal('ثبت اعتراض به سوال'); return; }
const s = activeStage;
if (!s || !Array.isArray(s.questions) || !s.questions[s.idx]) {
SoundFX.error(); showToast('اطلاعات این سوال در دسترس نیست.'); return;
}
const q = s.questions[s.idx];
const student = getCurrentStudent();
const teacher = getCurrentTeacher();
if (!student || !teacher) return;
SoundFX.click();
const modeNames = { practice: 'تمرین', sim_run: 'شبیه‌ساز امتحان', main_exam_run: 'آزمون اصلی', mistakes_drill: 'دفترچه اشتباهات' };
const sourceLabel = explicitSource || modeNames[s.mode] || 'آزمون';
const subj = SUBJECTS.find(x => x.id === (q.subjectId || s.subjectId)) || SUBJECTS[0];
const qNumText = `سوال ${toFaNum((s.idx || 0) + 1)}`;
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
          <div>
            <h3 style="font-size:1.02rem; font-weight:900; color:var(--danger);">🚩 اعتراض به سوال</h3>
            <span class="section-sub">${subj.icon} ${subj.name} • ${escapeHtml(sourceLabel)} (${qNumText})</span>
          </div>
          <button type="button" class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>

        <div class="q-appeal-preview">
          <strong style="color:var(--sky); display:block; margin-bottom:3px;">متن سوال:</strong>
          <div>${renderRichHtml(q.stem)}</div>
        </div>

        <form onsubmit="submitQuestionAppeal(event, '${escapeHtml(sourceLabel)}')">
          <div class="form-group">
            <label class="form-label" for="qAppealTitleSelect">عنوان اعتراض (الزامی):</label>
            <select id="qAppealTitleSelect" class="input-field" required>
              ${Q_APPEAL_TITLES.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="qAppealDescInput">توضیحات بیشتر (اختیاری):</label>
            <textarea id="qAppealDescInput" class="input-field" rows="3" placeholder="اگر دوست داری توضیح بده دقیقاً کجای سوال یا جواب مشکل داره..."></textarea>
          </div>
          <div style="display:flex; gap:8px; margin-top:12px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">بازگشت</button>
            <button type="submit" id="submitQAppealBtn" class="btn-primary btn-danger" style="flex:1.4;">🚩 ثبت اعتراض به سوال</button>
          </div>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
async function submitQuestionAppeal(e, sourceLabel) {
e.preventDefault();
const s = activeStage;
const student = getCurrentStudent();
const teacher = getCurrentTeacher();
if (!s || !Array.isArray(s.questions) || !s.questions[s.idx] || !student || !teacher) return;
const btn = document.getElementById('submitQAppealBtn');
setBtnLoading(btn, true, 'در حال ثبت اعتراض...');
const q = s.questions[s.idx];
const title = document.getElementById('qAppealTitleSelect')?.value || Q_APPEAL_TITLES[0];
const message = (document.getElementById('qAppealDescInput')?.value || '').trim();
const subjId = q.subjectId || s.subjectId || 'math';
const subjObj = SUBJECTS.find(x => x.id === subjId) || SUBJECTS[0];
const chIdx = typeof q.chapterIdx === 'number' ? q.chapterIdx : (s.chapterIdx || 0);
const qSnap = {
id: q.id || ('q_' + Date.now()),
type: q.type || 'mcq',
diff: q.diff || 'medium',
gradingMode: q.gradingMode || '',
origStem: q.origStem || q.stem || '',
stem: q.stem || '',
options: Array.isArray(q.options) ? q.options.slice() : null,
ans: q.ans !== undefined ? Number(q.ans) : null,
accepted: Array.isArray(q.accepted) ? q.accepted.slice() : null,
conceptGroups: q.conceptGroups || null,
minGroups: q.minGroups || 1,
exp: q.exp || '',
detailedExp: q.detailedExp || ''
};
const apObj = {
id: 'qap_' + Date.now(),
appealKind: 'question',
classId: teacher.id,
className: teacher.className || '',
grade: teacher.grade || '',
teacherName: teacher.name || '',
studentId: student.id,
studentName: student.name,
qid: qSnap.id,
subjectId: subjId,
subjectName: subjObj.name,
chapterIdx: chIdx,
sourceMode: sourceLabel || 'تمرین',
roomId: s.roomId || '',
topic: '[سوال] ' + title,
title,
message,
reportTitle: `${subjObj.name} • ${sourceLabel || 'تمرین'}`,
reportPercent: 0,
status: 'pending',
editedQuestion: false,
teacherReply: '',
createdAt: getCurrentJalaliDateStr(),
questionSnapshot: qSnap
};
if (!Array.isArray(DB.adminQuestionAppeals)) DB.adminQuestionAppeals = [];
DB.adminQuestionAppeals.unshift(apObj);
if (!Array.isArray(student.questionAppeals)) student.questionAppeals = [];
student.questionAppeals.unshift(apObj);
CloudSync.pendingNewAppeal = apObj;
DataService.save(DB);
SoundFX.unlock();
closeActionModal(false);
showToast('🚩 اعتراض تو به این سوال ثبت شد و برای مدیریت سایت ارسال گردید!');
}
const GUIDE_HIDE_PREFIX = 'marefat_hide_guide_';
const ONBOARDING_SLIDES = [
{
tab: 'home', tabLabel: '🏠 تب خانه', selector: '#topStreakBtn', ico: '🔥',
title: 'زنجیره تمرین روزانه (آتیش بالای صفحه)',
desc: 'اگه روی این آرم آتیش (🔥) بزنی، صفحه زنجیره باز می‌شه! هر روز با ۱ تمرین، زنجیره‌ات بیشتر می‌شه و به ازای هر روز، +۱٪ سکه و تجربه اضافه می‌گیری. اونجا می‌تونی یخ محافظ (🧊) بخری تا اگه یک روز یادت رفت، زنجیره‌ات صفر نشه!'
},
{
tab: 'home', tabLabel: '🏠 تب خانه', selector: '#topCoinsBtn', ico: '🪙',
title: 'سکه‌های تو و ورود سریع به فروشگاه',
desc: 'هر وقت روی سکه‌هات (🪙) بزنی، مستقیم می‌ری توی فروشگاه! با سکه‌هایی که از تمرین و آزمون می‌گیری می‌تونی برای کاراکترت چهره، مو، عینک، لباس، پس‌زمینه انیمیشنی و فونت خاص اسمت بخری.'
},
{
tab: 'home', tabLabel: '🏠 تب خانه', selector: '[data-tour="home-assignments"]', ico: '📌',
title: 'تکالیف معلم (همیشه اول صفحه)',
desc: 'تکالیفی که معلم برات می‌ذاره اول از همه اینجا نمایش داده می‌شن! روی دکمه «شروع» هر تکلیف بزنی، سوالات همون درس و فصل باز می‌شه و با تحویلش ۴۰ سکه و ۷۰ تجربه جایزه ویژه می‌گیری.'
},
{
tab: 'home', tabLabel: '🏠 تب خانه', selector: '[data-tour="home-quick-actions"]', ico: '⚡',
title: '۴ میانبر سریع یادگیری',
desc: 'روی «درس‌نامه جیبی» بزنی نکات و فلش‌کارت میاد؛ روی «شبیه‌ساز امتحان» بزنی امتحان آزمایشی بی‌نهایت یا کاربرگ PDF می‌سازی؛ روی «دفترچه اشتباهات» بزنی غلط‌هات رو ۲ بار درست جواب می‌دی تا پاک بشن و سکه بگیری!'
},
{
tab: 'home', tabLabel: '🏠 تب خانه', selector: '[data-tour="home-books"]', ico: '📚',
title: 'کتاب‌های درسی و سوالات بی‌نهایت',
desc: 'اینجا کتابت رو انتخاب کن! هر فصلی که معلم باز کرده دو دکمه داره: روی «درس‌نامه» بزنی نکات کلیدی دسته‌بندی‌شده و فلش‌کارت ورق‌زدنی میاد؛ روی «تمرین» بزنی می‌تونی سطح دشواری و تعداد سوال رو خودت انتخاب کنی و هر بار سوالات تازه و بدون تکرار بگیری!'
},
{
tab: 'exam', tabLabel: '🎯 تب آزمون اصلی', selector: '[data-tour="exam-join-card"]', ico: '🎯',
title: 'ورود به آزمون اصلی کلاس و اعتراضات',
desc: 'ببین! الان خود سایت اومد تب «🎯 آزمون اصلی». هر وقت معلم کد ۳ رقمی آزمون رو اعلام کرد، اینجا وارد می‌کنی و آزمون قفل‌شده شروع می‌شه. پایین همین صفحه هم پاسخ معلم به اعتراض‌هات رو می‌بینی.'
},
{
tab: 'report', tabLabel: '📊 تب کارنامه', selector: '[data-tour="report-list-card"]', ico: '📊',
title: 'کارنامه‌ها، نمودار پیشرفت و جواب جزئی‌تر',
desc: 'الان رفتیم تب «📊 کارنامه»! بالای صفحه نمودار پیشرفت و گزارش برای پدر و مادرت هست. اینجا روی فلش هر کارنامه بزنی سوالاتت باز می‌شن؛ روی هر سوال بزنی می‌تونی دکمه «🔍 جواب جزئی‌تر» رو بزنی یا «⚠️ اعتراض به نمره» بفرستی.'
},
{
tab: 'leaderboard', tabLabel: '🏆 تب امتیازات', selector: '[data-tour="leaderboard-card"]', ico: '🏆',
title: 'جدول امتیازات و رقابت با هم‌کلاسی‌ها',
desc: 'الان اومدیم تب «🏆 امتیازات»! رتبه‌بندی کلاس رو بر اساس تجربه، سکه یا زنجیره می‌بینی. اگه روی اسم یا کارت هر هم‌کلاسی بزنی، پروفایل، سپر رنک و بیوگرافیش برات باز می‌شه!'
},
{
tab: 'profile', subTab: 'shop', tabLabel: '👤 تب پروفایل', selector: '[data-tour="profile-subtabs"]', ico: '🛍️',
title: 'پروفایل، فروشگاه کاراکتر و ۷ سپر رنک',
desc: 'الان اومدیم تب «👤 پروفایل»! روی «🛍️ فروشگاه» بزنی کاراکتر، پس‌زمینه متحرک و فونت اسمت رو می‌خری؛ روی «🛡️ ۷ رنک» بزنی می‌بینی چقدر تجربه تا سپر بعدی مونده!'
},
{
tab: 'profile', subTab: 'settings', tabLabel: '⚙️ تنظیمات پروفایل', selector: '[data-tour="guide-setting-row"]', ico: '⚙️',
title: 'خاموش یا روشن کردن راهنما در تنظیمات',
desc: 'الان رفتیم بخش «⚙️ تنظیمات»! اگه نخوای این راهنما دوباره موقع ورود باز بشه، یا همین تیک پایین رو بزن یا هر وقت خواستی بیا اینجا و دکمه «راهنمای شروع هنگام ورود» رو خاموش کن. موفق باشی قهرمان! 🌟'
}
];
let onboardingStep = 0;
let onboardingOpenedFromSettings = false;
const TEACHER_GUIDE_HIDE_PREFIX = 'pelle_hide_teacher_guide_';
const TEACHER_ONBOARDING_SLIDES = [
{
tab: 'overview', tabLabel: '📌 داشبورد معلم', selector: '[data-tour="t-overview-stats"]', ico: '📊',
title: 'آمار سریع کلاس و رمز ورود معلم',
desc: 'در این بخش تعداد دانش‌آموزان، فصل‌های باز، میانگین تجربه و رمز ورود پنل خود را می‌بینید. با زدن دکمه «ویرایش» کنار رمز، می‌توانید هر حرف یا عددی تا ۱۶ کاراکتر برای پنل خودتان انتخاب کنید.'
},
{
tab: 'overview', tabLabel: '📌 داشبورد معلم', selector: '[data-tour="t-bulletin"]', ico: '📢',
title: 'تابلو اعلانات کلاس (با پاپ‌آپ ورود)',
desc: 'هر اطلاعیه‌ای که اینجا منتشر کنید، بلافاصله پس از ورود دانش‌آموز به صورت پاپ‌آپ نمایش داده می‌شود و بعد از زدن «متوجه شدم» همچنان در بالای صفحه خانه کلاس باقی می‌ماند.'
},
{
tab: 'admin_q_appeals', adminOnly: true, tabLabel: '🚩 اعتراضات سوالات', selector: '[data-tour="t-question-appeals"]', ico: '🚩',
title: 'اعتراضات مخصوص سوالات (فقط ادمین)',
desc: 'این بخش در تب جداگانه و با فیلتر کتاب درسی فقط برای مدیر اصلی نمایش داده می‌شود و می‌توانید متن سوال، گزینه‌ها یا پاسخ درست را به‌صورت سراسری اصلاح کنید.'
},
{
tab: 'online', tabLabel: '🟢 آنلاین‌ها', selector: '[data-tour="t-online-body"]', ico: '🟢',
title: 'رصد زنده‌ی دانش‌آموزان آنلاین',
desc: 'اینجا هر ۱۲ ثانیه خودکار بروزرسانی می‌شود تا ببینید چه کسانی الان در سایت هستند و دقیقاً در حال انجام چه آزمون یا تمرینی‌اند.'
},
{
tab: 'students', tabLabel: '👥 دانش‌آموزان', selector: '[data-tour="t-students-card"]', ico: '👥',
title: 'مدیریت دانش‌آموزان از داخل پروفایل',
desc: 'بدون نیاز به کشیدن جدول به چپ و راست، فقط روی ردیف هر دانش‌آموز کلیک کنید تا پروفایلش باز شود؛ دکمه‌های ویرایش نام/کد و حذف داخل همان پروفایل قرار دارند.'
},
{
tab: 'chapters', tabLabel: '🔓 دسترسی فصل‌ها', selector: '[data-tour="t-chapters-card"]', ico: '🔓',
title: 'قفل و باز کردن فصل‌های هر کتاب',
desc: 'با کلیدهای این بخش مشخص کنید دانش‌آموزان به کدام درس‌ها و فصل‌ها دسترسی داشته باشند. تغییرات فوری در تمرین، درس‌نامه، فلش‌کارت و شبیه‌ساز بچه‌ها اعمال می‌شود.'
},
{
tab: 'exams', tabLabel: '🎯 آزمون و تکالیف', selector: '[data-tour="t-asg-form"]', ico: '📝',
title: 'ساخت اتاق آزمون زنده و تکالیف با ترکیب نوع سوالات',
desc: 'در این تب می‌توانید اتاق آزمون با سوالات یکسان یا تصادفی بسازید، تکلیف زمان‌دار تعریف کنید و تعداد دقیق هر نوع سوال (تستی، تشریحی، صحیح‌غلط، جای خالی، جدولی، وصل‌کردنی و شکلی) را انتخاب کنید.'
},
{
tab: 'exam_builder', tabLabel: '🖨️ آزمون‌ساز', selector: '[data-tour="t-exam-builder"]', ico: '🖨️',
title: 'آزمون‌ساز حرفه‌ای با طراحی زنده برگه و خروجی PDF',
desc: 'در تب اختصاصی آزمون‌ساز می‌توانید کتاب، درس‌ها و تعداد هر نوع سوال را انتخاب کنید، نام معلم، مدرسه، تاریخ و فرصت امتحان را تنظیم کنید، فونت و کادر رنگی برگه را به‌صورت زنده تغییر دهید و خروجی PDF (A4) بگیرید.'
},
{
tab: 'reports', tabLabel: '📊 کارنامه‌ها و پیشرفت', selector: '[data-tour="t-reports-card"]', ico: '🖨️',
title: 'کارنامه‌های کلاسی، نمودار پیشرفت و چاپ A4',
desc: 'کارنامه‌ها را بر اساس کتاب و ماه فیلتر کنید، نمودار پیشرفت فردی و کلاسی را ببینید و از همه‌چیز خروجی PDF استاندارد و چندصفحه‌ای با اندازه‌ی دقیق برگه A4 بگیرید.'
}
];
let onboardingRole = 'student';
function isTeacherGuideHidden(teacher) {
if (!teacher) return true;
if (teacher.hideOnboardingGuide === true) return true;
return localStorage.getItem(TEACHER_GUIDE_HIDE_PREFIX + teacher.id) === '1';
}
function setTeacherGuideHidden(teacher, hide) {
if (!teacher) return;
teacher.hideOnboardingGuide = !!hide;
if (hide) localStorage.setItem(TEACHER_GUIDE_HIDE_PREFIX + teacher.id, '1');
else localStorage.removeItem(TEACHER_GUIDE_HIDE_PREFIX + teacher.id);
DataService.save(DB);
}
function setTourScrollLock(locked) {
document.documentElement.classList.toggle('tour-scroll-locked', !!locked);
document.body.classList.toggle('tour-scroll-locked', !!locked);
}
function openTeacherOnboardingGuide(startAt = 0, fromBtn = false) {
const teacher = getCurrentTeacher();
if (!teacher || currentSession?.role !== 'teacher') return;
onboardingRole = 'teacher';
onboardingActive = true;
onboardingOpenedFromSettings = !!fromBtn;
onboardingStep = Math.max(0, Math.min(startAt, TEACHER_ONBOARDING_SLIDES.length - 1));
document.getElementById('onboardingOverlay').classList.remove('hidden');
showOnboardingStep(onboardingStep);
}
function isStudentGuideHidden(student) {
if (!student) return true;
if (student.hideOnboardingGuide === true) return true;
return localStorage.getItem(GUIDE_HIDE_PREFIX + student.id) === '1';
}
function setStudentGuideHidden(student, hide) {
if (!student) return;
student.hideOnboardingGuide = !!hide;
if (hide) localStorage.setItem(GUIDE_HIDE_PREFIX + student.id, '1');
else localStorage.removeItem(GUIDE_HIDE_PREFIX + student.id);
DataService.save(DB);
}
function getActiveOnboardingSlides() {
if (onboardingRole !== 'teacher') return ONBOARDING_SLIDES;
const t = getCurrentTeacher();
return TEACHER_ONBOARDING_SLIDES.filter(s => !s.adminOnly || (t && t.isAdmin));
}
function openOnboardingGuide(startAt = 0, fromSettings = false) {
const student = getCurrentStudent();
if (!student) return;
onboardingRole = 'student';
onboardingActive = true;
onboardingOpenedFromSettings = !!fromSettings;
onboardingStep = Math.max(0, Math.min(startAt, ONBOARDING_SLIDES.length - 1));
document.getElementById('onboardingOverlay').classList.remove('hidden');
showOnboardingStep(onboardingStep);
}
function showOnboardingStep(stepIdx) {
if (!onboardingActive) return;
const slides = getActiveOnboardingSlides();
const slide = slides[stepIdx] || slides[0];
if (onboardingRole === 'teacher') {
const teacher = getCurrentTeacher();
if (!teacher) { closeOnboardingGuide(true); return; }
if (slide.tab) teacherTab = slide.tab;
renderTeacherView();
} else {
const student = getCurrentStudent();
if (!student) { closeOnboardingGuide(true); return; }
activeStage = null;
editingBio = false;
if (slide.tab) studentTab = slide.tab;
if (slide.subTab) profileSubTab = slide.subTab;
renderStudentView();
}
setTourScrollLock(false);
const targetEl = slide.selector ? document.querySelector(slide.selector) : null;
if (targetEl && !targetEl.closest('.topbar') && !targetEl.closest('.bottom-nav')) {
try { targetEl.scrollIntoView({ behavior: 'instant', block: 'center' }); } catch (e) { targetEl.scrollIntoView(); }
} else {
window.scrollTo({ top: 0, behavior: 'instant' });
}
setTourScrollLock(true);
requestAnimationFrame(() => { if (onboardingActive) renderOnboardingOverlay(slide, targetEl); });
}
function renderOnboardingOverlay(slide, targetEl) {
const slides = getActiveOnboardingSlides();
const overlay = document.getElementById('onboardingOverlay');
if (!overlay) return;
const isFirst = onboardingStep <= 0;
const isLast = onboardingStep >= slides.length - 1;
const isChecked = onboardingRole === 'teacher'
? isTeacherGuideHidden(getCurrentTeacher())
: isStudentGuideHidden(getCurrentStudent());
const vw = window.innerWidth, vh = window.innerHeight;
let spotStyle = '', spotCls = 'tour-spotlight pulse', spotRect = null;
if (targetEl) {
const r = targetEl.getBoundingClientRect();
if (r.width > 0 && r.height > 0) {
const pad = 6;
const clampedTop = Math.max(6, r.top - pad);
const maxH = Math.min(r.height + pad * 2, Math.max(130, vh * 0.40));
const clampedHeight = Math.min(maxH, vh - clampedTop - 12);
const clampedLeft = Math.max(6, r.left - pad);
const clampedWidth = Math.min(r.width + pad * 2, vw - clampedLeft - 6);
spotRect = { top: clampedTop, left: clampedLeft, width: clampedWidth, height: clampedHeight, bottom: clampedTop + clampedHeight };
spotStyle = `top:${spotRect.top}px; left:${spotRect.left}px; width:${spotRect.width}px; height:${spotRect.height}px;`;
}
}
if (!spotRect) spotCls = 'tour-spotlight no-target';
overlay.innerHTML = `
        <div id="tourSpotlight" class="${spotCls}" style="${spotStyle}"></div>
        <div id="tourTooltip" class="guide-card" style="left:50%; transform:translateX(-50%); top:16px;">
          <div class="guide-head-row">
            <span class="guide-step-badge">🧭 مرحله ${toFaNum(onboardingStep + 1)} از ${toFaNum(slides.length)}</span>
            <span class="guide-tab-pill">${escapeHtml(slide.tabLabel || '')}</span>
          </div>
          <div class="guide-title-row">
            <div class="guide-ico-sm">${slide.ico}</div>
            <div class="guide-title">${escapeHtml(slide.title)}</div>
          </div>
          <div class="guide-desc">${escapeHtml(slide.desc)}</div>
          <div class="guide-tap-hint">${isLast ? 'برای پایان راهنما و شروع کار روی صفحه ضربه بزن 🎉' : 'برای رفتن به بخش بعدی، هر جای صفحه ضربه بزن 👆'}</div>
          <div class="guide-dots">
            ${slides.map((_, i) => `<span class="guide-dot ${i === onboardingStep ? 'active' : ''}"></span>`).join('')}
          </div>
          <div class="guide-footer" onclick="event.stopPropagation()">
            <label class="guide-dont-show">
              <input type="checkbox" id="guideDontShowChk" ${isChecked ? 'checked' : ''} onchange="toggleGuideDontShowFromModal(this.checked)" />
              <span>دیگر راهنما را هنگام ورود نشان نده</span>
            </label>
            <div class="guide-actions">
              <button type="button" class="btn-outline" style="padding:8px 11px; font-size:0.78rem;" onclick="closeOnboardingGuide()">رد کردن</button>
              ${!isFirst ? `<button type="button" class="btn-outline" style="padding:8px 11px; font-size:0.78rem;" onclick="prevOnboardingGuide()">→ قبلی</button>` : ''}
              <button type="button" class="btn-primary" style="flex:1; padding:9px 12px; font-size:0.84rem;" onclick="advanceOnboardingGuide()">${isLast ? 'شروع کنیم! 🚀' : 'بعدی ←'}</button>
            </div>
          </div>
        </div>
      `;
const tip = document.getElementById('tourTooltip');
if (tip) {
const tipH = tip.offsetHeight || 260;
let tipTop;
if (!spotRect) tipTop = Math.max(14, Math.round((vh - tipH) / 2));
else {
const spaceBelow = vh - spotRect.bottom - 14;
const spaceAbove = spotRect.top - 14;
if (spaceBelow >= tipH) tipTop = spotRect.bottom + 12;
else if (spaceAbove >= tipH) tipTop = spotRect.top - tipH - 12;
else if (spaceBelow >= spaceAbove) tipTop = Math.max(10, Math.min(vh - tipH - 10, spotRect.bottom + 10));
else tipTop = Math.max(10, spotRect.top - tipH - 10);
}
tip.style.top = Math.max(10, Math.min(vh - tipH - 10, Math.round(tipTop))) + 'px';
}
}
function toggleGuideDontShowFromModal(checked) {
SoundFX.click();
if (onboardingRole === 'teacher') {
const t = getCurrentTeacher();
if (t) setTeacherGuideHidden(t, checked);
} else {
const student = getCurrentStudent();
if (student) setStudentGuideHidden(student, checked);
}
}
function prevOnboardingGuide() {
if (!onboardingActive || onboardingStep <= 0) return;
SoundFX.whoosh(); onboardingStep--; showOnboardingStep(onboardingStep);
}
function advanceOnboardingGuide() {
if (!onboardingActive) return;
SoundFX.whoosh();
const slides = getActiveOnboardingSlides();
if (onboardingStep + 1 < slides.length) { onboardingStep++; showOnboardingStep(onboardingStep); }
else closeOnboardingGuide();
}
function closeOnboardingGuide(silent = false) {
if (!silent) SoundFX.click();
const chk = document.getElementById('guideDontShowChk');
if (chk) {
if (onboardingRole === 'teacher') {
const t = getCurrentTeacher();
if (t) setTeacherGuideHidden(t, chk.checked);
} else {
const student = getCurrentStudent();
if (student) setStudentGuideHidden(student, chk.checked);
}
}
const endedRole = onboardingRole;
onboardingActive = false;
setTourScrollLock(false);
const ov = document.getElementById('onboardingOverlay');
if (ov) { ov.classList.add('hidden'); ov.innerHTML = ''; }
if (endedRole === 'teacher' && currentSession?.role === 'teacher') {
teacherTab = 'overview';
renderTeacherView();
window.scrollTo({ top: 0, behavior: 'smooth' });
} else if (currentSession?.role === 'student') {
studentTab = onboardingOpenedFromSettings ? 'profile' : 'home';
if (onboardingOpenedFromSettings) profileSubTab = 'settings';
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
if (!onboardingOpenedFromSettings) {
setTimeout(() => maybeShowAnnouncementPopup(getCurrentStudent(), getCurrentTeacher()), 260);
}
}
}
window.addEventListener('resize', () => {
if (onboardingActive) {
const slides = getActiveOnboardingSlides();
const slide = slides[onboardingStep];
if (slide) renderOnboardingOverlay(slide, slide.selector ? document.querySelector(slide.selector) : null);
}
});
['wheel', 'touchmove'].forEach(evName => {
window.addEventListener(evName, (ev) => {
if (!onboardingActive) return;
if (ev.target && ev.target.closest && ev.target.closest('#tourTooltip')) return;
ev.preventDefault();
}, { passive: false });
});
function resolveDetailedExp(detailItem) {
if (detailItem && detailItem.detailedExp) return detailItem.detailedExp;
if (detailItem && detailItem.qid) {
const f = findQuestionById(detailItem.qid);
if (f && f.q && f.q.detailedExp) return f.q.detailedExp;
}
return detailItem && detailItem.exp
? `توضیح کامل:\n${detailItem.exp}\n\nپاسخ صحیح این سوال «${detailItem.correctAnsText || '—'}» است.`
: 'توضیح تکمیلی برای این سوال ثبت نشده است.';
}
function getPracticeFilteredQuestions(subjectId, chapterInput, diff = 'all', qCount = 10) {
const chIdxs = Array.isArray(chapterInput) ? chapterInput.map(Number) : [Number(chapterInput || 0)];
const chNums = chIdxs.map(i => i + 1);
const targetCnt = Math.min(50, Math.max(1, Number(qCount) || 10));
const bank = getCurrentInfiniteBank();
if (bank) {
const gen = bank.generateForChapters(subjectId, chNums, targetCnt, diff || 'all', currentSession?.id || '');
if (gen.length) return applyOverridesToList(gen);
}
let pool = [];
chIdxs.forEach(ci => {
const content = getChapterContent(subjectId, ci);
(content.questions || []).forEach(q => pool.push({ ...q, subjectId, chapterIdx: ci }));
});
if (diff && diff !== 'all') {
const exact = pool.filter(q => q.diff === diff);
if (exact.length > 0) pool = exact;
}
for (let i = pool.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[pool[i], pool[j]] = [pool[j], pool[i]];
}
return applyOverridesToList(targetCnt < pool.length ? pool.slice(0, targetCnt) : pool);
}
function openResetDataModal() {
if (isGuestMode()) { openGuestLockedModal('صفر کردن اطلاعات کلاس'); return; }
SoundFX.click();
const teacher = getCurrentTeacher();
if (!teacher) return;
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <div>
            <h3 style="font-size:1.03rem; font-weight:900; color:var(--danger);">🧹 صفر کردن اطلاعات کلاس ${escapeHtml(teacher.className)}</h3>
            <span class="section-sub">دقیقاً انتخاب کنید چه بخش‌هایی هم در پنل شما و هم در پنل دانش‌آموزان صفر شود:</span>
          </div>
          <button class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>
        <div style="display:flex; gap:6px; margin-bottom:10px;">
          <button type="button" class="mini-btn" onclick="document.querySelectorAll('#resetCheckList input').forEach(c => c.checked = true)">انتخاب همه</button>
          <button type="button" class="mini-btn" style="background:var(--bg-surface-2); color:var(--text-muted);" onclick="document.querySelectorAll('#resetCheckList input').forEach(c => c.checked = false)">هیچ‌کدام</button>
        </div>
        <form id="resetCheckList" onsubmit="confirmSelectiveReset(event)">
          <label class="reset-check-row"><input type="checkbox" id="rstCoins" /><span>🪙 سکه‌های دانش‌آموزان (بازگشت به ۵۰ سکه)</span></label>
          <label class="reset-check-row"><input type="checkbox" id="rstXp" /><span>⭐ تجربه (XP)، سپر رنک و امتیاز دروس</span></label>
          <label class="reset-check-row"><input type="checkbox" id="rstStreak" /><span>🔥 زنجیره تمرین روزانه و یخ محافظ</span></label>
          <label class="reset-check-row"><input type="checkbox" id="rstReports" /><span>📊 کارنامه‌ها و نمودارهای پیشرفت تحصیلی</span></label>
          <label class="reset-check-row"><input type="checkbox" id="rstMistakes" /><span>📒 دفترچه اشتباهات هوشمند</span></label>
          <label class="reset-check-row"><input type="checkbox" id="rstShop" /><span>🎭 کاراکتر، پس‌زمینه‌ها، فونت‌ها و بیوگرافی</span></label>
          <label class="reset-check-row"><input type="checkbox" id="rstAsg" /><span>📝 وضعیت تحویل تکالیف دانش‌آموزان</span></label>
          <label class="reset-check-row"><input type="checkbox" id="rstExams" /><span>🎯 نتایج ثبت‌شده اتاق‌های آزمون و اعتراضات</span></label>
          <div style="display:flex; gap:8px; margin-top:14px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">انصراف</button>
            <button type="submit" id="confirmResetBtn" class="btn-primary btn-danger" style="flex:1.4;">🧹 صفر کردن موارد انتخابی</button>
          </div>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
async function confirmSelectiveReset(e) {
e.preventDefault();
const opts = {
coins: document.getElementById('rstCoins').checked,
xp: document.getElementById('rstXp').checked,
streak: document.getElementById('rstStreak').checked,
reports: document.getElementById('rstReports').checked,
mistakes: document.getElementById('rstMistakes').checked,
shop: document.getElementById('rstShop').checked,
asg: document.getElementById('rstAsg').checked,
exams: document.getElementById('rstExams').checked
};
if (!Object.values(opts).some(Boolean)) {
SoundFX.error(); showToast('⚠️ لطفاً حداقل یک مورد را برای صفر کردن انتخاب کنید.'); return;
}
const teacher = getCurrentTeacher();
DB.students.filter(s => s.classId === teacher.id).forEach(st => {
if (opts.coins) st.coins = 50;
if (opts.xp) { st.xp = 0; st.subjectXp = { math: 0, farsi: 0, science: 0, hedyeh: 0, social: 0 }; }
if (opts.streak) { st.streak = 0; st.streakIce = 1; st.streakFrozen = false; st.lastActiveDate = ''; }
if (opts.reports) { st.reports = []; st.dailyPractice = {}; st.dailySim = {}; }
if (opts.mistakes) { st.mistakes = []; st.mistakesCount = 0; }
if (opts.shop) {
st.avatarConfig = createBlankAvatarConfig(); st.ownedParts = [...DEFAULT_FREE_PARTS];
st.bannerTheme = 'default'; st.ownedBanners = ['default'];
st.nameStyle = 'normal'; st.ownedFonts = ['normal']; st.bio = '';
}
if (opts.asg) { st.completedAssignments = []; st.reviewedLessons = {}; }
});
if (opts.exams) {
(teacher.examRooms || []).forEach(rm => { rm.submissions = {}; });
teacher.appeals = [];
}
const resetLabels = Object.entries(opts).filter(([,v]) => v).map(([k]) => ({
coins:'سکه‌ها', xp:'تجربه و رنک', streak:'زنجیره', reports:'کارنامه‌ها',
mistakes:'اشتباهات', shop:'آواتار و فروشگاه', asg:'تکالیف', exams:'نتایج آزمون'
}[k] || k)).join('، ');
AuditLog.record({
category: 'security',
severity: 'alert',
actorRole: teacher.isAdmin ? 'admin' : 'teacher',
actorId: teacher.id,
actorName: teacher.name,
classId: teacher.id,
actionTitle: '🧹 صفر کردن انتخابی اطلاعات کلاس',
details: `${teacher.name} موارد زیر را برای کل کلاس ${teacher.className} صفر کرد: ${resetLabels}.`
});
DataService.save(DB);
SoundFX.unlock();
closeActionModal(false);
renderTeacherView();
showToast('✅ موارد انتخاب‌شده فوری صفر شد (در حال همگام‌سازی ابری...)');
}
function renderAvatar(avatarConfig, extraClass = '') {
const cfg = avatarConfig || createBlankAvatarConfig();
const frObj = (!cfg.blank && cfg.frame) ? (AVATAR_PARTS.frame.find(x => x.id === cfg.frame) || AVATAR_PARTS.frame[0]) : AVATAR_PARTS.frame[0];
const petObj = (!cfg.blank && cfg.pet) ? (AVATAR_PARTS.pet.find(x => x.id === cfg.pet) || AVATAR_PARTS.pet[0]) : AVATAR_PARTS.pet[0];
const frameHtml = frObj && frObj.cls ? `<span class="av-frame-ring ${frObj.cls}"></span>` : '';
const petHtml = petObj && petObj.svg ? `<span class="av-pet-badge" title="${escapeHtml(petObj.name)}">${uniquifySvg(petObj.svg)}</span>` : '';
return `<div class="av-box ${extraClass}"><div class="av-clip-inner">${uniquifySvg(buildCharacterSvg(cfg))}</div>${frameHtml}${petHtml}</div>`;
}
function getRankInfo(xp) {
let current = RANKS[0], next = RANKS[1];
for (let i = 0; i < RANKS.length; i++) {
if (xp >= RANKS[i].minXp) { current = RANKS[i]; next = RANKS[i + 1] || null; }
}
const progress = next ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100)) : 100;
return { current, next, progress };
}
function renderRankShield(xp, size = 'sm') {
const { current } = getRankInfo(xp);
return `<span class="shield-wrap shield-${size} shield-r${current.id}" title="سطح ${toFaNum(current.id)}">${uniquifySvg(current.svg)}</span>`;
}
function renderShieldById(rankId, size = 'sm') {
const r = RANKS.find(x => x.id === rankId) || RANKS[0];
return `<span class="shield-wrap shield-${size} shield-r${r.id}" title="سطح ${toFaNum(r.id)}">${uniquifySvg(r.svg)}</span>`;
}
function getBannerClass(themeId) {
const found = BANNER_THEMES.find(b => b.id === themeId) || BANNER_THEMES[0];
return found.cls;
}
function renderLiveBannerFx(themeId) {
const id = themeId || 'default';
if (id === 'fire') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fl_red" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#991b1b"/><stop offset="55%" stop-color="#ef4444"/><stop offset="100%" stop-color="#f97316" stop-opacity="0.1"/></linearGradient>
            <linearGradient id="fl_org" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#ea580c"/><stop offset="60%" stop-color="#fb923c"/><stop offset="100%" stop-color="#fde047" stop-opacity="0.15"/></linearGradient>
            <linearGradient id="fl_yel" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#fef08a"/><stop offset="65%" stop-color="#facc15"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
          </defs>
          <g class="fx-flame-a" opacity="0.9">
            <path d="M-10,122 Q12,56 32,88 Q52,32 76,78 Q98,28 122,82 Q152,22 178,76 Q204,30 232,80 Q258,20 286,78 Q314,34 338,82 Q352,55 370,122 Z" fill="url(#fl_red)"/>
          </g>
          <g class="fx-flame-b" opacity="0.92">
            <path d="M0,122 Q24,62 46,94 Q70,42 96,86 Q124,48 150,90 Q176,36 206,86 Q234,44 260,88 Q290,38 318,88 Q340,62 365,122 Z" fill="url(#fl_org)"/>
          </g>
          <g class="fx-flame-a" opacity="0.88">
            <path d="M10,122 Q36,80 58,104 Q88,68 114,102 Q146,72 176,100 Q206,66 238,102 Q272,72 302,102 Q330,78 355,122 Z" fill="url(#fl_yel)"/>
          </g>
          <circle class="fx-spark-1" cx="48" cy="108" r="2.6" fill="#fef08a"/>
          <circle class="fx-spark-2" cx="118" cy="112" r="2.2" fill="#fed7aa"/>
          <circle class="fx-spark-3" cx="188" cy="106" r="3" fill="#fde047"/>
          <circle class="fx-spark-1" cx="256" cy="114" r="2.2" fill="#fb923c"/>
          <circle class="fx-spark-2" cx="316" cy="108" r="2.6" fill="#fef08a"/>
        </svg>`)}</div>`;
}
if (id === 'thunder') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="th_cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#334155" stop-opacity="0.9"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0.1"/></linearGradient>
          </defs>
          <g fill="url(#th_cl)">
            <ellipse cx="62" cy="14" rx="75" ry="26"/><ellipse cx="185" cy="10" rx="95" ry="28"/><ellipse cx="305" cy="16" rx="78" ry="25"/>
          </g>
          <g stroke="#7dd3fc" stroke-width="1.2" opacity="0.48" stroke-linecap="round">
            <line class="fx-rain-1" x1="45" y1="15" x2="36" y2="38"/><line class="fx-rain-2" x1="110" y1="8" x2="101" y2="31"/>
            <line class="fx-rain-1" x1="175" y1="18" x2="166" y2="41"/><line class="fx-rain-2" x1="242" y1="10" x2="233" y2="33"/>
            <line class="fx-rain-1" x1="312" y1="14" x2="303" y2="37"/>
          </g>
          <g class="fx-bolt-a">
            <rect width="360" height="120" fill="#38bdf8" opacity="0.14"/>
            <polyline points="82,0 64,40 80,44 54,96 76,58 62,54 88,0" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
            <polyline points="68,46 44,70" fill="none" stroke="#bae6fd" stroke-width="1.8"/>
          </g>
          <g class="fx-bolt-b">
            <rect width="360" height="120" fill="#7dd3fc" opacity="0.12"/>
            <polyline points="282,0 266,36 282,40 256,104 276,54 264,50 292,0" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
          </g>
        </svg>`)}</div>`;
}
if (id === 'galaxy') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gx_n1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ec4899" stop-opacity="0.52"/><stop offset="100%" stop-color="#ec4899" stop-opacity="0"/></radialGradient>
            <radialGradient id="gx_n2" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#06b6d4" stop-opacity="0.46"/><stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/></radialGradient>
          </defs>
          <ellipse cx="95" cy="48" rx="95" ry="52" fill="url(#gx_n1)"/>
          <ellipse cx="275" cy="76" rx="105" ry="48" fill="url(#gx_n2)"/>
          <!-- Ringed Planet -->
          <g opacity="0.72" transform="translate(302,32) rotate(-14)">
            <ellipse cx="0" cy="0" rx="22" ry="6" fill="none" stroke="#f5d0fe" stroke-width="2.2"/>
            <circle cx="0" cy="0" r="10" fill="#a855f7"/>
            <path d="M-22,0 A22,6 0 0,0 22,0" fill="none" stroke="#f5d0fe" stroke-width="2.4"/>
          </g>
          <!-- Twinkling Stars -->
          <circle class="fx-star-1" cx="28" cy="22" r="2.1" fill="#ffffff"/>
          <circle class="fx-star-2" cx="76" cy="84" r="1.8" fill="#fde047"/>
          <circle class="fx-star-3" cx="132" cy="28" r="2.4" fill="#bae6fd"/>
          <circle class="fx-star-1" cx="192" cy="92" r="1.7" fill="#ffffff"/>
          <circle class="fx-star-2" cx="235" cy="24" r="2.3" fill="#f5d0fe"/>
          <circle class="fx-star-3" cx="332" cy="88" r="2" fill="#fde047"/>
          <circle class="fx-star-1" cx="158" cy="64" r="1.5" fill="#ffffff"/>
          <!-- Shooting Star -->
          <g class="fx-shoot">
            <line x1="275" y1="8" x2="318" y2="-10" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="275" cy="8" r="2.6" fill="#fef08a"/>
          </g>
        </svg>`)}</div>`;
}
if (id === 'ice') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <g fill="#ffffff" opacity="0.88">
            <circle class="fx-snow-1" cx="36" cy="14" r="3.4"/>
            <circle class="fx-snow-2" cx="88" cy="6" r="2.4"/>
            <circle class="fx-snow-3" cx="144" cy="18" r="3.8"/>
            <circle class="fx-snow-1" cx="204" cy="10" r="2.6"/>
            <circle class="fx-snow-2" cx="262" cy="16" r="3.6"/>
            <circle class="fx-snow-3" cx="318" cy="8" r="2.8"/>
            <circle class="fx-snow-2" cx="172" cy="2" r="2.2"/>
            <circle class="fx-snow-1" cx="290" cy="22" r="2.1"/>
          </g>
          <!-- Ice Crystals -->
          <g stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round" opacity="0.65">
            <path class="fx-glint-1" d="M52,72 V88 M44,80 H60 M46,74 L58,86 M58,74 L46,86"/>
            <path class="fx-glint-2" d="M312,62 V78 M304,70 H320 M306,64 L318,76 M318,64 L306,76"/>
          </g>
          <path d="M0,120 L40,98 L85,112 L145,94 L210,110 L285,95 L360,114 V120 Z" fill="rgba(224,242,254,0.28)"/>
        </svg>`)}</div>`;
}
if (id === 'aurora') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="au_1" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#10b981" stop-opacity="0"/><stop offset="50%" stop-color="#34d399" stop-opacity="0.72"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.1"/></linearGradient>
            <linearGradient id="au_2" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#8b5cf6" stop-opacity="0"/><stop offset="50%" stop-color="#c084fc" stop-opacity="0.65"/><stop offset="100%" stop-color="#22d3ee" stop-opacity="0.08"/></linearGradient>
          </defs>
          <path class="fx-aurora-1" d="M-20,90 Q60,18 140,56 T300,32 T390,62 V0 H-20 Z" fill="url(#au_1)"/>
          <path class="fx-aurora-2" d="M-20,104 Q95,38 190,68 T380,26 V0 H-20 Z" fill="url(#au_2)"/>
          <circle class="fx-star-1" cx="42" cy="18" r="1.8" fill="#ffffff"/>
          <circle class="fx-star-2" cx="165" cy="16" r="2" fill="#e0f2fe"/>
          <circle class="fx-star-3" cx="295" cy="20" r="1.8" fill="#ffffff"/>
        </svg>`)}</div>`;
}
if (id === 'gold') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <g class="fx-rays" opacity="0.22" fill="#fef9c3">
            <polygon points="180,60 155,-80 205,-80"/>
            <polygon points="180,60 320,-40 350,10"/>
            <polygon points="180,60 350,110 310,160"/>
            <polygon points="180,60 205,200 155,200"/>
            <polygon points="180,60 40,160 10,110"/>
            <polygon points="180,60 10,10 40,-40"/>
          </g>
          <path class="fx-glint-1" d="M54,28 L57,18 L60,28 L70,31 L60,34 L57,44 L54,34 L44,31 Z" fill="#ffffff"/>
          <path class="fx-glint-2" d="M302,38 L305,28 L308,38 L318,41 L308,44 L305,54 L302,44 L292,41 Z" fill="#fef08a"/>
          <path class="fx-glint-1" d="M232,84 L234,76 L236,84 L244,86 L236,88 L234,96 L232,88 L224,86 Z" fill="#ffffff"/>
          <circle class="fx-spark-1" cx="98" cy="108" r="2.3" fill="#fef9c3"/>
          <circle class="fx-spark-2" cx="268" cy="112" r="2.5" fill="#fde047"/>
        </svg>`)}</div>`;
}
if (id === 'ocean') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path class="fx-wave-1" d="M-20,76 Q35,58 90,76 T200,76 T310,76 T400,76 V125 H-20 Z" fill="rgba(56,189,248,0.34)"/>
          <path class="fx-wave-2" d="M-20,92 Q45,74 110,92 T240,92 T380,92 V125 H-20 Z" fill="rgba(186,230,253,0.30)"/>
          <g fill="none" stroke="#e0f2fe" stroke-width="1.6">
            <circle class="fx-bub-1" cx="56" cy="105" r="5"/>
            <circle class="fx-bub-2" cx="142" cy="112" r="3.5"/>
            <circle class="fx-bub-1" cx="248" cy="108" r="6"/>
            <circle class="fx-bub-2" cx="316" cy="114" r="4"/>
          </g>
        </svg>`)}</div>`;
}
if (id === 'sakura') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <g fill="#fbcfe8">
            <ellipse class="fx-petal-1" cx="52" cy="12" rx="6" ry="3.4"/>
            <ellipse class="fx-petal-2" cx="128" cy="6" rx="5.5" ry="3"/>
            <ellipse class="fx-petal-1" cx="210" cy="14" rx="6.2" ry="3.4"/>
            <ellipse class="fx-petal-2" cx="288" cy="8" rx="5.4" ry="3"/>
            <ellipse class="fx-petal-1" cx="336" cy="16" rx="5.8" ry="3.2"/>
          </g>
          <circle class="fx-star-1" cx="84" cy="40" r="1.8" fill="#fef9c3"/>
          <circle class="fx-star-2" cx="264" cy="34" r="2" fill="#ffffff"/>
        </svg>`)}</div>`;
}
if (id === 'cyber') {
return `<div class="live-bg-layer" aria-hidden="true">${uniquifySvg(`<svg viewBox="0 0 360 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#38bdf8" stroke-width="1" opacity="0.34">
            <line x1="0" y1="68" x2="360" y2="68"/><line x1="0" y1="84" x2="360" y2="84"/><line x1="0" y1="104" x2="360" y2="104"/>
            <line x1="180" y1="54" x2="20" y2="120"/><line x1="180" y1="54" x2="95" y2="120"/>
            <line x1="180" y1="54" x2="180" y2="120"/><line x1="180" y1="54" x2="265" y2="120"/><line x1="180" y1="54" x2="340" y2="120"/>
          </g>
          <rect class="fx-scan" x="0" y="0" width="360" height="4" fill="#e879f9" opacity="0.65"/>
          <circle class="fx-star-1" cx="42" cy="24" r="2.2" fill="#38bdf8"/>
          <circle class="fx-star-2" cx="318" cy="26" r="2.2" fill="#f472b6"/>
        </svg>`)}</div>`;
}
return '';
}
function getFontClass(fontId) {
const found = NAME_FONTS.find(f => f.id === fontId) || NAME_FONTS[0];
return found.cls;
}
function getDescriptiveGrade(percent) {
if (percent >= 80) return { label: 'خیلی خوب', cls: 'grade-vg' };
if (percent >= 60) return { label: 'خوب', cls: 'grade-g' };
if (percent >= 40) return { label: 'قابل قبول', cls: 'grade-a' };
return { label: 'نیاز به تلاش', cls: 'grade-n' };
}
function openProfileModal(studentId) {
SoundFX.click();
const st = DB.students.find(s => s.id === studentId);
if (!st) return;
const teacher = DB.teachers.find(t => t.id === st.classId);
const isTeacherViewer = currentSession?.role === 'teacher';
document.getElementById('profileModalContent').innerHTML = `
        <button class="modal-close" onclick="closeProfileModal()">✕</button>
        <div class="tg-banner-extended ${getBannerClass(st.bannerTheme)}" style="padding:26px 14px 22px; min-height:210px;">${renderLiveBannerFx(st.bannerTheme)}
          <div class="tg-identity-frame">
            <div class="tg-avatar-ring" style="width:102px; height:102px;">
              <div class="tg-avatar-inner">${renderAvatar(st.avatarConfig)}</div>
              <div class="tg-shield-float">${renderRankShield(st.xp, 'sm')}</div>
            </div>
            <div class="tg-name-pill">
              <div class="tg-name ${getFontClass(st.nameStyle)}" style="font-size:1.15rem;">${escapeHtml(st.name)}</div>
            </div>
            <div class="tg-handle-pill">
              <div class="tg-handle">${escapeHtml(teacher.school)} • کلاس ${escapeHtml(teacher.className)}${isTeacherViewer ? ` • کاربر: <span style="direction:ltr; display:inline-block;">@${escapeHtml(getUserUsername(st))}</span> • رمز: <span style="direction:ltr; display:inline-block;">${escapeHtml(getUserPassword(st))}</span>` : ''}</div>
            </div>
          </div>
        </div>
        <div class="tg-profile-body-below" style="padding-bottom:22px;">
          <div class="tg-stats-bar" style="margin-top:0;">
            <div class="tg-stat-item"><span class="tg-stat-ico">⭐</span><span class="tg-stat-val">${toFaNum(st.xp)}</span><span class="tg-stat-lbl">تجربه</span></div>
            <div class="tg-stat-item"><span class="tg-stat-ico">🪙</span><span class="tg-stat-val">${toFaNum(st.coins)}</span><span class="tg-stat-lbl">سکه</span></div>
            <div class="tg-stat-item"><span class="tg-stat-ico">🔥</span><span class="tg-stat-val">${toFaNum(st.streak)} روز</span><span class="tg-stat-lbl">زنجیره</span></div>
          </div>

          <div class="tg-bio-section">
            <div class="tg-bio-header">
              <span class="tg-bio-label">💬 بیوگرافی</span>
              ${isTeacherViewer && st.bio ? `<button class="mini-btn" style="color:var(--danger); background:var(--danger-soft);" onclick="teacherClearBio('${st.id}')">حذف بیوگرافی</button>` : ''}
            </div>
            ${st.bio
? `<div class="tg-bio-text">${renderRichHtml(st.bio)}</div>`
: `<div class="tg-bio-empty">این دانش‌آموز هنوز بیوگرافی ننوشته است.</div>`}
          </div>

          ${isTeacherViewer ? `
            <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; width:100%; max-width:520px; margin-top:11px;">
              <span class="badge-tag badge-open">📊 کارنامه‌ها: ${toFaNum((st.reports || []).length)} آزمون</span>
              <span class="badge-tag badge-phase">📒 اشتباهات باز: ${toFaNum((st.mistakes || []).length)} مورد</span>
              <span class="badge-tag badge-lock">🎟️ بلیت بازی: ${toFaNum(st.gameTickets || 0)}</span>
            </div>

            <div class="reward-adjust-box">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; gap:6px;">
                <strong style="font-size:0.88rem;">🎁 تغییر سکه و امتیاز (تشویق / تنبیه)</strong>
                <span class="section-sub" style="font-size:0.71rem;">با پاپ‌آپ زنده برای دانش‌آموز</span>
              </div>
              <form onsubmit="handleTeacherAdjustStudentPoints(event, '${st.id}')">
                <input type="hidden" id="rwAdjMode" value="reward" />
                <div class="reward-mode-toggle">
                  <button type="button" id="rwModeBtnReward" class="reward-mode-btn active-reward" onclick="setRewardAdjustMode('reward')">🌟 تشویق (افزایش)</button>
                  <button type="button" id="rwModeBtnPenalty" class="reward-mode-btn" onclick="setRewardAdjustMode('penalty')">⚠️ تنبیه (کاهش)</button>
                </div>
                <div class="grid-2" style="gap:8px; margin-bottom:9px;">
                  <div>
                    <label class="form-label" style="font-size:0.76rem; margin-bottom:4px;" for="rwAdjCoins">🪙 مقدار سکه:</label>
                    <input type="number" id="rwAdjCoins" class="input-field" style="padding:8px 10px; font-size:0.86rem; direction:ltr; text-align:center;" min="0" max="50000" placeholder="۰" />
                    <div class="quick-amt-chips">
                      <button type="button" class="quick-amt-chip" onclick="document.getElementById('rwAdjCoins').value=25">۲۵</button>
                      <button type="button" class="quick-amt-chip" onclick="document.getElementById('rwAdjCoins').value=50">۵۰</button>
                      <button type="button" class="quick-amt-chip" onclick="document.getElementById('rwAdjCoins').value=100">۱۰۰</button>
                      <button type="button" class="quick-amt-chip" onclick="document.getElementById('rwAdjCoins').value=200">۲۰۰</button>
                    </div>
                  </div>
                  <div>
                    <label class="form-label" style="font-size:0.76rem; margin-bottom:4px;" for="rwAdjXp">⭐ مقدار تجربه (XP):</label>
                    <input type="number" id="rwAdjXp" class="input-field" style="padding:8px 10px; font-size:0.86rem; direction:ltr; text-align:center;" min="0" max="50000" placeholder="۰" />
                    <div class="quick-amt-chips">
                      <button type="button" class="quick-amt-chip" onclick="document.getElementById('rwAdjXp').value=50">۵۰</button>
                      <button type="button" class="quick-amt-chip" onclick="document.getElementById('rwAdjXp').value=100">۱۰۰</button>
                      <button type="button" class="quick-amt-chip" onclick="document.getElementById('rwAdjXp').value=250">۲۵۰</button>
                      <button type="button" class="quick-amt-chip" onclick="document.getElementById('rwAdjXp').value=500">۵۰۰</button>
                    </div>
                  </div>
                </div>
                <div class="form-group" style="margin-bottom:9px;">
                  <label class="form-label" style="font-size:0.76rem; margin-bottom:4px;" for="rwAdjReason">💬 دلیل / پیام معلم (در پاپ‌آپ دانش‌آموز نمایش داده می‌شود):</label>
                  <input type="text" id="rwAdjReason" class="input-field" style="padding:8px 11px; font-size:0.83rem;" maxlength="180" placeholder="مثلاً: مشارکت عالی در کلاس امروز 🌟" />
                </div>
                <button type="submit" id="rwAdjSubmitBtn" class="btn-primary" style="padding:10px 14px; font-size:0.86rem;">🌟 ثبت تشویق و ارسال پاپ‌آپ</button>
              </form>
            </div>

            <div style="display:flex; gap:8px; width:100%; max-width:520px; margin-top:13px;">
              <button type="button" class="btn-outline" style="flex:1; padding:10px;" onclick="closeProfileModal(); openEditStudentModal('${st.id}')">${uiIcon('edit', 'sm')} ویرایش اطلاعات ورود</button>
              <button type="button" class="btn-primary btn-danger" style="flex:1; padding:10px; font-size:0.86rem;" onclick="closeProfileModal(); openDeleteStudentModal('${st.id}')">${uiIcon('trash', 'sm')} حذف از کلاس</button>
            </div>
          ` : ''}
        </div>
      `;
document.getElementById('profileModal').classList.remove('hidden');
}
function formatChaptersSummary(subj, chapterIdxs, fallbackIdx = 0) {
const list = Array.isArray(chapterIdxs) && chapterIdxs.length ? chapterIdxs : [fallbackIdx];
if (list.length === 1) return subj.chapters[list[0]] || 'فصل ۱';
if (list.length <= 2) return list.map(i => subj.chapters[i] || `فصل ${toFaNum(i + 1)}`).join(' + ');
return `${toFaNum(list.length)} فصل/درس (${list.map(i => toFaNum(i + 1)).join('، ')})`;
}
