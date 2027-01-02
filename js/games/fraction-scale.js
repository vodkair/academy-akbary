/* === PELEPELE ACADEMY LAZY GAME MODULE: js/games/fraction-scale.js (v6.8 — ترازوی کسر و اعشار) === */
(function () {
  'use strict';

  const GAME_ID = 'fraction_scale';
  const TOTAL_ROUNDS = 8;
  const MAX_LIVES = 3;
  const MAX_HINTS = 3;

  function ensureStyle() {
    if (document.getElementById('pele-fs-css')) return;
    const st = document.createElement('style');
    st.id = 'pele-fs-css';
    st.textContent = `
.fs-wrap{display:flex;flex-direction:column;gap:12px}
.fs-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 13px;border-radius:16px;background:var(--bg-card-inner);border:2px solid var(--border-soft);font-size:0.83rem;font-weight:900}
.fs-hud-group{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fs-pill{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;background:var(--bg-surface);border:1.5px solid var(--border-soft);font-size:0.76rem;font-weight:900}
.fs-pill.sky{background:var(--sky-soft);border-color:rgba(14,165,233,0.4);color:var(--sky)}
.fs-pill.gold{background:var(--gold-soft);border-color:rgba(245,158,11,0.45);color:#b45309}
[data-theme="dark"] .fs-pill.gold{color:#fde047}
.fs-prompt-box{text-align:center;padding:11px 14px;border-radius:18px;background:var(--sky-soft);border:2px solid rgba(14,165,233,0.34)}
.fs-prompt-tag{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;background:var(--bg-surface);border:1.5px solid rgba(14,165,233,0.35);font-size:0.71rem;font-weight:900;color:var(--sky);margin-bottom:5px}
.fs-prompt-title{font-size:0.96rem;font-weight:900;color:var(--text-main);line-height:1.6}
.fs-scale-arena{position:relative;border-radius:22px;padding:14px 10px 10px;background:linear-gradient(180deg,#e0f2fe 0%,#f8fafc 72%,#e2e8f0 100%);border:2px solid var(--border-soft);overflow:hidden;color-scheme:only light}
[data-theme="dark"] .fs-scale-arena{background:linear-gradient(180deg,#0f1f38 0%,#131b2b 72%,#1e293b 100%);border-color:#334155}
.fs-pans-readout{display:grid;grid-template-columns:1fr 1fr;gap:10px;direction:ltr;margin-bottom:4px;position:relative;z-index:2}
.fs-pan-box{background:rgba(255,255,255,0.92);border:2px solid #cbd5e1;border-bottom:4px solid #94a3b8;border-radius:16px;padding:8px 10px;text-align:center;direction:rtl;min-height:74px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;transition:border-color 0.25s,background 0.25s}
[data-theme="dark"] .fs-pan-box{background:rgba(22,27,34,0.92);border-color:#334155;border-bottom-color:#0f172a}
.fs-pan-box.is-target{border-color:#0284c7;border-bottom-color:#0369a1}
.fs-pan-box.is-ok{border-color:#16a34a;border-bottom-color:#15803d;background:rgba(22,163,74,0.14)}
.fs-pan-box.is-bad{border-color:#ef4444;border-bottom-color:#b91c1c;background:rgba(239,68,68,0.12)}
.fs-pan-lbl{font-size:0.69rem;font-weight:900;color:var(--text-muted)}
.fs-pan-val{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:5px;font-size:1.12rem;font-weight:900;color:var(--text-main)}
.fs-pan-chip{display:inline-flex;align-items:center;gap:3px;padding:3px 9px;border-radius:11px;background:var(--sky-soft);border:1.5px solid rgba(14,165,233,0.4);color:var(--text-main);font-size:0.94rem;font-weight:900;cursor:pointer;transition:transform 0.14s}
.fs-pan-chip:hover{transform:scale(0.95);border-color:var(--danger)}
.fs-svg-wrap{width:100%;max-width:390px;margin:0 auto}
.fs-svg-wrap svg{width:100%;height:auto;display:block;overflow:visible}
.fs-beam-g{transform-origin:180px 58px;transition:transform 0.65s cubic-bezier(0.34,1.45,0.64,1)}
.fs-pan-hang-l{transform-origin:84px 58px;transition:transform 0.65s cubic-bezier(0.34,1.45,0.64,1)}
.fs-pan-hang-r{transform-origin:276px 58px;transition:transform 0.65s cubic-bezier(0.34,1.45,0.64,1)}
.fs-frac{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;vertical-align:middle;line-height:1.05;font-weight:900;direction:ltr;unicode-bidi:isolate;margin:0 2px}
.fs-frac .n{display:block;border-bottom:2px solid currentColor;padding:0 5px 1px;font-size:0.86em;min-width:16px;text-align:center}
.fs-frac .d{display:block;padding:1px 5px 0;font-size:0.86em;min-width:16px;text-align:center}
.fs-mixed{display:inline-flex;align-items:center;gap:2px;direction:ltr;unicode-bidi:isolate;font-weight:900;vertical-align:middle}
.fs-mixed .w{font-size:1.08em}
.fs-dec{direction:ltr;unicode-bidi:isolate;font-weight:900;display:inline-block}
.fs-tray-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:0.8rem;font-weight:900;color:var(--text-muted)}
.fs-tray-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
@media (max-width:440px){.fs-tray-grid{gap:7px}}
.fs-tile{border:2px solid var(--border-soft);border-bottom:5px solid var(--border-lip);background:var(--bg-card-inner);color:var(--text-main);border-radius:17px;padding:11px 6px;min-height:64px;font-size:1.06rem;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transition:transform 0.16s var(--spring),border-color 0.16s,background 0.16s,box-shadow 0.16s}
.fs-tile:hover:not(:disabled){transform:translateY(-3px);border-color:var(--sky)}
.fs-tile:active:not(:disabled){transform:translateY(2px);border-bottom-width:2px}
.fs-tile.selected{background:var(--sky-soft);border-color:var(--sky);border-bottom-color:var(--sky-lip);box-shadow:0 6px 16px rgba(14,165,233,0.22)}
.fs-tile.selected::after{content:'✓ روی کفه';font-size:0.64rem;font-weight:900;color:var(--sky)}
.fs-tile:disabled{opacity:0.55;cursor:not-allowed}
.fs-compare-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
@media (max-width:520px){.fs-compare-grid{grid-template-columns:1fr;gap:8px}}
.fs-cmp-btn{border:2px solid var(--border-soft);border-bottom:5px solid var(--border-lip);background:var(--bg-card-inner);color:var(--text-main);border-radius:17px;padding:13px 10px;font-size:0.86rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:transform 0.16s var(--spring),border-color 0.16s,background 0.16s}
.fs-cmp-btn:hover:not(:disabled){transform:translateY(-2px);border-color:var(--sky);background:var(--sky-soft)}
.fs-cmp-btn.ok{background:var(--primary-soft);border-color:var(--primary);border-bottom-color:var(--primary-lip);color:var(--primary)}
.fs-cmp-btn.bad{background:var(--danger-soft);border-color:var(--danger);border-bottom-color:var(--danger-lip);color:var(--danger)}
.fs-actions-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.fs-strip-card{padding:11px 13px;border-radius:16px;background:var(--bg-card-inner);border:1.5px dashed var(--sky);display:flex;flex-direction:column;gap:8px}
.fs-strip-item{display:flex;flex-direction:column;gap:4px}
.fs-strip-meta{display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;font-weight:900;color:var(--text-muted)}
.fs-strip-bars{display:flex;gap:6px;direction:ltr}
.fs-unit-bar{flex:1;height:18px;border-radius:8px;background:var(--bg-surface-2);border:1.5px solid var(--border-soft);overflow:hidden;position:relative}
.fs-unit-fill{height:100%;background:linear-gradient(90deg,#0284c7,#38bdf8);transition:width 0.45s ease}
.fs-unit-fill.right{background:linear-gradient(90deg,#7c3aed,#ec4899)}
.fs-unit-fill.ok{background:linear-gradient(90deg,#16a34a,#4ade80)}
.fs-unit-ticks{position:absolute;inset:0;display:flex;pointer-events:none}
.fs-unit-ticks span{flex:1;border-right:1px solid rgba(15,23,42,0.18)}
.fs-unit-ticks span:last-child{border-right:none}
.fs-fb-box{padding:12px 14px;border-radius:16px;font-size:0.84rem;font-weight:800;line-height:1.75}
.fs-fb-box.ok{background:var(--primary-soft);border:2px solid rgba(22,163,74,0.4);color:var(--text-main)}
.fs-fb-box.bad{background:var(--danger-soft);border:2px solid rgba(239,68,68,0.4);color:var(--text-main)}
`;
    document.head.appendChild(st);
  }

  function toFaDigits(str) {
    return String(str).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  }

  function fmtDec(val) {
    const rounded = Math.round(val * 1000) / 1000;
    const s = String(rounded).replace('.', '/');
    return toFaDigits(s);
  }

  function mkFrac(num, den) {
    return { kind: 'frac', num, den, val: num / den, text: `${toFaDigits(num)}/${toFaDigits(den)}` };
  }

  function mkMixed(whole, num, den) {
    return { kind: 'mixed', whole, num, den, val: whole + num / den, text: `${toFaDigits(whole)} و ${toFaDigits(num)}/${toFaDigits(den)}` };
  }

  function mkDec(val) {
    return { kind: 'dec', val, text: fmtDec(val) };
  }

  function renderItemHtml(it) {
    if (!it) return '';
    if (it.kind === 'frac') {
      return `<span class="fs-frac"><span class="n">${toFaDigits(it.num)}</span><span class="d">${toFaDigits(it.den)}</span></span>`;
    }
    if (it.kind === 'mixed') {
      return `<span class="fs-mixed"><span class="w">${toFaDigits(it.whole)}</span><span class="fs-frac"><span class="n">${toFaDigits(it.num)}</span><span class="d">${toFaDigits(it.den)}</span></span></span>`;
    }
    return `<span class="fs-dec">${fmtDec(it.val)}</span>`;
  }

  function renderVisualStrip(label, val, fillCls = '', parts = 4) {
    const units = val > 1.0001 ? 2 : 1;
    const barsHtml = [];
    for (let u = 0; u < units; u++) {
      const sliceVal = Math.max(0, Math.min(1, val - u));
      const pct = Math.round(sliceVal * 1000) / 10;
      const ticks = Array.from({ length: parts }, () => '<span></span>').join('');
      barsHtml.push(`
        <div class="fs-unit-bar">
          <div class="fs-unit-fill ${fillCls}" style="width:${pct}%"></div>
          <div class="fs-unit-ticks">${ticks}</div>
        </div>
      `);
    }
    return `
      <div class="fs-strip-item">
        <div class="fs-strip-meta">
          <span>${label}</span>
          <span>مقدار اعشاری: <strong>${fmtDec(val)}</strong></span>
        </div>
        <div class="fs-strip-bars">${barsHtml.join('')}</div>
      </div>
    `;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getPoolsByGrade(gradeKey) {
    const g4Balance = [
      { target: mkFrac(1, 2), tiles: [mkFrac(1, 4), mkFrac(1, 4), mkFrac(1, 3), mkFrac(2, 6), mkDec(0.2), mkFrac(3, 4)], solText: '۱/۴ + ۱/۴', parts: 4 },
      { target: mkFrac(3, 4), tiles: [mkFrac(1, 2), mkFrac(1, 4), mkFrac(1, 4), mkDec(0.5), mkFrac(1, 3), mkDec(0.1)], solText: '۱/۲ + ۱/۴', parts: 4 },
      { target: mkDec(0.5), tiles: [mkFrac(1, 2), mkFrac(1, 4), mkDec(0.3), mkDec(0.2), mkFrac(2, 3), mkDec(0.4)], solText: '۱/۲ یا ۰/۳ + ۰/۲', parts: 10 },
      { target: mkFrac(2, 3), tiles: [mkFrac(1, 3), mkFrac(1, 3), mkFrac(1, 2), mkFrac(1, 6), mkFrac(3, 6), mkFrac(1, 4)], solText: '۱/۳ + ۱/۳ یا ۳/۶ + ۱/۶', parts: 6 },
      { target: mkDec(0.8), tiles: [mkDec(0.5), mkDec(0.3), mkDec(0.4), mkDec(0.2), mkFrac(1, 2), mkDec(0.7)], solText: '۰/۵ + ۰/۳ یا ۱/۲ + ۰/۳', parts: 10 },
      { target: mkMixed(1, 1, 2), tiles: [mkDec(1), mkFrac(1, 2), mkFrac(1, 4), mkDec(0.5), mkFrac(3, 4), mkDec(0.2)], solText: '۱ + ۱/۲ یا ۱ + ۰/۵', parts: 4 },
      { target: mkFrac(1, 1), tiles: [mkFrac(1, 2), mkFrac(2, 4), mkFrac(1, 3), mkDec(0.5), mkFrac(1, 4), mkDec(0.3)], solText: '۱/۲ + ۲/۴ یا ۱/۲ + ۰/۵', parts: 4 },
      { target: mkDec(1.2), tiles: [mkDec(1), mkDec(0.2), mkFrac(1, 2), mkDec(0.7), mkDec(0.5), mkDec(0.4)], solText: '۱ + ۰/۲ یا ۰/۷ + ۰/۵', parts: 10 }
    ];
    const g4Compare = [
      { left: mkFrac(1, 2), right: mkFrac(2, 4), exp: 'کسر ۲/۴ پس از ساده شدن دقیقاً برابر با ۱/۲ است، پس دو کفه برابرند.', parts: 4 },
      { left: mkFrac(3, 4), right: mkFrac(1, 2), exp: 'کسر ۳/۴ معادل سه ربع (۰/۷۵) است و از ۱/۲ (دو ربع) بزرگ‌تر است.', parts: 4 },
      { left: mkDec(0.5), right: mkFrac(1, 2), exp: 'عدد اعشاری ۰/۵ همان پنج‌دهم یا نصف واحد (۱/۲) است.', parts: 10 },
      { left: mkFrac(1, 3), right: mkFrac(1, 4), exp: 'وقتی صورت‌ها برابرند، کسری که مخرج کوچک‌تری دارد بزرگ‌تر است (۱/۳ > ۱/۴).', parts: 12 },
      { left: mkDec(0.7), right: mkDec(0.4), exp: 'هفت‌دهم (۰/۷) از چهاردهم (۰/۴) بزرگ‌تر است.', parts: 10 },
      { left: mkMixed(1, 1, 4), right: mkFrac(3, 4), exp: '۱ و ۱/۴ از یک واحد کامل بیشتر است، اما ۳/۴ از ۱ کمتر است.', parts: 4 }
    ];

    const g5Balance = [
      { target: mkDec(0.75), tiles: [mkFrac(1, 2), mkFrac(1, 4), mkDec(0.5), mkDec(0.25), mkFrac(1, 5), mkDec(0.3)], solText: '۱/۲ + ۱/۴ یا ۰/۵ + ۰/۲۵', parts: 4 },
      { target: mkFrac(4, 5), tiles: [mkDec(0.5), mkDec(0.3), mkFrac(2, 5), mkFrac(2, 5), mkDec(0.25), mkFrac(1, 4)], solText: '۲/۵ + ۲/۵ یا ۰/۵ + ۰/۳', parts: 5 },
      { target: mkMixed(1, 1, 4), tiles: [mkDec(1), mkDec(0.25), mkFrac(3, 4), mkFrac(1, 2), mkDec(0.5), mkDec(0.2)], solText: '۱ + ۰/۲۵ یا ۳/۴ + ۱/۲', parts: 4 },
      { target: mkDec(0.6), tiles: [mkFrac(3, 5), mkFrac(1, 5), mkDec(0.4), mkDec(0.2), mkFrac(1, 2), mkDec(0.25)], solText: '۳/۵ یا ۰/۴ + ۰/۲', parts: 5 },
      { target: mkFrac(5, 4), tiles: [mkDec(1), mkFrac(1, 4), mkDec(0.75), mkDec(0.5), mkFrac(1, 2), mkDec(0.2)], solText: '۱ + ۱/۴ یا ۰/۷۵ + ۰/۵', parts: 4 },
      { target: mkDec(1.5), tiles: [mkFrac(3, 4), mkFrac(3, 4), mkDec(1), mkFrac(1, 2), mkDec(0.25), mkFrac(2, 5)], solText: '۱ + ۱/۲ یا ۳/۴ + ۳/۴', parts: 4 },
      { target: mkFrac(7, 10), tiles: [mkFrac(1, 2), mkFrac(1, 5), mkDec(0.4), mkDec(0.3), mkFrac(1, 4), mkDec(0.2)], solText: '۱/۲ + ۱/۵ یا ۰/۴ + ۰/۳', parts: 10 },
      { target: mkDec(0.9), tiles: [mkFrac(1, 2), mkFrac(2, 5), mkDec(0.6), mkDec(0.3), mkFrac(3, 4), mkDec(0.15)], solText: '۱/۲ + ۲/۵ یا ۰/۶ + ۰/۳', parts: 10 }
    ];
    const g5Compare = [
      { left: mkFrac(3, 4), right: mkDec(0.75), exp: '۳/۴ را در ۲۵ ضرب کنیم می‌شود ۷۵/۱۰۰ یعنی دقیقاً ۰/۷۵!', parts: 4 },
      { left: mkFrac(2, 5), right: mkDec(0.5), exp: '۲/۵ برابر با ۰/۴ است که از ۰/۵ کوچک‌تر است.', parts: 5 },
      { left: mkFrac(3, 5), right: mkDec(0.6), exp: '۳/۵ معادل ۶/۱۰ یا همان ۰/۶ است؛ پس ترازو کاملاً هم‌وزن است.', parts: 5 },
      { left: mkMixed(1, 1, 4), right: mkDec(1.5), exp: '۱ و ۱/۴ برابر ۱/۲۵ است و از ۱/۵ کوچک‌تر است.', parts: 4 },
      { left: mkFrac(5, 8), right: mkFrac(1, 2), exp: 'نصف برابر ۴/۸ است؛ پس ۵/۸ (۰/۶۲۵) از ۱/۲ (۰/۵) سنگین‌تر است.', parts: 8 },
      { left: mkDec(0.45), right: mkFrac(2, 5), exp: '۲/۵ معادل ۰/۴۰ است و ۰/۴۵ از ۰/۴۰ بزرگ‌تر است.', parts: 10 }
    ];

    const g6Balance = [
      { target: mkMixed(1, 3, 4), tiles: [mkDec(1), mkDec(0.75), mkFrac(1, 2), mkFrac(5, 4), mkDec(0.5), mkDec(0.25)], solText: '۱ + ۰/۷۵ یا ۵/۴ + ۱/۲', parts: 4 },
      { target: mkDec(0.875), tiles: [mkFrac(1, 2), mkFrac(3, 8), mkFrac(3, 4), mkDec(0.125), mkDec(0.25), mkFrac(1, 4)], solText: '۱/۲ + ۳/۸ یا ۳/۴ + ۰/۱۲۵', parts: 8 },
      { target: mkFrac(5, 8), tiles: [mkDec(0.5), mkDec(0.125), mkFrac(1, 4), mkFrac(3, 8), mkDec(0.25), mkDec(0.2)], solText: '۰/۵ + ۰/۱۲۵ یا ۱/۴ + ۳/۸', parts: 8 },
      { target: mkDec(1.35), tiles: [mkDec(1), mkFrac(1, 4), mkDec(0.1), mkDec(0.75), mkDec(0.6), mkFrac(1, 5)], solText: '۰/۷۵ + ۰/۶ یا ۱ + ۱/۴ + ۰/۱', parts: 10 },
      { target: mkFrac(9, 8), tiles: [mkDec(1), mkDec(0.125), mkFrac(3, 4), mkFrac(3, 8), mkDec(0.5), mkDec(0.25)], solText: '۱ + ۰/۱۲۵ یا ۳/۴ + ۳/۸', parts: 8 },
      { target: mkDec(1.4), tiles: [mkFrac(4, 5), mkDec(0.6), mkDec(1), mkFrac(2, 5), mkFrac(1, 2), mkDec(0.25)], solText: '۱ + ۲/۵ یا ۴/۵ + ۰/۶', parts: 5 },
      { target: mkFrac(7, 8), tiles: [mkFrac(1, 2), mkFrac(1, 4), mkDec(0.125), mkDec(0.5), mkFrac(3, 8), mkDec(0.2)], solText: '۱/۲ + ۳/۸ یا ۱/۲ + ۱/۴ + ۰/۱۲۵', parts: 8 },
      { target: mkDec(1.6), tiles: [mkFrac(4, 5), mkFrac(4, 5), mkDec(1), mkFrac(3, 5), mkDec(0.5), mkDec(0.25)], solText: '۴/۵ + ۴/۵ یا ۱ + ۳/۵', parts: 5 }
    ];
    const g6Compare = [
      { left: mkFrac(3, 8), right: mkDec(0.4), exp: '۳/۸ برابر ۰/۳۷۵ است که کمی از ۰/۴۰ (چهاردهم) کوچک‌تر است.', parts: 8 },
      { left: mkFrac(7, 8), right: mkDec(0.85), exp: '۷/۸ برابر ۰/۸۷۵ است و از ۰/۸۵ سنگین‌تر است.', parts: 8 },
      { left: mkMixed(1, 3, 4), right: mkDec(1.75), exp: '۱ و ۳/۴ دقیقاً معادل ۱/۷۵ است؛ هر دو کفه کاملاً برابرند.', parts: 4 },
      { left: mkFrac(5, 6), right: mkFrac(3, 4), exp: 'با مخرج مشترک ۱۲: ۵/۶ = ۱۰/۱۲ و ۳/۴ = ۹/۱۲؛ پس ۵/۶ سنگین‌تر است.', parts: 12 },
      { left: mkFrac(4, 5), right: mkDec(0.8), exp: '۴/۵ معادل ۸/۱۰ یا همان ۰/۸ است؛ پس دو کفه برابرند.', parts: 5 },
      { left: mkDec(1.25), right: mkFrac(6, 5), exp: '۶/۵ برابر ۱/۲ است، پس ۱/۲۵ از ۶/۵ سنگین‌تر است.', parts: 5 }
    ];

    if (gradeKey === 'چهارم') return { balance: g4Balance, compare: g4Compare };
    if (gradeKey === 'پنجم') return { balance: g5Balance, compare: g5Compare };
    return { balance: g6Balance, compare: g6Compare };
  }

  function buildSessionRounds(gradeKey) {
    const pools = getPoolsByGrade(gradeKey);
    const balPick = shuffle(pools.balance).slice(0, 5).map(p => ({
      mode: 'balance',
      target: p.target,
      tiles: shuffle(p.tiles).map((t, idx) => ({ id: 't_' + idx, item: t })),
      solText: p.solText,
      parts: p.parts || 4
    }));
    const cmpPick = shuffle(pools.compare).slice(0, 3).map(p => ({
      mode: 'compare',
      left: p.left,
      right: p.right,
      exp: p.exp,
      parts: p.parts || 4
    }));
    // Interleave nicely: B, B, C, B, C, B, C, B
    const out = [];
    const pattern = ['b', 'b', 'c', 'b', 'c', 'b', 'c', 'b'];
    let bi = 0, ci = 0;
    pattern.forEach(k => {
      if (k === 'b' && balPick[bi]) out.push(balPick[bi++]);
      else if (k === 'c' && cmpPick[ci]) out.push(cmpPick[ci++]);
    });
    return out;
  }

  function getSelectedSum(round, selectedIds) {
    return (selectedIds || []).reduce((acc, id) => {
      const f = (round.tiles || []).find(t => t.id === id);
      return acc + (f ? f.item.val : 0);
    }, 0);
  }

  function computeTiltDeg(leftVal, rightVal) {
    const diff = rightVal - leftVal;
    if (Math.abs(diff) < 1e-6) return 0;
    const raw = diff * 28;
    const clamped = Math.max(-17, Math.min(17, raw));
    if (Math.abs(clamped) < 6) return diff > 0 ? 7 : -7;
    return Math.round(clamped * 10) / 10;
  }

  function renderScaleSvg(deg, status, leftSvgText, rightSvgText) {
    const beamStroke = status === 'ok' ? '#16a34a' : (status === 'bad' ? '#dc2626' : '#b45309');
    const pivotFill = status === 'ok' ? '#22c55e' : (status === 'bad' ? '#ef4444' : '#f59e0b');
    const pivotSym = status === 'ok' ? '✓' : (status === 'bad' ? '!' : (status === 'locked' ? '🔒' : '⚖'));
    return `
      <div class="fs-svg-wrap">
        <svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="fsStandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#d97706"/></linearGradient>
            <linearGradient id="fsPanG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
          </defs>
          <!-- Stand -->
          <rect x="172" y="56" width="16" height="92" rx="8" fill="url(#fsStandG)" stroke="#92400e" stroke-width="2.2"/>
          <path d="M124 152 Q180 132 236 152 L242 162 Q180 166 118 162 Z" fill="url(#fsStandG)" stroke="#92400e" stroke-width="2.2"/>
          <!-- Rotating Beam -->
          <g class="fs-beam-g" style="transform:rotate(${deg}deg)">
            <rect x="64" y="52" width="232" height="12" rx="6" fill="#fef08a" stroke="${beamStroke}" stroke-width="2.4"/>
            <circle cx="84" cy="58" r="5" fill="#92400e"/>
            <circle cx="276" cy="58" r="5" fill="#92400e"/>
            <!-- Left Pan -->
            <g class="fs-pan-hang-l" style="transform:rotate(${-deg}deg)">
              <line x1="84" y1="58" x2="54" y2="112" stroke="#b45309" stroke-width="2.2"/>
              <line x1="84" y1="58" x2="114" y2="112" stroke="#b45309" stroke-width="2.2"/>
              <path d="M40 112 Q84 134 128 112 Z" fill="url(#fsPanG)" stroke="#92400e" stroke-width="2.2"/>
              <rect x="52" y="88" width="64" height="24" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
              <text x="84" y="104" text-anchor="middle" fill="#0369a1" font-size="11.5" font-weight="900" font-family="Vazirmatn,sans-serif">${escapeHtml(leftSvgText)}</text>
            </g>
            <!-- Right Pan -->
            <g class="fs-pan-hang-r" style="transform:rotate(${-deg}deg)">
              <line x1="276" y1="58" x2="246" y2="112" stroke="#b45309" stroke-width="2.2"/>
              <line x1="276" y1="58" x2="306" y2="112" stroke="#b45309" stroke-width="2.2"/>
              <path d="M232 112 Q276 134 320 112 Z" fill="url(#fsPanG)" stroke="#92400e" stroke-width="2.2"/>
              <rect x="244" y="88" width="64" height="24" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
              <text x="276" y="104" text-anchor="middle" fill="#6d28d9" font-size="11.5" font-weight="900" font-family="Vazirmatn,sans-serif">${escapeHtml(rightSvgText)}</text>
            </g>
          </g>
          <!-- Center Pivot -->
          <circle cx="180" cy="58" r="16" fill="${pivotFill}" stroke="#ffffff" stroke-width="3"/>
          <text x="180" y="63" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">${pivotSym}</text>
        </svg>
      </div>
    `;
  }

  function finishSession(st) {
    const coins = Math.min(70, st.correct * 7 + Math.floor(st.score / 20));
    const xp = Math.min(100, st.correct * 10 + Math.floor(st.score / 15));
    const rew = PeleGameSDK.award({
      gameId: GAME_ID,
      subjectId: 'math',
      coins,
      xp,
      score: st.score,
      isWin: st.correct >= 5
    });
    PeleGameSDK.finish({
      score: st.score,
      metricLabel: 'امتیاز نهایی',
      coins: rew.finalCoins,
      xp: rew.finalXp,
      newRecord: rew.newRecord,
      capReached: rew.capReached,
      headline: st.correct >= 7 ? 'استاد بی‌رقیب کسر و اعشار! ⚖️🏆' : (st.correct >= 5 ? 'آفرین! ترازویت عالی کار کرد 🌟' : 'تمرین خوب بود! یک دور دیگر امتحان کن 💪'),
      subline: `${toFaNum(st.correct)} پاسخ درست از ${toFaNum(st.rounds.length)} مرحله (پایه ${st.gradeKey})`
    });
  }

  window.__peleFS = {
    toggleTile(tileId) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st || st.checked) return;
      const idx = st.selectedIds.indexOf(tileId);
      if (idx !== -1) {
        st.selectedIds.splice(idx, 1);
      } else {
        if (st.selectedIds.length >= 4) {
          PeleGameSDK.playSfx('error');
          showToast('حداکثر ۴ وزنه می‌توانی روی کفه بگذاری!');
          return;
        }
        st.selectedIds.push(tileId);
      }
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    clearPan() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.checked || !st.selectedIds.length) return;
      st.selectedIds = [];
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    useHint() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.checked || st.hintShown) return;
      if (st.hintsLeft <= 0) {
        PeleGameSDK.playSfx('error');
        showToast('💡 هر ۳ راهنمای تصویری این دور را استفاده کردی!');
        return;
      }
      st.hintsLeft -= 1;
      st.hintShown = true;
      PeleGameSDK.playSfx('unlock');
      PeleGameSDK.rerender();
    },

    checkBalance() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.checked) return;
      const r = st.rounds[st.idx];
      if (!r || r.mode !== 'balance') return;
      if (!st.selectedIds.length) {
        PeleGameSDK.playSfx('error');
        showToast('ابتدا حداقل یک وزنه روی کفه راست بگذار!');
        return;
      }
      const leftVal = r.target.val;
      const rightVal = getSelectedSum(r, st.selectedIds);
      const isOk = Math.abs(leftVal - rightVal) < 1e-6;
      st.checked = true;
      st.lastOk = isOk;
      st.revealDeg = computeTiltDeg(leftVal, rightVal);

      if (isOk) {
        st.correct += 1;
        st.combo += 1;
        const pts = 15 + Math.min(20, (st.combo - 1) * 5) + (st.hintShown ? 0 : 5);
        st.score += pts;
        st.feedback = `✅ فوق‌العاده! ترازو کاملاً هم‌وزن شد (+${toFaNum(pts)} امتیاز • هر دو برابر ${fmtDec(leftVal)})!`;
        PeleGameSDK.playSfx('correct');
      } else {
        st.combo = 0;
        st.lives -= 1;
        const dirMsg = rightVal < leftVal ? 'سبک‌تر از وزنه هدف شد' : 'سنگین‌تر از وزنه هدف شد';
        st.feedback = `❌ کفه تو (${fmtDec(rightVal)}) ${dirMsg} (${fmtDec(leftVal)})! یک ترکیب درست: ${r.solText}`;
        PeleGameSDK.playSfx('wrong');
      }
      PeleGameSDK.rerender();
    },

    answerCompare(choice) {
      // choice: 'left' (left > right), 'equal' (left === right), 'right' (right > left)
      const st = PeleGameSDK.getContext().state;
      if (!st || st.checked) return;
      const r = st.rounds[st.idx];
      if (!r || r.mode !== 'compare') return;
      const diff = r.left.val - r.right.val;
      const actual = Math.abs(diff) < 1e-6 ? 'equal' : (diff > 0 ? 'left' : 'right');
      const isOk = choice === actual;
      st.checked = true;
      st.lastOk = isOk;
      st.pickedCmp = choice;
      st.actualCmp = actual;
      st.revealDeg = computeTiltDeg(r.left.val, r.right.val);

      if (isOk) {
        st.correct += 1;
        st.combo += 1;
        const pts = 15 + Math.min(20, (st.combo - 1) * 5) + (st.hintShown ? 0 : 5);
        st.score += pts;
        st.feedback = `✅ درست حدس زدی (+${toFaNum(pts)} امتیاز)! ${r.exp}`;
        PeleGameSDK.playSfx('correct');
      } else {
        st.combo = 0;
        st.lives -= 1;
        st.feedback = `❌ اشتباه شد! ${r.exp}`;
        PeleGameSDK.playSfx('wrong');
      }
      PeleGameSDK.rerender();
    },

    nextRound() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      if (st.lives <= 0 || st.idx + 1 >= st.rounds.length) {
        finishSession(st);
        return;
      }
      st.idx += 1;
      st.selectedIds = [];
      st.checked = false;
      st.lastOk = false;
      st.hintShown = false;
      st.revealDeg = 0;
      st.pickedCmp = '';
      st.actualCmp = '';
      st.feedback = '';
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
    },

    quitEarly() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      finishSession(st);
    }
  };

  PeleGameSDK.register(GAME_ID, {
    init(ctx) {
      ensureStyle();
      const rounds = buildSessionRounds(ctx.gradeKey);
      ctx.stage.state = {
        gradeKey: ctx.gradeKey,
        rounds,
        idx: 0,
        score: 0,
        correct: 0,
        combo: 0,
        lives: MAX_LIVES,
        hintsLeft: MAX_HINTS,
        selectedIds: [],
        checked: false,
        lastOk: false,
        hintShown: false,
        revealDeg: 0,
        pickedCmp: '',
        actualCmp: '',
        feedback: ''
      };
    },

    render(ctx) {
      ensureStyle();
      const st = ctx.state;
      const r = st.rounds[st.idx];
      if (!r) return '';
      const progPct = Math.round(((st.idx + (st.checked ? 1 : 0)) / Math.max(1, st.rounds.length)) * 100);
      const hearts = '❤️'.repeat(Math.max(0, st.lives)) + '🤍'.repeat(Math.max(0, MAX_LIVES - st.lives));

      let leftPanHtml = '';
      let rightPanHtml = '';
      let leftSvgText = '';
      let rightSvgText = '';
      let leftValForBar = 0;
      let rightValForBar = 0;

      if (r.mode === 'balance') {
        leftValForBar = r.target.val;
        rightValForBar = getSelectedSum(r, st.selectedIds);
        leftPanHtml = renderItemHtml(r.target);
        leftSvgText = r.target.text;
        if (st.selectedIds.length) {
          rightPanHtml = st.selectedIds.map(id => {
            const tile = r.tiles.find(t => t.id === id);
            return tile ? `<span class="fs-pan-chip" ${st.checked ? '' : `onclick="window.__peleFS.toggleTile('${id}')"`} title="برای برداشتن بزن">${renderItemHtml(tile.item)}</span>` : '';
          }).join('<span style="opacity:0.6;">+</span>');
          rightSvgText = st.checked ? fmtDec(rightValForBar) : `${toFaNum(st.selectedIds.length)} وزنه`;
        } else {
          rightPanHtml = `<span style="font-size:0.78rem; color:var(--text-muted); font-weight:700;">از پایین انتخاب کن 👇</span>`;
          rightSvgText = 'خالی';
        }
      } else {
        leftValForBar = r.left.val;
        rightValForBar = r.right.val;
        leftPanHtml = renderItemHtml(r.left);
        rightPanHtml = renderItemHtml(r.right);
        leftSvgText = r.left.text;
        rightSvgText = r.right.text;
      }

      const scaleStatus = st.checked ? (st.lastOk ? 'ok' : 'bad') : 'locked';
      const beamDeg = st.checked ? st.revealDeg : 0;
      const rightPanBoxCls = st.checked ? (st.lastOk ? 'is-ok' : 'is-bad') : '';

      return `
        <div class="gh-stage-card fs-wrap">
          <div class="fs-hud">
            <div class="fs-hud-group">
              <span class="fs-pill sky">⚖️ مرحله ${toFaNum(st.idx + 1)} از ${toFaNum(st.rounds.length)}</span>
              <span class="fs-pill gold">⭐ ${toFaNum(st.score)} امتیاز</span>
              ${st.combo >= 2 ? `<span class="fs-pill">🔥 کومبو ×${toFaNum(st.combo)}</span>` : ''}
            </div>
            <div class="fs-hud-group">
              <span>${hearts}</span>
              <button type="button" class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="window.__peleFS.quitEarly()">پایان</button>
            </div>
          </div>

          <div class="gh-time-bar" style="margin-bottom:0;"><div class="gh-time-fill" style="width:${progPct}%"></div></div>

          <div class="fs-prompt-box">
            <div class="fs-prompt-tag">${r.mode === 'balance' ? '⚖️ چالش هم‌وزن کردن' : '🔍 چالش مقایسه کسر و اعشار'} • پایه ${escapeHtml(st.gradeKey)}</div>
            <div class="fs-prompt-title">
              ${r.mode === 'balance'
                ? 'وزنه‌هایی را روی <strong>کفه راست</strong> بگذار تا دقیقاً هم‌وزن <strong>کفه چپ</strong> شود!'
                : 'بدون باز کردن قفل ترازو حدس بزن کدام کفه سنگین‌تر است یا هر دو برابرند؟'}
            </div>
          </div>

          <div class="fs-scale-arena">
            <div class="fs-pans-readout">
              <div class="fs-pan-box is-target">
                <span class="fs-pan-lbl">${r.mode === 'balance' ? '🎯 کفه چپ (وزنه هدف)' : '⬅️ کفه چپ'}</span>
                <div class="fs-pan-val">${leftPanHtml}</div>
              </div>
              <div class="fs-pan-box ${rightPanBoxCls}">
                <span class="fs-pan-lbl">${r.mode === 'balance' ? '🧺 کفه راست (انتخاب تو)' : '➡️ کفه راست'}</span>
                <div class="fs-pan-val">${rightPanHtml}</div>
              </div>
            </div>
            ${renderScaleSvg(beamDeg, scaleStatus, leftSvgText, rightSvgText)}
          </div>

          ${(st.hintShown || st.checked) ? `
            <div class="fs-strip-card">
              <div style="font-size:0.78rem; font-weight:900; color:var(--sky);">📊 نمایش تصویری واحدها (نوار کسر):</div>
              ${renderVisualStrip(r.mode === 'balance' ? '🎯 کفه چپ (هدف)' : '⬅️ کفه چپ', leftValForBar, '', r.parts)}
              ${(st.checked || r.mode === 'compare') ? renderVisualStrip(r.mode === 'balance' ? '🧺 کفه راست (انتخاب تو)' : '➡️ کفه راست', rightValForBar, st.checked && st.lastOk ? 'ok' : 'right', r.parts) : ''}
            </div>
          ` : ''}

          ${r.mode === 'balance' ? `
            <div class="fs-tray-head">
              <span>🧱 سینی وزنه‌ها (برای گذاشتن یا برداشتن لمس کن):</span>
              ${!st.checked && st.selectedIds.length ? `<button type="button" class="mini-btn" onclick="window.__peleFS.clearPan()">پاک کردن کفه ↺</button>` : ''}
            </div>
            <div class="fs-tray-grid">
              ${r.tiles.map(t => {
                const isSel = st.selectedIds.includes(t.id);
                return `
                  <button type="button" class="fs-tile ${isSel ? 'selected' : ''}" ${st.checked ? 'disabled' : ''} onclick="window.__peleFS.toggleTile('${t.id}')">
                    ${renderItemHtml(t.item)}
                  </button>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="fs-compare-grid">
              ${[
                { id: 'left', lbl: '⬅️ کفه چپ سنگین‌تر است' },
                { id: 'equal', lbl: '⚖️ هر دو برابرند (=)' },
                { id: 'right', lbl: 'کفه راست سنگین‌تر است ➡️' }
              ].map(opt => {
                let cls = '';
                if (st.checked) {
                  if (opt.id === st.actualCmp) cls = 'ok';
                  else if (opt.id === st.pickedCmp && !st.lastOk) cls = 'bad';
                }
                return `<button type="button" class="fs-cmp-btn ${cls}" ${st.checked ? 'disabled' : ''} onclick="window.__peleFS.answerCompare('${opt.id}')">${opt.lbl}</button>`;
              }).join('')}
            </div>
          `}

          ${st.feedback ? `<div class="fs-fb-box ${st.lastOk ? 'ok' : 'bad'}">${escapeHtml(st.feedback)}</div>` : ''}

          <div class="fs-actions-row">
            ${!st.checked ? `
              ${r.mode === 'balance' ? `<button type="button" class="btn-primary" style="flex:1.5; background:#0284c7; border-bottom-color:#0369a1;" onclick="window.__peleFS.checkBalance()">⚖️ وزن‌کشی و بررسی تعادل</button>` : ''}
              <button type="button" class="btn-outline" style="flex:1;" ${st.hintShown || st.hintsLeft <= 0 ? 'disabled' : ''} onclick="window.__peleFS.useHint()">
                💡 راهنمای تصویری (${toFaNum(st.hintsLeft)})
              </button>
            ` : `
              <button type="button" class="btn-primary" style="flex:1;" onclick="window.__peleFS.nextRound()">
                ${(st.lives <= 0 || st.idx + 1 >= st.rounds.length) ? '🏁 مشاهده نتیجه و دریافت جایزه' : 'مرحله بعدی ←'}
              </button>
            `}
          </div>
        </div>
      `;
    },

    mount() {},
    cleanup() {}
  });
})();
