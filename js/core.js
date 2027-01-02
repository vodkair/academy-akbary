/* === PELEPELE ACADEMY MODULAR BUNDLE: core.js (Lazy-Load Architecture) === */
const SOUND_KEY = 'marefat_academy_sound_v4';
const SoundFX = {
ctx: null,
enabled: localStorage.getItem(SOUND_KEY) !== 'off',
ensureCtx() {
if (!this.enabled) return null;
const AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return null;
if (!this.ctx) this.ctx = new AC();
if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
return this.ctx;
},
setEnabled(val) {
this.enabled = !!val;
localStorage.setItem(SOUND_KEY, this.enabled ? 'on' : 'off');
if (this.enabled) this.unlock();
},
click() {
const ctx = this.ensureCtx();
if (!ctx) return;
const now = ctx.currentTime;
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(580, now);
osc.frequency.exponentialRampToValueAtTime(240, now + 0.055);
gain.gain.setValueAtTime(0.14, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
osc.connect(gain); gain.connect(ctx.destination);
osc.start(now); osc.stop(now + 0.065);
},
whoosh() {
const ctx = this.ensureCtx();
if (!ctx) return;
const now = ctx.currentTime;
const dur = 0.21;
const bufferSize = Math.floor(ctx.sampleRate * dur);
const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
const data = buffer.getChannelData(0);
for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
const noise = ctx.createBufferSource();
noise.buffer = buffer;
const filter = ctx.createBiquadFilter();
filter.type = 'bandpass';
filter.Q.setValueAtTime(1.6, now);
filter.frequency.setValueAtTime(320, now);
filter.frequency.exponentialRampToValueAtTime(1450, now + dur * 0.45);
filter.frequency.exponentialRampToValueAtTime(380, now + dur);
const gain = ctx.createGain();
gain.gain.setValueAtTime(0.001, now);
gain.gain.linearRampToValueAtTime(0.17, now + dur * 0.35);
gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
noise.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
noise.start(now); noise.stop(now + dur + 0.02);
},
buy() {
const ctx = this.ensureCtx();
if (!ctx) return;
const now = ctx.currentTime;
[660, 880, 1175].forEach((freq, i) => {
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = 'triangle';
osc.frequency.setValueAtTime(freq, now + i * 0.065);
gain.gain.setValueAtTime(0.14, now + i * 0.065);
gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.18);
osc.connect(gain); gain.connect(ctx.destination);
osc.start(now + i * 0.065); osc.stop(now + i * 0.065 + 0.2);
});
},
unlock() {
const ctx = this.ensureCtx();
if (!ctx) return;
const now = ctx.currentTime;
[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(freq, now + i * 0.055);
gain.gain.setValueAtTime(0.11, now + i * 0.055);
gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.22);
osc.connect(gain); gain.connect(ctx.destination);
osc.start(now + i * 0.055); osc.stop(now + i * 0.055 + 0.24);
});
},
error() {
const ctx = this.ensureCtx();
if (!ctx) return;
const now = ctx.currentTime;
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = 'sawtooth';
osc.frequency.setValueAtTime(190, now);
osc.frequency.exponentialRampToValueAtTime(110, now + 0.14);
gain.gain.setValueAtTime(0.09, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
osc.connect(gain); gain.connect(ctx.destination);
osc.start(now); osc.stop(now + 0.16);
}
};
const UI_ICONS = {
home: {
fluent: '',
svg: `<svg viewBox="0 0 36 36"><path d="M6 16.5L18 6l12 10.5V30a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 6 30V16.5Z" fill="#fffbeb" stroke="#78350f" stroke-width="2.5" stroke-linejoin="round"/><path d="M2 17.5L18 3.5l16 14-2.8 3L18 9 4.8 20.5 2 17.5Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/><rect x="13.5" y="20" width="9" height="12.5" rx="2.5" fill="#f59e0b" stroke="#78350f" stroke-width="2.1"/><circle cx="20" cy="26.5" r="1.5" fill="#fef08a"/><rect x="8" y="19" width="4.2" height="5" rx="1.2" fill="#fde047" stroke="#92400e" stroke-width="1.5"/></svg>`
},
exam: {
fluent: 'bullseye',
svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.4"/><circle cx="18" cy="18" r="10.2" fill="#ffffff"/><circle cx="18" cy="18" r="5.8" fill="#ef4444"/><circle cx="18" cy="18" r="2.4" fill="#fde047"/><path d="M20 16L31 5m0 0l-5.5 1.2L29.8 10.5 31 5Z" fill="#facc15" stroke="#78350f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
},
report: {
fluent: 'bar-chart',
svg: `<svg viewBox="0 0 36 36"><rect x="3" y="4" width="30" height="28" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2.3"/><rect x="7" y="18" width="5.5" height="10" rx="2" fill="#fb7185" stroke="#be123c" stroke-width="1.6"/><rect x="15.2" y="13" width="5.5" height="15" rx="2" fill="#facc15" stroke="#b45309" stroke-width="1.6"/><rect x="23.5" y="8" width="5.5" height="20" rx="2" fill="#22c55e" stroke="#15803d" stroke-width="1.6"/></svg>`
},
trophy: {
fluent: 'trophy',
svg: `<svg viewBox="0 0 36 36"><path d="M9 8H4.5a2 2 0 0 0-2 2v2.5A6.5 6.5 0 0 0 9 19h1M27 8h4.5a2 2 0 0 1 2 2v2.5A6.5 6.5 0 0 1 27 19h-1" fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round"/><path d="M9 5h18v9a9 9 0 0 1-18 0V5Z" fill="#facc15" stroke="#92400e" stroke-width="2.3" stroke-linejoin="round"/><path d="M13 8h3v7" stroke="#fef9c3" stroke-width="2.4" stroke-linecap="round"/><rect x="15" y="23" width="6" height="5" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><rect x="10" y="27.5" width="16" height="4.5" rx="2" fill="#d97706" stroke="#78350f" stroke-width="2"/></svg>`
},
profile: {
fluent: 'student',
svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="#fef3c7" stroke="#b45309" stroke-width="2.3"/><path d="M8 29c2-5.5 6-8 10-8s8 2.5 10 8" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="15" r="6" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/><polygon points="18,4 29,8.5 18,12.5 7,8.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/><path d="M27 9.5v5" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/></svg>`
},
notes: {
fluent: 'orange-book',
svg: `<svg viewBox="0 0 36 36"><rect x="6" y="4" width="24" height="28" rx="4.5" fill="#f97316" stroke="#7c2d12" stroke-width="2.3"/><rect x="6" y="4" width="6" height="28" rx="3" fill="#ea580c" stroke="#7c2d12" stroke-width="2.2"/><rect x="14.5" y="9" width="12" height="5" rx="1.8" fill="#fef08a" stroke="#92400e" stroke-width="1.4"/><polygon points="20.5,17 22,20.5 25.8,20.5 22.8,22.8 23.8,26.5 20.5,24.2 17.2,26.5 18.2,22.8 15.2,20.5 19,20.5" fill="#fde047" stroke="#92400e" stroke-width="1.2"/></svg>`
},
simulator: {
fluent: 'high-voltage',
svg: `<svg viewBox="0 0 36 36"><polygon points="21,2 7,20 17,20 14,34 29,15 19,15" fill="#fde047" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/><polygon points="19.5,6.5 11,17.5 17.5,17.5 19.5,6.5" fill="#fef9c3"/></svg>`
},
mistakes: {
fluent: 'notebook-with-decorative-cover',
svg: `<svg viewBox="0 0 36 36"><rect x="6" y="4" width="24" height="28" rx="4.5" fill="#7c3aed" stroke="#3b0764" stroke-width="2.3"/><rect x="6" y="4" width="5.5" height="28" rx="2.5" fill="#ec4899" stroke="#831843" stroke-width="2"/><rect x="14" y="10" width="12.5" height="7" rx="2" fill="#ffffff" stroke="#4c1d95" stroke-width="1.6"/><path d="M16 13.5h8.5" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/><circle cx="25.5" cy="25.5" r="5" fill="#f43f5e" stroke="#ffffff" stroke-width="2"/><path d="M23.8 23.8l3.4 3.4m0-3.4l-3.4 3.4" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/></svg>`
},
practice: {
fluent: 'pencil',
svg: `<svg viewBox="0 0 36 36"><path d="M24.5 4.5l7 7-17 17-9 2.5 2.5-9 16.5-17.5Z" fill="#facc15" stroke="#78350f" stroke-width="2.3" stroke-linejoin="round"/><path d="M22 7l7 7 3-3a2.2 2.2 0 0 0 0-3.1l-3.9-3.9a2.2 2.2 0 0 0-3.1 0L22 7Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.2"/><polygon points="7.5,22 14,28.5 5.5,31" fill="#fde68a" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/><polygon points="5.5,31 7.8,26.8 9.7,28.7" fill="#1e293b"/></svg>`
},
edit: {
fluent: 'pencil',
svg: `<svg viewBox="0 0 36 36"><path d="M24.5 4.5l7 7-17 17-9 2.5 2.5-9 16.5-17.5Z" fill="#facc15" stroke="#78350f" stroke-width="2.3" stroke-linejoin="round"/><path d="M22 7l7 7 3-3a2.2 2.2 0 0 0 0-3.1l-3.9-3.9a2.2 2.2 0 0 0-3.1 0L22 7Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.2"/><polygon points="7.5,22 14,28.5 5.5,31" fill="#fde68a" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/><polygon points="5.5,31 7.8,26.8 9.7,28.7" fill="#1e293b"/></svg>`
},
trash: {
fluent: 'wastebasket',
svg: `<svg viewBox="0 0 36 36"><path d="M8 11h20l-2 20a2.5 2.5 0 0 1-2.5 2.2h-11A2.5 2.5 0 0 1 10 31L8 11Z" fill="#e2e8f0" stroke="#334155" stroke-width="2.3" stroke-linejoin="round"/><rect x="5" y="7" width="26" height="4.5" rx="2" fill="#facc15" stroke="#78350f" stroke-width="2.1"/><path d="M13.5 7V4.8a1.8 1.8 0 0 1 1.8-1.8h5.4a1.8 1.8 0 0 1 1.8 1.8V7" fill="none" stroke="#334155" stroke-width="2.3"/><path d="M14 16v11M18 16v11M22 16v11" stroke="#475569" stroke-width="2.1" stroke-linecap="round"/></svg>`
},
eye: {
fluent: 'eye',
svg: `<svg viewBox="0 0 36 36"><path d="M3 18S8.5 8 18 8s15 10 15 10-5.5 10-15 10S3 18 3 18Z" fill="#ffffff" stroke="#312e81" stroke-width="2.4" stroke-linejoin="round"/><circle cx="18" cy="18" r="6" fill="#7c3aed" stroke="#312e81" stroke-width="2"/><circle cx="18" cy="18" r="2.7" fill="#0f172a"/><circle cx="20.2" cy="15.8" r="1.7" fill="#ffffff"/></svg>`
},
eyeOff: {
fluent: '',
svg: `<svg viewBox="0 0 36 36"><path d="M3 18S8.5 8 18 8s15 10 15 10-5.5 10-15 10S3 18 3 18Z" fill="#f1f5f9" stroke="#475569" stroke-width="2.4" stroke-linejoin="round"/><circle cx="18" cy="18" r="5" fill="#94a3b8"/><path d="M6 6l24 24" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round"/></svg>`
},
key: {
fluent: 'key',
svg: `<svg viewBox="0 0 36 36"><circle cx="12" cy="18" r="8" fill="#facc15" stroke="#92400e" stroke-width="2.4"/><circle cx="12" cy="18" r="3" fill="#ffffff" stroke="#92400e" stroke-width="1.8"/><path d="M19.5 18h13.5m-4.5 0v5.5m4.5-5.5v4" stroke="#d97706" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
},
lock: {
fluent: 'locked',
svg: `<svg viewBox="0 0 36 36"><path d="M11.5 16v-4.5a6.5 6.5 0 0 1 13 0V16" fill="none" stroke="#e2e8f0" stroke-width="3.8" stroke-linecap="round"/><rect x="7" y="15" width="22" height="17" rx="4.5" fill="#facc15" stroke="#78350f" stroke-width="2.3"/><circle cx="18" cy="22.5" r="2.6" fill="#78350f"/><path d="M18 24v3.5" stroke="#78350f" stroke-width="2.4" stroke-linecap="round"/></svg>`
},
unlock: {
fluent: '',
svg: `<svg viewBox="0 0 36 36"><path d="M12 16v-5.5a6.2 6.2 0 0 1 12.2-1.8" fill="none" stroke="#1e293b" stroke-width="5.6" stroke-linecap="round"/><path d="M12 16v-5.5a6.2 6.2 0 0 1 12.2-1.8" fill="none" stroke="#f8fafc" stroke-width="2.8" stroke-linecap="round"/><rect x="5.5" y="14.5" width="25" height="18.5" rx="5.5" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/><rect x="8.5" y="17.5" width="19" height="12.5" rx="3" fill="#22c55e"/><circle cx="18" cy="22.8" r="3" fill="#fef08a" stroke="#14532d" stroke-width="1.5"/><path d="M18 25.2v3.6" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/></svg>`
},
dashboard: {
fluent: 'pushpin',
svg: `<svg viewBox="0 0 36 36"><path d="M18 21v12" stroke="#cbd5e1" stroke-width="3.4" stroke-linecap="round"/><path d="M11 7h14l-2 7 4.5 4.5c.8.8.2 2.5-1 2.5H9.5c-1.2 0-1.8-1.7-1-2.5L13 14l-2-7Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/><rect x="9.5" y="4" width="17" height="4.5" rx="2.2" fill="#f87171" stroke="#7f1d1d" stroke-width="2"/></svg>`
},
students: {
fluent: 'backpack',
svg: `<svg viewBox="0 0 36 36"><path d="M13 8V6a5 5 0 0 1 10 0v2" fill="none" stroke="#9a3412" stroke-width="2.6"/><rect x="7" y="8" width="22" height="24" rx="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.3"/><rect x="11" y="19" width="14" height="9" rx="3" fill="#facc15" stroke="#92400e" stroke-width="2"/><path d="M13 14h10" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/></svg>`
},
printer: {
fluent: 'printer',
svg: `<svg viewBox="0 0 36 36"><rect x="10" y="4" width="16" height="9" rx="2" fill="#fef9c3" stroke="#78350f" stroke-width="2"/><rect x="4" y="11" width="28" height="14" rx="4.5" fill="#e2e8f0" stroke="#334155" stroke-width="2.3"/><rect x="10" y="19" width="16" height="13" rx="2" fill="#ffffff" stroke="#334155" stroke-width="2.2"/><path d="M13 24h10M13 28h7" stroke="#f97316" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="15.5" r="1.8" fill="#22c55e"/></svg>`
},
books: {
fluent: 'books',
svg: `<svg viewBox="0 0 36 36"><rect x="5" y="5" width="8" height="26" rx="2" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/><rect x="13.5" y="7" width="8" height="24" rx="2" fill="#22c55e" stroke="#14532d" stroke-width="2"/><path d="M22.5 8l7-1.5 3.5 22.5-7 1.5L22.5 8Z" fill="#facc15" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/></svg>`
},
games: {
fluent: 'video-game',
svg: `<svg viewBox="0 0 36 36"><rect x="3" y="10" width="30" height="17" rx="8.5" fill="#7c3aed" stroke="#3b0764" stroke-width="2.4"/><path d="M11.5 15v7M8 18.5h7" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/><circle cx="24" cy="16" r="2.2" fill="#fb7185"/><circle cx="27.5" cy="20.2" r="2.2" fill="#38bdf8"/></svg>`
},
shop: {
fluent: 'shopping-bags',
svg: `<svg viewBox="0 0 36 36"><path d="M6 12h18l-1.5 19a2 2 0 0 1-2 1.8H9.5a2 2 0 0 1-2-1.8L6 12Z" fill="#ec4899" stroke="#831843" stroke-width="2.2" stroke-linejoin="round"/><path d="M11 12V8.5a4 4 0 0 1 8 0V12" fill="none" stroke="#831843" stroke-width="2.4"/><path d="M18 16h13l-1 15a2 2 0 0 1-2 1.8h-8a2 2 0 0 1-2-1.8L18 16Z" fill="#facc15" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/></svg>`
},
shield: {
fluent: '',
svg: `<svg viewBox="0 0 36 36"><path d="M18 3l12.5 4.8v9.5c0 7.8-5.1 13.3-12.5 16.2C10.6 30.6 5.5 25.1 5.5 17.3V7.8L18 3Z" fill="#facc15" stroke="#78350f" stroke-width="2.4" stroke-linejoin="round"/><path d="M18 7l8.5 3.3v6.8c0 5.5-3.4 9.5-8.5 11.7-5.1-2.2-8.5-6.2-8.5-11.7v-6.8L18 7Z" fill="#ef4444"/><polygon points="18,11.5 19.8,15.8 24.3,16 20.8,18.9 21.9,23.4 18,20.9 14.1,23.4 15.2,18.9 11.7,16 16.2,15.8" fill="#fef08a"/></svg>`
},
settings: {
fluent: 'gear',
svg: `<svg viewBox="0 0 36 36"><path d="M15 3h6l1 4.2 3.8 1.6 3.7-2.2 4.2 4.2-2.2 3.7 1.6 3.8L37 19v6l-4.2 1-1.6 3.8 2.2 3.7-4.2 4.2-3.7-2.2-3.8 1.6L21 41h-6l-1-4.2-3.8-1.6-3.7 2.2-4.2-4.2 2.2-3.7L3 26l-4-1v-6l4.2-1 1.6-3.8-2.2-3.7 4.2-4.2 3.7 2.2 3.8-1.6L15 3Z" transform="translate(0,-4) scale(0.95)" fill="#e2e8f0" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/><circle cx="18" cy="18" r="5.5" fill="#facc15" stroke="#78350f" stroke-width="2.2"/></svg>`
},
logout: {
fluent: '',
svg: `<svg viewBox="0 0 36 36"><path d="M21 5h8a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3h-8" fill="#fef2f2" stroke="#b91c1c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 18H6m0 0l6-6m-6 6l6 6" fill="none" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
},
sun: {
fluent: 'sun',
svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="8.5" fill="#fde047" stroke="#d97706" stroke-width="2.4"/><path d="M18 2v4M18 30v4M2 18h4M30 18h4M6.7 6.7l2.8 2.8M26.5 26.5l2.8 2.8M29.3 6.7l-2.8 2.8M9.5 26.5l-2.8 2.8" stroke="#f59e0b" stroke-width="2.8" stroke-linecap="round"/></svg>`
},
moon: {
fluent: 'crescent-moon',
svg: `<svg viewBox="0 0 36 36"><path d="M27.5 22.8A12 12 0 0 1 13.2 8.5 11.5 11.5 0 1 0 27.5 22.8Z" fill="#fde047" stroke="#b45309" stroke-width="2.3" stroke-linejoin="round"/><circle cx="25" cy="10" r="2" fill="#fef08a"/></svg>`
},
soundOn: {
fluent: 'speaker-high-volume',
svg: `<svg viewBox="0 0 36 36"><path d="M17 7L9 13H4v10h5l8 6V7Z" fill="#facc15" stroke="#78350f" stroke-width="2.3" stroke-linejoin="round"/><path d="M22.5 13a7 7 0 0 1 0 10M26.5 9.5a12 12 0 0 1 0 17" fill="none" stroke="#f97316" stroke-width="2.8" stroke-linecap="round"/></svg>`
},
soundOff: {
fluent: 'muted-speaker',
svg: `<svg viewBox="0 0 36 36"><path d="M17 7L9 13H4v10h5l8 6V7Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.3" stroke-linejoin="round"/><path d="M23 13l9 10m0-10l-9 10" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/></svg>`
},
compass: {
fluent: 'compass',
svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14.5" fill="#facc15" stroke="#78350f" stroke-width="2.4"/><circle cx="18" cy="18" r="10.5" fill="#ffffff" stroke="#b45309" stroke-width="1.6"/><polygon points="24.5,11.5 20.5,20.5 11.5,24.5 15.5,15.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="18" r="2" fill="#facc15"/></svg>`
},
support: {
fluent: 'headphone',
svg: `<svg viewBox="0 0 36 36"><path d="M6 20a12 12 0 0 1 24 0" fill="none" stroke="#7c3aed" stroke-width="3.6" stroke-linecap="round"/><rect x="4" y="18" width="7" height="12" rx="3.5" fill="#facc15" stroke="#78350f" stroke-width="2.2"/><rect x="25" y="18" width="7" height="12" rx="3.5" fill="#facc15" stroke="#78350f" stroke-width="2.2"/></svg>`
},
megaphone: {
fluent: 'loudspeaker',
svg: `<svg viewBox="0 0 36 36"><path d="M5 14v8h5.5l14 6.5V7.5L10.5 14H5Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.3" stroke-linejoin="round"/><rect x="25" y="7" width="4" height="22" rx="2" fill="#facc15" stroke="#92400e" stroke-width="1.8"/><path d="M10.5 22l2.2 7.5" stroke="#7f1d1d" stroke-width="3" stroke-linecap="round"/></svg>`
},
flag: {
fluent: 'triangular-flag',
svg: `<svg viewBox="0 0 36 36"><path d="M8 4v29" stroke="#d97706" stroke-width="3.4" stroke-linecap="round"/><polygon points="9,5 31,13 9,21" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/><circle cx="8" cy="4.5" r="2.6" fill="#fde047" stroke="#92400e" stroke-width="1.5"/></svg>`
},
school: {
fluent: 'school',
svg: `<svg viewBox="0 0 36 36"><rect x="4" y="14" width="28" height="18" rx="2.5" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/><polygon points="18,4 32,14 4,14" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/><rect x="14.5" y="21" width="7" height="11" rx="1.5" fill="#d97706" stroke="#78350f" stroke-width="1.8"/><circle cx="18" cy="10.5" r="2.6" fill="#fde047" stroke="#92400e" stroke-width="1.4"/></svg>`
},
cloud: {
fluent: 'cloud',
svg: `<svg viewBox="0 0 36 36"><path d="M10 28h17a6.5 6.5 0 0 0 1.2-12.9A9 9 0 0 0 10.6 12.5 6.8 6.8 0 0 0 10 28Z" fill="#ffffff" stroke="#475569" stroke-width="2.4" stroke-linejoin="round"/></svg>`
},
plus: {
fluent: '',
svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14.5" fill="#facc15" stroke="#92400e" stroke-width="2.4"/><path d="M18 10v16M10 18h16" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round"/><path d="M18 10v16M10 18h16" stroke="#78350f" stroke-width="1.6" stroke-linecap="round" opacity="0.25"/></svg>`
},
refresh: {
fluent: '',
svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14.5" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/><path d="M26.5 16A8.8 8.8 0 0 0 11 12.5L9 15m0 0v-5.5m0 5.5h5.5M9.5 20A8.8 8.8 0 0 0 25 23.5L27 21m0 0v5.5m0-5.5h-5.5" fill="none" stroke="#ea580c" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
},
save: {
fluent: 'floppy-disk',
svg: `<svg viewBox="0 0 36 36"><path d="M6 5h19l6 6v19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" fill="#7c3aed" stroke="#3b0764" stroke-width="2.3" stroke-linejoin="round"/><rect x="10" y="5" width="13" height="9" rx="1.5" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/><rect x="9" y="19" width="18" height="12" rx="2" fill="#fef9c3" stroke="#92400e" stroke-width="1.8"/></svg>`
},
student: {
fluent: 'backpack',
svg: `<svg viewBox="0 0 36 36"><path d="M13 8V6a5 5 0 0 1 10 0v2" fill="none" stroke="#9a3412" stroke-width="2.6"/><rect x="7" y="8" width="22" height="24" rx="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.3"/><rect x="11" y="19" width="14" height="9" rx="3" fill="#facc15" stroke="#92400e" stroke-width="2"/><path d="M13 14h10" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/></svg>`
},
teacher: {
fluent: 'graduation-cap',
svg: `<svg viewBox="0 0 36 36"><polygon points="18,6 34,13.5 18,21 2,13.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 17.5v7.5c0 2.5 4 4.5 9 4.5s9-2 9-4.5v-7.5" fill="#334155" stroke="#0f172a" stroke-width="2.1"/><path d="M31 15v10" stroke="#facc15" stroke-width="2.8" stroke-linecap="round"/><circle cx="31" cy="26" r="2.6" fill="#f59e0b" stroke="#78350f" stroke-width="1.4"/></svg>`
},
login: {
fluent: 'rocket',
svg: `<svg viewBox="0 0 36 36"><path d="M21 5c5 0 10 2 10 2s2 5 2 10c0 7-8 14-14 14l-6-6c0-6 7-20 8-20Z" fill="#f8fafc" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/><path d="M23 5.5c3.5.3 7.5 1.5 7.5 1.5s1.2 4 1.5 7.5L23 5.5Z" fill="#ef4444"/><circle cx="22.5" cy="14" r="3.2" fill="#38bdf8" stroke="#1e3a8a" stroke-width="1.8"/><path d="M11 23l-6 1 3 5 5-3M14 27l-5 6 7-2" fill="#f97316" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/></svg>`
},
flame: {
fluent: 'fire',
svg: `<svg viewBox="0 0 36 36"><path d="M19 3c1 5.5-3.5 8-3.5 12.2 0 2 1.3 3.2 2.8 3.2 2 0 3.5-1.5 4-4.5 3.8 2.6 6 6.8 6 10.8A10.3 10.3 0 0 1 18 35 10.3 10.3 0 0 1 7.7 24.7C7.7 18 12.2 11.2 19 3Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/><path d="M18 19c2.5 2.5 4.2 5.2 4.2 7.8a4.2 4.2 0 1 1-8.4 0c0-2.6 1.7-5.3 4.2-7.8Z" fill="#fde047"/></svg>`
},
ice: {
fluent: 'ice',
svg: `<svg viewBox="0 0 36 36"><rect x="6" y="6" width="24" height="24" rx="6" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.3"/><path d="M11 11h14v14H11z" fill="#e0f2fe" opacity="0.65"/><path d="M11 14l6-3M20 24l5-4" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg>`
},
coin: {
fluent: 'coin',
svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14.5" fill="#facc15" stroke="#92400e" stroke-width="2.5"/><circle cx="18" cy="18" r="9.5" fill="#fde047" stroke="#b45309" stroke-width="1.8"/><polygon points="18,11.5 19.8,15.8 24.3,16 20.8,18.9 21.9,23.4 18,20.9 14.1,23.4 15.2,18.9 11.7,16 16.2,15.8" fill="#d97706"/></svg>`
},
star: {
fluent: 'glowing-star',
svg: `<svg viewBox="0 0 36 36"><polygon points="18,3 22.5,12.5 33,13.8 25.2,21 27.3,31.5 18,26.3 8.7,31.5 10.8,21 3,13.8 13.5,12.5" fill="#facc15" stroke="#92400e" stroke-width="2.3" stroke-linejoin="round"/></svg>`
},
broom: {
fluent: 'broom',
svg: `<svg viewBox="0 0 36 36"><path d="M29 5L16 18" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/><path d="M29 5L16 18" stroke="#92400e" stroke-width="2" stroke-linecap="round"/><path d="M12 16l8 8-9 9-6-6 7-11Z" fill="#facc15" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/></svg>`
},
magic: {
fluent: 'magic-wand',
svg: `<svg viewBox="0 0 36 36"><path d="M6 30L22 14" stroke="#7c3aed" stroke-width="4.5" stroke-linecap="round"/><polygon points="24,4 26,9 31,11 26,13 24,18 22,13 17,11 22,9" fill="#fde047" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/></svg>`
},
clipboard: {
fluent: 'clipboard',
svg: `<svg viewBox="0 0 36 36"><rect x="6" y="7" width="24" height="26" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.2"/><rect x="10" y="11" width="16" height="18" rx="1.5" fill="#ffffff"/><rect x="13" y="4" width="10" height="5.5" rx="2" fill="#facc15" stroke="#78350f" stroke-width="1.8"/><path d="M13 17h10M13 22h7" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/></svg>`
},
chartUp: {
fluent: 'chart-increasing',
svg: `<svg viewBox="0 0 36 36"><rect x="3" y="4" width="30" height="28" rx="5" fill="#ffffff" stroke="#334155" stroke-width="2.2"/><path d="M7 25l7-8 5 4 9-11" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 10h5v5" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
},
menu: {
fluent: '',
flat: true,
svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h12" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/></svg>`
},
user: {
fluent: 'student',
svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="#fef3c7" stroke="#b45309" stroke-width="2.3"/><circle cx="18" cy="14" r="5.5" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/><path d="M8 29c2-5 6-7.5 10-7.5s8 2.5 10 7.5" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/></svg>`
}
};
const _fluentInlineCache = Object.create(null);
let _fluentPrefetchStarted = false;
function sanitizeFetchedSvg(svgText) {
const raw = String(svgText || '').trim();
if (!raw.startsWith('<svg')) return '';
return raw
.replace(/<script[\s\S]*?<\/script>/gi, '')
.replace(/\son\w+\s*=\s*(['"]).*?\1/gi, '')
.replace(/^<svg\b[^>]*>/i, (openTag) => openTag.replace(/\s(?:width|height)="[^"]*"/gi, ''));
}
function uiIcon(name, size = 'sm', extraCls = '') {
const entry = UI_ICONS[name] || UI_ICONS.star;
const flatCls = entry.flat ? ' ui-ico-flat' : '';
const slug = entry.fluent || '';
if (slug && _fluentInlineCache[slug]) {
const svgMarkup = typeof uniquifySvg === 'function' ? uniquifySvg(_fluentInlineCache[slug]) : _fluentInlineCache[slug];
return `<span class="ui-ico ui-ico-${size}${flatCls} ${extraCls}" data-ui-key="${name}" aria-hidden="true"><span class="ui-ico-fb">${svgMarkup}</span></span>`;
}
const pendAttr = slug ? ` data-ui-pending="${slug}"` : '';
return `<span class="ui-ico ui-ico-${size}${flatCls} ${extraCls}" data-ui-key="${name}"${pendAttr} aria-hidden="true"><span class="ui-ico-fb">${entry.svg}</span></span>`;
}
function upgradePendingIconsForSlug(slug) {
const rawSvg = _fluentInlineCache[slug];
if (!rawSvg) return;
document.querySelectorAll(`.ui-ico[data-ui-pending="${slug}"]`).forEach(el => {
el.removeAttribute('data-ui-pending');
const inner = el.querySelector('.ui-ico-fb');
if (inner) {
inner.innerHTML = typeof uniquifySvg === 'function' ? uniquifySvg(rawSvg) : rawSvg;
}
});
}
function prefetchFluentIcons() {
if (_fluentPrefetchStarted || typeof fetch !== 'function') return;
_fluentPrefetchStarted = true;
const allSlugs = Array.from(new Set(Object.values(UI_ICONS).map(x => x.fluent).filter(Boolean)));
const visSlugs = Array.from(new Set(
Array.from(document.querySelectorAll('.ui-ico[data-ui-pending]'))
.filter(el => el.offsetParent !== null)
.map(el => el.getAttribute('data-ui-pending'))
.filter(Boolean)
));
const restSlugs = allSlugs.filter(s => !visSlugs.includes(s));
const fetchList = async (list, workers) => {
let i = 0;
const run = async () => {
while (i < list.length) {
const slug = list[i++];
if (_fluentInlineCache[slug]) continue;
try {
const res = await fetch(`https://api.iconify.design/fluent-emoji/${slug}.svg`, { mode: 'cors', cache: 'force-cache' });
if (!res.ok) continue;
const txt = sanitizeFetchedSvg(await res.text());
if (txt) {
_fluentInlineCache[slug] = txt;
upgradePendingIconsForSlug(slug);
}
} catch (e) {}
}
};
await Promise.all(Array.from({ length: Math.min(workers, list.length) }, run));
};
fetchList(visSlugs, 4).then(() => {
const loadRest = () => fetchList(restSlugs, 3);
if (typeof requestIdleCallback === 'function') requestIdleCallback(loadRest, { timeout: 2500 });
else setTimeout(loadRest, 900);
});
}
function hydrateStaticUiIcons() {
document.querySelectorAll('[data-ui-ico]').forEach(el => {
const name = el.getAttribute('data-ui-ico');
const size = el.getAttribute('data-ui-size') || 'sm';
if (el.dataset.hydratedIco === name && el.dataset.hydratedSize === size) return;
el.innerHTML = uiIcon(name, size);
el.dataset.hydratedIco = name;
el.dataset.hydratedSize = size;
});
prefetchFluentIcons();
}
function togglePassVisibility(inputId, btnId) {
SoundFX.click();
const inp = document.getElementById(inputId);
const btn = document.getElementById(btnId);
if (!inp) return;
let showNow;
if (inp.type === 'password') {
inp.type = 'text';
inp.classList.remove('pass-masked');
showNow = true;
} else {
const isMasked = inp.classList.contains('pass-masked');
inp.classList.toggle('pass-masked', !isMasked);
showNow = isMasked;
}
if (btn) btn.innerHTML = uiIcon(showNow ? 'eyeOff' : 'eye', 'sm');
}
const DEFAULT_FREE_PARTS = [
'bg_sky', 'skin_light', 'skin_warm', 'eye_classic', 'nose_small', 'mouth_smile',
'hair_none', 'hair_short', 'hair_long', 'hat_none', 'hat_maqnaeh',
'gl_none', 'out_tee', 'fr_none', 'pet_none'
];
function createBlankAvatarConfig() {
return {
blank: true,
bg: 'bg_sky',
skin: 'skin_light',
eyes: 'eye_classic',
nose: 'nose_small',
mouth: 'mouth_smile',
hair: 'hair_short',
hat: 'hat_none',
glasses: 'gl_none',
outfit: 'out_tee',
frame: 'fr_none',
pet: 'pet_none'
};
}
function getTodayKey() {
const d = new Date();
return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function getYesterdayKey() {
const d = new Date(Date.now() - 86400000);
return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const JALALI_MONTH_NAMES = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
function gregorianToJalali(gy, gm, gd) {
const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const gy2 = gm > 2 ? gy + 1 : gy;
let days = 355666 + (365 * gy) + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) + gd + g_d_m[gm - 1];
let jy = -1595 + (33 * Math.floor(days / 12053));
days %= 12053;
jy += 4 * Math.floor(days / 1461);
days %= 1461;
if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
return { jy, jm, jd };
}
function jalaliToGregorian(jy, jm, jd) {
let y = jy + 1595;
let days = -355668 + (365 * y) + (Math.floor(y / 33) * 8) + Math.floor(((y % 33) + 3) / 4) + jd + (jm < 7 ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);
let gy = 400 * Math.floor(days / 146097);
days %= 146097;
if (days > 36524) {
days -= 1;
gy += 100 * Math.floor(days / 36524);
days %= 36524;
if (days >= 365) days += 1;
}
gy += 4 * Math.floor(days / 1461);
days %= 1461;
if (days > 365) { gy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
let gd = days + 1;
const isLeap = (gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0);
const sal_a = [0, 31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
let gm = 1;
for (; gm <= 12; gm++) {
if (gd <= sal_a[gm]) break;
gd -= sal_a[gm];
}
return { gy, gm, gd };
}
function getDefaultTomorrowJalali() {
const tom = new Date(Date.now() + 86400000);
return gregorianToJalali(tom.getFullYear(), tom.getMonth() + 1, tom.getDate());
}
function formatJalaliDeadline(jy, jm, jd, hh, mm) {
const pad2 = n => String(n).padStart(2, '0');
const mName = JALALI_MONTH_NAMES[jm - 1] || '';
return `${toFaNum(jd)} ${mName} ${toFaNum(jy)} ساعت ${toFaNum(pad2(hh))}:${toFaNum(pad2(mm))}`;
}
let openStudentDdMenu = null;
let asgTimerInterval = null;
const JALALI_MONTHS = ['مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند', 'فروردین', 'اردیبهشت', 'خرداد'];
function getCurrentJalaliMonth() {
try {
const m = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long' }).format(new Date());
if (JALALI_MONTHS.includes(m)) return m;
} catch (e) {}
return 'دی';
}
function getCurrentJalaliDateStr() {
try {
return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date());
} catch (e) {}
return 'امروز';
}
let activeStage = null;
let simTimerInterval = null;
let streakClockInterval = null;
let teacherReportSubTab = 'list';
let teacherReportSubject = 'all';
let teacherReportMonth = 'all';
let teacherChartStudentId = '';
let teacherChartSubject = 'all';
let mainExamTimerInterval = null;
document.addEventListener('click', (ev) => {
if ((lbSubjectMenuOpen || openStudentDdMenu) && !ev.target.closest('.lb-subj-dd-wrap')) { lbSubjectMenuOpen = false; openStudentDdMenu = null; if (currentSession?.role === 'student' && typeof renderStudentView === 'function') renderStudentView(); else if (currentSession?.role === 'teacher' && teacherTab === 'leaderboard' && typeof renderTeacherView === 'function') renderTeacherView({ preserveScroll: true }); }
if (!currentSession) return;
const hit = ev.target && ev.target.closest && ev.target.closest('.pill-tab, .action-tile, .report-acc-head, .tg-stat-item.clickable');
if (hit) CloudSync.smartSync();
}, { passive: true });
window.addEventListener('online', () => {
if (CloudSync.isConfigured()) {
showToast('🌐 اینترنت وصل شد — در حال همگام‌سازی...');
CloudSync.smartSync(true);
}
});
function removeAppealLocallyById(appealId) {
if (!appealId) return false;
let removed = false;
(DB.teachers || []).forEach(t => {
if (Array.isArray(t.appeals)) {
const b = t.appeals.length;
t.appeals = t.appeals.filter(a => a.id !== appealId);
if (t.appeals.length !== b) removed = true;
}
if (Array.isArray(t.questionAppeals)) {
const b = t.questionAppeals.length;
t.questionAppeals = t.questionAppeals.filter(a => a.id !== appealId);
if (t.questionAppeals.length !== b) removed = true;
}
});
if (Array.isArray(DB.adminQuestionAppeals)) {
const b = DB.adminQuestionAppeals.length;
DB.adminQuestionAppeals = DB.adminQuestionAppeals.filter(a => a.id !== appealId);
if (DB.adminQuestionAppeals.length !== b) removed = true;
}
(DB.students || []).forEach(s => {
if (Array.isArray(s.questionAppeals)) {
const b = s.questionAppeals.length;
s.questionAppeals = s.questionAppeals.filter(a => a.id !== appealId);
if (s.questionAppeals.length !== b) removed = true;
}
});
return removed;
}
const DEFAULT_CLOUD_API_URL = 'https://pelle-api-vxdamptovg.liara.run';
const CLOUD_URL_KEY = 'pelle_pelle_pb_url_v2';
const DEFAULT_DESIGNER_CONTACT = {
shadId: 'easyhossein',
baleId: 'easyakbary'
};
const DESIGNER_CONTACT_KEY = 'pelle_pelle_designer_contact_v1';
function sanitizeMessengerId(raw) {
return String(raw || '').trim().replace(/^@+/, '').replace(/\s+/g, '');
}
function getDesignerContact() {
let localCfg = null;
try { localCfg = JSON.parse(localStorage.getItem(DESIGNER_CONTACT_KEY) || 'null'); } catch (e) {}
const adminTeacher = (typeof DB !== 'undefined' && DB && Array.isArray(DB.teachers))
? DB.teachers.find(t => t.isAdmin)
: null;
const dbCfg = adminTeacher && adminTeacher.designerContact;
const shadId = sanitizeMessengerId((dbCfg && dbCfg.shadId) || (localCfg && localCfg.shadId) || DEFAULT_DESIGNER_CONTACT.shadId);
const baleId = sanitizeMessengerId((dbCfg && dbCfg.baleId) || (localCfg && localCfg.baleId) || DEFAULT_DESIGNER_CONTACT.baleId);
return { shadId, baleId };
}
function isPlaceholderDesignerId(val) {
return !val || /^YOUR_(SHAD|BALE)_ID$/i.test(val);
}
function getDesignerContactCardsHtml() {
const cfg = getDesignerContact();
const shadLabel = isPlaceholderDesignerId(cfg.shadId) ? 'ثبت آیدی شاد' : '@' + cfg.shadId;
const baleLabel = isPlaceholderDesignerId(cfg.baleId) ? 'ثبت آیدی بله' : '@' + cfg.baleId;
const shadSvg = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="shadMGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#shadMGrad)"/>
        <path d="M16 32 C16 21 24 14 35 14 C45 14 52 21 52 30 C52 39 45 45 36 45 H27 L17 51 L20 42 C17.5 39.5 16 36 16 32 Z" fill="#ffffff"/>
        <circle cx="29" cy="27" r="2.6" fill="#0284c7"/>
        <circle cx="39" cy="27" r="2.6" fill="#0284c7"/>
        <path d="M27 33 Q34 39 41 33" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
const baleSvg = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="baleMGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#baleMGrad)"/>
        <path d="M19 31 C19 21 26 15 35 15 C44 15 50 21 50 29 C50 38 43 44 34 44 C31 44 28 43.3 25.5 42 L16 47 L19.8 38.5 C19.3 36.2 19 33.7 19 31 Z" fill="#ffffff"/>
        <path d="M27 30 L32 35 L42 24" fill="none" stroke="#059669" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
return `
        <div class="designer-apps-grid">
          <button type="button" class="designer-app-btn shad" onclick="openDesignerChat('shad')" title="ورود به پی‌وی طراح در شاد">
            <span class="designer-app-icon">${uniquifySvg(shadSvg)}</span>
            <span class="designer-app-name">پیام در شاد</span>
            <span class="designer-app-id">${escapeHtml(shadLabel)}</span>
          </button>
          <button type="button" class="designer-app-btn bale" onclick="openDesignerChat('bale')" title="ورود به پی‌وی طراح در بله">
            <span class="designer-app-icon">${uniquifySvg(baleSvg)}</span>
            <span class="designer-app-name">پیام در بله</span>
            <span class="designer-app-id">${escapeHtml(baleLabel)}</span>
          </button>
        </div>
      `;
}
function openDesignerContactModal() {
SoundFX.click();
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
          <div>
            <h3 style="font-size:1.05rem; font-weight:900;">👨‍💻 ارتباط با طراح سایت (پله پله)</h3>
            <span class="section-sub">برای دریافت پنل اختصاصی کلاس، پشتیبانی یا راهنمایی پیام بدهید</span>
          </div>
          <button type="button" class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>
        <div style="padding:11px 13px; border-radius:15px; background:var(--sky-soft); border:1.5px solid rgba(14,165,233,0.3); font-size:0.82rem; font-weight:700; margin-bottom:14px; line-height:1.7;">
          برای ارتباط مستقیم (پی‌وی) با طراح سامانه آموزشی <strong>پله پله</strong>، روی یکی از پیام‌رسان‌های زیر بزنید:
        </div>
        ${getDesignerContactCardsHtml()}
        <button type="button" class="btn-outline" style="width:100%; margin-top:13px;" onclick="closeActionModal()">بستن</button>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function openDesignerChat(app) {
SoundFX.click();
const cfg = getDesignerContact();
const id = app === 'shad' ? cfg.shadId : cfg.baleId;
if (isPlaceholderDesignerId(id)) {
const isAdmin = currentSession?.role === 'teacher' && !!getCurrentTeacher()?.isAdmin;
if (isAdmin) {
openEditDesignerContactModal();
showToast('ابتدا آیدی شاد و بله خود را در کادر زیر وارد کنید.');
} else {
SoundFX.error();
showToast(app === 'shad' ? 'آیدی شاد طراح سایت هنوز ثبت نشده است.' : 'آیدی بله طراح سایت هنوز ثبت نشده است.');
}
return;
}
const url = app === 'shad'
? `https://shad.ir/${encodeURIComponent(id)}`
: `https://ble.ir/${encodeURIComponent(id)}`;
window.open(url, '_blank', 'noopener,noreferrer');
}
function openEditDesignerContactModal() {
SoundFX.click();
closeSidebar(true);
const cfg = getDesignerContact();
const curShad = isPlaceholderDesignerId(cfg.shadId) ? '' : cfg.shadId;
const curBale = isPlaceholderDesignerId(cfg.baleId) ? '' : cfg.baleId;
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:14px;">
          <div>
            <h3 style="font-size:1.02rem; font-weight:900;">👨‍💻 تنظیم آیدی شاد و بله طراح سایت</h3>
            <span class="section-sub">آیدی‌ها را بدون علامت @ بنویسید تا کلیک روی آیکون مستقیم وارد پی‌وی شود</span>
          </div>
          <button type="button" class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>
        <form onsubmit="handleSaveDesignerContact(event)">
          <div class="form-group">
            <label class="form-label" for="designerShadInput">آیدی شاد (Shad):</label>
            <input type="text" id="designerShadInput" class="input-field" style="direction:ltr; text-align:left;" placeholder="مثلاً: my_shad_id" value="${escapeHtml(curShad)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="designerBaleInput">آیدی بله (Bale):</label>
            <input type="text" id="designerBaleInput" class="input-field" style="direction:ltr; text-align:left;" placeholder="مثلاً: my_bale_id" value="${escapeHtml(curBale)}" />
          </div>
          <div style="display:flex; gap:8px; margin-top:12px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">انصراف</button>
            <button type="submit" class="btn-primary btn-teacher" style="flex:1.4;">💾 ذخیره آیدی‌ها</button>
          </div>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function handleSaveDesignerContact(e) {
e.preventDefault();
const shadId = sanitizeMessengerId(document.getElementById('designerShadInput')?.value || '');
const baleId = sanitizeMessengerId(document.getElementById('designerBaleInput')?.value || '');
const obj = { shadId, baleId };
try { localStorage.setItem(DESIGNER_CONTACT_KEY, JSON.stringify(obj)); } catch (err) {}
const adminTeacher = DB.teachers.find(t => t.isAdmin);
if (adminTeacher) {
adminTeacher.designerContact = obj;
DataService.save(DB, 'full');
}
SoundFX.unlock();
closeActionModal(false);
if (typeof renderSidebarContent === 'function') renderSidebarContent();
showToast('✅ آیدی‌های شاد و بله طراح سایت ذخیره شد!');
}
function closeSidebar(silent = false) {
if (!silent) SoundFX.click();
document.getElementById('sidebarBackdrop')?.classList.remove('open');
const sb = document.getElementById('appSidebar');
if (sb) { sb.classList.remove('open'); sb.setAttribute('aria-hidden', 'true'); }
}
const PELE_LOADER_SVG = `<svg class="pl-svg" viewBox="36 34 366 382" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g class="pp-step pp-step-0"><ellipse cx="0" cy="53" rx="38" ry="5.5" fill="#0f172a" opacity="0.12"/><rect x="-44" y="4" width="88" height="42" rx="14" fill="url(#ppSt0Body)" stroke="#7a1212" stroke-width="2.2"/><path d="M-32 41.5 Q0 44.8 32 41.5" fill="none" stroke="#fca5a5" stroke-opacity="0.38" stroke-width="2.4" stroke-linecap="round"/><rect x="-36" y="20" width="72" height="19" rx="7.5" fill="#000" opacity="0.13"/><rect x="-26" y="27" width="52" height="4.8" rx="2.4" fill="#fff" opacity="0.24"/><circle cx="-31" cy="29.4" r="2.1" fill="#fff" opacity="0.24"/><circle cx="31" cy="29.4" r="2.1" fill="#fff" opacity="0.24"/><rect x="-42" y="14.5" width="84" height="4.5" rx="2" fill="#000" opacity="0.18"/><rect x="-46" y="0" width="92" height="16.5" rx="8.2" fill="url(#ppSt0Top)" stroke="#7a1212" stroke-width="2.2"/><rect x="-36" y="3.2" width="62" height="4.2" rx="2.1" fill="#fee2e2" opacity="0.92"/><circle cx="33" cy="5.3" r="2.1" fill="#fee2e2" opacity="0.92"/></g><g class="pp-step pp-step-1"><ellipse cx="0" cy="53" rx="38" ry="5.5" fill="#0f172a" opacity="0.12"/><rect x="-44" y="4" width="88" height="42" rx="14" fill="url(#ppSt1Body)" stroke="#7c4304" stroke-width="2.2"/><path d="M-32 41.5 Q0 44.8 32 41.5" fill="none" stroke="#fde68a" stroke-opacity="0.38" stroke-width="2.4" stroke-linecap="round"/><rect x="-36" y="20" width="72" height="19" rx="7.5" fill="#000" opacity="0.13"/><rect x="-26" y="27" width="52" height="4.8" rx="2.4" fill="#fff" opacity="0.24"/><circle cx="-31" cy="29.4" r="2.1" fill="#fff" opacity="0.24"/><circle cx="31" cy="29.4" r="2.1" fill="#fff" opacity="0.24"/><rect x="-42" y="14.5" width="84" height="4.5" rx="2" fill="#000" opacity="0.18"/><rect x="-46" y="0" width="92" height="16.5" rx="8.2" fill="url(#ppSt1Top)" stroke="#7c4304" stroke-width="2.2"/><rect x="-36" y="3.2" width="62" height="4.2" rx="2.1" fill="#fef9c3" opacity="0.92"/><circle cx="33" cy="5.3" r="2.1" fill="#fef9c3" opacity="0.92"/></g><g class="pp-step pp-step-2"><ellipse cx="0" cy="53" rx="38" ry="5.5" fill="#0f172a" opacity="0.12"/><rect x="-44" y="4" width="88" height="42" rx="14" fill="url(#ppSt2Body)" stroke="#0a4d22" stroke-width="2.2"/><path d="M-32 41.5 Q0 44.8 32 41.5" fill="none" stroke="#86efac" stroke-opacity="0.38" stroke-width="2.4" stroke-linecap="round"/><rect x="-36" y="20" width="72" height="19" rx="7.5" fill="#000" opacity="0.13"/><rect x="-26" y="27" width="52" height="4.8" rx="2.4" fill="#fff" opacity="0.24"/><circle cx="-31" cy="29.4" r="2.1" fill="#fff" opacity="0.24"/><circle cx="31" cy="29.4" r="2.1" fill="#fff" opacity="0.24"/><rect x="-42" y="14.5" width="84" height="4.5" rx="2" fill="#000" opacity="0.18"/><rect x="-46" y="0" width="92" height="16.5" rx="8.2" fill="url(#ppSt2Top)" stroke="#0a4d22" stroke-width="2.2"/><rect x="-36" y="3.2" width="62" height="4.2" rx="2.1" fill="#dcfce7" opacity="0.92"/><circle cx="33" cy="5.3" r="2.1" fill="#dcfce7" opacity="0.92"/></g><g class="pp-step pp-step-3"><ellipse cx="0" cy="53" rx="38" ry="5.5" fill="#0f172a" opacity="0.12"/><rect x="-44" y="4" width="88" height="42" rx="14" fill="url(#ppSt3Body)" stroke="#074266" stroke-width="2.2"/><path d="M-32 41.5 Q0 44.8 32 41.5" fill="none" stroke="#7dd3fc" stroke-opacity="0.38" stroke-width="2.4" stroke-linecap="round"/><rect x="-36" y="20" width="72" height="19" rx="7.5" fill="#000" opacity="0.13"/><rect x="-26" y="27" width="52" height="4.8" rx="2.4" fill="#fff" opacity="0.24"/><circle cx="-31" cy="29.4" r="2.1" fill="#fff" opacity="0.24"/><circle cx="31" cy="29.4" r="2.1" fill="#fff" opacity="0.24"/><rect x="-42" y="14.5" width="84" height="4.5" rx="2" fill="#000" opacity="0.18"/><rect x="-46" y="0" width="92" height="16.5" rx="8.2" fill="url(#ppSt3Top)" stroke="#074266" stroke-width="2.2"/><rect x="-36" y="3.2" width="62" height="4.2" rx="2.1" fill="#e0f2fe" opacity="0.92"/><circle cx="33" cy="5.3" r="2.1" fill="#e0f2fe" opacity="0.92"/></g><g class="pp-boy-hip"><g class="pp-boy-torso"><g transform="translate(7,-41)"><g class="pp-armb-up"><path d="M-7 -2 C-7.6 7 -6.8 15 -6 23 C-3 26 3 26 6 23 C6.8 15 7.6 7 7 -2 C4 -7 -4 -7 -7 -2 Z" fill="url(#ppHoodieDark)" stroke="#1b3552" stroke-width="1.9"/><g transform="translate(0,21)"><g class="pp-armb-el"><path d="M-5.8 -1 C-6.2 6 -5.6 13 -5 17 L5 17 C5.6 13 6.2 6 5.8 -1 C3 -5 -3 -5 -5.8 -1 Z" fill="url(#ppHoodieDark)" stroke="#1b3552" stroke-width="1.9"/><circle cx="0" cy="0" r="4.9" fill="#254a73"/><rect x="-5.6" y="13.5" width="11.2" height="4.6" rx="2.2" fill="#193554" stroke="#1b3552" stroke-width="1.6"/><ellipse cx="1.2" cy="22" rx="5.4" ry="4.9" fill="url(#ppSkinHand)" stroke="#7a4c30" stroke-width="1.7"/><ellipse cx="4.6" cy="20" rx="2.5" ry="1.8" fill="url(#ppSkinHand)" stroke="#7a4c30" stroke-width="1.4"/></g></g></g></g></g><g class="pp-legb-th"><path d="M-10.5 -2 C-11.5 15 -10 31 -8.5 47.5 C-4 51.5 4 51.5 8.5 47.5 C10.5 29 11.5 13 10.5 -2 C7 -9 -7 -9 -10.5 -2 Z" fill="url(#ppPantsBack)" stroke="#594228" stroke-width="2" stroke-linejoin="round"/><g transform="translate(0,44.5)"><g class="pp-legb-kn"><path d="M-8.4 -1 C-9 13 -8.2 26 -7.6 37.5 L7.6 37.5 C8.5 25 9 13 8.4 -1 C4 -7 -4 -7 -8.4 -1 Z" fill="url(#ppPantsBack)" stroke="#594228" stroke-width="2" stroke-linejoin="round"/><circle cx="0" cy="0" r="7.4" fill="#9f7d52"/><rect x="-9.2" y="34" width="18.4" height="6.8" rx="3.2" fill="#c4a478" stroke="#594228" stroke-width="1.9"/><g transform="translate(0,43.5)"><g class="pp-legb-ft"><rect x="-5.5" y="-3.5" width="11" height="5.5" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/><path d="M-9 0 C-11 2 -11 7.5 -9.5 8.5 L14.5 8.5 C17 8.5 17.5 5.5 15.5 3.5 C12.2 1 8.5 -1 5.5 -2 C2.5 -2.5 0 -1.5 -3 -1.5 C-6 -1.5 -7.5 -1 -9 0 Z" fill="url(#ppShoeBack)" stroke="#1a324d" stroke-width="1.9" stroke-linejoin="round"/><path d="M10.2 3.2 C13.2 3.2 16.4 4.8 16.6 8.2 L10.8 8.2 Z" fill="#e8eef5" stroke="#1a324d" stroke-width="1.4" stroke-linejoin="round"/><line x1="2.2" y1="0.8" x2="6.4" y2="2.6" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><line x1="4.8" y1="2.4" x2="8.8" y2="4.2" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><rect x="-10.5" y="7.4" width="28" height="4.6" rx="2.2" fill="#e8eef5" stroke="#1a324d" stroke-width="1.8"/><line x1="-8.5" y1="11.2" x2="15.2" y2="11.2" stroke="#475569" stroke-width="1.3" stroke-linecap="round"/></g></g></g></g></g><ellipse cx="1" cy="0" rx="12.5" ry="9.5" fill="url(#ppPantsFront)" stroke="#594228" stroke-width="1.8"/><g class="pp-legf-th"><path d="M-10.5 -2 C-11.5 15 -10 31 -8.5 47.5 C-4 51.5 4 51.5 8.5 47.5 C10.5 29 11.5 13 10.5 -2 C7 -9 -7 -9 -10.5 -2 Z" fill="url(#ppPantsFront)" stroke="#594228" stroke-width="2" stroke-linejoin="round"/><rect x="-6.8" y="13" width="13.6" height="14.5" rx="3.2" fill="#b89262" stroke="#7d5e38" stroke-width="1.3"/><path d="M-6.8 16.8 Q0 18.8 6.8 16.8" fill="none" stroke="#6b4e2b" stroke-width="1.3"/><g transform="translate(0,44.5)"><g class="pp-legf-kn"><path d="M-8.4 -1 C-9 13 -8.2 26 -7.6 37.5 L7.6 37.5 C8.5 25 9 13 8.4 -1 C4 -7 -4 -7 -8.4 -1 Z" fill="url(#ppPantsFront)" stroke="#594228" stroke-width="2" stroke-linejoin="round"/><circle cx="0" cy="0" r="7.4" fill="#bc9868"/><rect x="-9.2" y="34" width="18.4" height="6.8" rx="3.2" fill="#e3c79e" stroke="#594228" stroke-width="1.9"/><g transform="translate(0,43.5)"><g class="pp-legf-ft"><rect x="-5.5" y="-3.5" width="11" height="5.5" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/><path d="M-9 0 C-11 2 -11 7.5 -9.5 8.5 L14.5 8.5 C17 8.5 17.5 5.5 15.5 3.5 C12.2 1 8.5 -1 5.5 -2 C2.5 -2.5 0 -1.5 -3 -1.5 C-6 -1.5 -7.5 -1 -9 0 Z" fill="url(#ppShoeBlue)" stroke="#1a324d" stroke-width="1.9" stroke-linejoin="round"/><path d="M10.2 3.2 C13.2 3.2 16.4 4.8 16.6 8.2 L10.8 8.2 Z" fill="#ffffff" stroke="#1a324d" stroke-width="1.4" stroke-linejoin="round"/><line x1="2.2" y1="0.8" x2="6.4" y2="2.6" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><line x1="4.8" y1="2.4" x2="8.8" y2="4.2" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><rect x="-10.5" y="7.4" width="28" height="4.6" rx="2.2" fill="#ffffff" stroke="#1a324d" stroke-width="1.8"/><line x1="-8.5" y1="11.2" x2="15.2" y2="11.2" stroke="#475569" stroke-width="1.3" stroke-linecap="round"/></g></g></g></g></g><g class="pp-boy-torso"><g transform="translate(-15.5,-41)"><g class="pp-boy-pack"><path d="M-8 -2 Q-4 -9 1 -2" fill="none" stroke="url(#ppLeatherTan)" stroke-width="3.4" stroke-linecap="round"/><rect x="-21" y="-1" width="23" height="39" rx="10" fill="url(#ppPackBlue)" stroke="#1b3552" stroke-width="2"/><path d="M-20 27 L1 27 L1 30 C1 35 -3 38 -9.5 38 C-16 38 -20 35 -20 30 Z" fill="url(#ppLeatherTan)" stroke="#5e3412" stroke-width="1.8"/><line x1="-12" y1="0" x2="-12" y2="37" stroke="#df9652" stroke-width="2.6"/><rect x="-24" y="13" width="11" height="19" rx="4.5" fill="#2d5785" stroke="#1b3552" stroke-width="1.9"/><rect x="-24.5" y="13" width="11.5" height="6" rx="2.5" fill="url(#ppLeatherTan)" stroke="#5e3412" stroke-width="1.6"/><circle cx="-12" cy="8" r="2.2" fill="#fbbf24" stroke="#78350f" stroke-width="1.1"/></g></g><path d="M-13.5 -44 C-16 -32 -15 -14 -12 1 C-6 7 8 7 14 1 C17 -14 17 -32 14 -44 C9 -50 -8 -50 -13.5 -44 Z" fill="url(#ppHoodieMain)" stroke="#1b3552" stroke-width="2.1" stroke-linejoin="round"/><path d="M-12.5 -3.5 Q1 1.5 14 -3.5 L13.5 2.5 Q1 7.5 -12 2.5 Z" fill="#24486e" stroke="#1b3552" stroke-width="1.9"/><path d="M3 -19 C8 -19 13 -16 14.5 -10 L14 -4 L1 -4 C1 -10 1.5 -16 3 -19 Z" fill="#2c5785" stroke="#1b3552" stroke-width="1.6" stroke-linejoin="round"/><path d="M-15 -42 C-19 -48 -14 -55 -4 -53 C4 -52 12 -49 14 -44 C8 -41 -6 -39 -15 -42 Z" fill="#4276ad" stroke="#1b3552" stroke-width="2" stroke-linejoin="round"/><path d="M-6 -47 C0 -37 3 -25 -2 -14 C-5 -9 -11 -7 -14 -9" fill="none" stroke="#5e3412" stroke-width="7.2" stroke-linecap="round"/><path d="M-6 -47 C0 -37 3 -25 -2 -14 C-5 -9 -11 -7 -14 -9" fill="none" stroke="url(#ppLeatherTan)" stroke-width="4.2" stroke-linecap="round"/><path d="M8 -43 Q11 -35 10 -29" fill="none" stroke="#f1f5f9" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="-28.5" r="1.5" fill="#e2e8f0"/><rect x="-4.5" y="-56" width="11" height="10" rx="4" fill="#f0b68d" stroke="#7a4c30" stroke-width="1.6"/><g transform="translate(2,-55) scale(1.1)"><g class="pp-boy-head"><path d="M-18 -14 C-27 -16 -28 -31 -20 -39 C-12 -47 6 -49 16 -40 Z" fill="url(#ppHairMain)" stroke="#2e1608" stroke-width="2" stroke-linejoin="round"/><path d="M-14 -28 C-14 -42 4 -47 16 -40 C23 -36 25 -28 24.5 -21 C27.6 -18.5 27.6 -15 24 -14 C24 -8 21 -3 15 -0.5 C7 2.5 -4 2 -11 -3 C-16 -7 -16 -18 -14 -28 Z" fill="url(#ppSkinHead)" stroke="#7a4c30" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="14.5" cy="-12.5" rx="7.2" ry="4.6" fill="url(#ppCheekBlush)"/><path d="M15.2 -8.2 Q19.8 -5.8 22.5 -9" fill="none" stroke="#7c4427" stroke-width="2.1" stroke-linecap="round"/><g transform="translate(15.2,-21.2)"><ellipse cx="0" cy="0" rx="5.5" ry="6.8" fill="#fff" stroke="#472613" stroke-width="1.4"/><ellipse cx="1" cy="0.2" rx="4" ry="5.3" fill="#633719"/><ellipse cx="1.3" cy="0.4" rx="2.3" ry="3.3" fill="#1a0d05"/><circle cx="2.5" cy="-2.3" r="1.8" fill="#fff"/><circle cx="-0.4" cy="2.1" r="0.9" fill="#fff" opacity="0.92"/><path d="M-5.3 -2.7 Q0.5 -8 5.3 -2.5" fill="none" stroke="#2e1608" stroke-width="2.3" stroke-linecap="round"/></g><path d="M10.2 -30.8 Q16.5 -34.8 22.2 -30.5" fill="none" stroke="#42210d" stroke-width="3" stroke-linecap="round"/><g transform="translate(-8.5,-16)"><ellipse cx="0" cy="0" rx="5.2" ry="6.2" fill="#f7c49f" stroke="#7a4c30" stroke-width="1.7"/><path d="M-1.5 -2.2 Q1.5 -0.5 -1 2.2" fill="none" stroke="#bf815c" stroke-width="1.4" stroke-linecap="round"/></g><g class="pp-boy-hair"><path d="M-17 -19 C-24.5 -25 -24.5 -39 -15.5 -46 C-8 -52 6 -54 18.5 -47.5 C28 -43 33 -35 28.5 -29 C24 -32 20 -33 16 -32 C20 -36 16 -40 10 -38 C12 -33 6 -30 0 -32 C-2 -26 -5 -22 -9 -22 C-10 -27 -13 -28 -15 -24 C-16 -21 -16 -19 -17 -19 Z" fill="url(#ppHairMain)" stroke="#2e1608" stroke-width="2" stroke-linejoin="round"/><path d="M-11 -45.5 Q-4 -57 8.5 -50.5 Q3 -47 1 -44 Z" fill="url(#ppHairMain)" stroke="#2e1608" stroke-width="1.9" stroke-linejoin="round"/><path d="M4 -49.5 Q15.5 -57 24.5 -47.5 Q18.5 -45 14 -44 Z" fill="url(#ppHairMain)" stroke="#2e1608" stroke-width="1.9" stroke-linejoin="round"/><path d="M-12 -39.5 Q-2 -46.5 11 -43.5" fill="none" stroke="url(#ppHairHi)" stroke-width="3.2" stroke-linecap="round"/><path d="M-4 -33 Q6 -38 16.5 -35" fill="none" stroke="#a66436" stroke-width="2.4" stroke-linecap="round" opacity="0.88"/><path d="M-16 -29 Q-13 -36 -5 -39" fill="none" stroke="#a66436" stroke-width="2.2" stroke-linecap="round" opacity="0.78"/></g></g></g><g transform="translate(-1,-40)"><g class="pp-armf-up"><path d="M-7 -2 C-7.6 7 -6.8 15 -6 23 C-3 26 3 26 6 23 C6.8 15 7.6 7 7 -2 C4 -7 -4 -7 -7 -2 Z" fill="url(#ppHoodieMain)" stroke="#1b3552" stroke-width="1.9"/><g transform="translate(0,21)"><g class="pp-armf-el"><path d="M-5.8 -1 C-6.2 6 -5.6 13 -5 17 L5 17 C5.6 13 6.2 6 5.8 -1 C3 -5 -3 -5 -5.8 -1 Z" fill="url(#ppHoodieMain)" stroke="#1b3552" stroke-width="1.9"/><circle cx="0" cy="0" r="4.9" fill="#346293"/><rect x="-5.6" y="13.5" width="11.2" height="4.6" rx="2.2" fill="#244970" stroke="#1b3552" stroke-width="1.6"/><ellipse cx="1.2" cy="22" rx="5.4" ry="4.9" fill="url(#ppSkinHand)" stroke="#7a4c30" stroke-width="1.7"/><ellipse cx="4.6" cy="20" rx="2.5" ry="1.8" fill="url(#ppSkinHand)" stroke="#7a4c30" stroke-width="1.4"/></g></g></g></g></g></g></svg>`;
function getPeleLoaderSvg(size = 'md') {
return `<span class="pele-loader pele-loader-${size}" aria-hidden="true">${PELE_LOADER_SVG}</span>`;
}
function renderPeleLoaderCard(title = 'در حال بارگذاری...', sub = 'فقط یک لحظه صبر کنید') {
return `<div class="card pele-loader-card-box">${getPeleLoaderSvg('lg')}<h3 style="font-size:1rem; font-weight:900;">${escapeHtml(title)}</h3>${sub ? `<p class="section-sub">${escapeHtml(sub)}</p>` : ''}</div>`;
}
const AppLoader = {
setSplashMsg(text) {
const el = document.getElementById('appSplashMsg');
if (el && text) el.textContent = text;
},
hideSplash(immediate = false) {
if (window.__peleSplashSlowT) { clearTimeout(window.__peleSplashSlowT); window.__peleSplashSlowT = null; }
if (window.__peleSplashFailT) { clearTimeout(window.__peleSplashFailT); window.__peleSplashFailT = null; }
const el = document.getElementById('appSplashLoader');
if (!el || el.classList.contains('is-hidden') || el.dataset.hiding === '1') return;
el.dataset.hiding = '1';
const elapsed = Date.now() - (window.__peleBootAt || 0);
const waitMs = immediate ? 0 : Math.max(0, 850 - elapsed);
setTimeout(() => {
el.classList.add('is-hidden');
setTimeout(() => { if (el.classList.contains('is-hidden')) el.style.display = 'none'; }, 400);
}, waitMs);
},
show(text = 'در حال بارگذاری...') {
const el = document.getElementById('appOverlayLoader');
const msg = document.getElementById('appOverlayLoaderMsg');
if (msg && text) msg.textContent = text;
if (el) el.classList.remove('hidden');
},
hide() {
const el = document.getElementById('appOverlayLoader');
if (el) el.classList.add('hidden');
}
};
function setBtnLoading(btn, isLoading, text = 'لطفاً صبر کنید...') {
if (!btn) return;
if (isLoading) {
if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
btn.disabled = true;
btn.classList.add('btn-loading');
btn.innerHTML = `${getPeleLoaderSvg('btn')}<span>${escapeHtml(text)}</span>`;
} else {
if (btn.dataset.origHtml !== undefined) {
btn.innerHTML = btn.dataset.origHtml;
delete btn.dataset.origHtml;
}
btn.disabled = false;
btn.classList.remove('btn-loading');
}
}
async function runWithBtnLoader(btn, text, fn) {
if (btn && btn.classList.contains('btn-loading')) return;
setBtnLoading(btn, true, text);
try {
await new Promise(r => requestAnimationFrame(() => setTimeout(r, 45)));
return await fn();
} finally {
if (btn && document.body.contains(btn)) setBtnLoading(btn, false);
}
}
async function fetchWithTimeout(url, options = {}, timeoutMs = 9000) {
const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
try {
return await fetch(url, ctrl ? { ...options, signal: ctrl.signal } : options);
} finally {
if (timer) clearTimeout(timer);
}
}
function stableJsonStringify(val) {
const canonical = (x) => {
if (x === null || typeof x !== 'object') return x;
if (Array.isArray(x)) return x.map(canonical);
const out = {};
Object.keys(x).sort().forEach(k => {
if (x[k] !== undefined) out[k] = canonical(x[k]);
});
return out;
};
try { return JSON.stringify(canonical(val)); } catch (e) { return String(Date.now()); }
}
function computeDbFingerprint(dbObj) {
try {
return `${(dbObj?.teachers || []).length}:${(dbObj?.students || []).length}:${Date.now()}`;
} catch (e) {
return String(Date.now());
}
}
function isSafeToRerenderBackground() {
if (!currentSession) return false;
if (typeof onboardingActive !== 'undefined' && onboardingActive) return false;
if (activeStage && ['main_exam_run', 'practice', 'sim_run', 'mistakes_drill'].includes(activeStage.mode) && !activeStage.finished) {
return false;
}
const ae = document.activeElement;
if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT')) return false;
const pm = document.getElementById('profileModal');
const am = document.getElementById('actionModal');
if ((pm && !pm.classList.contains('hidden')) || (am && !am.classList.contains('hidden'))) return false;
return true;
}
const CloudSync = {
status: 'offline',
realtimeConnected: false,
lastSyncAt: null,
lastPullTs: 0,
lastRealtimeEventTs: 0,
localSaveTimer: null,
lastDbFingerprint: '',
networkListenersBound: false,
pushTimer: null,
retryTimer: null,
reconnectTimer: null,
safetyPollTimer: null,
retryCount: 0,
reconnectAttempt: 0,
maxRetries: 5,
dirtyPushMode: null,
inFlightPull: null,
inFlightPush: null,
pendingExamSubmission: null,
pendingNewAppeal: null,
eventSource: null,
activeSubScopeKey: '',
pbIdMap: { classes: {}, students: {}, exam_submissions: {}, appeals: {} },
pbFingerprints: { classes: {}, students: {}, exam_submissions: {}, appeals: {} },
pbKnownClassStudents: {},
pbKnownClasses: new Set(),
pbKnownAppeals: new Set(),
serverStudentCounts: {},
autoSeedAttempted: false,
getUrl() {
const saved = (localStorage.getItem(CLOUD_URL_KEY) || '').trim();
const raw = saved || DEFAULT_CLOUD_API_URL.trim();
return raw.replace(/\/+$/, '');
},
setUrl(url) {
const clean = String(url || '').trim().replace(/\/+$/, '');
if (clean) localStorage.setItem(CLOUD_URL_KEY, clean);
else localStorage.removeItem(CLOUD_URL_KEY);
this.pbIdMap = { classes: {}, students: {}, exam_submissions: {}, appeals: {} };
this.pbFingerprints = { classes: {}, students: {}, exam_submissions: {}, appeals: {} };
this.pbKnownClassStudents = {};
this.pbKnownClasses = new Set();
this.serverStudentCounts = {};
this.autoSeedAttempted = false;
this.stopRealtime();
this.updatePill(this.isConfigured() ? 'online' : 'offline');
if (this.isConfigured() && currentSession) this.startRealtime();
},
isConfigured() {
if (typeof isGuestMode === 'function' && isGuestMode()) return false;
const u = this.getUrl();
return /^https?:\/\/.+/i.test(u) && !/script\.google\.com/i.test(u);
},
scheduleLocalSave(delayMs = 800) {
clearTimeout(this.localSaveTimer);
this.localSaveTimer = setTimeout(() => {
this.localSaveTimer = null;
try { localStorage.setItem(DB_KEY, JSON.stringify(DB)); } catch (e) {}
}, delayMs);
},
warmup() {
if (!this.isConfigured()) return;
fetchWithTimeout(`${this.getUrl()}/api/health`, { method: 'GET', cache: 'no-store' }, 5000).catch(() => {});
},
bindNetworkListeners() {
if (this.networkListenersBound) return;
this.networkListenersBound = true;
window.addEventListener('online', () => {
if (!this.isConfigured() || !currentSession) return;
this.updatePill('online', true);
this.ensureRealtime();
if (this.dirtyPushMode || this.pushTimer) {
const m = this.dirtyPushMode || 'auto';
clearTimeout(this.pushTimer); this.pushTimer = null;
this.retryCount = 0;
this.pushNow(m);
} else {
this.pull(true, true);
}
});
window.addEventListener('offline', () => {
this.realtimeConnected = false;
this.updatePill('offline', true);
});
document.addEventListener('visibilitychange', () => {
if (document.hidden || !currentSession || !this.isConfigured()) return;
this.ensureRealtime();
if (this.dirtyPushMode || this.pushTimer) {
const m = this.dirtyPushMode || 'auto';
clearTimeout(this.pushTimer); this.pushTimer = null;
this.retryCount = 0;
this.pushNow(m);
} else if (Date.now() - Math.max(this.lastPullTs, this.lastRealtimeEventTs) > 20000) {
this.pull(true, false);
}
});
},
updatePill(state, forceText = false) {
if (state === 'syncing' && !forceText && this.realtimeConnected) {
this.status = state;
return;
}
this.status = state;
const pill = document.getElementById('cloudSyncPill');
if (!pill) return;
const isAdminViewer = currentSession?.role === 'teacher' && !!(typeof getCurrentTeacher === 'function' && getCurrentTeacher()?.isAdmin);
if (!this.isConfigured() || !isAdminViewer) {
pill.classList.add('hidden');
return;
}
let nextCls = state;
let nextTxt = '☁️ آفلاین';
if (state === 'syncing') nextTxt = '🔄 همگام‌سازی...';
else if (state === 'online') nextTxt = this.realtimeConnected ? '⚡ زنده' : '🟢 آنلاین';
else if (state === 'error') nextTxt = '🔁 تلاش مجدد...';
pill.classList.remove('hidden', 'online', 'syncing', 'offline', 'error');
pill.classList.add(nextCls);
if (pill.textContent !== nextTxt) pill.textContent = nextTxt;
},
pbQuote(val) {
return '"' + String(val || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
},
async pbFetch(path, options = {}, timeoutMs = 10000) {
const base = this.getUrl();
if (!base) throw new Error('آدرس سرور تنظیم نشده است.');
const headers = { ...(options.headers || {}) };
if (options.body && !headers['Content-Type']) {
headers['Content-Type'] = 'application/json';
}
const res = await fetchWithTimeout(base + path, { ...options, headers }, timeoutMs);
const text = await res.text();
let json = null;
try { json = text ? JSON.parse(text) : null; } catch (e) {}
if (!res.ok) {
const err = new Error((json && json.message) || `HTTP ${res.status}`);
err.status = res.status;
err.data = json;
throw err;
}
return json;
},
async pbListAll(collection, filter = '', perPage = 500) {
const items = [];
let page = 1;
while (page <= 40) {
const qs = new URLSearchParams({ page: String(page), perPage: String(perPage), skipTotal: '1' });
if (filter) qs.set('filter', filter);
const data = await this.pbFetch(`/api/collections/${collection}/records?${qs.toString()}`, {}, 12000);
const batch = (data && Array.isArray(data.items)) ? data.items : [];
items.push(...batch);
if (batch.length < perPage) break;
page++;
}
return items;
},
async pbFindByAppId(collection, appId) {
const qs = new URLSearchParams({ page: '1', perPage: '1', skipTotal: '1', filter: `app_id=${this.pbQuote(appId)}` });
const data = await this.pbFetch(`/api/collections/${collection}/records?${qs.toString()}`, {}, 9000);
const rec = data && data.items && data.items[0];
if (rec && rec.id) {
this.pbIdMap[collection][appId] = rec.id;
return rec;
}
return null;
},
async pbUpsert(collection, appId, payload, attempt = 0) {
const retryOrThrow = async (err) => {
const isTransient = !err.status || err.status === 429 || err.status >= 500 || /locked|busy|timeout/i.test(String(err.message || ''));
if (isTransient && attempt < 2) {
await new Promise(r => setTimeout(r, attempt === 0 ? 280 : 700));
return this.pbUpsert(collection, appId, payload, attempt + 1);
}
throw err;
};
const knownId = this.pbIdMap[collection][appId];
if (knownId) {
try {
const updated = await this.pbFetch(`/api/collections/${collection}/records/${knownId}`, {
method: 'PATCH',
body: JSON.stringify(payload)
}, 12000);
if (updated && updated.id) this.pbIdMap[collection][appId] = updated.id;
return updated;
} catch (err) {
if (err.status === 404) {
delete this.pbIdMap[collection][appId];
} else {
return retryOrThrow(err);
}
}
}
try {
const created = await this.pbFetch(`/api/collections/${collection}/records`, {
method: 'POST',
body: JSON.stringify(payload)
}, 12000);
if (created && created.id) this.pbIdMap[collection][appId] = created.id;
return created;
} catch (err) {
if (err.status === 400) {
const existing = await this.pbFindByAppId(collection, appId);
if (existing && existing.id) {
const patched = await this.pbFetch(`/api/collections/${collection}/records/${existing.id}`, {
method: 'PATCH',
body: JSON.stringify(payload)
}, 12000);
return patched;
}
}
return retryOrThrow(err);
}
},
async pbDelete(collection, appId) {
let pbId = this.pbIdMap[collection][appId];
if (!pbId) {
const ex = await this.pbFindByAppId(collection, appId);
pbId = ex && ex.id;
}
if (!pbId) return;
try {
await this.pbFetch(`/api/collections/${collection}/records/${pbId}`, { method: 'DELETE' }, 9000);
} catch (err) {
if (err.status !== 404) throw err;
}
delete this.pbIdMap[collection][appId];
delete this.pbFingerprints[collection][appId];
},
async pbListPage(collection, filter = '', perPage = 250, sort = '-updated_at') {
const qs = new URLSearchParams({ page: '1', perPage: String(perPage), skipTotal: '1' });
if (filter) qs.set('filter', filter);
if (sort) qs.set('sort', sort);
const data = await this.pbFetch(`/api/collections/${collection}/records?${qs.toString()}`, {}, 12000);
return (data && Array.isArray(data.items)) ? data.items : [];
},
async pushAppealRecord(classId, apObj, explicitKind = null) {
if (!this.isConfigured() || !apObj || !apObj.id) return false;
try {
const payload = this.appealToPbPayload(classId || apObj.classId || 't_akbari', apObj, explicitKind);
await this.pbUpsert('appeals', payload.app_id, payload);
this.pbFingerprints.appeals[payload.app_id] = this.fpOf(payload.data);
return true;
} catch (err) {
return false;
}
},
async runPool(items, worker, concurrency = 6) {
const queue = items.slice();
const runners = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
while (queue.length) {
const item = queue.shift();
await worker(item);
}
});
await Promise.all(runners);
},
serializeClassData(t) {
const cleanRooms = (t.examRooms || []).map(r => {
const copy = { ...r };
delete copy.submissions;
return copy;
});
const clone = { ...t, examRooms: cleanRooms };
delete clone.appeals;
delete clone.questionAppeals;
return clone;
},
classToPbPayload(t) {
const uname = getUserUsername(t);
const upass = getUserPassword(t);
const enriched = { ...t, username: uname, password: upass, code: uname };
const dataObj = this.serializeClassData(enriched);
return {
app_id: String(t.id),
code: normalizeUsername(uname),
name: String(t.name || ''),
school: String(t.school || ''),
grade: String(t.grade || 'ششم'),
class_name: String(t.className || ''),
is_admin: !!t.isAdmin,
data: dataObj,
updated_at: Date.now()
};
},
studentToPbPayload(st) {
const uname = getUserUsername(st);
const upass = getUserPassword(st);
const enriched = { ...st, username: uname, password: upass, code: uname };
return {
app_id: String(st.id),
class_id: String(st.classId || ''),
code: normalizeUsername(uname),
name: String(st.name || ''),
xp: Number(st.xp || 0),
coins: Number(st.coins || 0),
streak: Number(st.streak || 0),
data: enriched,
updated_at: Date.now()
};
},
submissionToPbPayload(classId, roomId, studentId, subData) {
return {
app_id: `${roomId}__${studentId}`,
class_id: String(classId),
room_id: String(roomId),
student_id: String(studentId),
data: subData,
updated_at: Date.now()
};
},
appealToPbPayload(classId, ap, kind) {
const finalKind = kind || ap.appealKind || (ap.questionSnapshot || String(ap.topic || '').startsWith('[سوال]') ? 'question' : 'grade');
const cid = String(classId || ap.classId || 'system');
const sid = String(ap.studentId || ap.senderId || ap.actorId || cid || 'system');
return {
app_id: String(ap.id),
class_id: cid,
student_id: sid,
kind: finalKind,
status: String(ap.status || ap.severity || 'pending'),
data: { ...ap, appealKind: finalKind },
updated_at: Number(ap.ts || Date.now())
};
},
stableStringify(val) {
return stableJsonStringify(val);
},
fpOf(obj) {
return stableJsonStringify(obj);
},
snapshotLocalFingerprints() {
if (!this.pbKnownClasses) this.pbKnownClasses = new Set();
if (!this.pbKnownClassStudents) this.pbKnownClassStudents = {};
},
mergeClassRecord(rec) {
if (!rec || !rec.app_id) return false;
this.pbIdMap.classes[rec.app_id] = rec.id;
const incoming = (rec.data && typeof rec.data === 'object') ? { ...rec.data } : {};
incoming.id = rec.app_id;
if (!incoming.username) incoming.username = rec.code || incoming.code || '';
if (!incoming.password) incoming.password = incoming.code || rec.code || '';
if (rec.code && !incoming.code) incoming.code = rec.code;
if (rec.name) incoming.name = rec.name;
if (rec.school) incoming.school = rec.school;
if (rec.grade) incoming.grade = rec.grade;
if (rec.class_name) incoming.className = rec.class_name;
incoming.isAdmin = !!rec.is_admin || incoming.id === 't_akbari';
const fp = this.fpOf(this.serializeClassData(incoming));
const idx = DB.teachers.findIndex(t => t.id === incoming.id);
if (idx !== -1) {
const prev = DB.teachers[idx];
const prevFp = this.fpOf(this.serializeClassData(prev));
if (prevFp === fp) {
this.pbFingerprints.classes[incoming.id] = fp;
return false;
}
const prevSubsByRoom = {};
(prev.examRooms || []).forEach(r => { prevSubsByRoom[r.id] = r.submissions || {}; });
incoming.examRooms = (incoming.examRooms || []).map(r => ({
...r,
submissions: prevSubsByRoom[r.id] || r.submissions || {}
}));
incoming.appeals = prev.appeals || [];
incoming.questionAppeals = prev.questionAppeals || [];
DB.teachers[idx] = incoming;
} else {
incoming.examRooms = (incoming.examRooms || []).map(r => ({ ...r, submissions: r.submissions || {} }));
incoming.appeals = [];
incoming.questionAppeals = [];
DB.teachers.push(incoming);
}
this.pbKnownClasses.add(incoming.id);
this.pbFingerprints.classes[incoming.id] = fp;
return true;
},
mergeStudentRecord(rec, respectOwnDirty = true) {
if (!rec || !rec.app_id) return false;
this.pbIdMap.students[rec.app_id] = rec.id;
if (respectOwnDirty && currentSession?.role === 'student' && currentSession.id === rec.app_id && (this.dirtyPushMode || this.pushTimer || this.inFlightPush)) {
return false;
}
const incoming = (rec.data && typeof rec.data === 'object') ? { ...rec.data } : {};
incoming.id = rec.app_id;
incoming.classId = rec.class_id || incoming.classId;
if (!incoming.username) incoming.username = rec.code || incoming.code || '';
if (!incoming.password) incoming.password = incoming.code || rec.code || '';
if (rec.code && !incoming.code) incoming.code = rec.code;
if (rec.name) incoming.name = rec.name;
const fp = this.fpOf(incoming);
const idx = DB.students.findIndex(s => s.id === incoming.id);
if (idx !== -1) {
if (this.fpOf(DB.students[idx]) === fp) {
this.pbFingerprints.students[incoming.id] = fp;
return false;
}
DB.students[idx] = incoming;
} else {
DB.students.push(incoming);
}
if (!this.pbKnownClassStudents[incoming.classId]) this.pbKnownClassStudents[incoming.classId] = new Set();
this.pbKnownClassStudents[incoming.classId].add(incoming.id);
this.pbFingerprints.students[incoming.id] = fp;
return true;
},
mergeSubmissionRecord(rec) {
if (!rec || !rec.app_id || !rec.class_id || !rec.room_id || !rec.student_id) return false;
this.pbIdMap.exam_submissions[rec.app_id] = rec.id;
const teacher = DB.teachers.find(t => t.id === rec.class_id);
if (!teacher) return false;
const room = (teacher.examRooms || []).find(r => r.id === rec.room_id);
if (!room) return false;
if (!room.submissions || typeof room.submissions !== 'object') room.submissions = {};
const subData = rec.data || {};
const fp = this.fpOf(subData);
if (this.fpOf(room.submissions[rec.student_id]) === fp) {
this.pbFingerprints.exam_submissions[rec.app_id] = fp;
return false;
}
room.submissions[rec.student_id] = subData;
this.pbFingerprints.exam_submissions[rec.app_id] = fp;
return true;
},
mergeAppealRecord(rec) {
if (!rec || !rec.app_id) return false;
this.pbIdMap.appeals[rec.app_id] = rec.id;
if (rec.data && (rec.data.deletedByStudent || rec.status === 'deleted')) {
this.pbKnownAppeals.delete(rec.app_id);
return typeof removeAppealLocallyById === 'function' ? removeAppealLocallyById(rec.app_id) : false;
}
const kind = rec.kind || rec.data?.appealKind || (rec.data?.questionSnapshot ? 'question' : 'grade');
if (kind === 'grade' || kind === 'question') this.pbKnownAppeals.add(rec.app_id);
if (kind === 'audit_log') {
if (!Array.isArray(DB.auditLogs)) DB.auditLogs = [];
const logObj = { ...(rec.data || {}), id: rec.app_id, ts: Number(rec.data?.ts || rec.updated_at || Date.now()) };
const idx = DB.auditLogs.findIndex(l => l.id === logObj.id);
if (idx === -1) {
DB.auditLogs.push(logObj);
DB.auditLogs.sort((a, b) => (b.ts || 0) - (a.ts || 0));
if (DB.auditLogs.length > 350) DB.auditLogs.length = 350;
this.pbFingerprints.appeals[rec.app_id] = this.fpOf(logObj);
return true;
}
return false;
}
if (kind === 'support') {
if (!Array.isArray(DB.supportTickets)) DB.supportTickets = [];
const tk = {
...(rec.data || {}),
id: rec.app_id,
classId: rec.class_id || rec.data?.classId || '',
status: rec.status || rec.data?.status || 'pending',
appealKind: 'support'
};
const fp = this.fpOf(tk);
const idx = DB.supportTickets.findIndex(x => x.id === tk.id);
let changed = false;
if (idx !== -1) {
if (this.fpOf(DB.supportTickets[idx]) !== fp) {
DB.supportTickets[idx] = tk;
changed = true;
}
} else {
DB.supportTickets.unshift(tk);
changed = true;
}
this.pbFingerprints.appeals[rec.app_id] = fp;
return changed;
}
if (kind === 'question') {
const ap = {
...(rec.data || {}),
id: rec.app_id,
classId: rec.class_id || rec.data?.classId || '',
status: rec.status || rec.data?.status || 'pending',
appealKind: 'question'
};
const fp = this.fpOf(ap);
if (!Array.isArray(DB.adminQuestionAppeals)) DB.adminQuestionAppeals = [];
let changed = false;
const ai = DB.adminQuestionAppeals.findIndex(a => a.id === ap.id);
if (ai !== -1) {
if (this.fpOf(DB.adminQuestionAppeals[ai]) !== fp) { DB.adminQuestionAppeals[ai] = ap; changed = true; }
} else {
DB.adminQuestionAppeals.unshift(ap);
changed = true;
}
const teacher = DB.teachers.find(t => t.id === ap.classId);
if (teacher) {
if (!Array.isArray(teacher.questionAppeals)) teacher.questionAppeals = [];
const ti = teacher.questionAppeals.findIndex(a => a.id === ap.id);
if (ti !== -1) {
if (this.fpOf(teacher.questionAppeals[ti]) !== fp) { teacher.questionAppeals[ti] = ap; changed = true; }
} else {
teacher.questionAppeals.unshift(ap);
changed = true;
}
}
if (ap.studentId) {
const st = DB.students.find(s => s.id === ap.studentId);
if (st) {
if (!Array.isArray(st.questionAppeals)) st.questionAppeals = [];
const si = st.questionAppeals.findIndex(a => a.id === ap.id);
if (si !== -1) st.questionAppeals[si] = ap;
else st.questionAppeals.unshift(ap);
}
}
this.pbFingerprints.appeals[rec.app_id] = fp;
return changed;
}
if (!rec.class_id) return false;
const teacher = DB.teachers.find(t => t.id === rec.class_id);
if (!teacher) return false;
const ap = { ...(rec.data || {}), id: rec.app_id, status: rec.status || rec.data?.status || 'pending', appealKind: 'grade' };
const fp = this.fpOf(ap);
const targetArr = (teacher.appeals = teacher.appeals || []);
const idx = targetArr.findIndex(a => a.id === ap.id);
let changed = false;
if (idx !== -1) {
if (this.fpOf(targetArr[idx]) !== fp) {
targetArr[idx] = ap;
changed = true;
}
} else {
targetArr.unshift(ap);
changed = true;
}
this.pbFingerprints.appeals[rec.app_id] = fp;
return changed;
},
async isUsernameTakenRemote(rawUser, excludeRole = null, excludeId = null) {
if (!this.isConfigured()) return false;
const clean = toEnDigits(String(rawUser || '')).trim();
const norm = normalizeUsername(clean);
if (!norm) return false;
const flt = norm === clean
? `code=${this.pbQuote(norm)}`
: `(code=${this.pbQuote(norm)} || code=${this.pbQuote(clean)})`;
try {
const [stuRes, clsRes] = await Promise.all([
this.pbFetch(`/api/collections/students/records?${new URLSearchParams({ page: '1', perPage: '5', skipTotal: '1', filter: flt }).toString()}`, {}, 6000),
this.pbFetch(`/api/collections/classes/records?${new URLSearchParams({ page: '1', perPage: '5', skipTotal: '1', filter: flt }).toString()}`, {}, 6000)
]);
const stuHit = (stuRes?.items || []).some(r => !(excludeRole === 'student' && r.app_id === excludeId));
if (stuHit) return true;
const clsHit = (clsRes?.items || []).some(r => !(excludeRole === 'teacher' && r.app_id === excludeId));
return clsHit;
} catch (err) {
return false;
}
},
async findStudentByCredentials(rawUser, rawPass) {
if (!this.isConfigured()) return { status: 'offline', user: null };
const cleanUser = toEnDigits(String(rawUser || '')).trim();
const normUser = normalizeUsername(cleanUser);
const cleanPass = toEnDigits(String(rawPass || '')).trim();
const flt = normUser === cleanUser
? `code=${this.pbQuote(normUser)}`
: `(code=${this.pbQuote(normUser)} || code=${this.pbQuote(cleanUser)})`;
try {
const qs = new URLSearchParams({ page: '1', perPage: '5', skipTotal: '1', filter: flt });
const data = await this.pbFetch(`/api/collections/students/records?${qs.toString()}`, {}, 8000);
const items = (data && data.items) || [];
const rec = items.find(r => normalizeUsername(r.data?.username || r.code) === normUser) || items[0];
if (!rec) return { status: 'not_found', user: null };
const storedPass = toEnDigits(String(rec.data?.password || rec.data?.code || rec.code || '')).trim();
if (storedPass !== cleanPass) return { status: 'wrong_password', user: null };
this.mergeStudentRecord(rec, false);
await this.pullScopeForClass(rec.class_id, rec.app_id, false);
return { status: 'ok', user: DB.students.find(s => s.id === rec.app_id) || null };
} catch (err) {
return { status: 'error', user: null };
}
},
async findTeacherByCredentials(rawUser, rawPass) {
if (!this.isConfigured()) return { status: 'offline', user: null };
const cleanUser = toEnDigits(String(rawUser || '')).trim();
const normUser = normalizeUsername(cleanUser);
const cleanPass = toEnDigits(String(rawPass || '')).trim();
const flt = normUser === cleanUser
? `code=${this.pbQuote(normUser)}`
: `(code=${this.pbQuote(normUser)} || code=${this.pbQuote(cleanUser)})`;
try {
const qs = new URLSearchParams({ page: '1', perPage: '5', skipTotal: '1', filter: flt });
const data = await this.pbFetch(`/api/collections/classes/records?${qs.toString()}`, {}, 8000);
const items = (data && data.items) || [];
const rec = items.find(r => normalizeUsername(r.data?.username || r.code) === normUser) || items[0];
if (!rec) return { status: 'not_found', user: null };
const storedPass = toEnDigits(String(rec.data?.password || rec.data?.code || rec.code || '')).trim();
if (storedPass !== cleanPass) return { status: 'wrong_password', user: null };
this.mergeClassRecord(rec);
await this.pullScopeForClass(rec.app_id, null, !!rec.is_admin || rec.app_id === 't_akbari');
return { status: 'ok', user: DB.teachers.find(t => t.id === rec.app_id) || null };
} catch (err) {
return { status: 'error', user: null };
}
},
async pullScopeForClass(classId, studentId = null, isAdmin = false) {
const classFilter = isAdmin
? ''
: (classId === 't_akbari'
? `app_id=${this.pbQuote(classId)}`
: `(app_id=${this.pbQuote(classId)} || app_id="t_akbari")`);
const stuFilter = isAdmin && teacherTab === 'admin_classes' ? '' : `class_id=${this.pbQuote(classId)}`;
const subFilter = studentId
? `class_id=${this.pbQuote(classId)} && student_id=${this.pbQuote(studentId)}`
: `class_id=${this.pbQuote(classId)}`;
const apFilter = isAdmin
? `kind!="audit_log"`
: (studentId
? `class_id=${this.pbQuote(classId)} && student_id=${this.pbQuote(studentId)} && kind!="audit_log"`
: `((class_id=${this.pbQuote(classId)} && kind="grade") || (kind="support" && student_id=${this.pbQuote(classId)}))`);
const [clsList, stuList, subList, apList] = await Promise.all([
this.pbListAll('classes', classFilter),
this.pbListAll('students', stuFilter),
this.pbListAll('exam_submissions', subFilter),
this.pbListAll('appeals', apFilter)
]);
const classStuCountOnServer = stuList.filter(r => r.class_id === classId).length;
this.serverStudentCounts[classId] = classStuCountOnServer;
const hasClassOnServer = clsList.some(r => r.app_id === classId);
if (clsList.length === 0 || !hasClassOnServer) {
let partialChanged = false;
clsList.forEach(r => { if (this.mergeClassRecord(r)) partialChanged = true; });
stuList.forEach(r => { if (this.mergeStudentRecord(r, true)) partialChanged = true; });
subList.forEach(r => { if (this.mergeSubmissionRecord(r)) partialChanged = true; });
apList.forEach(r => { if (this.mergeAppealRecord(r)) partialChanged = true; });
if (partialChanged) {
DB = DataService.normalize(DB);
this.scheduleLocalSave(150);
}
return { empty: true, changed: partialChanged, serverStudentCount: classStuCountOnServer };
}
let changed = false;
const prevKnownClasses = new Set(this.pbKnownClasses);
const seenClassIds = new Set();
clsList.forEach(r => {
seenClassIds.add(r.app_id);
if (this.mergeClassRecord(r)) changed = true;
});
if (isAdmin && prevKnownClasses.size > 0 && seenClassIds.size > 0) {
const prevLen = DB.teachers.length;
DB.teachers = DB.teachers.filter(t => !prevKnownClasses.has(t.id) || seenClassIds.has(t.id));
if (DB.teachers.length !== prevLen) changed = true;
}
seenClassIds.forEach(cid => this.pbKnownClasses.add(cid));
const seenStuByClass = {};
stuList.forEach(r => {
if (!seenStuByClass[r.class_id]) seenStuByClass[r.class_id] = new Set();
seenStuByClass[r.class_id].add(r.app_id);
if (this.mergeStudentRecord(r, true)) changed = true;
});
const prevKnownStus = this.pbKnownClassStudents[classId] || new Set();
if (prevKnownStus.size > 0 && seenStuByClass[classId] && seenStuByClass[classId].size > 0) {
const prevLen = DB.students.length;
DB.students = DB.students.filter(s => s.classId !== classId || !prevKnownStus.has(s.id) || seenStuByClass[classId].has(s.id));
if (DB.students.length !== prevLen) changed = true;
}
if (seenStuByClass[classId]) {
this.pbKnownClassStudents[classId] = new Set(seenStuByClass[classId]);
}
subList.forEach(r => { if (this.mergeSubmissionRecord(r)) changed = true; });
const seenAppeals = new Set();
apList.forEach(r => {
if (r && r.app_id) seenAppeals.add(r.app_id);
if (this.mergeAppealRecord(r)) changed = true;
});
if (this.pbKnownAppeals && this.pbKnownAppeals.size > 0) {
Array.from(this.pbKnownAppeals).forEach(apId => {
if (!seenAppeals.has(apId)) {
const targetT = DB.teachers.find(t => t.id === classId);
const inScope = (targetT && ((targetT.appeals || []).some(a => a.id === apId) || (targetT.questionAppeals || []).some(a => a.id === apId)))
|| (isAdmin && (DB.adminQuestionAppeals || []).some(a => a.id === apId));
if (inScope && typeof removeAppealLocallyById === 'function' && removeAppealLocallyById(apId)) {
changed = true;
this.pbKnownAppeals.delete(apId);
}
}
});
}
if (changed) {
DB = DataService.normalize(DB);
this.scheduleLocalSave(150);
}
return { empty: false, changed, serverStudentCount: classStuCountOnServer };
},
scheduleRetry(mode = 'auto') {
if (!this.isConfigured()) return;
this.dirtyPushMode = (this.dirtyPushMode === 'full' || mode === 'full') ? 'full' : mode;
if (this.retryCount >= this.maxRetries) return;
const delays = [2000, 4000, 8000, 15000, 25000];
const waitMs = delays[Math.min(this.retryCount, delays.length - 1)];
this.retryCount++;
clearTimeout(this.retryTimer);
this.retryTimer = setTimeout(() => {
this.retryTimer = null;
if (this.dirtyPushMode && navigator.onLine !== false) {
this.pushNow(this.dirtyPushMode);
}
}, waitMs);
},
async ping(customUrl = null) {
const url = String(customUrl || this.getUrl()).trim().replace(/\/+$/, '');
if (!url) return { ok: false, error: 'آدرس سرور وارد نشده است.' };
try {
const hRes = await fetchWithTimeout(`${url}/api/health`, {}, 7000);
if (!hRes.ok) return { ok: false, error: `سرور پاسخ نامعتبر داد (کد ${hRes.status}).` };
const cRes = await fetchWithTimeout(`${url}/api/collections/classes/records?perPage=1&skipTotal=1&fields=id`, {}, 7000);
if (cRes.status === 404) {
return { ok: false, error: 'سرور PocketBase وصل است اما فایل pb_schema_merged.json هنوز ایمپورت نشده است! ابتدا در Settings ← Import collections ایمپورت کنید.' };
}
if (!cRes.ok) {
return { ok: false, error: 'دسترسی API جدول classes باز نیست. لطفاً فایل pb_schema_merged.json را ایمپورت کنید.' };
}
return { ok: true };
} catch (err) {
return { ok: false, error: 'اتصال به سرور PocketBase برقرار نشد. روشن بودن برنامه در لیارا و اینترنت را بررسی کنید.' };
}
},
async pull(silent = false, force = false) {
if (!this.isConfigured()) return false;
if (this.inFlightPull) return this.inFlightPull;
if (!force && Date.now() - this.lastPullTs < 2000) return true;
this.inFlightPull = (async () => {
if (this.dirtyPushMode || this.pushTimer) {
const pMode = this.dirtyPushMode || 'auto';
clearTimeout(this.pushTimer); this.pushTimer = null;
const pushedOk = await this.pushNow(pMode);
if (!pushedOk) return false;
} else if (this.inFlightPush) {
await this.inFlightPush;
}
this.updatePill('syncing', !silent);
try {
let classId = null;
let studentId = null;
let isAdmin = false;
if (currentSession?.role === 'student') {
const st = getCurrentStudent();
studentId = currentSession.id;
classId = st ? st.classId : null;
if (!classId) {
const rec = await this.pbFindByAppId('students', studentId);
if (rec) { this.mergeStudentRecord(rec, false); classId = rec.class_id; }
}
} else if (currentSession?.role === 'teacher') {
const t = getCurrentTeacher();
classId = currentSession.id;
isAdmin = !!(t && t.isAdmin) || classId === 't_akbari';
}
let res = { empty: false, changed: false, serverStudentCount: null };
if (classId) {
res = await this.pullScopeForClass(classId, studentId, isAdmin);
} else {
const clsCheck = await this.pbListAll('classes', '', 100);
clsCheck.forEach(r => { if (this.mergeClassRecord(r)) res.changed = true; });
res.empty = clsCheck.length === 0;
}
const localClassStuCount = classId ? DB.students.filter(s => s.classId === classId).length : 0;
const needsAutoBackfill = currentSession?.role === 'teacher' && isAdmin && !this.autoSeedAttempted && (
res.empty || (typeof res.serverStudentCount === 'number' && res.serverStudentCount <= 3 && localClassStuCount > res.serverStudentCount)
);
if (needsAutoBackfill) {
this.autoSeedAttempted = true;
const seedOk = await this.pushFull(true);
if (seedOk) {
res.changed = true;
showToast(`🚀 ${toFaNum(DB.students.length)} دانش‌آموز و ${toFaNum(DB.teachers.length)} کلاس با موفقیت روی PocketBase تکمیل شدند!`);
}
}
this.lastPullTs = Date.now();
this.lastSyncAt = new Date().toLocaleTimeString('fa-IR');
this.updatePill('online', !silent);
const syncTimeEl = document.getElementById('adminCloudLastSync');
if (syncTimeEl) syncTimeEl.textContent = this.lastSyncAt;
if (!silent && !res.empty && !needsAutoBackfill) showToast('⚡ اطلاعات با سرور PocketBase همگام شد!');
if (res.changed && isSafeToRerenderBackground()) {
if (currentSession?.role === 'student') {
if (typeof renderStudentView === 'function') renderStudentView({ preserveScroll: true, fromBackground: true });
if (typeof maybeShowRewardAlertPopup === 'function') maybeShowRewardAlertPopup(getCurrentStudent());
if (typeof maybeShowAnnouncementPopup === 'function') maybeShowAnnouncementPopup(getCurrentStudent(), getCurrentTeacher());
} else if (currentSession?.role === 'teacher') {
if (typeof renderTeacherView === 'function') renderTeacherView({ preserveScroll: true, fromBackground: true });
}
} else if (currentSession?.role === 'teacher' && typeof LivePresence !== 'undefined') {
LivePresence.patchTeacherOnlineDom();
}
return true;
} catch (err) {
this.updatePill('error');
if (!silent) showToast('⚠️ همگام‌سازی ناموفق بود؛ به زودی خودکار دوباره تلاش می‌شود.');
return false;
} finally {
this.inFlightPull = null;
}
})();
return this.inFlightPull;
},
schedulePush(mode = 'auto') {
if (!this.isConfigured()) return;
if (mode !== 'full' && !currentSession) return;
this.dirtyPushMode = (this.dirtyPushMode === 'full' || mode === 'full') ? 'full' : mode;
this.retryCount = 0;
clearTimeout(this.retryTimer); this.retryTimer = null;
clearTimeout(this.pushTimer);
this.pushTimer = setTimeout(() => {
this.pushTimer = null;
this.pushNow(this.dirtyPushMode || mode);
}, 220);
},
async pushNow(mode = 'auto') {
if (!this.isConfigured()) return false;
if (mode !== 'full' && currentSession?.role === 'teacher') {
const _t = getCurrentTeacher();
if (_t && _t.isAdmin && teacherTab === 'admin_classes') mode = 'full';
}
if (this.inFlightPush) {
this.dirtyPushMode = (this.dirtyPushMode === 'full' || mode === 'full') ? 'full' : mode;
return this.inFlightPush;
}
if (this.pushTimer) { clearTimeout(this.pushTimer); this.pushTimer = null; }
this.updatePill('syncing', mode === 'full');
const task = (async () => {
try {
if (mode === 'full') {
const allTeachers = DB.teachers || [];
const allStudents = DB.students || [];
const curClassIds = new Set(allTeachers.map(t => t.id));
const deletedClasses = Array.from(this.pbKnownClasses).filter(cid => !curClassIds.has(cid));
let okCount = 0;
let failCount = 0;
let lastErrMsg = '';
const safeRun = async (fn) => {
try { await fn(); okCount++; }
catch (e) { failCount++; lastErrMsg = e?.message || 'خطا'; }
};
await this.runPool(allTeachers, (t) => safeRun(async () => {
const payload = this.classToPbPayload(t);
await this.pbUpsert('classes', t.id, payload);
this.pbFingerprints.classes[t.id] = this.fpOf(payload.data);
this.pbKnownClasses.add(t.id);
}), 2);
await this.runPool(allStudents, (st) => safeRun(async () => {
const payload = this.studentToPbPayload(st);
await this.pbUpsert('students', st.id, payload);
this.pbFingerprints.students[st.id] = this.fpOf(st);
if (!this.pbKnownClassStudents[st.classId]) this.pbKnownClassStudents[st.classId] = new Set();
this.pbKnownClassStudents[st.classId].add(st.id);
}), 2);
const allSubs = [];
const allAppeals = [];
allTeachers.forEach(t => {
(t.examRooms || []).forEach(rm => {
Object.entries(rm.submissions || {}).forEach(([sid, sub]) => {
allSubs.push({ classId: t.id, roomId: rm.id, studentId: sid, sub });
});
});
(t.appeals || []).forEach(ap => allAppeals.push({ classId: t.id, ap, kind: 'grade' }));
(t.questionAppeals || []).forEach(ap => allAppeals.push({ classId: t.id, ap, kind: 'question' }));
});
await this.runPool(allSubs, (x) => safeRun(async () => {
const p = this.submissionToPbPayload(x.classId, x.roomId, x.studentId, x.sub);
await this.pbUpsert('exam_submissions', p.app_id, p);
this.pbFingerprints.exam_submissions[p.app_id] = this.fpOf(x.sub);
}), 2);
await this.runPool(allAppeals, (x) => safeRun(async () => {
const p = this.appealToPbPayload(x.classId, x.ap, x.kind);
await this.pbUpsert('appeals', p.app_id, p);
this.pbFingerprints.appeals[p.app_id] = this.fpOf(p.data);
}), 2);
for (const delCid of deletedClasses) {
const staleStus = await this.pbListAll('students', `class_id=${this.pbQuote(delCid)}`);
await this.runPool(staleStus, (r) => safeRun(() => this.pbDelete('students', r.app_id)), 2);
await safeRun(() => this.pbDelete('classes', delCid));
this.pbKnownClasses.delete(delCid);
delete this.pbKnownClassStudents[delCid];
}
allTeachers.forEach(t => {
const knownSet = this.pbKnownClassStudents[t.id];
if (knownSet) this.serverStudentCounts[t.id] = knownSet.size;
});
this.lastFullStats = { okCount, failCount, lastErrMsg };
if (failCount > 0 && okCount === 0) {
throw new Error(lastErrMsg || 'ارسال کامل ناموفق بود');
}
} else if (!currentSession) {
this.dirtyPushMode = null;
this.updatePill('online');
return false;
} else if (currentSession.role === 'student') {
const st = getCurrentStudent();
if (!st) return false;
const ops = [];
const stuFp = this.fpOf(st);
if (this.pbFingerprints.students[st.id] !== stuFp) {
ops.push((async () => {
await this.pbUpsert('students', st.id, this.studentToPbPayload(st));
this.pbFingerprints.students[st.id] = stuFp;
})());
}
if (this.pendingExamSubmission) {
const subSnap = this.pendingExamSubmission;
ops.push((async () => {
const p = this.submissionToPbPayload(st.classId, subSnap.roomId, st.id, subSnap.data);
await this.pbUpsert('exam_submissions', p.app_id, p);
this.pbFingerprints.exam_submissions[p.app_id] = this.fpOf(subSnap.data);
this.pendingExamSubmission = null;
})());
}
if (this.pendingNewAppeal) {
const apSnap = this.pendingNewAppeal;
ops.push((async () => {
const p = this.appealToPbPayload(st.classId, apSnap);
await this.pbUpsert('appeals', p.app_id, p);
this.pbFingerprints.appeals[p.app_id] = this.fpOf(p.data);
this.pendingNewAppeal = null;
})());
}
await Promise.all(ops);
} else {
const t = getCurrentTeacher();
if (!t) return false;
const ops = [];
const clsData = this.serializeClassData(t);
const clsFp = this.fpOf(clsData);
if (this.pbFingerprints.classes[t.id] !== clsFp) {
ops.push((async () => {
await this.pbUpsert('classes', t.id, this.classToPbPayload(t));
this.pbFingerprints.classes[t.id] = clsFp;
})());
}
const classStudents = DB.students.filter(s => s.classId === t.id);
const curStuIds = new Set(classStudents.map(s => s.id));
const changedStudents = classStudents.filter(s => this.pbFingerprints.students[s.id] !== this.fpOf(s));
if (changedStudents.length) {
ops.push(this.runPool(changedStudents, async (st) => {
const fp = this.fpOf(st);
await this.pbUpsert('students', st.id, this.studentToPbPayload(st));
this.pbFingerprints.students[st.id] = fp;
}, 2));
}
const prevKnown = this.pbKnownClassStudents[t.id] || new Set();
const removedIds = Array.from(prevKnown).filter(sid => !curStuIds.has(sid));
if (removedIds.length) {
ops.push(this.runPool(removedIds, async (sid) => {
await this.pbDelete('students', sid);
}, 4));
}
this.pbKnownClassStudents[t.id] = curStuIds;
const changedSubs = [];
(t.examRooms || []).forEach(rm => {
Object.entries(rm.submissions || {}).forEach(([sid, sub]) => {
const key = `${rm.id}__${sid}`;
if (this.pbFingerprints.exam_submissions[key] !== this.fpOf(sub)) {
changedSubs.push({ roomId: rm.id, studentId: sid, sub, key });
}
});
});
if (changedSubs.length) {
ops.push(this.runPool(changedSubs, async (x) => {
const p = this.submissionToPbPayload(t.id, x.roomId, x.studentId, x.sub);
await this.pbUpsert('exam_submissions', p.app_id, p);
this.pbFingerprints.exam_submissions[x.key] = this.fpOf(x.sub);
}, 4));
}
const changedAppeals = [];
(t.appeals || []).forEach(ap => {
const normAp = { ...ap, appealKind: 'grade' };
if (this.pbFingerprints.appeals[ap.id] !== this.fpOf(normAp)) {
changedAppeals.push({ ap: normAp, kind: 'grade' });
}
});
const qApPool = t.isAdmin ? (DB.adminQuestionAppeals || []) : (t.questionAppeals || []);
qApPool.forEach(ap => {
const normAp = { ...ap, appealKind: 'question' };
if (this.pbFingerprints.appeals[ap.id] !== this.fpOf(normAp)) {
changedAppeals.push({ ap: normAp, kind: 'question', cid: ap.classId || t.id });
}
});
(DB.supportTickets || []).forEach(tk => {
const normTk = { ...tk, appealKind: 'support' };
if (this.pbFingerprints.appeals[tk.id] !== this.fpOf(normTk)) {
changedAppeals.push({ ap: normTk, kind: 'support', cid: tk.classId || t.id });
}
});
if (changedAppeals.length) {
ops.push(this.runPool(changedAppeals, async (x) => {
const p = this.appealToPbPayload(x.cid || t.id, x.ap, x.kind);
await this.pbUpsert('appeals', p.app_id, p);
this.pbFingerprints.appeals[p.app_id] = this.fpOf(p.data);
}, 2));
}
await Promise.all(ops);
}
this.dirtyPushMode = null;
this.retryCount = 0;
clearTimeout(this.retryTimer); this.retryTimer = null;
this.lastPullTs = Date.now();
this.lastSyncAt = new Date().toLocaleTimeString('fa-IR');
this.updatePill('online');
return true;
} catch (err) {
this.updatePill('error');
this.scheduleRetry(mode);
return false;
} finally {
this.inFlightPush = null;
}
})();
this.inFlightPush = task;
return task;
},
async pushStudentLiveStatus(st) {
if (!this.isConfigured() || !st) return false;
try {
const payload = this.studentToPbPayload(st);
await this.pbUpsert('students', st.id, payload);
this.pbFingerprints.students[st.id] = this.fpOf(st);
return true;
} catch (err) {
return false;
}
},
pushStudentOfflineKeepalive(st) {
if (!this.isConfigured() || !st) return;
const pbId = this.pbIdMap.students[st.id];
if (!pbId) return;
try {
fetch(`${this.getUrl()}/api/collections/students/records/${pbId}`, {
method: 'PATCH',
keepalive: true,
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(this.studentToPbPayload(st))
}).catch(() => {});
} catch (e) {}
},
async pushFull(silent = false) {
const ok = await this.pushNow('full');
const st = this.lastFullStats || { okCount: 0, failCount: 0, lastErrMsg: '' };
if (!silent) {
if (ok && st.failCount === 0) {
showToast(`⚡ ${toFaNum(DB.teachers.length)} کلاس و ${toFaNum(DB.students.length)} دانش‌آموز با موفقیت روی PocketBase ذخیره شدند!`);
} else if (ok && st.failCount > 0) {
showToast(`⚠️ ${toFaNum(st.okCount)} مورد ثبت شد اما ${toFaNum(st.failCount)} مورد خطا داد: ${st.lastErrMsg}`);
} else {
showToast('🔁 ارسال ناموفق بود — اتصال سرور و ایمپورت pb_schema_merged.json را بررسی کنید.');
}
}
if (ok && currentSession?.role === 'teacher' && teacherTab === 'admin_cloud') {
if (typeof renderTeacherView === 'function') renderTeacherView({ preserveScroll: true, fromBackground: true });
}
return ok;
},
buildRealtimeTopics() {
if (!currentSession) return [];
let classId = '';
let isAdmin = false;
const isStudent = currentSession.role === 'student';
if (isStudent) {
const st = getCurrentStudent();
classId = st ? st.classId : '';
} else if (currentSession.role === 'teacher') {
const t = getCurrentTeacher();
classId = currentSession.id;
isAdmin = !!(t && t.isAdmin);
}
if (!classId) return [];
const makeTopic = (col, filterStr) => {
if (!filterStr) return { col, topic: col };
const opts = JSON.stringify({ query: { filter: filterStr } });
return { col, topic: `${col}?options=${encodeURIComponent(opts)}` };
};
if (isStudent) {
return [
makeTopic('classes', `app_id=${this.pbQuote(classId)}`),
makeTopic('students', `class_id=${this.pbQuote(classId)}`),
makeTopic('appeals', `class_id=${this.pbQuote(classId)} && student_id=${this.pbQuote(currentSession.id)}`)
];
}
return [
makeTopic('classes', isAdmin ? '' : `app_id=${this.pbQuote(classId)}`),
makeTopic('students', `class_id=${this.pbQuote(classId)}`),
makeTopic('exam_submissions', `class_id=${this.pbQuote(classId)}`),
makeTopic('appeals', isAdmin ? '' : `((class_id=${this.pbQuote(classId)} && kind="grade") || (kind="support" && student_id=${this.pbQuote(classId)}))`)
];
},
startRealtime() {
if (!this.isConfigured() || !currentSession || typeof EventSource === 'undefined') return;
const myClassId = currentSession.role === 'student' ? (getCurrentStudent()?.classId || '') : currentSession.id;
const scopeKey = `${this.getUrl()}|${currentSession.role}|${currentSession.id}|${myClassId}`;
if (this.eventSource && this.eventSource.readyState !== 2 && this.activeSubScopeKey === scopeKey) {
return;
}
this.stopRealtime();
this.activeSubScopeKey = scopeKey;
const filteredEntries = this.buildRealtimeTopics();
if (!filteredEntries.length) return;
const es = new EventSource(`${this.getUrl()}/api/realtime`);
this.eventSource = es;
const attachHandlers = (entries) => {
entries.forEach(({ col, topic }) => {
es.addEventListener(topic, (ev) => {
try {
const payload = JSON.parse(ev.data);
this.handleRealtimeEvent(col, payload);
} catch (e) {}
});
});
};
es.addEventListener('PB_CONNECT', async (ev) => {
try {
const info = JSON.parse(ev.data || '{}');
const clientId = info.clientId;
if (!clientId) return;
let subscribed = false;
try {
const res = await fetchWithTimeout(`${this.getUrl()}/api/realtime`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ clientId, subscriptions: filteredEntries.map(x => x.topic) })
}, 8000);
if (res.ok) {
attachHandlers(filteredEntries);
subscribed = true;
}
} catch (e) {}
if (!subscribed) {
const plainCols = currentSession?.role === 'student'
? ['classes', 'students', 'appeals']
: ['classes', 'students', 'exam_submissions', 'appeals'];
const plainEntries = plainCols.map(c => ({ col: c, topic: c }));
const res2 = await fetchWithTimeout(`${this.getUrl()}/api/realtime`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ clientId, subscriptions: plainEntries.map(x => x.topic) })
}, 8000);
if (res2.ok) {
attachHandlers(plainEntries);
subscribed = true;
}
}
if (subscribed) {
const wasReconnect = this.reconnectAttempt > 0;
this.reconnectAttempt = 0;
this.realtimeConnected = true;
this.updatePill('online');
if (wasReconnect) this.pull(true, true);
}
} catch (e) {}
});
es.onerror = () => {
if (this.eventSource !== es) return;
this.realtimeConnected = false;
try { es.close(); } catch (e) {}
this.eventSource = null;
this.updatePill(navigator.onLine === false ? 'offline' : 'error');
if (!currentSession || !this.isConfigured()) return;
const delays = [2000, 4000, 8000, 15000];
const wait = delays[Math.min(this.reconnectAttempt, delays.length - 1)];
this.reconnectAttempt++;
clearTimeout(this.reconnectTimer);
this.reconnectTimer = setTimeout(() => {
this.reconnectTimer = null;
if (currentSession && navigator.onLine !== false) this.startRealtime();
}, wait);
};
clearInterval(this.safetyPollTimer);
this.safetyPollTimer = setInterval(() => {
if (document.hidden || !currentSession || !this.isConfigured() || navigator.onLine === false) return;
this.ensureRealtime();
const lastActivity = Math.max(this.lastPullTs, this.lastRealtimeEventTs);
const minGap = this.realtimeConnected ? 180000 : 25000;
if (Date.now() - lastActivity >= minGap) {
this.pull(true, false);
}
}, 30000);
},
ensureRealtime() {
if (!this.isConfigured() || !currentSession) return;
if (!this.eventSource || this.eventSource.readyState === 2) {
this.startRealtime();
}
},
stopRealtime() {
this.realtimeConnected = false;
this.activeSubScopeKey = '';
clearTimeout(this.reconnectTimer); this.reconnectTimer = null;
clearInterval(this.safetyPollTimer); this.safetyPollTimer = null;
if (this.eventSource) {
try { this.eventSource.close(); } catch (e) {}
this.eventSource = null;
}
},
handleRealtimeEvent(collection, payload) {
if (!payload || !payload.record || !currentSession) return;
const { action, record } = payload;
const myClassId = currentSession.role === 'student' ? (getCurrentStudent()?.classId || '') : currentSession.id;
const isAdmin = currentSession.role === 'teacher' && !!getCurrentTeacher()?.isAdmin;
if (collection === 'classes' && !isAdmin && record.app_id !== myClassId && record.app_id !== 't_akbari') return;
if (collection !== 'classes' && !isAdmin) {
if (collection === 'appeals') {
const rKind = record.kind || record.data?.appealKind || 'grade';
if (rKind === 'audit_log') return;
if (currentSession.role === 'teacher' && rKind === 'question') return;
if (currentSession.role === 'teacher' && rKind === 'support' && record.student_id !== currentSession.id) return;
if (currentSession.role === 'teacher' && rKind === 'grade' && record.class_id !== myClassId) return;
if (currentSession.role === 'student' && record.student_id !== currentSession.id) return;
} else if (record.class_id !== myClassId) {
return;
}
}
if (currentSession.role === 'student' && collection === 'exam_submissions' && record.student_id !== currentSession.id) return;
this.lastRealtimeEventTs = Date.now();
let changed = false;
let toastMsg = '';
let shouldCheckAnnouncement = false;
let shouldCheckRewardPopup = false;
let onlyLivePresenceChanged = false;
if (collection === 'classes') {
if (action === 'delete') {
const idx = DB.teachers.findIndex(t => t.id === record.app_id);
if (idx !== -1) { DB.teachers.splice(idx, 1); changed = true; }
} else {
const prevTeacher = DB.teachers.find(t => t.id === record.app_id);
const prevAnnId = prevTeacher?.announcement?.id || '';
changed = this.mergeClassRecord(record);
if (changed && currentSession.role === 'student' && record.app_id === myClassId) {
const newTeacher = DB.teachers.find(t => t.id === record.app_id);
if (newTeacher?.announcement?.id && newTeacher.announcement.id !== prevAnnId && newTeacher.announcement.text) {
shouldCheckAnnouncement = true;
} else {
toastMsg = '🔔 تغییر جدید از طرف معلم دریافت شد!';
}
}
}
} else if (collection === 'students') {
if (action === 'delete') {
const idx = DB.students.findIndex(s => s.id === record.app_id);
if (idx !== -1) {
DB.students.splice(idx, 1);
changed = true;
if (currentSession.role === 'student' && currentSession.id === record.app_id) {
logout();
return;
}
}
} else {
const prevSt = DB.students.find(s => s.id === record.app_id);
const prevCore = prevSt ? this.stableStringify({ ...prevSt, liveStatus: null }) : '';
changed = this.mergeStudentRecord(record, true);
if (changed) {
const newSt = DB.students.find(s => s.id === record.app_id);
const newCore = newSt ? this.stableStringify({ ...newSt, liveStatus: null }) : '';
if (prevCore && prevCore === newCore) onlyLivePresenceChanged = true;
if (currentSession.role === 'student' && record.app_id === currentSession.id) {
shouldCheckRewardPopup = true;
}
}
}
} else if (collection === 'exam_submissions') {
if (action !== 'delete') {
changed = this.mergeSubmissionRecord(record);
if (changed && currentSession.role === 'teacher' && record.class_id === myClassId) {
const st = DB.students.find(s => s.id === record.student_id);
toastMsg = `📝 ${st ? st.name : 'یک دانش‌آموز'} آزمون را تحویل داد!`;
}
}
} else if (collection === 'appeals') {
if (action === 'delete') {
if (record && record.app_id) {
this.pbKnownAppeals.delete(record.app_id);
delete this.pbIdMap.appeals[record.app_id];
delete this.pbFingerprints.appeals[record.app_id];
if (typeof removeAppealLocallyById === 'function' && removeAppealLocallyById(record.app_id)) {
changed = true;
}
}
} else {
const rKind = record.kind || record.data?.appealKind || 'grade';
if (rKind === 'audit_log') {
changed = this.mergeAppealRecord(record);
if (changed && isAdmin && teacherTab === 'admin_logs' && isSafeToRerenderBackground()) {
if (typeof renderTeacherView === 'function') renderTeacherView({ preserveScroll: true, fromBackground: true });
}
return;
}
const prevT = DB.teachers.find(t => t.id === record.class_id);
const prevAp = rKind === 'support'
? (DB.supportTickets || []).find(a => a.id === record.app_id)
: [...(prevT?.appeals || []), ...(prevT?.questionAppeals || []), ...(DB.adminQuestionAppeals || [])].find(a => a.id === record.app_id);
changed = this.mergeAppealRecord(record);
if (changed) {
if (rKind === 'support') {
if (isAdmin && action === 'create') toastMsg = '🎧 پیام پشتیبانی جدیدی ارسال شد!';
else if (!isAdmin && record.student_id === currentSession.id && prevAp && prevAp.adminReply !== record.data?.adminReply && record.data?.adminReply) {
toastMsg = '💬 مدیریت به پیام پشتیبانی شما پاسخ داد!';
}
} else if (rKind === 'question') {
if (isAdmin && action === 'create') toastMsg = '🚩 اعتراض جدیدی به یک سوال ثبت شد!';
else if (currentSession.role === 'student' && record.student_id === currentSession.id && prevAp && prevAp.status !== record.status) {
toastMsg = '💬 مدیریت به اعتراض سوال تو پاسخ داد!';
}
} else {
if (currentSession.role === 'teacher' && action === 'create') toastMsg = '📩 اعتراض نمره جدیدی از طرف دانش‌آموز ثبت شد!';
else if (currentSession.role === 'student' && record.student_id === currentSession.id && prevAp && prevAp.status !== record.status) {
toastMsg = '💬 معلم به اعتراض تو پاسخ داد!';
}
}
}
}
}
if (!changed) return;
this.lastSyncAt = new Date().toLocaleTimeString('fa-IR');
if (onlyLivePresenceChanged) {
this.scheduleLocalSave(1200);
if (currentSession.role === 'teacher' && typeof LivePresence !== 'undefined') {
LivePresence.patchTeacherOnlineDom();
}
return;
}
DB = DataService.normalize(DB);
this.scheduleLocalSave(250);
if (toastMsg) showToast(toastMsg);
if (isSafeToRerenderBackground()) {
if (currentSession.role === 'student') {
if (typeof renderStudentView === 'function') renderStudentView({ preserveScroll: true, fromBackground: true });
if (shouldCheckRewardPopup) if (typeof maybeShowRewardAlertPopup === 'function') maybeShowRewardAlertPopup(getCurrentStudent());
if (shouldCheckAnnouncement) if (typeof maybeShowAnnouncementPopup === 'function') maybeShowAnnouncementPopup(getCurrentStudent(), getCurrentTeacher());
} else {
if (collection === 'students' && teacherTab === 'online' && typeof LivePresence !== 'undefined') {
LivePresence.lastLivePullTimeStr = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
LivePresence.patchTeacherOnlineDom();
} else {
if (typeof renderTeacherView === 'function') renderTeacherView({ preserveScroll: true, fromBackground: true });
}
}
} else if (currentSession.role === 'student' && shouldCheckRewardPopup) {
if (typeof maybeShowRewardAlertPopup === 'function') maybeShowRewardAlertPopup(getCurrentStudent());
} else if (currentSession.role === 'teacher' && typeof LivePresence !== 'undefined') {
LivePresence.patchTeacherOnlineDom();
}
},
smartSync(force = false) {
if (!this.isConfigured() || !currentSession) return;
if (typeof onboardingActive !== 'undefined' && onboardingActive) return;
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) return;
this.ensureRealtime();
if (this.dirtyPushMode || this.pushTimer) {
const m = this.dirtyPushMode || 'auto';
clearTimeout(this.pushTimer); this.pushTimer = null;
this.retryCount = 0;
this.pushNow(m);
return;
}
if (force) this.pull(true, true);
}
};
let adminLogCategoryFilter = 'all';
let adminLogSearchQuery = '';
let adminLogsLoading = false;
let adminLogsLastFetchTs = 0;
const AuditLog = {
record(entry) {
if (typeof isGuestMode === 'function' && isGuestMode()) return;
try {
const now = new Date();
const timeStr = now.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const dateStr = getCurrentJalaliDateStr();
const clsObj = entry.classId ? (DB.teachers || []).find(t => t.id === entry.classId) : null;
const logObj = {
id: 'log_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
appealKind: 'audit_log',
ts: Date.now(),
dateStr,
timeStr,
category: entry.category || 'security',
severity: entry.severity || 'info',
actorRole: entry.actorRole || (currentSession?.role || 'system'),
actorId: String(entry.actorId || currentSession?.id || 'system'),
actorName: String(entry.actorName || 'سیستم'),
classId: String(entry.classId || clsObj?.id || 'system'),
className: String(entry.className || (clsObj ? `${clsObj.className} (${clsObj.name})` : '')),
actionTitle: String(entry.actionTitle || 'فعالیت'),
details: String(entry.details || '')
};
if (!Array.isArray(DB.auditLogs)) DB.auditLogs = [];
DB.auditLogs.unshift(logObj);
if (DB.auditLogs.length > 350) DB.auditLogs.length = 350;
if (typeof CloudSync !== 'undefined') {
CloudSync.scheduleLocalSave(350);
if (CloudSync.isConfigured()) {
CloudSync.pushAppealRecord(logObj.classId, logObj, 'audit_log');
}
}
} catch (e) {}
},
async fetchFromServer(force = false) {
const t = getCurrentTeacher();
if (!t || !t.isAdmin || !CloudSync.isConfigured()) return;
if (adminLogsLoading) return;
if (!force && Date.now() - adminLogsLastFetchTs < 15000) return;
adminLogsLoading = true;
try {
const recs = await CloudSync.pbListPage('appeals', 'kind="audit_log"', 250, '-updated_at');
recs.forEach(r => CloudSync.mergeAppealRecord(r));
adminLogsLastFetchTs = Date.now();
CloudSync.scheduleLocalSave(250);
if (teacherTab === 'admin_logs') {
if (typeof renderTeacherView === 'function') renderTeacherView({ preserveScroll: true, fromBackground: true });
}
} catch (e) {
} finally {
adminLogsLoading = false;
}
}
};
let adminSupportRoleFilter = 'all';
let adminSupportStatusFilter = 'all';
const LivePresence = {
studentTimer: null,
teacherTimer: null,
teacherFastPollTimer: null,
queuedBeatTimer: null,
lastSentAt: 0,
lastSentText: '',
inFlightBeat: false,
inFlightLivePull: false,
lastLivePullTimeStr: '',
start() {
this.stop();
if (!currentSession || (typeof isGuestMode === 'function' && isGuestMode())) return;
if (CloudSync.isConfigured()) CloudSync.startRealtime();
if (currentSession.role === 'student') {
this.reportStudentActivity(true);
this.studentTimer = setInterval(() => {
if (!document.hidden && currentSession?.role === 'student') {
this.reportStudentActivity(false);
}
}, 20000);
} else if (currentSession.role === 'teacher') {
this.teacherTimer = setInterval(() => {
if (!document.hidden && currentSession?.role === 'teacher') {
this.patchTeacherOnlineDom();
}
}, 2500);
this.teacherFastPollTimer = setInterval(() => {
if (!document.hidden && currentSession?.role === 'teacher' && teacherTab === 'online') {
this.pullStudentsLiveOnly();
}
}, 6000);
}
},
stop() {
if (this.studentTimer) { clearInterval(this.studentTimer); this.studentTimer = null; }
if (this.teacherTimer) { clearInterval(this.teacherTimer); this.teacherTimer = null; }
if (this.teacherFastPollTimer) { clearInterval(this.teacherFastPollTimer); this.teacherFastPollTimer = null; }
if (this.queuedBeatTimer) { clearTimeout(this.queuedBeatTimer); this.queuedBeatTimer = null; }
},
reportStudentActivity(forceImmediate = false) {
if (currentSession?.role !== 'student') return;
const st = getCurrentStudent();
if (!st) return;
const act = typeof describeCurrentStudentActivity === 'function' ? describeCurrentStudentActivity() : { cat: 'idle', label: 'آنلاین' };
const now = Date.now();
st.liveStatus = {
at: now,
text: act.text,
icon: act.icon,
category: act.category,
offline: false
};
CloudSync.scheduleLocalSave(700);
const textChanged = act.text !== this.lastSentText;
const elapsed = now - this.lastSentAt;
if (!CloudSync.isConfigured() || navigator.onLine === false) return;
if (!forceImmediate && !textChanged && elapsed < 18000) return;
if (textChanged && elapsed < 1200 && !forceImmediate) {
clearTimeout(this.queuedBeatTimer);
this.queuedBeatTimer = setTimeout(() => this.reportStudentActivity(true), 1300);
return;
}
if (this.inFlightBeat || CloudSync.inFlightPush) {
if (textChanged) {
clearTimeout(this.queuedBeatTimer);
this.queuedBeatTimer = setTimeout(() => this.reportStudentActivity(true), 1600);
}
return;
}
this.lastSentAt = now;
this.lastSentText = act.text;
this.inFlightBeat = true;
CloudSync.pushStudentLiveStatus(st).finally(() => {
this.inFlightBeat = false;
});
},
async pullStudentsLiveOnly() {
if (currentSession?.role !== 'teacher' || !CloudSync.isConfigured() || navigator.onLine === false) return;
if (this.inFlightLivePull) return;
const teacher = getCurrentTeacher();
if (!teacher) return;
this.inFlightLivePull = true;
try {
const recs = await CloudSync.pbListPage('students', `class_id=${CloudSync.pbQuote(teacher.id)}`, 120, '-updated_at');
recs.forEach(r => CloudSync.mergeStudentRecord(r, true));
this.lastLivePullTimeStr = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
this.patchTeacherOnlineDom();
} catch (e) {
} finally {
this.inFlightLivePull = false;
}
},
markStudentOfflineBeacon() {
if (currentSession?.role !== 'student') return;
const st = getCurrentStudent();
if (!st) return;
const prevText = (st.liveStatus && st.liveStatus.text) || '';
st.liveStatus = {
at: Date.now(),
text: prevText,
icon: '⚪',
category: 'offline',
offline: true
};
try { localStorage.setItem(DB_KEY, JSON.stringify(DB)); } catch (e) {}
CloudSync.pushStudentOfflineKeepalive(st);
},
async refreshTeacherOnline(silent = false) {
if (currentSession?.role !== 'teacher') return;
if (CloudSync.isConfigured()) {
await CloudSync.pull(silent, true);
}
this.patchTeacherOnlineDom();
},
patchTeacherOnlineDom() {
if (currentSession?.role !== 'teacher') return;
const teacher = getCurrentTeacher();
if (!teacher) return;
const myStudents = DB.students.filter(s => s.classId === teacher.id);
const onlineList = typeof isStudentOnlineNow === 'function' ? myStudents.filter(isStudentOnlineNow).sort((a, b) => (b.liveStatus?.at || 0) - (a.liveStatus?.at || 0)) : [];
['liveOnlineCountNav', 'tpHeroOnlineCount', 'tpSheetOnlineCount'].forEach(id => {
const el = document.getElementById(id);
if (el) el.textContent = toFaNum(onlineList.length);
});
['liveOnlineDotNav', 'tpHeroOnlineDot'].forEach(id => {
const el = document.getElementById(id);
if (el) el.classList.remove('off');
});
const lastEl = document.getElementById('liveOnlineLastTick');
if (lastEl) {
lastEl.textContent = this.lastLivePullTimeStr
? `⚡ آخرین همگام‌سازی زنده: ${this.lastLivePullTimeStr}`
: '⚡ اتصال لحظه‌ای برقرار است';
}
const tabBody = document.getElementById('liveOnlineTabBody');
if (tabBody) {
const nextTab = typeof buildTeacherOnlineFullBody === 'function' ? buildTeacherOnlineFullBody(myStudents) : '';
if (tabBody.dataset.lastHtml !== nextTab) {
tabBody.innerHTML = nextTab;
tabBody.dataset.lastHtml = nextTab;
}
}
}
};
window.addEventListener('pagehide', () => {
if (currentSession?.role === 'student') LivePresence.markStudentOfflineBeacon();
});
async function manualCloudRefresh() {
SoundFX.click();
await CloudSync.pull(false, true);
}
let onboardingActive = false;
const DB_KEY = 'marefat_academy_db_v6';
const PREV_DB_KEYS = ['marefat_academy_db_v4', 'marefat_academy_db_v3', 'marefat_academy_db_v2', 'marefat_academy_db_v1'];
const SESSION_KEY = 'marefat_academy_session_v4';
const THEME_KEY = 'pelle_pelle_theme_v1';
const CURRICULUM_BY_GRADE = {
'ششم': [
{ id: 'math',    name: 'ریاضی',           icon: '📐', chapters: [
'فصل ۱: عدد و الگوهای عددی', 'فصل ۲: کسر', 'فصل ۳: اعداد اعشاری', 'فصل ۴: تقارن و مختصات',
'فصل ۵: اندازه‌گیری', 'فصل ۶: تناسب و درصد', 'فصل ۷: تقریب'
] },
{ id: 'farsi',   name: 'فارسی',           icon: '📖', chapters: [
'درس ۱: معرفت آفریدگار', 'درس ۲: پنجره‌های شناخت', 'درس ۳: هوشیاری', 'درس ۴: داستان من و شما',
'درس ۵: هفت خان رستم', 'درس ۶: ای وطن', 'درس ۷: درس آزاد', 'درس ۸: دریاقلی',
'درس ۹: رنج‌هایی کشیده‌ام که مپرس', 'درس ۱۰: عطار و جلال‌الدین محمد', 'درس ۱۱: شهدا خورشیدند',
'درس ۱۲: دوستی و مشاوره', 'درس ۱۳: درس آزاد', 'درس ۱۴: راز زندگی', 'درس ۱۵: میوه‌ی هنر',
'درس ۱۶: آداب مطالعه', 'درس ۱۷: ستاره‌ی روشن'
] },
{ id: 'science', name: 'علوم تجربی',      icon: '🔬', chapters: [
'فصل ۱: زنگ علوم', 'فصل ۲: سرگذشت دفتر من', 'فصل ۳: کارخانه کاغذسازی', 'فصل ۴: سفر به اعماق زمین',
'فصل ۵: زمین پویا', 'فصل ۶: ورزش و نیرو (۱)', 'فصل ۷: ورزش و نیرو (۲)', 'فصل ۸: طراحی کنیم و بسازیم',
'فصل ۹: سفر انرژی', 'فصل ۱۰: خیلی کوچک، خیلی بزرگ', 'فصل ۱۱: شگفتی‌های برگ', 'فصل ۱۲: جنگل برای کیست؟',
'فصل ۱۳: سالم بمانیم', 'فصل ۱۴: از گذشته تا آینده'
] },
{ id: 'hedyeh',  name: 'هدیه‌های آسمان',   icon: '🌙', chapters: [
'درس ۱: یکتا', 'درس ۲: بهترین راهنمایان', 'درس ۳: سرور آزادگان', 'درس ۴: باغ سرّی',
'درس ۵: شتربان باایمان', 'درس ۶: مثل فرات و کارون', 'درس ۷: سیمای خوبان', 'درس ۸: دست در دست دوست',
'درس ۹: دوران غیبت', 'درس ۱۰: جهان دیگر', 'درس ۱۱: آداب زندگی', 'درس ۱۲: زنگ میناب',
'درس ۱۳: سفرهای با برکت', 'درس ۱۴: عید مسلمانان', 'درس ۱۵: راز موفقیت', 'درس ۱۶: حماسه‌آفرینان جاودان',
'درس ۱۷: زیارت'
] },
{ id: 'social',  name: 'مطالعات اجتماعی', icon: '🌍', chapters: [
'فصل ۱: دوستان ما', 'فصل ۲: تصمیم‌گیری', 'فصل ۳: کشاورزی در ایران', 'فصل ۴: ایران و منابع انرژی',
'فصل ۵: پیشرفت علوم و فنون در دوره‌ی اسلامی', 'فصل ۶: سفری به اصفهان', 'فصل ۷: اوقات فراغت',
'فصل ۸: پوشاک ما', 'فصل ۹: دریاهای ایران', 'فصل ۱۰: ایران و همسایگان',
'فصل ۱۱: ایستادگی در برابر بیگانگان', 'فصل ۱۲: آزادی خرمشهر'
] }
],
'چهارم': [
{ id: 'math',    name: 'ریاضی',           icon: '📐', chapters: [
'فصل ۱: اعداد و الگوها', 'فصل ۲: کسر', 'فصل ۳: ضرب و تقسیم', 'فصل ۴: اندازه‌گیری',
'فصل ۵: عدد مخلوط و عدد اعشاری', 'فصل ۶: شکل‌های هندسی', 'فصل ۷: آمار و احتمال'
] },
{ id: 'farsi',   name: 'فارسی',           icon: '📖', chapters: [
'درس ۱: آفریدگار زیبایی', 'درس ۲: کوچ پرستوها', 'درس ۳: راز نشانه‌ها', 'درس ۴: ارزش علم',
'درس ۵: رهایی از قفس', 'درس ۶: آرش کمانگیر', 'درس ۷: مهمان شهر ما', 'درس ۸: درس آزاد',
'درس ۹: درس آزاد', 'درس ۱۰: باغچه‌ی اطفال', 'درس ۱۱: فرمانده دل‌ها', 'درس ۱۲: اتفاق ساده',
'درس ۱۳: لطف حق', 'درس ۱۴: ادب از که آموختی؟', 'درس ۱۵: شیر و موش', 'درس ۱۶: پرسشگری',
'درس ۱۷: مدرسه‌ی هوشمند'
] },
{ id: 'science', name: 'علوم تجربی',      icon: '🔬', chapters: [
'درس ۱: زنگ علوم', 'درس ۲: مخلوط‌ها در زندگی', 'درس ۳: انرژی، نیاز هر روز ما', 'درس ۴: انرژی الکتریکی',
'درس ۵: گرما و ماده', 'درس ۶: سنگ‌ها', 'درس ۷: آهن‌ربا در زندگی', 'درس ۸: آسمان در شب',
'درس ۹: بدن ما (۱)', 'درس ۱۰: بدن ما (۲)', 'درس ۱۱: بی‌مهره‌ها', 'درس ۱۲: گوناگونی گیاهان',
'درس ۱۳: زیستگاه'
] },
{ id: 'hedyeh',  name: 'هدیه‌های آسمان',   icon: '🌙', chapters: [
'درس ۱: دانه‌ای که نمی‌خواست بروید', 'درس ۲: کودکی بر آب', 'درس ۳: ما به مسجد می‌رویم', 'درس ۴: یک نماز و ده رکوع',
'درس ۵: سخنی که سه بار تکرار شد', 'درس ۶: حرمی با دو گنبد', 'درس ۷: نماز در کوهستان', 'درس ۸: دیدار دوست',
'درس ۹: کودک شجاع', 'درس ۱۰: روشن‌ترین شب', 'درس ۱۱: دوست واقعی (داستان ابوذر)', 'درس ۱۲: روزی برای تمام بچه‌ها',
'درس ۱۳: خاله نرگس', 'درس ۱۴: اولین بانوی مسلمان', 'درس ۱۵: یک ماجرای زیبا', 'درس ۱۶: اسب طلایی',
'درس ۱۷: آقای بهاری، خانم بهاری', 'درس ۱۸: چشمان همیشه باز', 'درس ۱۹: خدا جون از تو ممنونم'
] },
{ id: 'social',  name: 'مطالعات اجتماعی', icon: '🌍', chapters: [
'درس ۱: همسایه‌ی ما', 'درس ۲: اینجا محله‌ی ماست', 'درس ۳: خرید و فروش در محله', 'درس ۴: نقشه‌ی محله‌ی ما',
'درس ۵: زندگی در شهر و روستا', 'درس ۶: جهت‌های جغرافیایی', 'درس ۷: جغرافی‌دانان چگونه محیط‌ها را مطالعه می‌کنند؟', 'درس ۸: نخستین روستاها چگونه به وجود آمدند؟',
'درس ۹: نخستین شهرها چگونه به وجود آمدند؟', 'درس ۱۰: مورخان چگونه گذشته را مطالعه می‌کنند؟', 'درس ۱۱: سفری به شهر باستانی همدان', 'درس ۱۲: سفری به تخت جمشید (۱)',
'درس ۱۳: سفری به تخت جمشید (۲)', 'درس ۱۴: سفری به شهر باستانی کرمانشاه', 'درس ۱۵: کوه‌ها و دشت‌های زیبا', 'درس ۱۶: آب و هوا',
'درس ۱۷: نواحی آب و هوایی ایران', 'درس ۱۸: پوشش گیاهی و زندگی جانوری در ایران', 'درس ۱۹: از محیط زیست مراقبت کنیم', 'درس ۲۰: نشانه‌های ملی ما',
'درس ۲۱: تقویم', 'درس ۲۲: روزهای مهم'
] }
],
'پنجم': [
{ id: 'math',    name: 'ریاضی',           icon: '📐', chapters: [
'فصل ۱: عددنویسی و الگوها', 'فصل ۲: کسر', 'فصل ۳: نسبت، تناسب و درصد', 'فصل ۴: تقارن و چندضلعی‌ها',
'فصل ۵: عددهای اعشاری', 'فصل ۶: اندازه‌گیری', 'فصل ۷: آمار و احتمال'
] },
{ id: 'farsi',   name: 'فارسی',           icon: '📖', chapters: [
'درس ۱: تماشاخانه', 'درس ۲: فضل خدا', 'درس ۳: رازی و ساخت بیمارستان', 'درس ۴: بازرگان و پسران',
'درس ۵: چنار و کدوبن', 'درس ۶: سرود ملی', 'درس ۷: درس آزاد', 'درس ۸: دفاع از میهن',
'درس ۹: نام‌آوران دیروز، امروز، فردا', 'درس ۱۰: نام نیکو', 'درس ۱۱: نقش خردمندان', 'درس ۱۲: درس آزاد',
'درس ۱۳: روزی که باران می‌بارید', 'درس ۱۴: شجاعت', 'درس ۱۵: کاجستان', 'درس ۱۶: وقتی بوعلی کودک بود',
'درس ۱۷: کار و تلاش'
] },
{ id: 'science', name: 'علوم تجربی',      icon: '🔬', chapters: [
'درس ۱: زنگ علوم', 'درس ۲: ماده تغییر می‌کند', 'درس ۳: رنگین‌کمان', 'درس ۴: برگی از تاریخ زمین',
'درس ۵: حرکت بدن', 'درس ۶: چه خبر؟ (۱)', 'درس ۷: چه خبر؟ (۲)', 'درس ۸: کارها آسان می‌شود (۱)',
'درس ۹: کارها آسان می‌شود (۲)', 'درس ۱۰: خاک باارزش', 'درس ۱۱: بکارید و بخورید', 'درس ۱۲: از ریشه تا برگ'
] },
{ id: 'hedyeh',  name: 'هدیه‌های آسمان',   icon: '🌙', chapters: [
'درس ۱: دسته‌گلی از آسمان', 'درس ۲: تنها او', 'درس ۳: حضرت مریم (س)', 'درس ۴: از نوزاد بپرسید!',
'درس ۵: گل صدبرگ', 'درس ۶: مال مردم', 'درس ۷: رنگین‌کمان جمعه', 'درس ۸: دو نامه',
'درس ۹: یک جهان جشن', 'درس ۱۰: در ساحل دجله', 'درس ۱۱: سرو سربلند سامرا', 'درس ۱۲: خورشید پشت ابر',
'درس ۱۳: کوچک‌های بزرگ', 'درس ۱۴: نمایش واقعی', 'درس ۱۵: این داستان را دو بار باید خواند',
'درس ۱۶: روزنامه‌های دیواری', 'درس ۱۷: این‌ها و آن‌ها'
] },
{ id: 'social',  name: 'مطالعات اجتماعی', icon: '🌍', chapters: [
'درس ۱: من با دیگران ارتباط برقرار می‌کنم', 'درس ۲: احساسات ما', 'درس ۳: همدلی با دیگران', 'درس ۴: من عضو گروه هستم',
'درس ۵: جمعیت ایران', 'درس ۶: منابع آب ایران', 'درس ۷: نواحی صنعتی مهم ایران', 'درس ۸: راه‌ها و حمل‌ونقل (۱)',
'درس ۹: راه‌ها و حمل‌ونقل (۲)', 'درس ۱۰: کشور ما چگونه اداره می‌شود؟', 'درس ۱۱: کشورهای همسایه (۱ و ۲)',
'درس ۱۲: حرکت‌های زمین', 'درس ۱۳: زندگی در نواحی مختلف جهان', 'درس ۱۴: بازگشت از سفر حج',
'درس ۱۵: مدینه، شهر پیامبر (ص)', 'درس ۱۶: سفر به کربلا (۱)', 'درس ۱۷: سفر به کربلا (۲)',
'درس ۱۸: ایرانیان مسلمان حکومت تشکیل می‌دهند', 'درس ۱۹: وزیران کاردان، شهرهای آباد',
'درس ۲۰: کشورگشایان بی‌رحم', 'درس ۲۱: بازسازی ویرانه‌ها'
] }
]
};
const APP_ASSET_VER = '7.2';
const ModuleLoader = {
promises: {},
loaded: {},
ensure(file) {
if (this.loaded[file]) return Promise.resolve(true);
if (this.promises[file]) return this.promises[file];
const primarySrc = file.includes('/') ? file : `js/${file}`;
const fallbackSrc = file.includes('/') ? null : file;
this.promises[file] = new Promise((resolve) => {
const tryLoad = (src, allowFallback) => {
const existing = document.querySelector(`script[data-mod-file="${file}"]`);
if (existing) existing.remove();
const sc = document.createElement('script');
sc.src = `${src}?v=${APP_ASSET_VER}`;
sc.async = true;
sc.dataset.modFile = file;
sc.onload = () => {
this.loaded[file] = true;
delete this.promises[file];
resolve(true);
};
sc.onerror = () => {
if (allowFallback && fallbackSrc) {
tryLoad(fallbackSrc, false);
return;
}
delete this.promises[file];
resolve(false);
};
document.head.appendChild(sc);
};
tryLoad(primarySrc, true);
});
return this.promises[file];
},
ensureAll(files) {
return Promise.all(files.map(f => this.ensure(f)));
}
};
const BANK_MANIFEST = {
'چهارم': { file: 'banks/questions-bank-g4.js', fallbackFile: 'questions-bank-g4.js', globalKey: 'AKBARI_INFINITE_BANK_G4', label: 'پایه چهارم' },
'پنجم':  { file: 'banks/questions-bank-g5.js', fallbackFile: 'questions-bank-g5.js', globalKey: 'AKBARI_INFINITE_BANK_G5', label: 'پایه پنجم' },
'ششم':   { file: 'banks/questions-bank-g6.js', fallbackFile: 'questions-bank-g6.js', globalKey: 'AKBARI_INFINITE_BANK',    label: 'پایه ششم' }
};
const BankLoader = {
promises: {},
errors: {},
getMeta(gradeStr) {
return BANK_MANIFEST[getGradeKey(gradeStr)] || BANK_MANIFEST['ششم'];
},
isLoaded(gradeStr) {
const m = this.getMeta(gradeStr);
return !!(m && window[m.globalKey]);
},
isLoading(gradeStr) {
const g = getGradeKey(gradeStr);
return !!this.promises[g] && !this.isLoaded(g);
},
ensure(gradeStr) {
const g = getGradeKey(gradeStr);
const m = BANK_MANIFEST[g];
if (!m) return Promise.resolve(null);
if (window[m.globalKey]) return Promise.resolve(window[m.globalKey]);
if (this.promises[g]) return this.promises[g];
delete this.errors[g];
this.promises[g] = new Promise((resolve) => {
const tryLoadBank = (src, allowFallback) => {
const existing = document.querySelector(`script[data-grade-bank="${g}"]`);
if (existing) existing.remove();
const sc = document.createElement('script');
sc.src = `${src}?v=${APP_ASSET_VER}`;
sc.async = true;
sc.dataset.gradeBank = g;
sc.onload = () => {
delete this.promises[g];
const loaded = window[m.globalKey] || null;
if (!loaded) this.errors[g] = 'فایل بارگذاری شد اما شیء بانک سوالات پیدا نشد';
resolve(loaded);
if (loaded && currentSession && !document.getElementById('appShell')?.classList.contains('hidden')) {
try {
if (currentSession.role === 'teacher' && typeof renderTeacherView === 'function') renderTeacherView({ preserveScroll: true });
else if (currentSession.role === 'student' && !activeStage && typeof renderStudentView === 'function') renderStudentView({ preserveScroll: true });
} catch (e) {}
}
};
sc.onerror = () => {
if (allowFallback && m.fallbackFile) {
tryLoadBank(m.fallbackFile, false);
return;
}
delete this.promises[g];
this.errors[g] = `فایل ${m.file} در پوشه banks یافت نشد`;
resolve(null);
if (currentSession?.role === 'teacher' && teacherTab === 'admin_cloud') {
if (typeof renderTeacherView === 'function') try { renderTeacherView({ preserveScroll: true }); } catch (e) {}
}
};
document.head.appendChild(sc);
};
tryLoadBank(m.file, true);
});
return this.promises[g];
}
};
async function adminTestLoadGradeBank(gradeKey, btnEl) {
SoundFX.click();
if (btnEl) setBtnLoading(btnEl, true, 'در حال بارگذاری...');
const bank = await BankLoader.ensure(gradeKey);
if (btnEl) setBtnLoading(btnEl, false);
if (bank) {
SoundFX.unlock();
showToast(`✅ بانک سوالات ${BANK_MANIFEST[gradeKey]?.label || gradeKey} با موفقیت بارگذاری شد!`);
} else {
SoundFX.error();
showToast(`⚠️ فایل ${BANK_MANIFEST[gradeKey]?.file || ''} کنار index.html پیدا نشد.`);
}
if (typeof renderTeacherView === 'function') renderTeacherView({ preserveScroll: true });
}
function getGradeKey(gradeStr) {
const s = String(gradeStr || '');
if (s.includes('چهارم')) return 'چهارم';
if (s.includes('پنجم')) return 'پنجم';
return 'ششم';
}
function getSubjectsForGrade(gradeStr) {
return CURRICULUM_BY_GRADE[getGradeKey(gradeStr)] || CURRICULUM_BY_GRADE['ششم'];
}
function getCurrentInfiniteBank(gradeOverride = null) {
const g = getGradeKey(gradeOverride || (typeof getCurrentTeacher === 'function' && getCurrentTeacher()?.grade) || 'ششم');
const m = BANK_MANIFEST[g];
if (m && window[m.globalKey]) return window[m.globalKey];
if (m && !BankLoader.errors[g]) BankLoader.ensure(g);
return null;
}
let SUBJECTS = CURRICULUM_BY_GRADE['ششم'];
function syncActiveCurriculum() {
const t = typeof getCurrentTeacher === 'function' ? getCurrentTeacher() : null;
SUBJECTS = getSubjectsForGrade(t?.grade);
if (t?.grade && !BankLoader.isLoaded(t.grade) && !BankLoader.errors[getGradeKey(t.grade)]) {
BankLoader.ensure(t.grade);
}
}
const CLASS_6_1_STUDENTS = [
{ row: 1,  name: 'کیان اردبیلیان',          code: '1522' },
{ row: 2,  name: 'فربد اسدی',               code: '9346' },
{ row: 3,  name: 'محمد مصطفی انفرادی',       code: '7442' },
{ row: 4,  name: 'محمدطاها باشتنی',          code: '6282' },
{ row: 5,  name: 'امیر علی بیگی',            code: '9112' },
{ row: 6,  name: 'ایلیا پور مساح',           code: '8097' },
{ row: 7,  name: 'محمدرضا تقی خانی',         code: '3376' },
{ row: 8,  name: 'متین کمال حسن',            code: '5375' },
{ row: 9,  name: 'سید امیرماهان حسینی',      code: '1671' },
{ row: 10, name: 'سید آرین حسینی',           code: '4371' },
{ row: 11, name: 'محمد حسین خلج',            code: '2540' },
{ row: 12, name: 'سامیار دادیا',             code: '6655' },
{ row: 13, name: 'پرهام ذاکری',              code: '5767' },
{ row: 14, name: 'علی اصغر رسول پور',        code: '4447' },
{ row: 15, name: 'کیان روز فیروز',           code: '3564' },
{ row: 16, name: 'رضا سپهوند',               code: '3473' },
{ row: 17, name: 'امیررضا شعبانی',           code: '2898' },
{ row: 18, name: 'مهدی یار شکری',            code: '8278' },
{ row: 19, name: 'پوریا طاهری',              code: '9157' },
{ row: 20, name: 'سامیار طاهری',             code: '3134' },
{ row: 21, name: 'محمدرضا علی بابایی',       code: '3076' },
{ row: 22, name: 'علی فاضلی',                code: '2271' },
{ row: 23, name: 'آرسین فتحی',               code: '7059' },
{ row: 24, name: 'امیر حسین کاظمی',          code: '5823' },
{ row: 25, name: 'ماهان کوکبی',              code: '9355' },
{ row: 26, name: 'مهدی ملابابایی',           code: '4545' },
{ row: 27, name: 'سید امیر عباس موسوی',      code: '8375' },
{ row: 28, name: 'ابوالفضل نجفی',            code: '7801' },
{ row: 29, name: 'مرتضی نظری',               code: '3389' },
{ row: 30, name: 'علی اصغر نعمتی',           code: '3255' },
{ row: 31, name: 'آرمیا هوشیاری',            code: '1509' },
{ row: 32, name: 'پرهام رضایی',              code: '6419' }
];
const CLASS_4_2_STUDENTS = [
{ row:  1, name: 'امیر حسین بیات', code: '9024' },
{ row:  2, name: 'امیر حسین بیاتی', code: '6289' },
{ row:  3, name: 'طاها اسمعیلی', code: '7863' },
{ row:  4, name: 'محمد رضا پور بافرانی', code: '9031' },
{ row:  5, name: 'محمد متین پور طهماسبی', code: '5798' },
{ row:  6, name: 'رادین راستین فر', code: '1532' },
{ row:  7, name: 'رادین پور محمد علی', code: '2180' },
{ row:  8, name: 'بردیا مرادی', code: '8240' },
{ row:  9, name: 'آرین هاشمی', code: '5124' },
{ row: 10, name: 'آرین رمضانی', code: '1493' },
{ row: 11, name: 'هامین کریمی', code: '1353' },
{ row: 12, name: 'آریا لطفی', code: '5231' },
{ row: 13, name: 'محمد مهیار رسولی', code: '4372' },
{ row: 14, name: 'مهدیار صادق', code: '7217' },
{ row: 15, name: 'ایلیا شیرازی', code: '4330' },
{ row: 16, name: 'امیرعلی عابدینی', code: '8026' },
{ row: 17, name: 'امیر ارسلان طارمی', code: '7391' },
{ row: 18, name: 'جاوید ریسی', code: '4286' },
{ row: 19, name: 'ارشان شاکری', code: '8776' },
{ row: 20, name: 'محمد ارمین زوار', code: '6835' },
{ row: 21, name: 'هیراد رضایی', code: '4432' },
{ row: 22, name: 'پارسا شوکتی', code: '1194' },
{ row: 23, name: 'کارن گلی زاده', code: '3669' },
{ row: 24, name: 'ادرین جواد پور', code: '2468' },
{ row: 25, name: 'صدرا حمزه', code: '8895' },
{ row: 26, name: 'محمد صدرا حیدری', code: '6540' },
{ row: 27, name: 'اراد شاه کرمی', code: '1598' },
{ row: 28, name: 'محمد امین جلیلی', code: '7946' },
{ row: 29, name: 'امیر حسین سرشکی', code: '2342' },
{ row: 30, name: 'امیر مهدی فرهنگی', code: '1501' },
{ row: 31, name: 'سینا قنبری', code: '6005' },
{ row: 32, name: 'محمد یاسین حاجیان', code: '5705' },
{ row: 33, name: 'ارتین غدیر پناه', code: '1734' },
{ row: 34, name: 'سامیار دستلاف', code: '5740' }
];
function buildDefaultLocks(gradeStr = 'ششم') {
const locks = {};
getSubjectsForGrade(gradeStr).forEach(s => { locks[s.id] = s.chapters.map((_, idx) => idx < 2); });
return locks;
}
function normalizeUsername(raw) {
return toEnDigits(String(raw || '')).trim().toLowerCase();
}
function validateUsernameFormat(raw) {
const clean = toEnDigits(String(raw || '')).trim();
if (clean.length < 3 || clean.length > 24) return { ok: false, msg: 'نام کاربری باید بین ۳ تا ۲۴ کاراکتر باشد.' };
if (/\s/.test(clean)) return { ok: false, msg: 'نام کاربری نباید فاصله (اسپیس) داشته باشد.' };
if (!/^[a-zA-Z0-9؀-ۿ._\-]+$/.test(clean)) return { ok: false, msg: 'در نام کاربری فقط از حروف، اعداد و علامت‌های ( _ . - ) استفاده کنید.' };
return { ok: true, value: clean, norm: normalizeUsername(clean) };
}
function validatePasswordFormat(raw) {
const clean = toEnDigits(String(raw || '')).trim();
if (clean.length < 4 || clean.length > 24) return { ok: false, msg: 'رمز عبور باید بین ۴ تا ۲۴ کاراکتر باشد.' };
if (/\s/.test(clean)) return { ok: false, msg: 'رمز عبور نباید فاصله (اسپیس) داشته باشد.' };
return { ok: true, value: clean };
}
function getUserUsername(u) {
return String((u && (u.username || u.code)) || '').trim();
}
function getUserPassword(u) {
return String((u && (u.password || u.code)) || '').trim();
}
function isUsernameTakenLocal(rawUser, excludeRole = null, excludeId = null) {
const target = normalizeUsername(rawUser);
if (!target) return false;
const inStu = (DB.students || []).some(s => !(excludeRole === 'student' && s.id === excludeId) && normalizeUsername(getUserUsername(s)) === target);
if (inStu) return true;
const inTch = (DB.teachers || []).some(t => !(excludeRole === 'teacher' && t.id === excludeId) && normalizeUsername(getUserUsername(t)) === target);
return inTch;
}
async function isUsernameTakenAnywhere(rawUser, excludeRole = null, excludeId = null) {
if (isUsernameTakenLocal(rawUser, excludeRole, excludeId)) return true;
if (typeof CloudSync !== 'undefined' && CloudSync.isConfigured() && navigator.onLine !== false) {
return await CloudSync.isUsernameTakenRemote(rawUser, excludeRole, excludeId);
}
return false;
}
function createStudentRecord(id, classId, name, code, idx = 0) {
const cStr = String(code || '').trim();
return {
id, classId, name, code: cStr, username: cStr, password: cStr,
xp: 0, coins: 50, streak: 1,
avatarConfig: createBlankAvatarConfig(),
ownedParts: [...DEFAULT_FREE_PARTS],
bannerTheme: 'default',
ownedBanners: ['default'],
nameStyle: 'normal',
ownedFonts: ['normal'],
bio: '',
subjectXp: { math: 0, farsi: 0, science: 0, hedyeh: 0, social: 0 },
reports: [],
mistakesCount: 0,
gamesHubVer: 2,
gameRecords: { fraction_scale: 0, math_workshop: 0, farsi_game: 0, amirza: 0, crossword: 0, brain_duel: 0 },
gameProgress: {},
gameStats: { played: 0, wins: 0, totalGameScore: 0 }
};
}
const DataService = {
load() {
const raw = localStorage.getItem(DB_KEY);
if (raw) { try { return this.normalize(JSON.parse(raw)); } catch (e) {} }
for (const oldKey of PREV_DB_KEYS) {
const oldRaw = localStorage.getItem(oldKey);
if (oldRaw) {
try {
const migrated = this.normalize(JSON.parse(oldRaw));
this.save(migrated);
return migrated;
} catch (e) {}
}
}
const initial = {
version: 4,
teachers: [
{
id: 't_akbari', name: 'آقای حسین اکبری', school: 'دبستان معرفت', grade: 'ششم', className: '۶/۱', code: '740011', isAdmin: true,
subscriptionTier: 'pro', chapterLocks: buildDefaultLocks(),
examRooms: [{ code: '612', title: 'آزمون جامع فصل ۱ و ۲ علوم', subject: 'science', active: true, createdAt: 'امروز' }],
assignments: [{ id: 'asg_1', title: 'تمرین کسر و عددهای اعشاری', subject: 'math', due: 'چهارشنبه ساعت ۲۰' }]
},
{
id: 't_demo4', name: 'خانم قاسمی', school: 'دبستان معارف', grade: 'چهارم', className: '۴/۲', code: '2026',
subscriptionTier: 'free', chapterLocks: buildDefaultLocks('چهارم'),
examRooms: [{ code: '420', title: 'آزمون هدیه‌های آسمان کلاس ۴/۲', subject: 'hedyeh', active: true, createdAt: 'امروز' }],
assignments: []
}
],
students: [
...CLASS_6_1_STUDENTS.map((st, i) => createStudentRecord('s_61_' + st.row, 't_akbari', st.name, st.code, i)),
...CLASS_4_2_STUDENTS.map((st, i) => createStudentRecord('s_42_' + st.row, 't_demo4', st.name, st.code, i))
]
};
const seeded = this.normalize(initial);
try { localStorage.setItem(DB_KEY, JSON.stringify(seeded)); } catch (e) {}
return seeded;
},
normalize(db) {
const hasVisualDefs = (typeof BANNER_THEMES !== 'undefined' && typeof NAME_FONTS !== 'undefined' && typeof AVATAR_PARTS !== 'undefined');
const validBgs = hasVisualDefs ? new Set(BANNER_THEMES.map(b => b.id)) : null;
const validFts = hasVisualDefs ? new Set(NAME_FONTS.map(f => f.id)) : null;
const allValidPartIds = hasVisualDefs ? new Set(Object.values(AVATAR_PARTS).flat().map(p => p.id)) : null;
(db.students || []).forEach((st) => {
if (!st.avatarConfig || typeof st.avatarConfig !== 'object') {
st.avatarConfig = createBlankAvatarConfig();
} else {
const def = createBlankAvatarConfig();
st.avatarConfig = { ...def, ...st.avatarConfig };
}
const legacyHairToHat = { hair_cap: 'hat_cap', hair_ninja: 'hat_ninja', hair_wizard: 'hat_wizard', hair_crown: 'hat_crown' };
if (st.avatarConfig && legacyHairToHat[st.avatarConfig.hair]) {
st.avatarConfig.hat = legacyHairToHat[st.avatarConfig.hair];
st.avatarConfig.hair = 'hair_short';
}
const mappedPrevParts = Array.isArray(st.ownedParts)
? st.ownedParts.map(id => legacyHairToHat[id] || id).filter(id => !allValidPartIds || allValidPartIds.has(id))
: [];
st.ownedParts = Array.from(new Set([...DEFAULT_FREE_PARTS, ...mappedPrevParts]));
if (!st.bannerTheme || (validBgs && !validBgs.has(st.bannerTheme))) st.bannerTheme = 'default';
const prevBg = Array.isArray(st.ownedBanners) ? st.ownedBanners.filter(id => !validBgs || validBgs.has(id)) : [];
st.ownedBanners = Array.from(new Set(['default', ...prevBg, st.bannerTheme]));
if (!st.nameStyle || (validFts && !validFts.has(st.nameStyle))) st.nameStyle = 'normal';
const prevFt = Array.isArray(st.ownedFonts) ? st.ownedFonts.filter(id => !validFts || validFts.has(id)) : [];
st.ownedFonts = Array.from(new Set(['normal', ...prevFt, st.nameStyle]));
if (typeof st.bio !== 'string') st.bio = '';
const fallbackCode = toEnDigits(String(st.code || '')).trim();
if (!st.username || !String(st.username).trim()) st.username = fallbackCode;
if (!st.password || !String(st.password).trim()) st.password = fallbackCode;
if (!st.code || !String(st.code).trim()) st.code = st.username;
});
(db.teachers || []).forEach(t => {
if (t.id === 't_akbari') {
if (!t.code || t.code === '1405' || t.code === '7401') t.code = '740011';
t.isAdmin = true;
} else {
t.isAdmin = !!t.isAdmin;
}
if (!Array.isArray(t.codeHistory)) t.codeHistory = [];
const tFallback = toEnDigits(String(t.code || '')).trim();
if (!t.username || !String(t.username).trim()) t.username = tFallback;
if (!t.password || !String(t.password).trim()) t.password = tFallback;
if (!t.code || !String(t.code).trim()) t.code = t.username;
const gradeSubjs = getSubjectsForGrade(t.grade);
if (!t.chapterLocks || typeof t.chapterLocks !== 'object') t.chapterLocks = buildDefaultLocks(t.grade);
gradeSubjs.forEach(s => {
if (!Array.isArray(t.chapterLocks[s.id])) t.chapterLocks[s.id] = s.chapters.map((_, i) => i < 2);
while (t.chapterLocks[s.id].length < s.chapters.length) t.chapterLocks[s.id].push(false);
});
if (!t.gameSettings || typeof t.gameSettings !== 'object') t.gameSettings = { enabled: true, requireAssignment: false };
if (typeof t.gameSettings.enabled !== 'boolean') t.gameSettings.enabled = true;
if (typeof t.gameSettings.requireAssignment !== 'boolean') t.gameSettings.requireAssignment = false;
if (!Array.isArray(t.appeals)) t.appeals = [];
if (!Array.isArray(t.questionAppeals)) t.questionAppeals = [];
if (!t.questionOverrides || typeof t.questionOverrides !== 'object') t.questionOverrides = {};
const movedQ = t.appeals.filter(a => a && (a.appealKind === 'question' || a.questionSnapshot || String(a.topic || '').startsWith('[سوال]')));
if (movedQ.length) {
const existingIds = new Set(t.questionAppeals.map(x => x.id));
movedQ.forEach(mq => { if (!existingIds.has(mq.id)) t.questionAppeals.unshift(mq); });
t.appeals = t.appeals.filter(a => !movedQ.includes(a));
}
if (!t.announcement || typeof t.announcement !== 'object') t.announcement = { text: '', updatedAt: '' };
if (typeof t.announcement.text !== 'string') t.announcement.text = '';
if (typeof t.announcement.updatedAt !== 'string') t.announcement.updatedAt = '';
if (!Array.isArray(t.examRooms)) t.examRooms = [];
t.examRooms.forEach((r, idx) => {
if (!r.id) r.id = 'room_' + t.id + '_' + r.code + '_' + idx;
if (!r.subject) r.subject = 'science';
if (typeof r.durationMin !== 'number') r.durationMin = 10;
if (!r.submissions || typeof r.submissions !== 'object') r.submissions = {};
if (!Array.isArray(r.customQuestions)) r.customQuestions = [];
});
});
const t4 = (db.teachers || []).find(t => t.id === 't_demo4');
if (t4) {
if (t4.name === 'خانم قاسمی (کلاس آزمایشی)') t4.name = 'خانم قاسمی';
if (t4.school === 'دبستان معرفت') t4.school = 'دبستان معارف';
const cur42 = (db.students || []).filter(s => s.classId === 't_demo4');
const demoCodes = new Set(['4101', '4102', '4103']);
if (cur42.length === 0 || (cur42.length <= 3 && cur42.every(s => demoCodes.has(String(s.code))))) {
db.students = (db.students || []).filter(s => s.classId !== 't_demo4');
CLASS_4_2_STUDENTS.forEach((st, i) => {
db.students.push(createStudentRecord('s_42_' + st.row, 't_demo4', st.name, st.code, i));
});
} else if (cur42.length <= 3) {
const existingIds = new Set((db.students || []).map(s => s.id));
const existingCodes = new Set((db.students || []).map(s => String(s.code)));
CLASS_4_2_STUDENTS.forEach((st, i) => {
const sid = 's_42_' + st.row;
if (!existingIds.has(sid) && !existingCodes.has(String(st.code))) {
db.students.push(createStudentRecord(sid, 't_demo4', st.name, st.code, i));
}
});
}
}
const t6 = (db.teachers || []).find(t => t.id === 't_akbari');
if (t6) {
const cur61 = (db.students || []).filter(s => s.classId === 't_akbari');
if (cur61.length <= 3) {
const existingIds = new Set((db.students || []).map(s => s.id));
const existingCodes = new Set((db.students || []).map(s => String(s.code)));
CLASS_6_1_STUDENTS.forEach((st, i) => {
const sid = 's_61_' + st.row;
if (!existingIds.has(sid) && !existingCodes.has(String(st.code))) {
db.students.push(createStudentRecord(sid, 't_akbari', st.name, st.code, i));
}
});
}
}
if (!Array.isArray(db.adminQuestionAppeals)) db.adminQuestionAppeals = [];
if (!Array.isArray(db.supportTickets)) db.supportTickets = [];
if (!Array.isArray(db.auditLogs)) db.auditLogs = [];
const V2_GAME_KEYS = ['fraction_scale', 'math_workshop', 'farsi_game', 'amirza', 'crossword', 'brain_duel'];
(db.students || []).forEach(st => {
if (!Array.isArray(st.rewardAlerts)) st.rewardAlerts = [];
if ((st.gamesHubVer || 0) < 2) {
st.gameRecords = {};
V2_GAME_KEYS.forEach(k => { st.gameRecords[k] = 0; });
st.gameProgress = {};
st.gameStats = { played: 0, wins: 0, totalGameScore: 0 };
st.gameDailyCoins = { date: getTodayKey(), earned: 0 };
delete st.amirzaStageIdx;
delete st.crosswordStageIdx;
delete st.lastWheelDate;
st.gamesHubVer = 2;
} else {
if (!st.gameRecords || typeof st.gameRecords !== 'object') st.gameRecords = {};
V2_GAME_KEYS.forEach(k => { if (typeof st.gameRecords[k] !== 'number') st.gameRecords[k] = 0; });
if (!st.gameProgress || typeof st.gameProgress !== 'object') st.gameProgress = {};
if (!st.gameStats || typeof st.gameStats !== 'object') st.gameStats = { played: 0, wins: 0, totalGameScore: 0 };
}
});
db.version = 10;
return db;
},
save(db, syncMode = 'auto') { if (typeof isGuestMode === 'function' && isGuestMode()) return; try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {} if (typeof CloudSync !== 'undefined') CloudSync.schedulePush(syncMode); },
generateUniqueStudentCode(db) {
const used = new Set([...db.students.map(s => s.code), ...db.teachers.map(t => t.code)]);
for (let i = 0; i < 5000; i++) {
const code = String(Math.floor(1000 + Math.random() * 9000));
if (!used.has(code)) return code;
}
return String(Math.floor(1000 + Math.random() * 9000));
}
};
let currentSession = null;
let _realDbBackup = null;
let guestActionsUsed = 0;
let DB = DataService.load();
let studentTab = 'home';
let teacherTab = 'overview';
let selectedSubject = 'math';
let lbMode = 'xp';
let lbSubjectFilter = 'all';
let lbSubjectMenuOpen = false;
let parentSummaryExpanded = false;
let profileSubTab = 'shop';
let shopSection = 'avatars';
let shopPartCat = 'outfit';
let shopOwnedFilter = 'all';
let editingBio = false;
let svgUidCounter = 0;
const savedTabScrolls = {};
function captureTabScrolls() {
document.querySelectorAll('[data-scroll-id]').forEach(el => {
savedTabScrolls[el.dataset.scrollId] = el.scrollLeft;
});
}
function restoreTabScrolls() {
document.querySelectorAll('[data-scroll-id]').forEach(el => {
const id = el.dataset.scrollId;
if (savedTabScrolls[id] !== undefined) {
el.scrollLeft = savedTabScrolls[id];
}
});
}
let failedAttempts = 0;
let lockoutUntil = 0;
let lockTimerInterval = null;
function escapeHtml(str) {
return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function toEnDigits(str) {
return String(str || '').replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();
}
function toFaNum(num) { return Number(num || 0).toLocaleString('fa-IR'); }
function uniquifySvg(svgStr) {
const prefix = 'u' + (++svgUidCounter) + '_';
return svgStr
.replace(/id="([^"]+)"/g, `id="${prefix}$1"`)
.replace(/url\(#([^)]+)\)/g, `url(#${prefix}$1)`)
.replace(/(xlink:)?href="#([^"]+)"/g, `$1href="#${prefix}$2"`);
}
function showToast(msg) {
const el = document.getElementById('toast');
el.textContent = msg;
el.classList.add('show');
clearTimeout(el._t);
el._t = setTimeout(() => el.classList.remove('show'), 2600);
}
function showAuthAlert(msg, type = 'danger') {
const box = document.getElementById('authAlert');
box.className = `alert-box alert-${type}`;
box.innerHTML = `<span>${type === 'danger' ? '⚠️' : '✅'}</span><span>${escapeHtml(msg)}</span>`;
box.classList.remove('hidden');
}
function hideAuthAlert() { document.getElementById('authAlert').classList.add('hidden'); }
function initTheme() {
const saved = localStorage.getItem(THEME_KEY);
applyTheme(saved === 'dark' ? 'dark' : 'light', false);
}
function applyTheme(theme, playSound = true) {
const clean = theme === 'dark' ? 'dark' : 'light';
const docEl = document.documentElement;
docEl.setAttribute('data-theme', clean);
docEl.style.colorScheme = clean === 'dark' ? 'dark' : 'only light';
const mcs = document.getElementById('metaColorScheme');
if (mcs) mcs.setAttribute('content', clean === 'dark' ? 'dark' : 'only light');
const mtc = document.getElementById('metaThemeColor');
if (mtc) mtc.setAttribute('content', clean === 'dark' ? '#0d1117' : '#edf4fb');
localStorage.setItem(THEME_KEY, clean);
const icoKey = clean === 'dark' ? 'sun' : 'moon';
const b1 = document.getElementById('authThemeBtn');
const b2 = document.getElementById('teacherThemeBtn');
if (b1 && b1.dataset.curIco !== icoKey) { b1.innerHTML = uiIcon(icoKey, 'sm'); b1.dataset.curIco = icoKey; }
if (b2 && b2.dataset.curIco !== icoKey) { b2.innerHTML = uiIcon(icoKey, 'sm'); b2.dataset.curIco = icoKey; }
hydrateStaticUiIcons();
if (typeof renderSidebarContent === 'function' && document.getElementById('appSidebar')?.classList.contains('open')) {
if (typeof renderSidebarContent === 'function') renderSidebarContent();
}
if (playSound) SoundFX.click();
}
function toggleTheme() {
applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
if (currentSession?.role === 'student' && studentTab === 'profile' && profileSubTab === 'settings') {
if (typeof renderStudentView === "function") renderStudentView();
}
}
function switchAuthRole(role) {
hideAuthAlert();
document.getElementById('tabRoleStudent').classList.toggle('active', role === 'student');
document.getElementById('tabRoleTeacher').classList.toggle('active', role === 'teacher');
document.getElementById('studentLoginForm').classList.toggle('hidden', role !== 'student');
document.getElementById('teacherAuthArea').classList.toggle('hidden', role !== 'teacher');
document.getElementById('authCardBox')?.classList.toggle('is-teacher-role', role === 'teacher');
}
function fillStudentCode(code) {
const u = document.getElementById('studentUsernameInput');
const p = document.getElementById('studentPasswordInput');
if (u) u.value = code;
if (p) p.value = code;
if (u) u.focus();
}
function fillTeacherCode(code) {
const u = document.getElementById('teacherUsernameInput');
const p = document.getElementById('teacherPasswordInput');
if (u) u.value = code;
if (p) p.value = code;
if (u) u.focus();
}
function startLockoutCountdown() {
const btn = document.getElementById('studentLoginBtn');
btn.disabled = true;
clearInterval(lockTimerInterval);
lockTimerInterval = setInterval(() => {
const rem = Math.ceil((lockoutUntil - Date.now()) / 1000);
if (rem <= 0) {
clearInterval(lockTimerInterval); failedAttempts = 0; btn.disabled = false; hideAuthAlert();
} else {
showAuthAlert(`به دلیل ۵ تلاش ناموفق، ورود به مدت ${toFaNum(rem)} ثانیه قفل شد.`, 'danger');
}
}, 500);
}
async function handleStudentLogin(e) {
if (e && typeof e.preventDefault === 'function') e.preventDefault();
if (Date.now() < lockoutUntil) return;
const btn = document.getElementById('studentLoginBtn');
const rawUser = toEnDigits(document.getElementById('studentUsernameInput')?.value || '').trim();
const rawPass = toEnDigits(document.getElementById('studentPasswordInput')?.value || '').trim();
const normUser = normalizeUsername(rawUser);
if (!normUser || !rawPass) {
SoundFX.error();
showAuthAlert('لطفاً نام کاربری و رمز عبور خودت را کامل وارد کن.', 'danger');
return;
}
setBtnLoading(btn, true, 'در حال ورود به کلاس...');
try {
let student = null;
let fetchedFromServer = false;
let serverStatus = 'offline';
if (CloudSync.isConfigured() && navigator.onLine !== false) {
setBtnLoading(btn, true, 'در حال اتصال سریع به سرور...');
const res = await CloudSync.findStudentByCredentials(rawUser, rawPass);
serverStatus = res.status;
if (res.status === 'ok' && res.user) {
student = res.user;
fetchedFromServer = true;
}
}
let localWrongPass = false;
if (!student && serverStatus !== 'wrong_password') {
const cand = DB.students.find(s => normalizeUsername(getUserUsername(s)) === normUser);
if (cand) {
if (toEnDigits(getUserPassword(cand)) === rawPass) student = cand;
else localWrongPass = true;
}
}
if (!student) {
SoundFX.error();
failedAttempts++;
const isWrongPass = serverStatus === 'wrong_password' || localWrongPass;
if (failedAttempts >= 5) {
lockoutUntil = Date.now() + 30000;
startLockoutCountdown();
AuditLog.record({
category: 'security',
severity: 'alert',
actorRole: 'guest',
actorId: 'guest',
actorName: 'ورود ناموفق دانش‌آموز',
classId: 'system',
actionTitle: '🚨 قفل ورود (۵ تلاش ناموفق)',
details: `۵ بار تلاش ناموفق برای ورود دانش‌آموز (نام کاربری واردشده: ${rawUser.slice(0, 24)}). ورود به مدت ۳۰ ثانیه قفل شد.`
});
} else {
const errTxt = isWrongPass
? `رمز عبور اشتباه است (${toFaNum(5 - failedAttempts)} تلاش باقی‌مانده).`
: `نام کاربری یا رمز عبور اشتباه است (${toFaNum(5 - failedAttempts)} تلاش باقی‌مانده).`;
showAuthAlert(errTxt, 'danger');
}
return;
}
SoundFX.unlock();
failedAttempts = 0;
currentSession = { role: 'student', id: student.id };
localStorage.setItem(SESSION_KEY, JSON.stringify(currentSession));
studentTab = 'home';
const _stTeacher = DB.teachers.find(t => t.id === student.classId);
setBtnLoading(btn, true, `در حال بارگذاری کلاس و کتاب‌های پایه ${_stTeacher?.grade || 'ششم'}...`);
const [_okShared, _okStu] = await Promise.all([
ModuleLoader.ensure('app-shared.js'),
ModuleLoader.ensure('student.js'),
BankLoader.ensure(_stTeacher?.grade || 'ششم')
]);
if (!_okShared || !_okStu) {
SoundFX.error();
showAuthAlert('خطا در بارگذاری فایل‌های سامانه! اتصال اینترنت را بررسی کرده و دوباره تلاش کن.', 'danger');
return;
}
const _suEl = document.getElementById('studentUsernameInput'); if (_suEl) _suEl.value = '';
const _spEl = document.getElementById('studentPasswordInput'); if (_spEl) { _spEl.value = ''; _spEl.classList.add('pass-masked'); }
enterApp();
showToast(`خوش اومدی ${student.name}! 🎉`);
if (CloudSync.isConfigured() && !fetchedFromServer) CloudSync.pull(true, true);
} finally {
if (Date.now() >= lockoutUntil) setBtnLoading(btn, false);
}
}
let teacherDashCodeVisible = false;
function toggleTeacherLoginPass() {
togglePassVisibility('teacherPasswordInput', 'teacherPassEyeBtn');
}
function toggleTeacherDashCode() {
SoundFX.click();
teacherDashCodeVisible = !teacherDashCodeVisible;
if (typeof renderTeacherView === 'function') renderTeacherView();
}
async function handleTeacherLogin(e) {
if (e && typeof e.preventDefault === 'function') e.preventDefault();
const btn = document.getElementById('teacherLoginBtn');
const rawUser = toEnDigits(document.getElementById('teacherUsernameInput')?.value || '').trim();
const rawPass = toEnDigits(document.getElementById('teacherPasswordInput')?.value || '').trim();
const normUser = normalizeUsername(rawUser);
if (!normUser || !rawPass) {
SoundFX.error();
showAuthAlert('لطفاً نام کاربری و رمز عبور معلم را کامل وارد کنید.', 'danger');
return;
}
setBtnLoading(btn, true, 'در حال ورود به داشبورد...');
try {
let teacher = null;
let fetchedFromServer = false;
let serverStatus = 'offline';
if (CloudSync.isConfigured() && navigator.onLine !== false) {
setBtnLoading(btn, true, 'در حال اتصال سریع به سرور...');
const res = await CloudSync.findTeacherByCredentials(rawUser, rawPass);
serverStatus = res.status;
if (res.status === 'ok' && res.user) {
teacher = res.user;
fetchedFromServer = true;
}
}
let localWrongPass = false;
if (!teacher && serverStatus !== 'wrong_password') {
const cand = DB.teachers.find(t => normalizeUsername(getUserUsername(t)) === normUser);
if (cand) {
if (toEnDigits(getUserPassword(cand)) === rawPass) teacher = cand;
else localWrongPass = true;
}
}
if (!teacher) {
SoundFX.error();
AuditLog.record({
category: 'security',
severity: 'alert',
actorRole: 'guest',
actorId: 'guest',
actorName: 'ورود ناموفق معلم',
classId: 'system',
actionTitle: '🚨 ورود ناموفق پنل معلم',
details: `تلاش ناموفق برای ورود به پنل معلم با نام کاربری «${rawUser.slice(0, 24)}».`
});
showAuthAlert(
(serverStatus === 'wrong_password' || localWrongPass)
? 'رمز عبور معلم اشتباه است. لطفاً دوباره بررسی کنید.'
: 'نام کاربری یا رمز عبور معلم اشتباه است.',
'danger'
);
return;
}
SoundFX.unlock();
currentSession = { role: 'teacher', id: teacher.id };
localStorage.setItem(SESSION_KEY, JSON.stringify(currentSession));
teacherTab = 'overview';
setBtnLoading(btn, true, `در حال بارگذاری پنل معلم و بانک پایه ${teacher.grade || 'ششم'}...`);
const [_okSharedT, _okTea] = await Promise.all([
ModuleLoader.ensure('app-shared.js'),
ModuleLoader.ensure('teacher.js'),
BankLoader.ensure(teacher.grade || 'ششم')
]);
if (!_okSharedT || !_okTea) {
SoundFX.error();
showAuthAlert('خطا در بارگذاری فایل‌های پنل معلم! اتصال اینترنت را بررسی کرده و دوباره تلاش کنید.', 'danger');
return;
}
const _tuEl = document.getElementById('teacherUsernameInput'); if (_tuEl) _tuEl.value = '';
const _tpEl = document.getElementById('teacherPasswordInput'); if (_tpEl) { _tpEl.value = ''; _tpEl.classList.add('pass-masked'); }
enterApp();
showToast(`خوش آمدید ${teacher.name} 👋`);
if (CloudSync.isConfigured() && !fetchedFromServer) CloudSync.pull(true, true);
} finally {
setBtnLoading(btn, false);
}
}
function logout() {
if (typeof LivePresence !== 'undefined') {
if (currentSession?.role === 'student') LivePresence.markStudentOfflineBeacon();
LivePresence.stop();
}
if (typeof CloudSync !== 'undefined') {
if (CloudSync.pushTimer) {
clearTimeout(CloudSync.pushTimer); CloudSync.pushTimer = null; CloudSync.pushNow('auto');
}
CloudSync.stopRealtime();
}
if (typeof onboardingActive !== 'undefined' && onboardingActive && typeof closeOnboardingGuide === 'function') closeOnboardingGuide(true);
if (simTimerInterval) { clearInterval(simTimerInterval); simTimerInterval = null; }
if (streakClockInterval) { clearInterval(streakClockInterval); streakClockInterval = null; }
if (typeof stopActiveGameLoops === 'function') stopActiveGameLoops();
if (mainExamTimerInterval) { clearInterval(mainExamTimerInterval); mainExamTimerInterval = null; }
if (asgTimerInterval) { clearInterval(asgTimerInterval); asgTimerInterval = null; }
document.body.classList.remove('exam-locked-ui');
activeStage = null;
SoundFX.whoosh();
const wasGuest = isGuestMode();
currentSession = null; editingBio = false; _lastMainRenderedHtml = ''; _tpMountedTeacherId = null;
guestActionsUsed = 0;
if (wasGuest && _realDbBackup) { DB = _realDbBackup; _realDbBackup = null; }
localStorage.removeItem(SESSION_KEY);
document.body.classList.remove('teacher-mode', 'games-fantasy-mode');
document.body.classList.add('auth-mode');
document.getElementById('appShell').classList.add('hidden');
document.getElementById('teacherMobileDock')?.classList.add('hidden');
if (typeof closeTeacherMoreSheet === 'function') closeTeacherMoreSheet();
document.getElementById('authView').classList.remove('hidden');
const su = document.getElementById('studentUsernameInput'); if (su) su.value = '';
const sp = document.getElementById('studentPasswordInput'); if (sp) { sp.value = ''; sp.type = 'text'; sp.classList.add('pass-masked'); }
const spe = document.getElementById('studentPassEyeBtn'); if (spe) spe.innerHTML = uiIcon('eye', 'sm');
const tu = document.getElementById('teacherUsernameInput'); if (tu) tu.value = '';
const tp = document.getElementById('teacherPasswordInput'); if (tp) { tp.value = ''; tp.type = 'text'; tp.classList.add('pass-masked'); }
const tpe = document.getElementById('teacherPassEyeBtn'); if (tpe) tpe.innerHTML = uiIcon('eye', 'sm');
teacherDashCodeVisible = false;
hideAuthAlert();
closeSidebar(true);
}
const GUEST_MAX_ACTIONS = 8;
function isGuestMode() {
try { return !!(currentSession && currentSession.isGuest); } catch (e) { return false; }
}
function getGuestRemainingActions() {
return Math.max(0, GUEST_MAX_ACTIONS - guestActionsUsed);
}
function renderGuestBannerHtml() {
if (!isGuestMode()) return '';
const rem = getGuestRemainingActions();
const roleLbl = currentSession.role === 'teacher' ? 'معلم مهمان' : 'دانش‌آموز مهمان';
const exhausted = rem <= 0;
return `
        <div class="guest-mode-banner ${exhausted ? 'exhausted' : ''}">
          <div style="min-width:0; flex:1;">
            <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap; margin-bottom:3px;">
              <strong style="font-size:0.9rem;">👀 حالت بازدید مهمان (${roleLbl})</strong>
              <span class="guest-quota-pill">${exhausted ? '⏳ سقف بازدید تکمیل شد' : `⚡ باقیمانده: ${toFaNum(rem)} از ${toFaNum(GUEST_MAX_ACTIONS)} فعالیت`}</span>
            </div>
            <div class="section-sub" style="font-size:0.74rem; line-height:1.55;">
              ${exhausted
? 'سقف فعالیت‌های رایگان نسخه مهمان به پایان رسید. برای فعال‌سازی پنل کامل و بدون محدودیت با طراح سایت در ارتباط باشید.'
: 'برخی امکانات کلیدی (چاپ PDF، آزمون زنده، خرید فروشگاه و ذخیره ابری) در نسخه مهمان قفل هستند.'}
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <button type="button" class="mini-btn green" style="padding:7px 11px;" onclick="openDesignerContactModal()">👨‍💻 سفارش پنل کامل</button>
            <button type="button" class="mini-btn" style="padding:7px 11px; background:var(--danger-soft); color:var(--danger);" onclick="logout()">🚪 خروج</button>
          </div>
        </div>
      `;
}
function openGuestLockedModal(featureTitle = 'این قابلیت', isExhausted = false) {
SoundFX.error();
document.getElementById('actionModalContent').innerHTML = `
        <div style="text-align:center; padding:6px 4px;">
          <div style="font-size:44px; margin-bottom:6px;">${isExhausted ? '⏳' : '🔒'}</div>
          <h3 style="font-size:1.05rem; font-weight:900; margin-bottom:6px;">
            ${isExhausted ? 'سقف استفاده از نسخه مهمان به پایان رسید' : `${escapeHtml(featureTitle)} در نسخه مهمان قفل است`}
          </h3>
          <p class="section-sub" style="line-height:1.75; margin-bottom:14px;">
            ${isExhausted
? `شما از هر ${toFaNum(GUEST_MAX_ACTIONS)} فعالیت نمایشی نسخه مهمان استفاده کردید. برای دریافت پنل کامل، اختصاصی و بدون محدودیت برای کلاس یا مدرسه خود با طراح سایت تماس بگیرید:`
: `شما در حال بازدید با <strong>حساب مهمان</strong> هستید. برای دسترسی کامل به آزمون زنده، چاپ PDF آزمون‌ساز، کارنامه‌های ابری و فروشگاه سکه، با طراح سایت در ارتباط باشید:`}
          </p>
          ${getDesignerContactCardsHtml()}
          <div style="display:flex; gap:8px; margin-top:14px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">بستن</button>
            <button type="button" class="btn-primary btn-danger" style="flex:1;" onclick="closeActionModal(false); logout();">🚪 خروج از مهمان</button>
          </div>
        </div>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function consumeGuestAction(featureName = 'این فعالیت') {
if (!isGuestMode()) return true;
if (guestActionsUsed >= GUEST_MAX_ACTIONS) {
openGuestLockedModal(featureName, true);
return false;
}
guestActionsUsed++;
if (guestActionsUsed === GUEST_MAX_ACTIONS) {
showToast('⚠️ آخرین فعالیت رایگان نسخه مهمان شما شروع شد!');
} else {
showToast(`👀 بازدید مهمان • ${toFaNum(GUEST_MAX_ACTIONS - guestActionsUsed)} فعالیت نمایشی دیگر باقی مانده`);
}
return true;
}
function buildGuestDemoDb() {
const locks = {};
CURRICULUM_BY_GRADE['ششم'].forEach(s => {
locks[s.id] = s.chapters.map((_, i) => i < 2);
});
const guestTeacher = {
id: 't_guest_demo',
name: 'آقای نمونه (معلم مهمان)',
code: 'guest_teacher',
username: 'guest_teacher',
password: '••••',
school: 'دبستان هوشمند پله پله (نسخه نمایشی)',
grade: 'ششم',
className: '۶/نمایشی',
isAdmin: false,
chapterLocks: locks,
announcement: {
id: 'ann_guest_1',
text: 'خوش آمدید! 🌟 این یک اطلاعیه نمونه در نسخه مهمان است تا ظاهر تابلو اعلانات کلاس را ببینید.',
updatedAt: getCurrentJalaliDateStr()
},
assignments: [
{
id: 'asg_guest_1',
title: 'تمرین نمونه کسرها و الگوها',
subject: 'math',
chapterIdx: 0,
chapterIdxs: [0, 1],
diff: 'all',
qCount: 5,
due: 'مهلت نمایشی',
dueTimestamp: Date.now() + 36 * 3600 * 1000
}
],
examRooms: [
{
id: 'room_guest_1',
code: '123',
title: 'آزمون نمایشی میان‌ترم علوم',
subject: 'science',
chapterIdxs: [0, 1],
questionCount: 8,
durationMin: 10,
active: true,
createdAt: getCurrentJalaliDateStr(),
submissions: {}
}
],
appeals: [
{
id: 'ap_guest_1',
studentId: 's_guest_me',
studentName: 'دانش‌آموز مهمان',
reportId: 'rep_g1',
reportTitle: 'شبیه‌ساز نمونه ریاضی — فصل ۱',
reportPercent: 85,
topic: 'سوال شماره ۲ نیاز به بررسی دارد',
message: 'سلام آقا، این یک اعتراض نمونه برای نمایش ظاهر بخش اعتراضات است.',
status: 'replied',
teacherReply: 'سلام عزیز دلم! بررسی شد و عالی توضیح دادی 🌟',
createdAt: getCurrentJalaliDateStr()
}
],
questionAppeals: [],
questionOverrides: {},
gameSettings: { enabled: true, requireAssignment: false }
};
const makeGuestStu = (id, name, code, xp, coins, streak, banner, font, idx) => {
const st = createStudentRecord(id, 't_guest_demo', name, code, idx);
st.xp = xp;
st.coins = coins;
st.streak = streak;
st.bannerTheme = banner;
st.nameStyle = font;
st.subjectXp = { math: Math.round(xp * 0.4), farsi: Math.round(xp * 0.25), science: Math.round(xp * 0.2), hedyeh: Math.round(xp * 0.15) };
st.reports = [
{ id: 'rep_' + id + '_1', title: 'شبیه‌ساز ریاضی — فصل ۱', subject: 'math', percent: 90, correct: 9, total: 10, date: getCurrentJalaliDateStr(), month: JALALI_MONTHS[9] || 'دی', items: [] },
{ id: 'rep_' + id + '_2', title: 'تمرین علوم — فصل ۲', subject: 'science', percent: 80, correct: 8, total: 10, date: getCurrentJalaliDateStr(), month: JALALI_MONTHS[9] || 'دی', items: [] }
];
st.gameTickets = 2;
return st;
};
const sMe = makeGuestStu('s_guest_me', 'دانش‌آموز مهمان', '0000', 1850, 1250, 5, 'aurora', 'ice', 0);
sMe.bio = 'در حال بازدید از امکانات آموزشی پله پله 🚀';
const s2 = makeGuestStu('s_guest_2', 'آرش محمدی', '0001', 3920, 2400, 9, 'galaxy', 'gold', 1);
const s3 = makeGuestStu('s_guest_3', 'سارا رضایی', '0002', 2680, 1800, 7, 'sakura', 'glow', 2);
const s4 = makeGuestStu('s_guest_4', 'امیرحسین کریمی', '0003', 1420, 950, 4, 'default', 'normal', 3);
const s5 = makeGuestStu('s_guest_5', 'نیلا احمدی', '0004', 980, 620, 3, 'ocean', 'normal', 4);
const s6 = makeGuestStu('s_guest_6', 'پرهام حسینی', '0005', 640, 410, 2, 'default', 'normal', 5);
return {
version: 9,
teachers: [guestTeacher],
students: [sMe, s2, s3, s4, s5, s6],
adminQuestionAppeals: [],
supportTickets: [],
auditLogs: []
};
}
async function enterGuestMode(role) {
SoundFX.unlock();
if (typeof CloudSync !== 'undefined') CloudSync.stopRealtime();
if (typeof LivePresence !== 'undefined') LivePresence.stop();
if (!_realDbBackup) _realDbBackup = DB;
DB = buildGuestDemoDb();
guestActionsUsed = 0;
_tpMountedTeacherId = null;
_lastMainRenderedHtml = '';
if (role === 'teacher') {
currentSession = { role: 'teacher', id: 't_guest_demo', isGuest: true };
teacherTab = 'overview';
} else {
currentSession = { role: 'student', id: 's_guest_me', isGuest: true };
studentTab = 'home';
}
AppLoader.show(role === 'teacher' ? 'در حال آماده‌سازی پنل معلم مهمان...' : 'در حال آماده‌سازی کلاس دانش‌آموز مهمان...');
try {
const [_okGS, _okGR] = await Promise.all([
ModuleLoader.ensure('app-shared.js'),
ModuleLoader.ensure(role === 'teacher' ? 'teacher.js' : 'student.js'),
BankLoader.ensure('ششم')
]);
if (!_okGS || !_okGR) {
SoundFX.error();
showToast('⚠️ خطا در بارگذاری فایل‌های حالت مهمان — دوباره تلاش کنید.');
if (_realDbBackup) { DB = _realDbBackup; _realDbBackup = null; }
currentSession = null;
return;
}
enterApp();
} finally {
AppLoader.hide();
}
showToast(`👀 خوش آمدید! شما با حساب ${role === 'teacher' ? 'معلم مهمان' : 'دانش‌آموز مهمان'} وارد شدید (${toFaNum(GUEST_MAX_ACTIONS)} فعالیت نمایشی رایگان).`);
}
function getCurrentStudent() { return DB.students.find(s => s.id === currentSession?.id); }
function getCurrentTeacher() {
if (currentSession?.role === 'teacher') return DB.teachers.find(t => t.id === currentSession.id);
const st = getCurrentStudent();
return st ? DB.teachers.find(t => t.id === st.classId) : null;
}
function enterApp() {
if (!window._visualsNormalizedOnce && typeof AVATAR_PARTS !== 'undefined') {
window._visualsNormalizedOnce = true;
DataService.normalize(DB);
}
syncActiveCurriculum();
document.body.classList.remove('auth-mode');
document.getElementById('authView').classList.add('hidden');
document.getElementById('appShell').classList.remove('hidden');
if (typeof CloudSync !== 'undefined') CloudSync.updatePill(CloudSync.status, true);
if (currentSession.role === 'student') {
document.body.classList.remove('teacher-mode', 'games-fantasy-mode');
document.getElementById('studentBottomNav').classList.remove('hidden');
document.getElementById('teacherMobileDock')?.classList.add('hidden');
document.getElementById('studentTopStats').classList.remove('hidden');
document.getElementById('teacherTopActions').classList.add('hidden');
const persisted = typeof loadPersistedMainExam === 'function' ? loadPersistedMainExam() : null;
if (persisted && persisted.studentId === currentSession.id) {
const t = getCurrentTeacher();
const rm = t && (t.examRooms || []).find(r => r.id === persisted.roomId);
if (rm && !(rm.submissions && rm.submissions[currentSession.id])) {
startMainExamSession(rm, persisted);
if (typeof LivePresence !== 'undefined') LivePresence.start();
showToast('🔄 آزمون نیمه‌تمام تو بازیابی شد!');
return;
} else {
clearPersistedMainExam();
}
}
if (typeof renderStudentView === 'function') renderStudentView();
if (typeof startAssignmentLiveTicker === 'function') startAssignmentLiveTicker();
if (typeof LivePresence !== 'undefined') LivePresence.start();
const stObj = getCurrentStudent();
const tObj = getCurrentTeacher();
if (stObj && !isGuestMode() && typeof isStudentGuideHidden === 'function' && !isStudentGuideHidden(stObj)) {
setTimeout(() => { if (typeof openOnboardingGuide === 'function') openOnboardingGuide(0, false); }, 220);
} else if (stObj && tObj) {
setTimeout(() => {
if (typeof maybeShowRewardAlertPopup === 'function') maybeShowRewardAlertPopup(stObj);
if (document.getElementById('rewardAlertModal')?.classList.contains('hidden')) {
if (typeof maybeShowAnnouncementPopup === 'function') maybeShowAnnouncementPopup(stObj, tObj);
}
}, 260);
}
} else {
teacherTab = 'overview';
savedTabScrolls['teacher-nav'] = 0;
document.body.classList.remove('games-fantasy-mode');
document.body.classList.add('teacher-mode');
const _mtcT = document.getElementById('metaThemeColor');
if (_mtcT) _mtcT.setAttribute('content', document.documentElement.getAttribute('data-theme') === 'dark' ? '#0d1117' : '#edf4fb');
document.getElementById('studentBottomNav').classList.add('hidden');
document.getElementById('teacherMobileDock')?.classList.remove('hidden');
document.getElementById('studentTopStats').classList.add('hidden');
document.getElementById('teacherTopActions').classList.remove('hidden');
if (typeof renderTeacherView === 'function') renderTeacherView();
if (typeof LivePresence !== 'undefined') LivePresence.start();
const tNav = document.querySelector('.teacher-nav');
if (tNav) tNav.scrollLeft = 0;
const curT = getCurrentTeacher();
if (curT && !isGuestMode() && typeof isTeacherGuideHidden === 'function' && !isTeacherGuideHidden(curT)) {
setTimeout(() => { if (typeof openTeacherOnboardingGuide === 'function') openTeacherOnboardingGuide(0, false); }, 260);
}
}
}
let _lastMainRenderedHtml = '';
function closeProfileModal() { SoundFX.click(); document.getElementById('profileModal').classList.add('hidden'); }
let _tpMountedTeacherId = null;
function closeTeacherMoreSheet() {
document.getElementById('teacherMoreBackdrop')?.classList.add('hidden');
const sheet = document.getElementById('teacherMoreSheet');
if (sheet) { sheet.classList.add('hidden'); sheet.setAttribute('aria-hidden', 'true'); }
}
function closeActionModal(playSnd = true) {
if (playSnd) SoundFX.click();
document.getElementById('actionModal').classList.add('hidden');
}
(function syncBrandLogos(){const s=document.getElementById('authLogoImg')?.src;if(!s)return;const t=document.getElementById('topLogoImg'),b=document.getElementById('sidebarLogoImg');if(t)t.src=s;if(b)b.src=s;})();
hydrateStaticUiIcons();
initTheme();
CloudSync.snapshotLocalFingerprints();
CloudSync.bindNetworkListeners();
CloudSync.updatePill(CloudSync.isConfigured() ? 'online' : 'offline');
(async function restoreSession() {
try {
const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
if (saved && saved.role && saved.id) {
currentSession = saved;
const _restT = getCurrentTeacher();
const _roleFile = saved.role === 'teacher' ? 'teacher.js' : 'student.js';
AppLoader.setSplashMsg(saved.role === 'teacher'
? `در حال بارگذاری پنل معلم و بانک پایه ${_restT?.grade || 'ششم'}...`
: `در حال ورود به کلاس و کتاب‌های پایه ${_restT?.grade || 'ششم'}...`);
const [_okRS, _okRR] = await Promise.all([
ModuleLoader.ensure('app-shared.js'),
ModuleLoader.ensure(_roleFile),
BankLoader.ensure(_restT?.grade || 'ششم')
]);
if (!_okRS || !_okRR) { currentSession = null; AppLoader.hideSplash(); return; }
enterApp();
AppLoader.hideSplash();
if (CloudSync.isConfigured()) {
await CloudSync.pull(true, true);
}
} else {
AppLoader.hideSplash();
if (CloudSync.isConfigured()) {
CloudSync.warmup();
}
}
} catch (e) {
AppLoader.hideSplash();
} finally {
AppLoader.hideSplash();
}
})();
