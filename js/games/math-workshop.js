/* === PELEPELE ACADEMY LAZY GAME MODULE: js/games/math-workshop.js (v6.8 — کارگاه تقسیم چکشی و ضرب) === */
(function () {
  'use strict';

  const GAME_ID = 'math_workshop';
  const MAX_HINTS = 3;

  function ensureStyle() {
    if (document.getElementById('pele-mw-css')) return;
    const st = document.createElement('style');
    st.id = 'pele-mw-css';
    st.textContent = `
.mw-wrap{display:flex;flex-direction:column;gap:12px}
.mw-mode-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0 4px}
@media (max-width:620px){.mw-mode-grid{grid-template-columns:1fr}}
.mw-mode-card{border:2px solid var(--border-soft);border-bottom:5px solid var(--border-lip);background:var(--bg-card-inner);border-radius:20px;padding:15px 13px;text-align:right;cursor:pointer;display:flex;flex-direction:column;gap:6px;color:var(--text-main);transition:transform 0.18s var(--spring),border-color 0.18s,background 0.18s}
.mw-mode-card:hover{transform:translateY(-3px);border-color:#059669;background:var(--primary-soft)}
.mw-mode-ico{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:24px;background:var(--bg-surface);border:1.5px solid var(--border-soft)}
.mw-mode-card h4{font-size:0.94rem;font-weight:900}
.mw-mode-card p{font-size:0.75rem;font-weight:700;color:var(--text-muted);line-height:1.6}
.mw-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 13px;border-radius:16px;background:var(--bg-card-inner);border:2px solid var(--border-soft);font-size:0.83rem;font-weight:900}
.mw-pill{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;background:var(--bg-surface);border:1.5px solid var(--border-soft);font-size:0.76rem;font-weight:900}
.mw-pill.green{background:var(--primary-soft);border-color:rgba(22,163,74,0.4);color:var(--primary)}
.mw-pill.gold{background:var(--gold-soft);border-color:rgba(245,158,11,0.45);color:#b45309}
[data-theme="dark"] .mw-pill.gold{color:#fde047}
.mw-step-banner{padding:11px 14px;border-radius:17px;background:var(--primary-soft);border:2px solid rgba(22,163,74,0.38);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.mw-step-banner strong{font-size:0.92rem;font-weight:900;color:var(--text-main);line-height:1.6}
.mw-board{border-radius:22px;padding:18px 14px;background:#0f2922;border:3px solid #10b981;border-bottom:6px solid #065f46;color:#f8fafc;box-shadow:inset 0 0 28px rgba(0,0,0,0.28);overflow-x:auto;color-scheme:only light}
[data-theme="dark"] .mw-board{background:#091a16;border-color:#059669}
.mw-board-title{text-align:center;font-size:0.76rem;font-weight:900;color:#6ee7b7;margin-bottom:12px}
/* Iranian Hammer Long Division (LTR math layout) */
.mw-div-grid{display:inline-grid;grid-template-columns:minmax(130px,auto) minmax(105px,auto);direction:ltr;margin:0 auto;font-size:1.38rem;font-weight:900;letter-spacing:0.06em;min-width:255px}
.mw-board-center{display:flex;justify-content:center}
.mw-div-left{padding:4px 16px 6px 8px;display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.mw-div-right{border-left:3.5px solid #fde047;display:flex;flex-direction:column}
.mw-div-divisor{padding:4px 10px 8px 16px;border-bottom:3.5px solid #fde047;color:#a7f3d0;text-align:left;min-height:42px;display:flex;align-items:center}
.mw-div-quotient{padding:8px 10px 4px 16px;color:#fde047;text-align:left;display:flex;align-items:center;gap:3px;min-height:44px;flex-wrap:wrap}
.mw-div-row{display:flex;align-items:center;justify-content:flex-end;gap:4px;min-height:34px;white-space:nowrap}
.mw-div-row.sub-row{color:#fca5a5;border-bottom:2.5px solid rgba(255,255,255,0.45);padding-bottom:3px;min-width:74px}
.mw-div-row.rem-row{color:#bae6fd}
.mw-div-row.final-rem{color:#4ade80}
.mw-digit-hi{color:#fde047;text-decoration:underline;text-underline-offset:4px}
.mw-drop-arrow{font-size:0.78rem;color:#fde047;vertical-align:super;margin-left:1px}
.mw-input-slot{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:36px;padding:0 8px;border-radius:10px;background:rgba(254,240,138,0.18);border:2.5px solid #fde047;color:#fef08a;font-size:1.25rem;font-weight:900;box-shadow:0 0 14px rgba(250,204,21,0.38);animation:mwPulseSlot 1.4s ease-in-out infinite}
@keyframes mwPulseSlot{0%,100%{box-shadow:0 0 0 0 rgba(250,204,21,0.55)}50%{box-shadow:0 0 0 6px rgba(250,204,21,0)}}
/* Vertical Multiplication (LTR math layout) */
.mw-mul-box{display:inline-flex;flex-direction:column;align-items:flex-end;direction:ltr;min-width:210px;font-size:1.48rem;font-weight:900;letter-spacing:0.08em;gap:5px}
.mw-mul-row{display:flex;align-items:center;justify-content:flex-end;gap:10px;width:100%;padding:2px 6px}
.mw-mul-line{width:100%;height:3px;border-radius:99px;background:#fde047;margin:2px 0}
.mw-mul-op{color:#fde047;font-size:1.25rem;margin-right:auto}
.mw-mul-tag{font-size:0.7rem;font-weight:800;color:#a7f3d0;letter-spacing:0;direction:rtl;margin-right:auto;padding-right:10px}
/* Feedback & Hint */
.mw-fb{padding:10px 13px;border-radius:15px;font-size:0.83rem;font-weight:800;line-height:1.7}
.mw-fb.ok{background:var(--primary-soft);border:1.5px solid rgba(22,163,74,0.42);color:var(--text-main)}
.mw-fb.bad{background:var(--danger-soft);border:1.5px solid rgba(239,68,68,0.45);color:var(--text-main)}
.mw-fb.hint{background:var(--gold-soft);border:1.5px solid rgba(245,158,11,0.45);color:var(--text-main)}
/* Touch-friendly Persian Numpad */
.mw-pad-shell{max-width:340px;width:100%;margin:0 auto;display:flex;flex-direction:column;gap:8px}
.mw-pad-display{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:15px;background:var(--bg-card-inner);border:2px solid var(--sky)}
.mw-pad-val{font-size:1.35rem;font-weight:900;direction:ltr;color:var(--text-main);letter-spacing:0.08em;min-height:30px;display:flex;align-items:center}
.mw-pad-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;direction:ltr}
.mw-key{height:48px;border-radius:14px;border:2px solid var(--border-soft);border-bottom:4px solid var(--border-lip);background:var(--bg-card-inner);color:var(--text-main);font-size:1.18rem;font-weight:900;cursor:pointer;display:grid;place-items:center;user-select:none;transition:transform 0.1s,border-color 0.12s,background 0.12s}
.mw-key:hover{border-color:var(--sky);background:var(--sky-soft)}
.mw-key:active{transform:translateY(2px);border-bottom-width:2px}
.mw-key.del{background:var(--danger-soft);border-color:rgba(239,68,68,0.38);border-bottom-color:var(--danger-lip);color:var(--danger);font-size:0.95rem}
.mw-key.ok{background:var(--primary);border-color:var(--primary);border-bottom-color:var(--primary-lip);color:#ffffff;font-size:0.94rem}
.mw-solved-banner{text-align:center;padding:14px;border-radius:18px;background:var(--primary-soft);border:2px solid rgba(22,163,74,0.45)}
`;
    document.head.appendChild(st);
  }

  function toFaDigits(v) {
    return String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function buildDivisionSteps(dividend, divisor) {
    const s = String(dividend);
    let k = 1;
    while (k < s.length && Number(s.slice(0, k)) < divisor) k++;
    let curVal = Number(s.slice(0, k));
    let nextIdx = k;
    const steps = [];
    const actions = [];

    while (true) {
      const qDigit = Math.floor(curVal / divisor);
      const prod = qDigit * divisor;
      const rem = curVal - prod;
      const nextDigit = nextIdx < s.length ? Number(s[nextIdx]) : null;
      const stepIdx = steps.length;
      const skipSub = qDigit === 0;

      steps.push({
        curVal,
        qDigit,
        prod,
        rem,
        skipSub,
        broughtDown: nextDigit,
        prefixLen: stepIdx === 0 ? k : null
      });

      actions.push({
        stepIdx,
        kind: 'quotient',
        expected: qDigit,
        maxLen: 1,
        prompt: skipSub
          ? `در عدد ${toFaDigits(curVal)} چند تا ${toFaDigits(divisor)} هست؟ (چون کوچک‌تر است چه رقمی بگذاریم؟)`
          : `در عدد ${toFaDigits(curVal)} چند تا ${toFaDigits(divisor)} جا می‌شود؟ (رقم خارج‌قسمت)`
      });

      if (!skipSub) {
        actions.push({
          stepIdx,
          kind: 'product',
          expected: prod,
          maxLen: String(prod).length + 1,
          prompt: `حاصل‌ضرب ${toFaDigits(qDigit)} × ${toFaDigits(divisor)} چقدر می‌شود؟`
        });
        actions.push({
          stepIdx,
          kind: 'remainder',
          expected: rem,
          maxLen: String(curVal).length,
          prompt: `حاصل تفریق ${toFaDigits(curVal)} − ${toFaDigits(prod)} را بنویس:`
        });
      }

      if (nextDigit !== null) {
        curVal = rem * 10 + nextDigit;
        nextIdx++;
      } else {
        break;
      }
    }

    return {
      kind: 'division',
      dividend,
      divisor,
      quotient: Math.floor(dividend / divisor),
      remainder: dividend % divisor,
      steps,
      actions
    };
  }

  function buildMultiplicationProblem(a, b) {
    const actions = [];
    if (b < 10) {
      actions.push({
        kind: 'total',
        expected: a * b,
        maxLen: String(a * b).length + 1,
        prompt: `حاصل‌ضرب ${toFaDigits(a)} × ${toFaDigits(b)} را حساب کن و بنویس:`
      });
    } else {
      const ones = b % 10;
      const tens = Math.floor(b / 10);
      const p1 = a * ones;
      const p2 = a * tens * 10;
      const tot = a * b;
      actions.push({
        kind: 'p1',
        expected: p1,
        maxLen: String(p1).length + 1,
        prompt: `مرحله ۱: عدد ${toFaDigits(a)} را در رقم یکان (${toFaDigits(ones)}) ضرب کن:`
      });
      actions.push({
        kind: 'p2',
        expected: p2,
        noZeroVal: a * tens,
        maxLen: String(p2).length + 1,
        prompt: `مرحله ۲: صفرِ دهگان را بگذار و ${toFaDigits(a)} × ${toFaDigits(tens * 10)} را بنویس:`
      });
      actions.push({
        kind: 'total',
        expected: tot,
        maxLen: String(tot).length + 1,
        prompt: `مرحله ۳: دو ردیف (${toFaDigits(p1)} + ${toFaDigits(p2)}) را با هم جمع کن:`
      });
    }
    return { kind: 'multiplication', a, b, product: a * b, actions };
  }

  function genDivisionForGrade(gradeKey, usedKeys) {
    for (let tries = 0; tries < 40; tries++) {
      let divisor, quotient, rem;
      if (gradeKey === 'چهارم') {
        divisor = randInt(3, 9);
        quotient = randInt(12, 39);
        rem = Math.random() < 0.5 ? 0 : randInt(1, divisor - 1);
      } else if (gradeKey === 'پنجم') {
        if (Math.random() < 0.45) {
          divisor = randInt(5, 9);
          quotient = randInt(24, 98);
        } else {
          divisor = randInt(11, 18);
          quotient = randInt(12, 45);
        }
        rem = Math.random() < 0.55 ? 0 : randInt(1, divisor - 1);
      } else {
        divisor = randInt(12, 28);
        quotient = randInt(21, 79);
        rem = Math.random() < 0.5 ? 0 : randInt(1, divisor - 1);
      }
      const dividend = divisor * quotient + rem;
      const key = `d_${dividend}_${divisor}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return buildDivisionSteps(dividend, divisor);
      }
    }
    return buildDivisionSteps(156, 6);
  }

  function genMultiplicationForGrade(gradeKey, usedKeys) {
    for (let tries = 0; tries < 40; tries++) {
      let a, b;
      if (gradeKey === 'چهارم') {
        a = randInt(14, 48);
        b = randInt(12, 29);
        if (b % 10 === 0) b += randInt(1, 5);
      } else if (gradeKey === 'پنجم') {
        a = randInt(24, 89);
        b = randInt(13, 47);
        if (b % 10 === 0) b += randInt(2, 6);
      } else {
        a = randInt(112, 345);
        b = randInt(14, 48);
        if (b % 10 === 0) b += randInt(2, 7);
      }
      const key = `m_${a}_${b}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return buildMultiplicationProblem(a, b);
      }
    }
    return buildMultiplicationProblem(36, 24);
  }

  function buildProblems(gradeKey, mode) {
    const used = new Set();
    const list = [];
    if (mode === 'division') {
      for (let i = 0; i < 3; i++) list.push(genDivisionForGrade(gradeKey, used));
    } else if (mode === 'multiplication') {
      for (let i = 0; i < 3; i++) list.push(genMultiplicationForGrade(gradeKey, used));
    } else {
      list.push(genDivisionForGrade(gradeKey, used));
      list.push(genMultiplicationForGrade(gradeKey, used));
      list.push(genDivisionForGrade(gradeKey, used));
      list.push(genMultiplicationForGrade(gradeKey, used));
    }
    return list;
  }

  function finishWorkshop(st) {
    const accuracy = st.totalSteps > 0 ? Math.max(0, Math.round(((st.totalSteps - Math.min(st.totalSteps, st.errors)) / st.totalSteps) * 100)) : 100;
    const accBonus = st.solvedProblems > 0 ? Math.round(accuracy * 0.4) : 0;
    const finalScore = st.score + accBonus;
    const coins = Math.min(75, Math.max(5, Math.round(st.solvedProblems * 14 + accBonus * 0.35)));
    const xp = Math.min(110, Math.max(10, Math.round(st.solvedProblems * 22 + accBonus * 0.5)));
    const rew = PeleGameSDK.award({
      gameId: GAME_ID,
      subjectId: 'math',
      coins,
      xp,
      score: finalScore,
      isWin: st.solvedProblems >= st.problems.length
    });
    PeleGameSDK.finish({
      score: finalScore,
      metricLabel: 'امتیاز کارگاه',
      coins: rew.finalCoins,
      xp: rew.finalXp,
      newRecord: rew.newRecord,
      capReached: rew.capReached,
      headline: accuracy >= 85 ? 'مهندس تمام‌عیار محاسبات! 🔨🏆' : 'آفرین! تمرین کارگاه کامل شد 🌟',
      subline: `${toFaNum(st.solvedProblems)} مسئله حل‌شده • دقت محاسبه: ${toFaNum(accuracy)}٪ (پایه ${st.gradeKey})`
    });
  }

  function renderDivisionBoard(prob, st) {
    const curAction = prob.actions[st.actionIdx];
    const doneActions = new Set();
    for (let i = 0; i < st.actionIdx; i++) doneActions.add(i);

    const divStr = String(prob.dividend);
    const firstPrefixLen = prob.steps[0].prefixLen || 1;
    const activeStepIdx = curAction ? curAction.stepIdx : prob.steps.length;

    // Highlight initial prefix on step 0
    const dividendHtml = activeStepIdx === 0 && !st.problemDone
      ? `<span class="mw-digit-hi">${toFaDigits(divStr.slice(0, firstPrefixLen))}</span><span>${toFaDigits(divStr.slice(firstPrefixLen))}</span>`
      : `<span>${toFaDigits(divStr)}</span>`;

    // Quotient display
    const qParts = [];
    prob.steps.forEach((step, si) => {
      const qActIdx = prob.actions.findIndex(a => a.stepIdx === si && a.kind === 'quotient');
      if (doneActions.has(qActIdx) || st.problemDone) {
        qParts.push(`<span>${toFaDigits(step.qDigit)}</span>`);
      } else if (curAction && curAction.stepIdx === si && curAction.kind === 'quotient') {
        qParts.push(`<span class="mw-input-slot">${st.inputBuf ? toFaDigits(st.inputBuf) : '؟'}</span>`);
      }
    });

    // Left work rows
    const workRows = [];
    prob.steps.forEach((step, si) => {
      const qActIdx = prob.actions.findIndex(a => a.stepIdx === si && a.kind === 'quotient');
      const pActIdx = prob.actions.findIndex(a => a.stepIdx === si && a.kind === 'product');
      const rActIdx = prob.actions.findIndex(a => a.stepIdx === si && a.kind === 'remainder');

      if (!step.skipSub) {
        if (doneActions.has(pActIdx) || st.problemDone) {
          workRows.push(`<div class="mw-div-row sub-row"><span>−</span><span>${toFaDigits(step.prod)}</span></div>`);
        } else if (curAction && curAction.stepIdx === si && curAction.kind === 'product') {
          workRows.push(`<div class="mw-div-row sub-row"><span>−</span><span class="mw-input-slot">${st.inputBuf ? toFaDigits(st.inputBuf) : '؟'}</span></div>`);
        }

        const isLastStep = si === prob.steps.length - 1;
        if (doneActions.has(rActIdx) || st.problemDone) {
          const dropHtml = step.broughtDown !== null
            ? `<span class="mw-digit-hi">${toFaDigits(step.broughtDown)}</span><span class="mw-drop-arrow">↓</span>`
            : '';
          workRows.push(`<div class="mw-div-row ${isLastStep ? 'final-rem' : 'rem-row'}"><span>${toFaDigits(step.rem)}</span>${dropHtml}</div>`);
        } else if (curAction && curAction.stepIdx === si && curAction.kind === 'remainder') {
          workRows.push(`<div class="mw-div-row rem-row"><span class="mw-input-slot">${st.inputBuf ? toFaDigits(st.inputBuf) : '؟'}</span></div>`);
        }
      } else if (doneActions.has(qActIdx) || st.problemDone) {
        if (step.broughtDown !== null) {
          workRows.push(`<div class="mw-div-row rem-row"><span>${toFaDigits(step.rem)}</span><span class="mw-digit-hi">${toFaDigits(step.broughtDown)}</span><span class="mw-drop-arrow">↓</span></div>`);
        }
      }
    });

    return `
      <div class="mw-board">
        <div class="mw-board-title">🔨 تخته تقسیم چکشی • مقسوم: ${toFaDigits(prob.dividend)} ÷ مقسوم‌علیه: ${toFaDigits(prob.divisor)}</div>
        <div class="mw-board-center">
          <div class="mw-div-grid">
            <div class="mw-div-left">
              <div class="mw-div-row">${dividendHtml}</div>
              ${workRows.join('')}
            </div>
            <div class="mw-div-right">
              <div class="mw-div-divisor">${toFaDigits(prob.divisor)}</div>
              <div class="mw-div-quotient">${qParts.length ? qParts.join('') : '<span style="opacity:0.4;">؟</span>'}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMultiplicationBoard(prob, st) {
    const curAction = prob.actions[st.actionIdx];
    const doneKinds = new Set();
    for (let i = 0; i < st.actionIdx; i++) doneKinds.add(prob.actions[i].kind);

    const rows = [];
    if (prob.b >= 10) {
      const ones = prob.b % 10;
      const tens = Math.floor(prob.b / 10);
      const p1 = prob.a * ones;
      const p2 = prob.a * tens * 10;

      // Row 1 (ones)
      if (doneKinds.has('p1') || st.problemDone) {
        rows.push(`<div class="mw-mul-row"><span class="mw-mul-tag">ضرب در ${toFaDigits(ones)}</span><span>${toFaDigits(p1)}</span></div>`);
      } else if (curAction && curAction.kind === 'p1') {
        rows.push(`<div class="mw-mul-row"><span class="mw-mul-tag">ضرب در ${toFaDigits(ones)}</span><span class="mw-input-slot">${st.inputBuf ? toFaDigits(st.inputBuf) : '؟'}</span></div>`);
      }

      // Row 2 (tens)
      if (doneKinds.has('p2') || st.problemDone) {
        rows.push(`<div class="mw-mul-row"><span class="mw-mul-op">+</span><span class="mw-mul-tag">ضرب در ${toFaDigits(tens * 10)}</span><span>${toFaDigits(p2)}</span></div>`);
      } else if (curAction && curAction.kind === 'p2') {
        rows.push(`<div class="mw-mul-row"><span class="mw-mul-op">+</span><span class="mw-mul-tag">ضرب در ${toFaDigits(tens * 10)}</span><span class="mw-input-slot">${st.inputBuf ? toFaDigits(st.inputBuf) : '؟'}</span></div>`);
      }

      // Final line & sum
      if (doneKinds.has('total') || st.problemDone || (curAction && curAction.kind === 'total')) {
        rows.push(`<div class="mw-mul-line"></div>`);
        if (doneKinds.has('total') || st.problemDone) {
          rows.push(`<div class="mw-mul-row" style="color:#4ade80;"><span class="mw-mul-tag">حاصل نهایی</span><span>${toFaDigits(prob.product)}</span></div>`);
        } else {
          rows.push(`<div class="mw-mul-row"><span class="mw-mul-tag">جمع نهایی</span><span class="mw-input-slot">${st.inputBuf ? toFaDigits(st.inputBuf) : '؟'}</span></div>`);
        }
      }
    } else {
      if (st.problemDone) {
        rows.push(`<div class="mw-mul-row" style="color:#4ade80;"><span>${toFaDigits(prob.product)}</span></div>`);
      } else {
        rows.push(`<div class="mw-mul-row"><span class="mw-input-slot">${st.inputBuf ? toFaDigits(st.inputBuf) : '؟'}</span></div>`);
      }
    }

    return `
      <div class="mw-board">
        <div class="mw-board-title">✖️ تخته ضرب عمودی • ${toFaDigits(prob.a)} × ${toFaDigits(prob.b)}</div>
        <div class="mw-board-center">
          <div class="mw-mul-box">
            <div class="mw-mul-row"><span>${toFaDigits(prob.a)}</span></div>
            <div class="mw-mul-row"><span class="mw-mul-op">×</span><span>${toFaDigits(prob.b)}</span></div>
            <div class="mw-mul-line"></div>
            ${rows.join('')}
          </div>
        </div>
      </div>
    `;
  }

  let _kbdHandler = null;

  window.__peleMW = {
    selectMode(mode) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st) return;
      st.mode = mode;
      st.problems = buildProblems(st.gradeKey, mode);
      st.pIdx = 0;
      st.actionIdx = 0;
      st.inputBuf = '';
      st.problemDone = false;
      st.problemHadHint = false;
      st.feedback = '';
      st.feedbackType = 'ok';
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
    },

    pressKey(d) {
      const st = PeleGameSDK.getContext().state;
      if (!st || !st.mode || st.problemDone) return;
      const prob = st.problems[st.pIdx];
      const act = prob && prob.actions[st.actionIdx];
      if (!act) return;
      if (st.inputBuf.length >= Math.max(1, act.maxLen || 5)) return;
      if (st.inputBuf === '0' && act.maxLen > 1) st.inputBuf = String(d);
      else st.inputBuf += String(d);
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    backspace() {
      const st = PeleGameSDK.getContext().state;
      if (!st || !st.mode || st.problemDone || !st.inputBuf) return;
      st.inputBuf = st.inputBuf.slice(0, -1);
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    useHint() {
      const st = PeleGameSDK.getContext().state;
      if (!st || !st.mode || st.problemDone) return;
      if (st.hintsLeft <= 0) {
        PeleGameSDK.playSfx('error');
        showToast('💡 هر ۳ راهنمای این دور را استفاده کردی!');
        return;
      }
      const prob = st.problems[st.pIdx];
      const act = prob && prob.actions[st.actionIdx];
      if (!act) return;
      st.hintsLeft -= 1;
      st.problemHadHint = true;
      if (prob.kind === 'division') {
        const step = prob.steps[act.stepIdx];
        if (act.kind === 'quotient') {
          st.feedback = `💡 راهنما: ${toFaDigits(step.qDigit)} × ${toFaDigits(prob.divisor)} = ${toFaDigits(step.prod)} که نزدیک‌ترین مضرب به ${toFaDigits(step.curVal)} است؛ پس رقم خارج‌قسمت «${toFaDigits(step.qDigit)}» است.`;
        } else if (act.kind === 'product') {
          st.feedback = `💡 راهنما: حاصل‌ضرب ${toFaDigits(step.qDigit)} × ${toFaDigits(prob.divisor)} برابر «${toFaDigits(step.prod)}» است.`;
        } else {
          st.feedback = `💡 راهنما: ${toFaDigits(step.curVal)} − ${toFaDigits(step.prod)} = «${toFaDigits(step.rem)}».`;
        }
      } else {
        st.feedback = `💡 راهنما: پاسخ دقیق این مرحله «${toFaDigits(act.expected)}» است.`;
      }
      st.feedbackType = 'hint';
      PeleGameSDK.playSfx('unlock');
      PeleGameSDK.rerender();
    },

    submitStep() {
      const st = PeleGameSDK.getContext().state;
      if (!st || !st.mode || st.problemDone) return;
      const prob = st.problems[st.pIdx];
      const act = prob && prob.actions[st.actionIdx];
      if (!act) return;
      if (st.inputBuf === '') {
        PeleGameSDK.playSfx('error');
        showToast('اول عدد را با صفحه‌کلید وارد کن!');
        return;
      }
      const typed = Number(st.inputBuf);
      st.totalSteps += 1;

      if (typed === act.expected) {
        st.score += 10;
        st.inputBuf = '';
        st.actionIdx += 1;
        if (st.actionIdx >= prob.actions.length) {
          st.problemDone = true;
          st.solvedProblems += 1;
          const bonus = st.problemHadHint ? 15 : 25;
          st.score += bonus;
          st.feedbackType = 'ok';
          st.feedback = prob.kind === 'division'
            ? `🎉 عالی! تقسیم کامل شد: خارج‌قسمت = ${toFaDigits(prob.quotient)} و باقی‌مانده = ${toFaDigits(prob.remainder)} (+${toFaNum(bonus)} امتیاز پاداش!)`
            : `🎉 عالی! ضرب کامل شد: ${toFaDigits(prob.a)} × ${toFaDigits(prob.b)} = ${toFaDigits(prob.product)} (+${toFaNum(bonus)} امتیاز پاداش!)`;
          PeleGameSDK.playSfx('win');
        } else {
          st.feedbackType = 'ok';
          st.feedback = '✅ دقیق و درست! برو سراغ گام بعدی 👇';
          PeleGameSDK.playSfx('correct');
        }
      } else {
        st.errors += 1;
        st.inputBuf = '';
        st.feedbackType = 'bad';
        if (prob.kind === 'division') {
          const step = prob.steps[act.stepIdx];
          if (act.kind === 'quotient') {
            if (typed * prob.divisor > step.curVal) {
              st.feedback = `❌ زیاد شد! ${toFaDigits(typed)} × ${toFaDigits(prob.divisor)} = ${toFaDigits(typed * prob.divisor)} که از ${toFaDigits(step.curVal)} بزرگ‌تر است. عدد کوچک‌تری امتحان کن.`;
            } else {
              st.feedback = `❌ کم است! با ${toFaDigits(typed)} هنوز ${toFaDigits(step.curVal - typed * prob.divisor)} باقی می‌ماند که از ${toFaDigits(prob.divisor)} بزرگ‌تر یا مساوی است. عدد بزرگ‌تری امتحان کن.`;
            }
          } else if (act.kind === 'product') {
            st.feedback = `❌ ضربت اشتباه شد! دوباره ${toFaDigits(step.qDigit)} × ${toFaDigits(prob.divisor)} را حساب کن.`;
          } else {
            st.feedback = `❌ تفریق اشتباه شد! دوباره ${toFaDigits(step.curVal)} − ${toFaDigits(step.prod)} را حساب کن.`;
          }
        } else if (act.kind === 'p2' && act.noZeroVal && typed === act.noZeroVal) {
          st.feedback = `❌ ضربت درست بود، اما یادت رفت صفرِ دهگان را جلویش بگذاری! باید ${toFaDigits(act.expected)} بنویسی نه ${toFaDigits(typed)}.`;
        } else {
          st.feedback = '❌ عدد واردشده درست نیست — یک‌بار دیگر با دقت محاسبه کن!';
        }
        PeleGameSDK.playSfx('wrong');
      }
      PeleGameSDK.rerender();
    },

    nextProblem() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      if (st.pIdx + 1 >= st.problems.length) {
        finishWorkshop(st);
        return;
      }
      st.pIdx += 1;
      st.actionIdx = 0;
      st.inputBuf = '';
      st.problemDone = false;
      st.problemHadHint = false;
      st.feedback = '';
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
    },

    quitEarly() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      if (st.solvedProblems === 0 && st.score === 0) {
        PeleGameSDK.exitToHub();
        return;
      }
      finishWorkshop(st);
    }
  };

  PeleGameSDK.register(GAME_ID, {
    init(ctx) {
      ensureStyle();
      ctx.stage.state = {
        gradeKey: ctx.gradeKey,
        mode: null,
        problems: [],
        pIdx: 0,
        actionIdx: 0,
        inputBuf: '',
        problemDone: false,
        problemHadHint: false,
        solvedProblems: 0,
        totalSteps: 0,
        errors: 0,
        score: 0,
        hintsLeft: MAX_HINTS,
        feedback: '',
        feedbackType: 'ok'
      };
    },

    render(ctx) {
      ensureStyle();
      const st = ctx.state;

      if (!st.mode) {
        return `
          <div class="gh-stage-card mw-wrap">
            <div style="text-align:center;">
              <span class="badge-tag badge-open">🔨 کارگاه ریاضی • ویژه پایه ${escapeHtml(st.gradeKey)}</span>
              <h2 style="font-size:1.18rem; font-weight:900; margin:8px 0 4px;">کدام تمرین کارگاه را انتخاب می‌کنی؟</h2>
              <p class="section-sub">در هر مرحله، تخته هوشمند گام‌به‌گام کنارت است و اگر خطایی باشد دلیلش را همان لحظه می‌گوید!</p>
            </div>
            <div class="mw-mode-grid">
              <button type="button" class="mw-mode-card" onclick="window.__peleMW.selectMode('mixed')">
                <span class="mw-mode-ico">🎯</span>
                <h4>چالش ترکیبی (پیشنهادی)</h4>
                <p>۲ تقسیم چکشی + ۲ ضرب عمودی متناسب با کتاب پایه ${escapeHtml(st.gradeKey)} • بیشترین امتیاز و سکه!</p>
              </button>
              <button type="button" class="mw-mode-card" onclick="window.__peleMW.selectMode('division')">
                <span class="mw-mode-ico">🔨</span>
                <h4>فقط تقسیم چکشی</h4>
                <p>۳ مسئله تقسیم چکشی مرحله‌به‌مرحله با تشخیص دقیق رقم خارج‌قسمت و باقی‌مانده.</p>
              </button>
              <button type="button" class="mw-mode-card" onclick="window.__peleMW.selectMode('multiplication')">
                <span class="mw-mode-ico">✖️</span>
                <h4>فقط ضرب عمودی</h4>
                <p>۳ مسئله ضرب چندرقمی با یادآوری هوشمند صفرِ دهگان و جمع نهایی.</p>
              </button>
            </div>
          </div>
        `;
      }

      const prob = st.problems[st.pIdx];
      if (!prob) return '';
      const act = prob.actions[st.actionIdx];
      const progPct = Math.round(((st.pIdx + (st.problemDone ? 1 : 0)) / Math.max(1, st.problems.length)) * 100);
      const boardHtml = prob.kind === 'division' ? renderDivisionBoard(prob, st) : renderMultiplicationBoard(prob, st);

      return `
        <div class="gh-stage-card mw-wrap">
          <div class="mw-hud">
            <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
              <span class="mw-pill green">${prob.kind === 'division' ? '🔨 تقسیم چکشی' : '✖️ ضرب عمودی'} • مسئله ${toFaNum(st.pIdx + 1)} از ${toFaNum(st.problems.length)}</span>
              <span class="mw-pill gold">⭐ ${toFaNum(st.score)} امتیاز</span>
            </div>
            <div style="display:flex; align-items:center; gap:7px;">
              <button type="button" class="mini-btn" ${st.problemDone || st.hintsLeft <= 0 ? 'disabled' : ''} onclick="window.__peleMW.useHint()">💡 راهنما (${toFaNum(st.hintsLeft)})</button>
              <button type="button" class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="window.__peleMW.quitEarly()">پایان</button>
            </div>
          </div>

          <div class="gh-time-bar" style="margin-bottom:0;"><div class="gh-time-fill" style="width:${progPct}%"></div></div>

          ${!st.problemDone && act ? `
            <div class="mw-step-banner">
              <strong>👉 ${escapeHtml(act.prompt)}</strong>
              <span class="badge-tag badge-open">گام ${toFaNum(st.actionIdx + 1)} از ${toFaNum(prob.actions.length)}</span>
            </div>
          ` : ''}

          ${boardHtml}

          ${st.feedback ? `<div class="mw-fb ${st.feedbackType}">${escapeHtml(st.feedback)}</div>` : ''}

          ${st.problemDone ? `
            <div class="mw-solved-banner">
              <button type="button" class="btn-primary" style="max-width:300px;" onclick="window.__peleMW.nextProblem()">
                ${st.pIdx + 1 >= st.problems.length ? '🏁 پایان کارگاه و دریافت جایزه' : '➡️ مسئله بعدی'}
              </button>
            </div>
          ` : `
            <div class="mw-pad-shell">
              <div class="mw-pad-display">
                <span style="font-size:0.77rem; font-weight:900; color:var(--text-muted);">عدد ورودی تو:</span>
                <span class="mw-pad-val">${st.inputBuf ? toFaDigits(st.inputBuf) : '—'}</span>
              </div>
              <div class="mw-pad-grid">
                ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button type="button" class="mw-key" onclick="window.__peleMW.pressKey(${d})">${toFaDigits(d)}</button>`).join('')}
                <button type="button" class="mw-key del" onclick="window.__peleMW.backspace()">⌫ پاک</button>
                <button type="button" class="mw-key" onclick="window.__peleMW.pressKey(0)">۰</button>
                <button type="button" class="mw-key ok" onclick="window.__peleMW.submitStep()">✅ ثبت</button>
              </div>
            </div>
          `}
        </div>
      `;
    },

    mount() {
      if (_kbdHandler) document.removeEventListener('keydown', _kbdHandler);
      _kbdHandler = (ev) => {
        const ctx = PeleGameSDK.getContext();
        if (!ctx.stage || ctx.stage.mode !== 'game_play' || ctx.stage.gameId !== GAME_ID) return;
        if (!ctx.state || !ctx.state.mode || ctx.state.problemDone) return;
        if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;
        const enKey = ev.key.replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
        if (/^[0-9]$/.test(enKey)) {
          ev.preventDefault();
          window.__peleMW.pressKey(Number(enKey));
        } else if (ev.key === 'Backspace') {
          ev.preventDefault();
          window.__peleMW.backspace();
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          window.__peleMW.submitStep();
        }
      };
      document.addEventListener('keydown', _kbdHandler);
      PeleGameSDK.onCleanup(() => {
        if (_kbdHandler) {
          document.removeEventListener('keydown', _kbdHandler);
          _kbdHandler = null;
        }
      });
    },

    cleanup() {
      if (_kbdHandler) {
        document.removeEventListener('keydown', _kbdHandler);
        _kbdHandler = null;
      }
    }
  });
})();
