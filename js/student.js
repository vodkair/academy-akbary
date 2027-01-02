/* === PELEPELE ACADEMY MODULAR BUNDLE: student.js (Lazy-Load Architecture) === */
let mistakesSubjectFilter = 'all';
function startAssignmentLiveTicker() {
if (asgTimerInterval) clearInterval(asgTimerInterval);
asgTimerInterval = setInterval(() => {
if (currentSession?.role !== 'student' || studentTab !== 'home' || activeStage) return;
const els = document.querySelectorAll('[data-asg-due]');
if (!els.length) return;
let needRerender = false;
els.forEach(el => {
const ts = Number(el.dataset.asgDue || 0);
if (!ts) return;
const info = formatAssignmentCountdown({ dueTimestamp: ts });
if (!info) return;
if (info.expired) {
needRerender = true;
} else {
el.textContent = info.text;
el.className = 'asg-timer-badge ' + info.cls;
}
});
if (needRerender) renderStudentView();
}, 1000);
}
function toggleStudentDropdown(menuId) {
SoundFX.click();
openStudentDdMenu = (openStudentDdMenu === menuId) ? null : menuId;
renderStudentView();
}
function renderStudentDropdown(menuId, labelPrefix, currentLabel, itemsHtml) {
const isOpen = openStudentDdMenu === menuId;
return `
        <div class="lb-subj-dd-wrap">
          <button type="button" class="lb-subj-dd-btn ${isOpen ? 'open' : ''}" onclick="event.stopPropagation(); toggleStudentDropdown('${menuId}');">
            <span>${labelPrefix} <strong>${currentLabel}</strong></span>
            <span class="lb-subj-dd-arrow">▾</span>
          </button>
          ${isOpen ? `<div class="lb-subj-dd-menu" onclick="event.stopPropagation()">${itemsHtml}</div>` : ''}
        </div>
      `;
}
function switchNotesSubject(subjectId) {
if (!activeStage || activeStage.mode !== 'notes') return;
SoundFX.click();
openStudentDdMenu = null;
const teacher = getCurrentTeacher();
const subj = SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0];
const locks = (teacher && teacher.chapterLocks && teacher.chapterLocks[subj.id]) || [];
const openIdxs = [];
subj.chapters.forEach((t, i) => { if (locks[i] === true && !t.includes('درس آزاد')) openIdxs.push(i); });
activeStage.subjectId = subj.id;
activeStage.selectedChapters = openIdxs.length ? [openIdxs[0]] : [];
activeStage.chapterIdx = openIdxs.length ? openIdxs[0] : 0;
activeStage.flashcardsList = openIdxs.length ? buildInfiniteFlashcardsBatch(subj.id, activeStage.selectedChapters, 12, []) : [];
activeStage.cardIdx = 0;
activeStage.flipped = false;
activeStage.rewardClaimed = false;
renderStudentView();
}
let studentReportSubject = 'all';
function getTimeUntilMidnight() {
const now = new Date();
const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
const diffSec = Math.max(0, Math.floor((midnight - now) / 1000));
const h = Math.floor(diffSec / 3600);
const m = Math.floor((diffSec % 3600) / 60);
const s = diffSec % 60;
const elapsedPct = Math.min(100, Math.round(((86400 - diffSec) / 86400) * 100));
const pad = n => (n < 10 ? '۰' : '') + toFaNum(n);
return {
text: `${pad(h)}:${pad(m)}:${pad(s)}`,
hours: h,
elapsedPct
};
}
function openStreakPage() {
SoundFX.whoosh();
if (simTimerInterval) { clearInterval(simTimerInterval); simTimerInterval = null; }
if (streakClockInterval) { clearInterval(streakClockInterval); streakClockInterval = null; }
if (typeof stopActiveGameLoops === 'function') stopActiveGameLoops();
activeStage = { mode: 'streak_hub' };
renderStudentView();
startStreakClock();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function startStreakClock() {
if (streakClockInterval) clearInterval(streakClockInterval);
streakClockInterval = setInterval(() => {
if (!activeStage || activeStage.mode !== 'streak_hub') {
clearInterval(streakClockInterval); streakClockInterval = null; return;
}
const t = getTimeUntilMidnight();
const el = document.getElementById('streakClockVal');
const bar = document.getElementById('streakTimelineBar');
if (el) el.textContent = t.text;
if (bar) bar.style.width = t.elapsedPct + '%';
}, 1000);
}
function buyStreakIce() {
const st = getCurrentStudent();
if (!st) return;
ensureStudentPhase2Fields(st);
if (st.streakIce >= 3) {
SoundFX.error();
showToast('🧊 حداکثر ۳ یخ محافظ می‌توانی ذخیره داشته باشی!');
return;
}
const price = 400;
if (st.coins < price) {
SoundFX.error();
showToast(`🪙 ${toFaNum(price - st.coins)} سکه دیگر نیاز داری!`);
return;
}
st.coins -= price;
st.streakIce += 1;
DataService.save(DB);
SoundFX.buy();
renderStudentView();
showToast('🧊 یک یخ محافظ زنجیره به کوله‌پشتی اضافه شد!');
}
function breakStreakIce() {
const st = getCurrentStudent();
if (!st) return;
ensureStudentPhase2Fields(st);
if (!st.streakFrozen) {
SoundFX.click();
showToast('🔥 زنجیره تو الان یخ‌زده نیست و شعله‌اش روشن است!');
return;
}
if (st.streakIce <= 0) {
SoundFX.error();
showToast('🧊 یخ محافظ نداری! ابتدا از پایین یک یخ بخر.');
return;
}
st.streakIce -= 1;
st.streakFrozen = false;
st.lastActiveDate = getYesterdayKey();
DataService.save(DB);
SoundFX.unlock();
renderStudentView();
showToast('❄️ یخ زنجیره با موفقیت شکسته شد! امروز یک تمرین بزن تا شعله‌ات ادامه پیدا کنه 🔥');
}
function renderStreakHub(student) {
ensureStudentPhase2Fields(student);
const today = getTodayKey();
const doneToday = student.lastActiveDate === today;
const isFrozen = student.streakFrozen;
const bonusPct = getStreakBonusPercent(student);
const t = getTimeUntilMidnight();
const dayLabels = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
const activeDays = Math.min(7, student.streak || 0);
return `
        <div class="stage-topbar">
          <button class="btn-outline" onclick="exitActiveStage()">→ بازگشت</button>
          <span class="badge-tag badge-phase">🔥 مرکز زنجیره تمرین روزانه</span>
        </div>

        <div class="streak-hero ${isFrozen ? 'frozen-hero' : ''}">
          <div class="streak-big-icon">${isFrozen ? '🧊' : '🔥'}</div>
          <div class="streak-big-num">${toFaNum(student.streak || 0)} روز متوالی</div>
          <p style="font-size:0.86rem; opacity:0.94; margin-top:4px; font-weight:700;">
            ${isFrozen
? 'زنجیره‌ات زیر یخ محافظ حفظ شده! یخ را بشکن و ادامه بده'
: (doneToday ? 'آفرین! زنجیره امروزت با موفقیت ثبت شد 🎉' : 'امروز هنوز تمرین نکردی — شعله‌ات را روشن نگه دار!')}
          </p>
          <div class="streak-mult-pill">
            ⚡ ضریب پاداش زنجیره تو: <strong>+${toFaNum(bonusPct)}٪</strong> سکه و تجربه بیشتر در همه تمرین‌ها!
          </div>
        </div>

        <!-- Live Timeline Box -->
        <div class="timeline-box">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
            <strong style="font-size:0.92rem;">
              ${doneToday ? '⏰ زمان باقی‌مانده تا باز شدن زنجیره فردا:' : '⏳ مهلت باقی‌مانده امروز تا صفر نشدن زنجیره:'}
            </strong>
            <span class="badge-tag ${doneToday ? 'badge-open' : 'badge-phase'}">
              ${doneToday ? 'شروع روز بعد: ساعت ۰۰:۰۰ بامداد' : 'مهلت تا ساعت ۲۴:۰۰ امشب'}
            </span>
          </div>

          <div id="streakClockVal" class="timeline-clock ${doneToday ? 'done' : ''}">${t.text}</div>

          <div class="timeline-track">
            <div id="streakTimelineBar" class="timeline-fill ${doneToday ? 'done' : ''}" style="width:${t.elapsedPct}%"></div>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:0.73rem; color:var(--text-muted); font-weight:700;">
            <span>۰۰:۰۰ شروع امروز</span>
            <span>${doneToday ? '✅ زنجیره امروز ثبت شده' : '⚠️ پیش از پایان شب حداقل ۱ تمرین بزن'}</span>
            <span>۲۴:۰۰ پایان مهلت</span>
          </div>

          <div class="week-strip">
            ${dayLabels.map((dl, idx) => {
const lit = idx < activeDays;
const cls = lit ? (isFrozen && idx === activeDays - 1 ? 'frozen' : 'active') : '';
return `<div class="week-day ${cls}"><span class="wd-ico">${lit ? (isFrozen && idx === activeDays - 1 ? '🧊' : '🔥') : '⚪'}</span>${dl}</div>`;
}).join('')}
          </div>

          ${!doneToday && !isFrozen ? `
            <button class="btn-primary" style="margin-top:14px;" onclick="startPracticeSession(selectedSubject || 'math', 0)">🚀 انجام تمرین سریع برای ثبت زنجیره امروز</button>
          ` : ''}
        </div>

        <!-- Ice Freeze & Break Section -->
        <div class="ice-box">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
            <h4>🧊 یخ محافظ و شکستن یخ زنجیره</h4>
            <span class="badge-tag" style="background:var(--bg-surface); color:var(--sky); border:1.5px solid var(--sky);">موجودی یخ تو: ${toFaNum(student.streakIce)} عدد (سقف ۳)</span>
          </div>
          <p class="section-sub" style="margin-bottom:12px; color:var(--text-main);">
            اگر یک روز نتوانی تمرین کنی، «یخ محافظ» به‌طور خودکار زنجیره‌ات را منجمد می‌کند تا صفر نشود! سپس با زدن دکمه «شکستن یخ» می‌توانی دوباره مسیرت را ادامه دهی.
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${isFrozen
? `<button class="btn-primary" style="flex:1; background:var(--sky); border-bottom-color:var(--sky-lip);" onclick="breakStreakIce()">❄️ شکستن یخ زنجیره و احیای شعله</button>`
: `<button class="btn-outline" style="flex:1;" disabled>❄️ وضعیت یخ: شعله فعال است (یخ‌زده نیست)</button>`}
            <button class="btn-primary" style="width:auto;" onclick="buyStreakIce()">🛒 خرید یخ محافظ (۴۰۰ 🪙)</button>
          </div>
        </div>

        <!-- Guide & Rules -->
        <div class="card">
          <div class="card-header"><div class="card-title">📖 راهنمای زنجیره تمرین روزانه</div></div>
          <div class="note-point"><span class="note-bullet">۱</span><span>هر روز با انجام حداقل یک تمرین، مرور فلش‌کارت یا شبیه‌ساز امتحان، ۱ روز به زنجیره‌ات اضافه می‌شود.</span></div>
          <div class="note-point"><span class="note-bullet">۲</span><span><strong>پاداش درصدی ویژه:</strong> به ازای هر ۱ روز زنجیره، <strong>+۱٪ سکه و تجربه بیشتر</strong> می‌گیری! مثلاً با ۲۰ روز زنجیره، همه جایزه‌هایت ۲۰٪ بیشتر می‌شود.</span></div>
          <div class="note-point"><span class="note-bullet">۳</span><span>اگر یک روز فراموش کنی، در صورت داشتن <strong>یخ محافظ (🧊)</strong> زنجیره‌ات صفر نمی‌شود و می‌توانی یخش را بشکنی.</span></div>
        </div>
      `;
}
function submitPracticeComplex(e, kind) {
e.preventDefault();
if (!activeStage || activeStage.answered) return;
const q = activeStage.questions[activeStage.idx];
const st = getCurrentStudent();
let ansVal = {};
if (kind === 'table' && q.tableData && q.tableData.answers) {
Object.keys(q.tableData.answers).forEach(k => {
const el = document.getElementById('pracTbl_' + k);
ansVal[k] = el ? el.value.trim() : '';
});
if (!Object.values(ansVal).some(Boolean)) { SoundFX.error(); showToast('ابتدا خانه‌های خالی جدول را پر کن!'); return; }
} else if (kind === 'match' && Array.isArray(q.pairs)) {
q.pairs.forEach((_, i) => {
const el = document.getElementById('pracMatch_' + i);
ansVal[i] = el ? el.value : '';
});
if (!Object.values(ansVal).some(Boolean)) { SoundFX.error(); showToast('ابتدا گزینه‌های ستون روبه‌رو را انتخاب کن!'); return; }
}
const res = evaluateQuestionAnswer(q, ansVal);
activeStage.answered = true;
activeStage.typedVal = ansVal;
if (activeStage.mode === 'mistakes_drill') {
handleMistakeAnswer(res.ok, res.typoForgiven);
return;
}
activeStage.lastResult = res;
if (res.ok) {
activeStage.correctCount++;
SoundFX.unlock();
} else {
SoundFX.error();
addMistakeToNotebook(st, q, q.subjectId || activeStage.subjectId, q.chapterIdx || 0);
DataService.save(DB);
}
renderStudentView();
}
function setMainExamComplexCell(key, val) {
if (!activeStage || activeStage.mode !== 'main_exam_run' || activeStage.finished) return;
const cur = (activeStage.answers[activeStage.idx] && typeof activeStage.answers[activeStage.idx] === 'object')
? { ...activeStage.answers[activeStage.idx] } : {};
cur[key] = val;
activeStage.answers[activeStage.idx] = cur;
savePersistedMainExam(activeStage);
}
const ACTIVE_EXAM_STORAGE_KEY = 'marefat_active_main_exam_v1';
let teacherExamRoomInspectId = null;
function savePersistedMainExam(state) {
try {
localStorage.setItem(ACTIVE_EXAM_STORAGE_KEY, JSON.stringify({
studentId: state.studentId,
teacherId: state.teacherId,
roomId: state.roomId,
roomCode: state.roomCode,
roomTitle: state.roomTitle,
subjectId: state.subjectId,
questions: state.questions,
answers: state.answers,
idx: state.idx,
endTimestamp: state.endTimestamp,
exitWarnings: state.exitWarnings
}));
} catch (e) {}
}
function clearPersistedMainExam() {
localStorage.removeItem(ACTIVE_EXAM_STORAGE_KEY);
}
function loadPersistedMainExam() {
try {
return JSON.parse(localStorage.getItem(ACTIVE_EXAM_STORAGE_KEY) || 'null');
} catch (e) { return null; }
}
function buildRoomQuestions(teacher, room) {
const custom = (room.customQuestions || []).map((q, i) => ({
...q,
id: q.id || ('cq_' + room.id + '_' + i),
subjectId: room.subject,
chapterIdx: 0
}));
if (room.sameQuestions && Array.isArray(room.fixedQuestions) && room.fixedQuestions.length > 0) {
const combinedFixed = [...custom, ...room.fixedQuestions.map(q => ({ ...q }))];
return applyOverridesToList(combinedFixed, teacher);
}
const locks = (teacher.chapterLocks && teacher.chapterLocks[room.subject]) || [];
let chIdxs = [];
if (Array.isArray(room.chapterIdxs) && room.chapterIdxs.length > 0) {
chIdxs = room.chapterIdxs.map(Number);
} else if (room.chapterIdx !== undefined && room.chapterIdx !== null && room.chapterIdx !== 'all') {
chIdxs = [Number(room.chapterIdx)];
} else {
locks.forEach((open, i) => { if (open === true) chIdxs.push(i); });
if (!chIdxs.length) chIdxs = [0, 1];
}
const tcSum = sumTypeCounts(room.typeCounts);
const targetTotal = tcSum > 0 ? Math.max(tcSum, custom.length) : (room.questionCount && room.questionCount > 0 ? room.questionCount : 10);
const needFromBank = Math.max(0, targetTotal - custom.length);
let bankQs = [];
if (needFromBank > 0) {
bankQs = generateTypedQuestionsForSelection(
teacher,
room.subject,
chIdxs,
room.diff || 'all',
tcSum > 0 ? room.typeCounts : null,
needFromBank,
currentSession?.id || String(Date.now())
);
}
const combined = [...custom, ...bankQs];
return applyOverridesToList(tcSum > 0 ? combined : combined.slice(0, Math.max(1, targetTotal)), teacher);
}
function startMainExamSession(room, resumedState = null) {
const student = getCurrentStudent();
const teacher = getCurrentTeacher();
if (!student || !teacher || !room) return;
let state;
if (resumedState) {
state = {
mode: 'main_exam_run',
...resumedState,
finished: false,
result: null
};
} else {
const qs = buildRoomQuestions(teacher, room);
if (!qs.length) {
SoundFX.error();
showToast('سوالی برای این اتاق آزمون آماده نشده است.');
return;
}
const durationSec = Math.max(60, (room.durationMin || 10) * 60);
state = {
mode: 'main_exam_run',
studentId: student.id,
teacherId: teacher.id,
roomId: room.id,
roomCode: room.code,
roomTitle: room.title,
subjectId: room.subject || 'science',
chapterIdxs: Array.isArray(room.chapterIdxs) ? room.chapterIdxs.slice() : [],
questions: qs,
answers: new Array(qs.length).fill(null),
idx: 0,
endTimestamp: Date.now() + durationSec * 1000,
exitWarnings: 0,
finished: false,
result: null
};
savePersistedMainExam(state);
}
activeStage = state;
document.body.classList.add('exam-locked-ui');
document.getElementById('studentBottomNav').classList.add('hidden');
if (Date.now() >= state.endTimestamp) {
submitMainExam(true);
return;
}
if (mainExamTimerInterval) clearInterval(mainExamTimerInterval);
mainExamTimerInterval = setInterval(() => {
if (!activeStage || activeStage.mode !== 'main_exam_run' || activeStage.finished) {
clearInterval(mainExamTimerInterval); mainExamTimerInterval = null; return;
}
const remSec = Math.max(0, Math.ceil((activeStage.endTimestamp - Date.now()) / 1000));
const tEl = document.getElementById('mainExamTimerDisplay');
const pill = document.getElementById('mainExamTimerPill');
if (tEl) tEl.textContent = formatTimer(remSec);
if (pill) pill.classList.toggle('exam-timer-urgent', remSec <= 60);
if (remSec <= 0) {
clearInterval(mainExamTimerInterval);
mainExamTimerInterval = null;
showToast('⏰ زمان آزمون اصلی تمام شد! پاسخ‌هایت خودکار ثبت شد.');
submitMainExam(true);
}
}, 1000);
SoundFX.unlock();
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function setMainExamAnswer(val, rerender = true) {
if (!activeStage || activeStage.mode !== 'main_exam_run' || activeStage.finished) return;
activeStage.answers[activeStage.idx] = val;
savePersistedMainExam(activeStage);
if (rerender) {
SoundFX.click();
renderStudentView();
}
}
function navMainExamQuestion(newIdx) {
if (!activeStage || activeStage.mode !== 'main_exam_run' || activeStage.finished) return;
if (newIdx < 0 || newIdx >= activeStage.questions.length) return;
SoundFX.click();
activeStage.idx = newIdx;
savePersistedMainExam(activeStage);
renderStudentView();
}
async function confirmSubmitMainExam(btn = null) {
if (!activeStage || activeStage.mode !== 'main_exam_run' || activeStage.finished) return;
if (activeStage.questions.filter((q, i) => !isQuestionAnswerFilled(q, activeStage.answers[i])).length === 0 && btn) { setBtnLoading(btn, true, 'در حال ثبت نهایی آزمون...'); }
const unanswered = activeStage.questions.filter((q, i) => !isQuestionAnswerFilled(q, activeStage.answers[i])).length;
if (unanswered > 0) {
SoundFX.click();
document.getElementById('actionModalContent').innerHTML = `
          <div style="text-align:center;">
            <div style="font-size:40px; margin-bottom:8px;">⚠️</div>
            <h3 style="font-size:1.06rem; font-weight:900; margin-bottom:8px;">ثبت نهایی آزمون اصلی</h3>
            <p class="section-sub" style="margin-bottom:16px; line-height:1.7;">
              هنوز <strong>${toFaNum(unanswered)} سوال</strong> بدون پاسخ مانده است!
              در آزمون اصلی فقط <strong>یک بار</strong> می‌توانی شرکت کنی. آیا مطمئنی که می‌خواهی آزمون را تحویل دهی؟
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">برگشت به آزمون</button>
              <button type="button" class="btn-primary" style="flex:1.2;" onclick="closeActionModal(false); submitMainExam(false);">✅ ثبت نهایی</button>
            </div>
          </div>
        `;
document.getElementById('actionModal').classList.remove('hidden');
} else {
submitMainExam(false);
}
}
function submitMainExam(autoTimeout = false) {
if (!activeStage || activeStage.mode !== 'main_exam_run' || activeStage.finished) return;
if (mainExamTimerInterval) { clearInterval(mainExamTimerInterval); mainExamTimerInterval = null; }
clearPersistedMainExam();
document.body.classList.remove('exam-locked-ui');
document.getElementById('studentBottomNav').classList.remove('hidden');
const st = getCurrentStudent();
const teacher = getCurrentTeacher();
if (!st || !teacher) return;
ensureStudentPhase2Fields(st);
const room = (teacher.examRooms || []).find(r => r.id === activeStage.roomId);
let correct = 0;
const details = activeStage.questions.map((q, i) => {
const userAns = activeStage.answers[i];
const ev = evaluateQuestionAnswer(q, userAns);
const ok = ev.ok, typoForgiven = ev.typoForgiven;
if (ok) correct++;
else addMistakeToNotebook(st, q, q.subjectId || activeStage.subjectId, q.chapterIdx || 0);
return {
type: q.type,
stem: q.stem,
options: q.options || null,
ans: q.ans,
selectedOpt: (q.type === 'mcq' || q.type === 'tf' || (q.type === 'visual' && Array.isArray(q.options))) ? userAns : null,
userAnsText: ev.userAnsText,
correctAnsText: ev.correctAnsText,
ok,
typoForgiven,
qid: q.id,
manualOverride: false,
exp: q.exp || '',
detailedExp: q.detailedExp || ''
};
});
const total = activeStage.questions.length;
const percent = Math.round((correct / Math.max(1, total)) * 100);
let baseCoins = correct * 15;
let baseXp = correct * 30;
let vgBonus = false;
if (percent >= 80) {
baseCoins += 60;
baseXp += 100;
vgBonus = true;
}
const streakRes = recordDailyStreak(st);
baseCoins += streakRes.streakBonusCoins;
baseXp += streakRes.streakBonusXp;
const rew = awardStudentRewards(st, activeStage.subjectId, baseCoins, baseXp);
const reportId = 'main_' + Date.now();
const reportRecord = {
id: reportId,
isMainExam: true,
roomId: activeStage.roomId,
title: `آزمون اصلی: ${activeStage.roomTitle}`,
subjectId: activeStage.subjectId,
percent,
correct,
total,
exitWarnings: activeStage.exitWarnings || 0,
month: getCurrentJalaliMonth(),
date: getCurrentJalaliDateStr(),
details
};
st.reports.unshift(reportRecord);
if (room) {
if (!room.submissions) room.submissions = {};
room.submissions[st.id] = {
studentId: st.id,
reportId,
percent,
correct,
total,
exitWarnings: activeStage.exitWarnings || 0,
submittedAt: getCurrentJalaliDateStr(),
autoTimeout
};
}
if ((activeStage.exitWarnings || 0) > 0) {
AuditLog.record({
category: 'exam',
severity: 'alert',
actorRole: 'student',
actorId: st.id,
actorName: st.name,
classId: st.classId,
actionTitle: '🚨 خروج از صفحه حین آزمون اصلی',
details: `${st.name} در «${activeStage.roomTitle}» تعداد ${toFaNum(activeStage.exitWarnings)} بار از صفحه آزمون خارج شد (نمره: ${toFaNum(percent)}٪).`
});
}
if (room && room.submissions && room.submissions[st.id]) {
CloudSync.pendingExamSubmission = { roomId: room.id, data: room.submissions[st.id] };
}
DataService.save(DB);
SoundFX.buy();
activeStage.finished = true;
activeStage.result = {
percent, correct, total,
coins: rew.finalCoins, xp: rew.finalXp,
streakBonusPct: rew.streakBonusPct,
vgBonus, rankedUp: rew.rankedUp,
exitWarnings: activeStage.exitWarnings || 0,
details
};
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.addEventListener('visibilitychange', () => {
if (document.hidden && activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) {
activeStage.exitWarnings = (activeStage.exitWarnings || 0) + 1;
savePersistedMainExam(activeStage);
} else if (!document.hidden && activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) {
SoundFX.error();
showToast(`⚠️ هشدار خروج از صفحه آزمون ثبت شد (${toFaNum(activeStage.exitWarnings)} بار)`);
renderStudentView();
} else if (!document.hidden && currentSession) {
CloudSync.smartSync(true);
}
});
function renderMainExamStage(student, teacher) {
const s = activeStage;
const subj = SUBJECTS.find(x => x.id === s.subjectId) || SUBJECTS[0];
if (s.finished && s.result) {
const r = s.result;
const dg = getDescriptiveGrade(r.percent);
return `
          <div class="card" style="text-align:center; padding:26px 16px;">
            <div style="font-size:50px; margin-bottom:6px;">${r.percent >= 80 ? '🏆' : r.percent >= 60 ? '🎯' : '📝'}</div>
            <h2 style="font-size:1.25rem; font-weight:900; margin-bottom:6px;">آزمون اصلی با موفقیت ثبت شد!</h2>
            <p class="section-sub" style="margin-bottom:12px;">${escapeHtml(s.roomTitle)} • ${subj.icon} ${subj.name}</p>
            <div style="margin-bottom:14px;"><span class="badge-tag ${dg.cls}" style="font-size:0.95rem; padding:6px 18px;">${dg.label} — ${toFaNum(r.percent)}٪</span></div>

            <div class="grid-3" style="max-width:440px; margin:0 auto 14px;">
              <div class="stat-card"><div class="s-label">پاسخ درست</div><div class="s-val">${toFaNum(r.correct)}/${toFaNum(r.total)}</div></div>
              <div class="stat-card"><div class="s-label">سکه جایزه</div><div class="s-val" style="color:var(--gold);">+${toFaNum(r.coins)} 🪙</div></div>
              <div class="stat-card"><div class="s-label">تجربه (XP)</div><div class="s-val" style="color:var(--sky);">+${toFaNum(r.xp)} ⭐</div></div>
            </div>

            ${r.vgBonus ? `<div class="alert-box" style="background:var(--primary-soft); color:var(--primary); justify-content:center;">🌟 پاداش نمره «خیلی خوب» آزمون اصلی: +۶۰ سکه و +۱۰۰ تجربه!</div>` : ''}
            ${r.streakBonusPct > 0 ? `<div class="alert-box" style="background:var(--flame-soft); color:var(--flame); justify-content:center;">🔥 پاداش زنجیره (${toFaNum(student.streak)} روز): +${toFaNum(r.streakBonusPct)}٪ بیشتر!</div>` : ''}
            ${r.rankedUp ? `<div class="alert-box" style="background:var(--gold-soft); color:var(--gold); justify-content:center;">🛡️ تبریک! سپر رنک جدید باز شد!</div>` : ''}
            ${r.exitWarnings > 0 ? `<div class="alert-box alert-danger" style="justify-content:center;">⚠️ تعداد خروج از صفحه حین آزمون: ${toFaNum(r.exitWarnings)} بار (در کارنامه معلم ثبت شد)</div>` : ''}

            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:12px;">
              <button class="btn-outline" onclick="exitActiveStage(); setStudentTab('report');">📊 مشاهده در کارنامه</button>
              <button class="btn-primary" style="width:auto;" onclick="exitActiveStage()">🏠 بازگشت به خانه</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><div class="card-title">🔍 مرور پاسخ‌های آزمون اصلی</div></div>
            ${r.details.map((d, i) => `
              <div class="explain-box ${d.ok ? 'ok' : 'bad'}" style="margin-top:0; margin-bottom:9px;">
                <div class="explain-title">${d.ok ? '✅' : '❌'} سوال ${toFaNum(i + 1)}: ${renderRichHtml(d.stem)}</div>
                <div>پاسخ تو: <strong>${renderRichHtml(d.userAnsText)}</strong></div>
                ${!d.ok ? `<div>پاسخ درست: <strong>${renderRichHtml(d.correctAnsText)}</strong></div>` : ''}
                ${d.exp ? `<div style="margin-top:4px;">💡 ${renderRichHtml(d.exp)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        `;
}
const remSec = Math.max(0, Math.ceil((s.endTimestamp - Date.now()) / 1000));
const q = s.questions[s.idx];
const curAns = s.answers[s.idx];
const answeredCount = s.questions.filter((qq, i) => isQuestionAnswerFilled(qq, s.answers[i])).length;
return `
        <div class="exam-lock-banner">
          <span>🔒 پنل آزمون اصلی قفل است — از صفحه خارج نشو!</span>
          <span>${s.exitWarnings > 0 ? `⚠️ خروج ثبت‌شده: ${toFaNum(s.exitWarnings)} بار` : '💾 پاسخ‌ها خودکار ذخیره می‌شوند'}</span>
        </div>

        <div class="stage-topbar">
          <span class="badge-tag badge-open">🎯 ${escapeHtml(s.roomTitle)}</span>
          <span id="mainExamTimerPill" class="stat-pill streak-pill ${remSec <= 60 ? 'exam-timer-urgent' : ''}">⏱️ <span id="mainExamTimerDisplay">${formatTimer(remSec)}</span></span>
        </div>

        <div class="q-nav-dots">
          ${s.questions.map((qq, i) => {
const isAns = isQuestionAnswerFilled(qq, s.answers[i]);
return `<button class="q-dot-btn ${i === s.idx ? 'current' : (isAns ? 'answered' : '')}" onclick="navMainExamQuestion(${i})">${toFaNum(i + 1)}</button>`;
}).join('')}
        </div>

        <div class="q-box">
          <div class="q-meta">
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <span class="badge-tag badge-lock">سوال ${toFaNum(s.idx + 1)} از ${toFaNum(s.questions.length)}</span>
              <span class="badge-tag badge-phase">${getQuestionTypeBadgeLabel(q)}</span>
              <span class="section-sub">پاسخ‌داده‌شده: ${toFaNum(answeredCount)} از ${toFaNum(s.questions.length)}</span>
              ${q.editedByTeacher ? '<span class="q-edited-pill">✏️ اصلاح‌شده</span>' : ''}
            </div>
            <button type="button" class="q-appeal-btn" onclick="openQuestionAppealModal(event, 'آزمون اصلی')">🚩 اعتراض به سوال</button>
          </div>
          <div class="q-stem">${renderRichHtml(q.stem)}</div>

          ${renderInteractiveQuestionBody(q, 'main_exam', curAns, false, null)}

          <div style="display:flex; justify-content:space-between; gap:10px; margin-top:18px; flex-wrap:wrap;">
            <button class="btn-outline" ${s.idx === 0 ? 'disabled' : ''} onclick="navMainExamQuestion(${s.idx - 1})">→ قبلی</button>
            ${s.idx + 1 < s.questions.length
? `<button class="btn-primary" style="width:auto; flex:1;" onclick="navMainExamQuestion(${s.idx + 1})">سوال بعدی ←</button>`
: `<button class="btn-primary" style="width:auto; flex:1;" onclick="confirmSubmitMainExam(this)">🏁 تحویل و ثبت نهایی آزمون</button>`}
          </div>
        </div>
      `;
}
let expandedReportKey = null;
function openShopShortcut() {
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) return;
if (simTimerInterval) { clearInterval(simTimerInterval); simTimerInterval = null; }
if (streakClockInterval) { clearInterval(streakClockInterval); streakClockInterval = null; }
if (typeof stopActiveGameLoops === 'function') stopActiveGameLoops();
SoundFX.whoosh();
activeStage = null;
profileSubTab = 'shop';
studentTab = 'profile';
renderStudentView();
setTimeout(() => {
const el = document.getElementById('profileSubSectionAnchor');
if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}, 60);
}
function openRanksShortcut() {
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) return;
if (simTimerInterval) { clearInterval(simTimerInterval); simTimerInterval = null; }
if (streakClockInterval) { clearInterval(streakClockInterval); streakClockInterval = null; }
if (typeof stopActiveGameLoops === 'function') stopActiveGameLoops();
SoundFX.whoosh();
activeStage = null;
profileSubTab = 'ranks';
studentTab = 'profile';
renderStudentView();
setTimeout(() => {
const el = document.getElementById('profileSubSectionAnchor');
if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}, 60);
}
function toggleReportAccordion(repKey) {
SoundFX.click();
expandedReportKey = expandedReportKey === repKey ? null : repKey;
renderStudentView();
}
function openReportQuestionReview(reportIdx, qIdx) {
SoundFX.whoosh();
activeStage = {
mode: 'report_q_review',
reportIdx,
qIdx
};
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function renderReportQuestionReviewStage(student) {
const s = activeStage;
const rep = (student.reports || [])[s.reportIdx];
if (!rep || !rep.details || !rep.details[s.qIdx]) {
return `<div class="card"><p class="section-sub">جزئیات سوال یافت نشد.</p><button class="btn-outline" onclick="exitActiveStage()">→ بازگشت به کارنامه‌ها</button></div>`;
}
const d = rep.details[s.qIdx];
const total = rep.details.length;
return `
        <div class="stage-topbar">
          <button class="btn-outline" onclick="exitActiveStage()">→ بازگشت به کارنامه‌ها</button>
          <span class="badge-tag ${d.ok ? 'badge-open' : 'grade-n'}">${d.ok ? '✅ پاسخ درست' : '❌ پاسخ اشتباه'} • سوال ${toFaNum(s.qIdx + 1)} از ${toFaNum(total)}</span>
        </div>

        <div class="q-nav-dots">
          ${rep.details.map((item, i) => `
            <button class="q-dot-btn ${i === s.qIdx ? 'current' : (item.ok ? 'answered' : '')}" style="${!item.ok && i !== s.qIdx ? 'border-color:var(--danger); color:var(--danger); background:var(--danger-soft);' : ''}" onclick="SoundFX.click(); activeStage.qIdx=${i}; activeStage.showDetailed=false; renderStudentView();">${toFaNum(i + 1)}</button>
          `).join('')}
        </div>

        <div class="q-box">
          <div class="q-meta">
            <span class="badge-tag badge-lock">${escapeHtml(rep.title)}</span>
            <button class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="openAppealModal(${s.reportIdx}, ${s.qIdx + 1})">⚠️ اعتراض به این سوال</button>
          </div>

          <div class="q-stem">${renderRichHtml(d.stem)}</div>

          ${d.type === 'mcq' && Array.isArray(d.options) ? `
            <div class="mcq-list">
              ${d.options.map((opt, oi) => {
let cls = '';
if (oi === d.ans) cls = 'correct';
else if (oi === d.selectedOpt && !d.ok) cls = 'wrong';
return `
                  <button class="mcq-opt ${cls}" disabled>
                    <span class="opt-idx">${toFaNum(oi + 1)}</span>
                    <span>${renderRichHtml(opt)} ${oi === d.selectedOpt ? '<span class="badge-tag badge-lock" style="margin-right:6px;">انتخاب تو</span>' : ''}</span>
                  </button>
                `;
}).join('')}
            </div>
          ` : `
            <div style="display:flex; flex-direction:column; gap:8px;">
              <div class="input-field" style="background:var(--bg-surface-2);">پاسخ تو: <strong>${renderRichHtml(d.userAnsText || 'بی‌پاسخ')}</strong></div>
              ${!d.ok ? `<div class="input-field" style="border-color:var(--primary); background:var(--primary-soft); color:var(--primary);">پاسخ صحیح: <strong>${renderRichHtml(d.correctAnsText || '')}</strong></div>` : ''}
            </div>
          `}

          <div class="explain-box ${d.ok ? 'ok' : 'bad'}">
            <div class="explain-title">${d.ok ? '✅ این سوال را درست جواب دادی!' : '❌ این سوال اشتباه ثبت شده است.'} ${d.manualOverride ? '<span class="badge-tag badge-open">اصلاح‌شده توسط معلم</span>' : ''}</div>
            ${d.exp ? `<div>💡 <strong>توضیح کوتاه:</strong> ${renderRichHtml(d.exp)}</div>` : ''}
            <div style="margin-top:9px;">
              <button type="button" class="mini-btn" style="background:var(--bg-surface); border:1.5px solid var(--sky);" onclick="SoundFX.click(); activeStage.showDetailed = !activeStage.showDetailed; renderStudentView();">
                ${s.showDetailed ? '🔼 بستن جواب جزئی‌تر' : '🔍 جواب جزئی‌تر (گام‌به‌گام)'}
              </button>
            </div>
            ${s.showDetailed ? `
              <div class="detailed-exp-box">
                <div class="detailed-exp-title">📚 توضیح کامل و گام‌به‌گام سوال:</div>
                <div>${renderRichHtml(resolveDetailedExp(d))}</div>
              </div>
            ` : ''}
          </div>

          <div style="display:flex; justify-content:space-between; gap:10px; margin-top:16px; flex-wrap:wrap;">
            <button class="btn-outline" ${s.qIdx === 0 ? 'disabled' : ''} onclick="SoundFX.click(); activeStage.qIdx--; activeStage.showDetailed=false; renderStudentView();">→ سوال قبلی</button>
            <button class="btn-primary" style="width:auto;" onclick="exitActiveStage()">📊 بازگشت به کارنامه‌ها</button>
            <button class="btn-outline" ${s.qIdx + 1 >= total ? 'disabled' : ''} onclick="SoundFX.click(); activeStage.qIdx++; activeStage.showDetailed=false; renderStudentView();">سوال بعدی ←</button>
          </div>
        </div>
      `;
}
const APPEAL_TOPICS = [
'جواب من درست بود ولی غلط ثبت شد',
'صورت سوال اشتباه یا گنگ بود',
'این سوال در کتاب درسی نبود',
'گزینه صحیح در گزینه‌ها وجود نداشت',
'مشکل فنی یا زمانی حین آزمون پیش آمد',
'سایر موارد'
];
function openAppealModal(reportIdx, prefillQNum = null) {
if (isGuestMode()) { openGuestLockedModal('ثبت اعتراض به نمره'); return; }
SoundFX.click();
const student = getCurrentStudent();
const rep = (student?.reports || [])[reportIdx];
if (!student || !rep) return;
const prefillText = prefillQNum ? `درباره سوال شماره ${toFaNum(prefillQNum)}: ` : '';
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:14px;">
          <div>
            <h3 style="font-size:1.02rem; font-weight:900;">⚠️ ثبت اعتراض به نمره</h3>
            <span class="section-sub">${escapeHtml(rep.title)} (${toFaNum(rep.percent)}٪)</span>
          </div>
          <button class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>

        <form onsubmit="submitStudentAppeal(event, ${reportIdx})">
          <div class="form-group">
            <label class="form-label" for="appealTopicSelect">موضوع اعتراض را انتخاب کن:</label>
            <select id="appealTopicSelect" class="input-field" required>
              ${APPEAL_TOPICS.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="appealDescInput">توضیحات اضافی:</label>
            <textarea id="appealDescInput" class="input-field" rows="3" placeholder="توضیح خودت را برای معلم بنویس..." required>${escapeHtml(prefillText)}</textarea>
            <div style="margin-top:6px; padding:8px 10px; border-radius:11px; background:var(--sky-soft); color:var(--sky); font-size:0.76rem; font-weight:800; line-height:1.6;">
              💡 راهنما: اگر مشکلی در یک سوال خاص دارید، حتماً <strong>شماره سوال</strong> (مثلاً «سوال ۳») را در توضیحات بنویسید تا معلم سریع‌تر بررسی و اصلاح کند.
            </div>
          </div>

          <div style="display:flex; gap:8px; margin-top:14px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">انصراف</button>
            <button type="submit" id="submitAppealBtn" class="btn-primary" style="flex:1.4;">📩 ارسال اعتراض به معلم</button>
          </div>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
async function submitStudentAppeal(e, reportIdx) {
e.preventDefault();
if (isGuestMode()) { openGuestLockedModal('ثبت اعتراض به نمره'); return; }
const btn = document.getElementById('submitAppealBtn');
const student = getCurrentStudent();
const teacher = getCurrentTeacher();
const rep = (student?.reports || [])[reportIdx];
if (!student || !teacher || !rep) return;
const topic = document.getElementById('appealTopicSelect').value;
const message = document.getElementById('appealDescInput').value.trim();
if (!message) { SoundFX.error(); showToast('لطفاً توضیحات اعتراض را بنویس.'); return; }
setBtnLoading(btn, true, 'در حال ارسال اعتراض...');
try {
if (!Array.isArray(teacher.appeals)) teacher.appeals = [];
const newApObj = {
id: 'ap_' + Date.now(),
studentId: student.id,
studentName: student.name,
reportId: rep.id || '',
reportTitle: rep.title,
reportPercent: rep.percent,
topic,
message,
status: 'pending',
teacherReply: '',
createdAt: getCurrentJalaliDateStr()
};
teacher.appeals.unshift(newApObj);
CloudSync.pendingNewAppeal = newApObj;
DataService.save(DB);
SoundFX.unlock();
closeActionModal(false);
showToast('📩 اعتراضت به معلم ارسال شد! پاسخ را از بخش «آزمون اصلی ← اعتراضات» پیگیری کن.');
} finally {
setBtnLoading(btn, false);
}
}
function openDeleteStudentAppealModal(appealId, kind = 'grade') {
SoundFX.click();
if (isGuestMode()) { openGuestLockedModal('حذف اعتراض'); return; }
document.getElementById('actionModalContent').innerHTML = `
        <div style="text-align:center; padding:6px 4px;">
          <div style="font-size:38px; margin-bottom:8px;">🗑️</div>
          <h3 style="font-size:1.03rem; font-weight:900; margin-bottom:6px;">حذف اعتراض</h3>
          <p class="section-sub" style="line-height:1.75; margin-bottom:16px;">
            مطمئنی می‌خوای این اعتراض را پاک کنی؟ با حذف آن، این اعتراض از <strong>پنل معلم هم به‌طور کامل حذف می‌شود</strong>.
          </p>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">انصراف</button>
            <button type="button" id="confirmDelStuAppealBtn" class="btn-primary btn-danger" style="flex:1.3;" onclick="confirmDeleteStudentAppeal('${escapeHtml(appealId)}', '${escapeHtml(kind)}', this)">🗑️ بله، حذف شود</button>
          </div>
        </div>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
async function confirmDeleteStudentAppeal(appealId, kind = 'grade', btn = null) {
const student = getCurrentStudent();
const teacher = getCurrentTeacher();
if (!student || !teacher || !appealId) return;
const allPool = [
...(teacher.appeals || []),
...(teacher.questionAppeals || []),
...(DB.adminQuestionAppeals || []),
...(student.questionAppeals || [])
];
const existingAp = allPool.find(a => a.id === appealId);
if (existingAp && existingAp.studentId && existingAp.studentId !== student.id) {
SoundFX.error();
showToast('فقط می‌توانی اعتراض‌های خودت را حذف کنی.');
closeActionModal(false);
return;
}
if (btn) setBtnLoading(btn, true, 'در حال حذف...');
try {
removeAppealLocallyById(appealId);
if (CloudSync.pendingNewAppeal && CloudSync.pendingNewAppeal.id === appealId) {
CloudSync.pendingNewAppeal = null;
}
if (CloudSync.pbKnownAppeals) CloudSync.pbKnownAppeals.delete(appealId);
if (CloudSync.isConfigured() && navigator.onLine !== false) {
let deletedOnServer = false;
try {
await CloudSync.pbDelete('appeals', appealId);
deletedOnServer = true;
} catch (delErr) {
deletedOnServer = false;
}
if (!deletedOnServer && existingAp) {
await CloudSync.pushAppealRecord(
existingAp.classId || teacher.id,
{ ...existingAp, deletedByStudent: true, closedByTeacher: true, status: 'deleted' },
kind === 'question' ? 'question' : 'grade'
);
}
}
DataService.save(DB);
SoundFX.whoosh();
closeActionModal(false);
renderStudentView({ preserveScroll: true });
showToast('اعتراض تو با موفقیت از پنل خودت و پنل معلم حذف شد 🗑️');
} finally {
if (btn) setBtnLoading(btn, false);
}
}
function getAnnouncementSeenKey(teacher) {
const a = teacher && teacher.announcement;
if (!a || !a.text || !a.text.trim()) return '';
return (a.id || '') + '|' + (a.updatedAt || '') + '|' + a.text.trim();
}
function maybeShowAnnouncementPopup(student, teacher) {
if (!student || !teacher || currentSession?.role !== 'student') return;
if (typeof onboardingActive !== 'undefined' && onboardingActive) return;
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) return;
const key = getAnnouncementSeenKey(teacher);
if (!key) return;
const storageKey = 'pelle_seen_ann_' + student.id;
if (localStorage.getItem(storageKey) === key) return;
const modal = document.getElementById('announcementModal');
const box = document.getElementById('announcementModalContent');
if (!modal || !box) return;
box.innerHTML = `
        <div class="ann-popup-ico">📢</div>
        <h3 style="font-size:1.12rem; font-weight:900; margin-bottom:4px;">پیام جدید از ${escapeHtml(teacher.name)}</h3>
        ${teacher.announcement.updatedAt ? `<span class="badge-tag badge-phase">🕒 ${escapeHtml(teacher.announcement.updatedAt)}</span>` : ''}
        <div class="ann-popup-msg">${renderRichHtml(teacher.announcement.text)}</div>
        <button type="button" class="btn-primary" onclick="acknowledgeAnnouncementPopup()">✅ متوجه شدم</button>
      `;
modal.classList.remove('hidden');
SoundFX.unlock();
}
function acknowledgeAnnouncementPopup() {
SoundFX.click();
const student = getCurrentStudent();
const teacher = getCurrentTeacher();
const key = getAnnouncementSeenKey(teacher);
if (student && key) localStorage.setItem('pelle_seen_ann_' + student.id, key);
const modal = document.getElementById('announcementModal');
if (modal) modal.classList.add('hidden');
if (student) setTimeout(() => maybeShowRewardAlertPopup(student), 180);
}
let activeRewardAlertId = null;
function maybeShowRewardAlertPopup(student) {
if (!student || currentSession?.role !== 'student') return;
if (typeof onboardingActive !== 'undefined' && onboardingActive) return;
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) return;
const modal = document.getElementById('rewardAlertModal');
const box = document.getElementById('rewardAlertModalContent');
if (!modal || !box || !modal.classList.contains('hidden')) return;
const list = Array.isArray(student.rewardAlerts) ? student.rewardAlerts : [];
const nextAlert = list.find(a => a && a.id && !a.seen && !localStorage.getItem('pelle_seen_rw_' + student.id + '_' + a.id));
if (!nextAlert) return;
activeRewardAlertId = nextAlert.id;
const isReward = nextAlert.type !== 'penalty';
const cDelta = Number(nextAlert.coinsDelta || 0);
const xDelta = Number(nextAlert.xpDelta || 0);
const pills = [];
if (cDelta !== 0) {
pills.push(`<span class="rw-delta-pill ${cDelta > 0 ? 'pos' : 'neg'}">${cDelta > 0 ? '+' : '−'}${toFaNum(Math.abs(cDelta))} سکه 🪙</span>`);
}
if (xDelta !== 0) {
pills.push(`<span class="rw-delta-pill ${xDelta > 0 ? 'pos' : 'neg'}">${xDelta > 0 ? '+' : '−'}${toFaNum(Math.abs(xDelta))} تجربه ⭐</span>`);
}
box.innerHTML = `
        <div class="rw-popup-ico ${isReward ? 'reward' : 'penalty'}">${isReward ? '🎉' : '⚠️'}</div>
        <h3 style="font-size:1.15rem; font-weight:900; margin-bottom:4px; color:${isReward ? 'var(--primary)' : 'var(--danger)'};">
          ${isReward ? '🌟 تشویق ویژه از طرف معلم!' : '⚠️ کسر امتیاز / تذکر معلم'}
        </h3>
        <div class="section-sub" style="margin-bottom:6px;">
          از طرف <strong>${escapeHtml(nextAlert.teacherName || 'معلم کلاس')}</strong>
          ${nextAlert.createdAt ? ` • 🕒 ${escapeHtml(nextAlert.createdAt)}` : ''}
        </div>
        <div class="rw-popup-deltas">${pills.join('')}</div>
        <div class="rw-popup-msg ${isReward ? 'reward' : 'penalty'}">${renderRichHtml(nextAlert.reason || (isReward ? 'آفرین به تلاش و پشتکارت! ادامه بده 🌟' : 'لطفاً بیشتر دقت کن و تلاشت را بیشتر کن.'))}</div>
        <button type="button" class="btn-primary ${isReward ? '' : 'btn-danger'}" onclick="acknowledgeRewardAlertPopup('${escapeHtml(nextAlert.id)}')">
          ${isReward ? '🎉 ممنون! دریافت کردم' : '✅ متوجه شدم'}
        </button>
      `;
modal.classList.remove('hidden');
if (isReward) SoundFX.buy();
else SoundFX.error();
}
function acknowledgeRewardAlertPopup(alertId) {
SoundFX.click();
const st = getCurrentStudent();
const idToAck = alertId || activeRewardAlertId;
if (st && idToAck) {
localStorage.setItem('pelle_seen_rw_' + st.id + '_' + idToAck, '1');
const target = (st.rewardAlerts || []).find(a => a && a.id === idToAck);
if (target) {
target.seen = true;
DataService.save(DB);
}
}
activeRewardAlertId = null;
const modal = document.getElementById('rewardAlertModal');
if (modal) modal.classList.add('hidden');
if (st) setTimeout(() => maybeShowRewardAlertPopup(st), 200);
}
function openPracticeSetup(subjectId, chapterInput = null) {
SoundFX.whoosh();
const teacher = getCurrentTeacher();
const subj = SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0];
const locks = (teacher && teacher.chapterLocks && teacher.chapterLocks[subj.id]) || [];
const openIdxs = [];
subj.chapters.forEach((t, i) => { if (locks[i] === true && !t.includes('درس آزاد')) openIdxs.push(i); });
let chIdxs;
if (chapterInput === null || chapterInput === undefined) {
chIdxs = openIdxs.length ? [openIdxs[0]] : [];
} else {
chIdxs = Array.isArray(chapterInput) ? chapterInput.map(Number) : [Number(chapterInput || 0)];
const bank = getCurrentInfiniteBank();
if (bank && chIdxs.length === 1 && bank.countChapterBase(subj.id, chIdxs[0] + 1) === 0) {
SoundFX.error();
showToast('این بخش درس آزاد است و آزمون ثابت ندارد.');
return;
}
}
activeStage = {
mode: 'practice_setup',
subjectId: subj.id,
chapterIdx: chIdxs.length ? chIdxs[0] : 0,
selectedChapters: chIdxs,
diff: 'all',
qCount: 10
};
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function switchPracticeSubject(subjectId) {
if (!activeStage || activeStage.mode !== 'practice_setup') return;
SoundFX.click();
openStudentDdMenu = null;
const teacher = getCurrentTeacher();
const subj = SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0];
const locks = (teacher && teacher.chapterLocks && teacher.chapterLocks[subj.id]) || [];
const openIdxs = [];
subj.chapters.forEach((t, i) => { if (locks[i] === true && !t.includes('درس آزاد')) openIdxs.push(i); });
activeStage.subjectId = subj.id;
activeStage.selectedChapters = openIdxs.length ? [openIdxs[0]] : [];
activeStage.chapterIdx = openIdxs.length ? openIdxs[0] : 0;
renderStudentView();
}
function toggleStageChapter(chIdx) {
if (!activeStage) return;
SoundFX.click();
if (!Array.isArray(activeStage.selectedChapters)) {
activeStage.selectedChapters = [Number(activeStage.chapterIdx || 0)];
}
const pos = activeStage.selectedChapters.indexOf(chIdx);
if (pos !== -1) {
if (activeStage.selectedChapters.length === 1) {
showToast('حداقل یک درس یا فصل باید انتخاب شده باشد.');
return;
}
activeStage.selectedChapters.splice(pos, 1);
} else {
activeStage.selectedChapters.push(chIdx);
activeStage.selectedChapters.sort((a, b) => a - b);
}
activeStage.chapterIdx = activeStage.selectedChapters[0];
if (activeStage.mode === 'notes') {
activeStage.flashcardsList = buildInfiniteFlashcardsBatch(activeStage.subjectId, activeStage.selectedChapters, 12, []);
activeStage.cardIdx = 0;
activeStage.flipped = false;
}
renderStudentView();
}
function selectAllOpenStageChapters(teacher) {
if (!activeStage || !teacher) return;
SoundFX.click();
const subj = SUBJECTS.find(s => s.id === activeStage.subjectId) || SUBJECTS[0];
const locks = (teacher.chapterLocks && teacher.chapterLocks[subj.id]) || [];
const openIdxs = [];
subj.chapters.forEach((t, i) => { if (locks[i] === true && !t.includes('درس آزاد')) openIdxs.push(i); });
if (!openIdxs.length) return;
activeStage.selectedChapters = openIdxs;
activeStage.chapterIdx = openIdxs[0];
if (activeStage.mode === 'notes') {
activeStage.flashcardsList = buildInfiniteFlashcardsBatch(activeStage.subjectId, activeStage.selectedChapters, 14, []);
activeStage.cardIdx = 0;
activeStage.flipped = false;
}
renderStudentView();
}
function buildInfiniteFlashcardsBatch(subjectId, chapterIdxs, count = 12, excludeQs = []) {
const chNums = (chapterIdxs && chapterIdxs.length ? chapterIdxs : [0]).map(i => Number(i) + 1);
const bank = getCurrentInfiniteBank();
if (bank && typeof bank.generateFlashcardsForChapters === 'function') {
const generated = bank.generateFlashcardsForChapters(subjectId, chNums, count, excludeQs);
if (generated && generated.length) return generated;
}
const fallback = [];
chNums.forEach(n => {
const c = getChapterContent(subjectId, n - 1);
(c.flashcards || []).forEach(fc => fallback.push({ ...fc, tag: `فصل ${toFaNum(n)}` }));
});
return fallback;
}
function loadMoreInfiniteFlashcards(jumpToNew = false) {
if (!activeStage || activeStage.mode !== 'notes') return;
const existing = activeStage.flashcardsList || [];
const exclude = existing.slice(-40).map(c => c.q);
const more = buildInfiniteFlashcardsBatch(activeStage.subjectId, activeStage.selectedChapters, 10, exclude);
if (!more.length) return;
const oldLen = existing.length;
activeStage.flashcardsList = [...existing, ...more];
if (jumpToNew) {
activeStage.cardIdx = oldLen;
activeStage.flipped = false;
}
SoundFX.unlock();
renderStudentView();
if (!jumpToNew) showToast(`♾️ ${toFaNum(more.length)} فلش‌کارت جدید ساخته شد!`);
}
function exitActiveStage(silent = false) {
if (simTimerInterval) { clearInterval(simTimerInterval); simTimerInterval = null; }
if (streakClockInterval) { clearInterval(streakClockInterval); streakClockInterval = null; }
if (typeof stopActiveGameLoops === 'function') stopActiveGameLoops();
if (!silent) SoundFX.whoosh();
activeStage = null;
document.getElementById('studentBottomNav').classList.remove('hidden');
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
CloudSync.smartSync();
}
function openLessonNotes(subjectId, chapterInput) {
if (!consumeGuestAction('درس‌نامه و فلش‌کارت')) return;
SoundFX.whoosh();
const chIdxs = Array.isArray(chapterInput) ? chapterInput.map(Number) : [Number(chapterInput || 0)];
const cards = buildInfiniteFlashcardsBatch(subjectId, chIdxs, 12, []);
activeStage = {
mode: 'notes',
subjectId,
chapterIdx: chIdxs[0],
selectedChapters: chIdxs,
subTab: 'notes',
flashcardsList: cards,
cardIdx: 0,
flipped: false,
seenCards: new Set([0]),
rewardClaimed: false
};
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function flipFlashcard() {
if (!activeStage || activeStage.mode !== 'notes') return;
const cardEl = document.getElementById('activeFlashcard');
SoundFX.whoosh();
activeStage.flipped = !activeStage.flipped;
if (!cardEl) { renderStudentView(); return; }
cardEl.classList.add('flipping');
setTimeout(() => {
if (!activeStage || activeStage.mode !== 'notes') return;
const el = document.getElementById('activeFlashcard');
const curCard = (activeStage.flashcardsList || [])[activeStage.cardIdx];
if (!el || !curCard) { renderStudentView(); return; }
const total = activeStage.flashcardsList.length;
el.classList.toggle('is-back', activeStage.flipped);
el.innerHTML = `
          <span class="fc-tag">${activeStage.flipped ? '✅ پاسخ کلیدی' : `❓ پرسش ${toFaNum(activeStage.cardIdx + 1)} از ${toFaNum(total)}`}</span>
          ${curCard.tag ? `<span class="fc-subtag">${escapeHtml(curCard.tag)}</span>` : ''}
          <div class="fc-text">${renderRichHtml(activeStage.flipped ? curCard.a : curCard.q)}</div>
          <span class="fc-hint">${activeStage.flipped ? 'دوباره ضربه بزن تا برگردد 🔄' : 'برای دیدن پاسخ روی کارت ضربه بزن 👆'}</span>
        `;
requestAnimationFrame(() => el.classList.remove('flipping'));
}, 135);
}
function stepFlashcard(delta) {
if (!activeStage || activeStage.mode !== 'notes') return;
const list = activeStage.flashcardsList || [];
if (!list.length) return;
const nextIdx = activeStage.cardIdx + delta;
if (delta > 0 && nextIdx >= list.length) {
loadMoreInfiniteFlashcards(true);
return;
}
if (nextIdx < 0) {
SoundFX.click();
activeStage.cardIdx = 0;
activeStage.flipped = false;
renderStudentView();
return;
}
SoundFX.click();
activeStage.cardIdx = nextIdx;
activeStage.flipped = false;
activeStage.seenCards.add(activeStage.cardIdx);
renderStudentView();
}
function claimNotesReviewReward() {
const st = getCurrentStudent();
if (!st || !activeStage) return;
ensureStudentPhase2Fields(st);
const key = `${activeStage.subjectId}_${activeStage.chapterIdx}`;
const last = st.reviewedLessons[key] || 0;
const weekMs = 7 * 24 * 3600 * 1000;
if (Date.now() - last < weekMs) {
SoundFX.click();
showToast('✅ مرور کامل شد! جایزه هفتگی این درس را قبلاً گرفته‌ای.');
activeStage.rewardClaimed = true;
renderStudentView();
return;
}
st.reviewedLessons[key] = Date.now();
const streakRes = recordDailyStreak(st);
const rew = awardStudentRewards(st, activeStage.subjectId, 10 + streakRes.streakBonusCoins, 15 + streakRes.streakBonusXp);
grantGameTicket(st, 1);
DataService.save(DB);
SoundFX.buy();
activeStage.rewardClaimed = true;
renderStudentView();
showToast(rew.rankedUp ? '🎉 آفرین! +۱۰ سکه و +۱۵ تجربه و ارتقای سپر رنک!' : '🎉 مرور ثبت شد! +۱۰ سکه و +۱۵ تجربه');
}
function startPracticeSession(subjectId, chapterInput, assignmentId = null, diff = 'all', qCount = 10, typeCounts = null) {
if (!consumeGuestAction('شروع تمرین هوشمند')) return;
const chIdxs = Array.isArray(chapterInput) ? chapterInput.map(Number) : [Number(chapterInput || 0)];
const teacher = getCurrentTeacher();
const qs = (typeCounts && sumTypeCounts(typeCounts) > 0)
? generateTypedQuestionsForSelection(teacher, subjectId, chIdxs, diff, typeCounts, qCount, currentSession?.id || '')
: getPracticeFilteredQuestions(subjectId, chIdxs, diff, qCount);
if (!qs.length) {
SoundFX.error();
showToast('سوالی برای درس‌های انتخابی ثبت نشده است.');
return;
}
SoundFX.whoosh();
activeStage = {
mode: 'practice',
subjectId,
chapterIdx: chIdxs[0],
selectedChapters: chIdxs,
assignmentId,
questions: qs,
idx: 0,
answered: false,
lastResult: null,
selectedOpt: null,
typedVal: '',
correctCount: 0,
finished: false,
summary: null
};
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function startAssignmentById(asgId) {
const teacher = getCurrentTeacher();
const a = (teacher?.assignments || []).find(x => x.id === asgId);
if (!a) return;
const chIdxs = Array.isArray(a.chapterIdxs) && a.chapterIdxs.length ? a.chapterIdxs : [typeof a.chapterIdx === 'number' ? a.chapterIdx : 0];
startPracticeSession(a.subject || 'math', chIdxs, a.id, a.diff || 'all', Number(a.qCount || 10), a.typeCounts || null);
}
function submitPracticeMcq(optIdx) {
if (!activeStage || activeStage.answered) return;
const q = activeStage.questions[activeStage.idx];
const st = getCurrentStudent();
const correctIdx = (q.type === 'tf' || q.isTf) ? (typeof q.ans === 'number' ? q.ans : (q.tfAns === false ? 1 : 0)) : q.ans;
const ok = optIdx === correctIdx;
activeStage.answered = true;
activeStage.selectedOpt = optIdx;
activeStage.lastResult = { ok, typoForgiven: false };
if (ok) {
activeStage.correctCount++;
SoundFX.unlock();
} else {
SoundFX.error();
addMistakeToNotebook(st, q, q.subjectId, q.chapterIdx);
DataService.save(DB);
}
renderStudentView();
}
function submitPracticeText(e) {
e.preventDefault();
if (!activeStage || activeStage.answered) return;
const inp = document.getElementById('practiceTextInput');
const val = inp ? inp.value.trim() : '';
if (!val) { SoundFX.error(); showToast('ابتدا پاسخ خودت را بنویس!'); return; }
const q = activeStage.questions[activeStage.idx];
const st = getCurrentStudent();
const res = gradePersianAnswer(val, q);
activeStage.answered = true;
activeStage.typedVal = val;
activeStage.lastResult = res;
if (res.ok) {
activeStage.correctCount++;
SoundFX.unlock();
} else {
SoundFX.error();
addMistakeToNotebook(st, q, q.subjectId, q.chapterIdx);
DataService.save(DB);
}
renderStudentView();
}
function nextPracticeQuestion() {
if (!activeStage) return;
if (activeStage.idx + 1 < activeStage.questions.length) {
SoundFX.click();
activeStage.idx++;
activeStage.answered = false;
activeStage.lastResult = null;
activeStage.selectedOpt = null;
activeStage.typedVal = '';
renderStudentView();
} else {
finishPracticeSession();
}
}
function finishPracticeSession() {
const st = getCurrentStudent();
ensureStudentPhase2Fields(st);
const total = activeStage.questions.length;
const correct = activeStage.correctCount;
const percent = Math.round((correct / Math.max(1, total)) * 100);
const today = getTodayKey();
const pKey = `${today}_${activeStage.subjectId}_${activeStage.chapterIdx}`;
const prevRec = st.dailyPractice[pKey] || { count: 0, bestPercent: -1, vgBonusGiven: false };
let multiplier = 1;
let farmingNote = '';
if (prevRec.count === 1 && percent <= prevRec.bestPercent) {
multiplier = 0.5;
farmingNote = 'تکرار دوم امروز (۵۰٪ جایزه برای جلوگیری از تکرار بی‌هدف)';
} else if (prevRec.count >= 2 && percent <= prevRec.bestPercent) {
multiplier = 0.1;
farmingNote = 'تکرار بیش از ۲ بار در روز (۱۰٪ جایزه — برای جایزه کامل نمره‌ات را بهتر کن یا فصل جدید برو!)';
}
let coins = Math.round(correct * 5 * multiplier);
let xp = Math.round(correct * 10 * multiplier);
let vgBonus = false;
if (percent >= 80 && !prevRec.vgBonusGiven) {
coins += 15; xp += 25;
prevRec.vgBonusGiven = true;
vgBonus = true;
}
let asgBonus = false;
if (activeStage.assignmentId && !st.completedAssignments.includes(activeStage.assignmentId)) {
st.completedAssignments.push(activeStage.assignmentId);
coins += 40; xp += 70;
asgBonus = true;
}
prevRec.count += 1;
prevRec.bestPercent = Math.max(prevRec.bestPercent, percent);
st.dailyPractice[pKey] = prevRec;
const streakRes = recordDailyStreak(st);
coins += streakRes.streakBonusCoins;
xp += streakRes.streakBonusXp;
const rew = awardStudentRewards(st, activeStage.subjectId, coins, xp);
grantGameTicket(st, 1);
DataService.save(DB);
SoundFX.buy();
activeStage.finished = true;
activeStage.summary = { percent, correct, total, coins: rew.finalCoins, xp: rew.finalXp, streakBonusPct: rew.streakBonusPct, vgBonus, asgBonus, farmingNote, streakRes, rankedUp: rew.rankedUp };
renderStudentView();
}
function openSimulatorSetup() {
SoundFX.whoosh();
activeStage = {
mode: 'sim_setup',
subjectId: selectedSubject || 'math',
diff: 'medium',
qCount: 5
};
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function getSimulatorSelectedQuestions(teacher, subjectId, diff, qCount) {
const want = Math.min(50, Math.max(1, Number(qCount) || 10));
const selChs = (activeStage && activeStage.mode === 'sim_setup' && Array.isArray(activeStage.selectedChapters) && activeStage.selectedChapters.length)
? activeStage.selectedChapters : null;
if (selChs) {
return getPracticeFilteredQuestions(subjectId, selChs, diff, want);
}
const pool = collectUnlockedQuestions(teacher, subjectId, diff, want);
return pool.slice(0, Math.min(pool.length, want));
}
function printSimulatorWorksheetPdf() {
if (isGuestMode()) { openGuestLockedModal('چاپ برگه تمرین PDF'); return; }
if (!activeStage || activeStage.mode !== 'sim_setup') return;
const student = getCurrentStudent();
const teacher = getCurrentTeacher();
const rawPool = applyOverridesToList(getSimulatorSelectedQuestions(teacher, activeStage.subjectId, activeStage.diff, Math.max(activeStage.qCount * 3, 30)), teacher);
const curated = curateStandardExamQuestions(rawPool, activeStage.subjectId, activeStage.qCount);
const qs = curated.items;
if (!curated.stats.total) {
SoundFX.error();
showToast('سوالی برای چاپ کاربرگ وجود ندارد!');
return;
}
SoundFX.click();
const subj = SUBJECTS.find(s => s.id === activeStage.subjectId) || SUBJECTS[0];
const diffLabels = { all: 'همه سطوح', easy: 'آسان', medium: 'متوسط', hard: 'چالشی' };
const mixTxt = `${toFaNum(curated.stats.total)} سوال استاندارد (${toFaNum(curated.stats.open + curated.stats.tf)} تشریحی/صحیح‌غلط • ${toFaNum(curated.stats.mcq)} تستی)`;
const headerHtml = `
        <div class="bismillah">باسمه تعالی</div>
        <div class="pdf-header">
          <div>
            <h1>برگه آزمون استاندارد — درس ${escapeHtml(subj.name)}</h1>
            <p>مدرسه: ${escapeHtml(teacher.school)} • پایه ${escapeHtml(teacher.grade)} (کلاس ${escapeHtml(teacher.className)})</p>
          </div>
          <div style="text-align:left;">
            <p>نام آموزگار: <strong>${escapeHtml(teacher.name)}</strong></p>
            <p>تاریخ: ${getCurrentJalaliDateStr()}</p>
          </div>
        </div>
        <div class="meta-grid">
          <div class="meta-box"><span>نام و نام خانوادگی دانش‌آموز</span><strong>${escapeHtml(student.name)}</strong></div>
          <div class="meta-box"><span>ساختار آزمون (${diffLabels[activeStage.diff] || 'همه سطوح'})</span><strong>${mixTxt}</strong></div>
          <div class="meta-box"><span>ارزیابی توصیفی معلم</span><strong>..............................</strong></div>
        </div>
      `;
const signHtml = `
        <div class="sign-row">
          <span>موفق باشید 🌟</span>
          <span>امضای آموزگار: ${escapeHtml(teacher.name)}</span>
          <span>امضای ولی دانش‌آموز</span>
        </div>
      `;
const pagesHtml = buildPaginatedWorksheetA4Pages(
qs,
headerHtml,
`کاربرگ ${subj.name} — ${student.name}`,
`پلتفرم آموزشی پله پله • ${teacher.school}`,
signHtml
);
openPrintablePdfWindow(`کاربرگ ${subj.name} - ${student.name}`, pagesHtml, true);
}
async function startSimulatorRun(btn = null) {
if (!consumeGuestAction('شبیه‌ساز آزمون')) return;
const targetBtn = btn || document.getElementById('startSimBtn');
setBtnLoading(targetBtn, true, 'در حال آماده‌سازی آزمون...');
const teacher = getCurrentTeacher();
const qs = getSimulatorSelectedQuestions(teacher, activeStage.subjectId, activeStage.diff, activeStage.qCount);
if (!qs.length && targetBtn) setBtnLoading(targetBtn, false);
if (!qs.length) {
SoundFX.error();
showToast('هیچ فصل بازی با سوال در این درس وجود ندارد!');
return;
}
SoundFX.unlock();
const totalSec = qs.length * (activeStage.diff === 'hard' ? 55 : activeStage.diff === 'medium' ? 45 : 40);
const simChs = Array.isArray(activeStage.selectedChapters) ? activeStage.selectedChapters.slice() : [];
activeStage = {
mode: 'sim_run',
subjectId: activeStage.subjectId,
selectedChapters: simChs,
diff: activeStage.diff,
questions: qs,
idx: 0,
answers: new Array(qs.length).fill(null),
timeLeft: totalSec,
finished: false,
result: null
};
document.getElementById('studentBottomNav').classList.add('hidden');
clearInterval(simTimerInterval);
simTimerInterval = setInterval(() => {
if (!activeStage || activeStage.mode !== 'sim_run' || activeStage.finished) {
clearInterval(simTimerInterval); return;
}
activeStage.timeLeft--;
const tEl = document.getElementById('simTimerDisplay');
if (tEl) tEl.textContent = formatTimer(activeStage.timeLeft);
if (activeStage.timeLeft <= 0) {
clearInterval(simTimerInterval);
showToast('⏰ زمان شبیه‌ساز به پایان رسید! آزمون ثبت شد.');
submitSimulatorExam();
}
}, 1000);
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function formatTimer(sec) {
const s = Math.max(0, sec);
const m = Math.floor(s / 60);
const r = s % 60;
return `${toFaNum(m)}:${r < 10 ? '۰' : ''}${toFaNum(r)}`;
}
function setSimAnswer(val) {
if (!activeStage || activeStage.mode !== 'sim_run' || activeStage.finished) return;
activeStage.answers[activeStage.idx] = val;
if (typeof val === 'number') {
SoundFX.click();
renderStudentView();
}
}
async function submitSimulatorExam(btn = null) {
if (!activeStage || activeStage.mode !== 'sim_run' || activeStage.finished) return;
if (btn) { setBtnLoading(btn, true, 'در حال ثبت کارنامه...');  }
clearInterval(simTimerInterval);
const st = getCurrentStudent();
ensureStudentPhase2Fields(st);
let correct = 0;
const review = activeStage.questions.map((q, i) => {
const userAns = activeStage.answers[i];
let ok = false, typoForgiven = false;
if (q.type === 'mcq') {
ok = userAns === q.ans;
} else {
const g = gradePersianAnswer(userAns || '', q);
ok = g.ok; typoForgiven = g.typoForgiven;
}
if (ok) correct++;
else addMistakeToNotebook(st, q, q.subjectId, q.chapterIdx);
return { q, userAns, ok, typoForgiven };
});
const total = activeStage.questions.length;
const percent = Math.round((correct / Math.max(1, total)) * 100);
const subjObj = SUBJECTS.find(s => s.id === activeStage.subjectId);
const diffLabels = { easy: 'آسان', medium: 'متوسط', hard: 'چالشی' };
const today = getTodayKey();
const simCountToday = st.dailySim[today] || 0;
const mult = simCountToday === 0 ? 1 : (simCountToday === 1 ? 0.5 : 0.2);
const simTierPct = Math.round(mult * 100);
const perQ = activeStage.diff === 'hard' ? { c: 12, x: 22 } : activeStage.diff === 'medium' ? { c: 8, x: 15 } : { c: 5, x: 10 };
let coins = Math.round(correct * perQ.c * mult);
let xp = Math.round(correct * perQ.x * mult);
let hardVgBonus = false;
if (activeStage.diff === 'hard' && percent >= 80 && mult === 1) {
coins += 30; xp += 50; hardVgBonus = true;
}
st.dailySim[today] = simCountToday + 1;
const streakRes = recordDailyStreak(st);
coins += streakRes.streakBonusCoins;
xp += streakRes.streakBonusXp;
const rew = awardStudentRewards(st, activeStage.subjectId, coins, xp);
st.reports.unshift({
id: 'rep_' + Date.now(),
title: `شبیه‌ساز ${subjObj.name} (سطح ${diffLabels[activeStage.diff]})`,
subjectId: activeStage.subjectId,
percent,
correct,
total,
month: getCurrentJalaliMonth(),
date: getCurrentJalaliDateStr(),
details: review.map(rv => ({
type: rv.q.type,
stem: rv.q.stem,
options: rv.q.options || null,
ans: rv.q.ans,
selectedOpt: rv.q.type === 'mcq' ? rv.userAns : null,
userAnsText: rv.q.type === 'mcq' ? (rv.userAns !== null ? rv.q.options[rv.userAns] : 'بی‌پاسخ') : (rv.userAns || 'بی‌پاسخ'),
correctAnsText: rv.q.type === 'mcq' ? rv.q.options[rv.q.ans] : ((rv.q.accepted || [])[0] || ''),
ok: rv.ok,
typoForgiven: rv.typoForgiven,
qid: rv.q.id,
exp: rv.q.exp,
detailedExp: rv.q.detailedExp || ''
}))
});
DataService.save(DB);
SoundFX.buy();
document.getElementById('studentBottomNav').classList.remove('hidden');
activeStage.finished = true;
activeStage.result = {
percent, correct, total, coins: rew.finalCoins, xp: rew.finalXp, streakBonusPct: rew.streakBonusPct, hardVgBonus,
capped: mult < 1, simTierPct, streakRes, rankedUp: rew.rankedUp, review
};
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openMistakesNotebook() {
SoundFX.whoosh();
activeStage = { mode: 'mistakes_list' };
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function startMistakesDrill(singleQid = null, subjectFilter = null) {
const st = getCurrentStudent();
ensureStudentPhase2Fields(st);
let list = st.mistakes.map(m => {
const found = findQuestionById(m.qid, m);
return found ? { ...found.q, subjectId: found.subjectId, chapterIdx: found.chapterIdx, mistakeRef: m } : null;
}).filter(Boolean);
if (singleQid) list = list.filter(x => x.id === singleQid);
else if (subjectFilter && subjectFilter !== 'all') list = list.filter(x => x.subjectId === subjectFilter);
if (!list.length) {
SoundFX.unlock();
showToast('🎉 دفترچه اشتباهاتت کاملاً خالی و تمیزه!');
return;
}
SoundFX.whoosh();
activeStage = {
mode: 'mistakes_drill',
questions: list,
idx: 0,
answered: false,
lastResult: null,
selectedOpt: null,
typedVal: '',
settledCount: 0,
earnedCoins: 0,
earnedXp: 0,
finished: false
};
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function handleMistakeAnswer(ok, typoForgiven = false) {
const st = getCurrentStudent();
const q = activeStage.questions[activeStage.idx];
const mItem = st.mistakes.find(m => m.qid === q.id);
let settledNow = false;
if (ok) {
if (mItem) {
mItem.consecutiveCorrect = (mItem.consecutiveCorrect || 0) + 1;
if (mItem.consecutiveCorrect >= 2) {
st.mistakes = st.mistakes.filter(m => m.qid !== q.id);
st.mistakesCount = st.mistakes.length;
awardStudentRewards(st, q.subjectId, 10, 15);
recordDailyStreak(st);
activeStage.settledCount++;
activeStage.earnedCoins += 10;
activeStage.earnedXp += 15;
settledNow = true;
SoundFX.buy();
} else {
SoundFX.unlock();
}
}
} else {
if (mItem) mItem.consecutiveCorrect = 0;
SoundFX.error();
}
DataService.save(DB);
activeStage.lastResult = { ok, typoForgiven, settledNow, streakNow: mItem ? mItem.consecutiveCorrect : 2 };
renderStudentView();
}
function submitMistakeMcq(optIdx) {
if (!activeStage || activeStage.answered) return;
const q = activeStage.questions[activeStage.idx];
const correctIdx = (q.type === 'tf' || q.isTf) ? (typeof q.ans === 'number' ? q.ans : (q.tfAns === false ? 1 : 0)) : q.ans;
activeStage.answered = true;
activeStage.selectedOpt = optIdx;
handleMistakeAnswer(optIdx === correctIdx, false);
}
function submitMistakeText(e) {
e.preventDefault();
if (!activeStage || activeStage.answered) return;
const inp = document.getElementById('mistakeTextInput');
const val = inp ? inp.value.trim() : '';
if (!val) { SoundFX.error(); showToast('پاسخ خودت را بنویس!'); return; }
const q = activeStage.questions[activeStage.idx];
const res = gradePersianAnswer(val, q);
activeStage.answered = true;
activeStage.typedVal = val;
handleMistakeAnswer(res.ok, res.typoForgiven);
}
function nextMistakeQuestion() {
if (!activeStage) return;
if (activeStage.idx + 1 < activeStage.questions.length) {
SoundFX.click();
activeStage.idx++;
activeStage.answered = false;
activeStage.lastResult = null;
activeStage.selectedOpt = null;
activeStage.typedVal = '';
renderStudentView();
} else {
activeStage.finished = true;
renderStudentView();
}
}
function renderActiveStage(student, teacher) {
const s = activeStage;
if (!s) return '';
if (s.mode === 'report_q_review') {
return renderReportQuestionReviewStage(student);
}
if (s.mode === 'main_exam_run') {
return renderMainExamStage(student, teacher);
}
if (s.mode === 'streak_hub') {
return renderStreakHub(student);
}
if (s.mode === 'games_hub') {
if (typeof renderGamesHub !== 'function') {
ModuleLoader.ensure('games.js').then(ok => { if (ok) renderStudentView({ preserveScroll: true }); });
return renderPeleLoaderCard('در حال بارگذاری زنگ تفریح و بازی‌ها...', 'یک لحظه صبر کن!');
}
return renderGamesHub(student, teacher);
}
if (s.mode === 'game_play') {
if (typeof renderGamePlayStage !== 'function') {
ModuleLoader.ensure('games.js').then(ok => { if (ok) renderStudentView({ preserveScroll: true }); });
return renderPeleLoaderCard('در حال آماده‌سازی بازی...', 'یک لحظه صبر کن!');
}
return renderGamePlayStage(student, teacher);
}
if (s.mode === 'notes') {
const subj = SUBJECTS.find(x => x.id === s.subjectId) || SUBJECTS[0];
const locks = (teacher.chapterLocks && teacher.chapterLocks[subj.id]) || [];
const selChs = Array.isArray(s.selectedChapters) && s.selectedChapters.length ? s.selectedChapters : [s.chapterIdx || 0];
const openChapters = subj.chapters.map((t, i) => ({ t, i })).filter(x => locks[x.i] === true && !x.t.includes('درس آزاد'));
const chSummary = formatChaptersSummary(subj, selChs);
const cards = s.flashcardsList || [];
const curCard = cards[s.cardIdx];
const combinedNotesHtml = selChs.map(ci => {
const content = getChapterContent(s.subjectId, ci);
const cTitle = subj.chapters[ci] || `فصل ${toFaNum(ci + 1)}`;
const entriesHtml = (content.notes || []).map((entry, idx) => {
if (typeof entry === 'string') {
return `<div class="note-point"><span class="note-bullet">${toFaNum(idx + 1)}</span><span>${renderRichHtml(entry)}</span></div>`;
}
return `
              <div class="note-topic-box">
                <div class="note-topic-head">${escapeHtml(entry.heading || 'نکات کلیدی')}</div>
                ${(entry.items || []).map((pt, pi) => `
                  <div class="note-point" style="margin-bottom:${pi === entry.items.length - 1 ? '0' : '8px'}; background:var(--bg-surface);">
                    <span class="note-bullet">${toFaNum(pi + 1)}</span>
                    <span>${renderRichHtml(pt)}</span>
                  </div>
                `).join('')}
              </div>
            `;
}).join('');
return selChs.length > 1
? `<div style="margin-bottom:14px;"><div class="badge-tag badge-open" style="margin-bottom:8px;">📖 ${escapeHtml(cTitle)}</div>${entriesHtml}</div>`
: entriesHtml;
}).join('');
return `
          <div class="stage-topbar">
            <button class="btn-outline" onclick="exitActiveStage()">→ بازگشت</button>
            <span class="badge-tag badge-open">${subj.icon} ${subj.name}</span>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">🗂️ درس‌نامه جیبی و فلش‌کارت بی‌نهایت ♾️</div>
                <div class="section-sub">${openChapters.length ? escapeHtml(chSummary) : 'هیچ فصل بازی در این کتاب وجود ندارد'}</div>
              </div>

            </div>

            ${renderStudentDropdown(
'notes_subj',
'📚 انتخاب کتاب درسی:',
`${subj.icon} ${subj.name}`,
SUBJECTS.map(sub => `<button type="button" class="lb-subj-dd-item ${s.subjectId === sub.id ? 'active' : ''}" onclick="switchNotesSubject('${sub.id}')">${sub.icon} ${sub.name}</button>`).join('')
)}

            ${openChapters.length > 0 ? `
              <div class="ch-picker-box">
                <div class="ch-picker-head">
                  <span style="font-size:0.79rem; font-weight:900;">📖 انتخاب فصل‌ها / درس‌ها (${toFaNum(selChs.length)} انتخاب‌شده):</span>
                  ${openChapters.length > 1 ? `<button type="button" class="mini-btn" onclick="selectAllOpenStageChapters(getCurrentTeacher())">انتخاب همه فصل‌های باز</button>` : ''}
                </div>
                <div class="ch-picker-grid">
                  ${openChapters.map(x => {
const isSel = selChs.includes(x.i);
return `
                      <label class="ch-check-item ${isSel ? 'checked' : ''}" onclick="event.preventDefault(); toggleStageChapter(${x.i});">
                        <input type="checkbox" ${isSel ? 'checked' : ''} readonly />
                        <span>${escapeHtml(x.t)}</span>
                      </label>
                    `;
}).join('')}
                </div>
              </div>
            ` : `<div class="alert-box alert-danger"><span>🔒</span><span>معلم هنوز فصلی از کتاب «${subj.name}» را باز نکرده است. کتاب دیگری انتخاب کن.</span></div>`}

            <div class="notes-big-tabs">
              <button type="button" class="notes-big-tab ${s.subTab === 'notes' ? 'active-notes' : ''}" onclick="SoundFX.whoosh(); activeStage.subTab='notes'; renderStudentView();">
                <span class="nbt-ico">📘</span>
                <span>نکات کلیدی جیبی</span>
                <span class="nbt-sub">خلاصه سریع و دسته‌بندی‌شده</span>
              </button>
              <button type="button" class="notes-big-tab ${s.subTab === 'flashcards' ? 'active-fc' : ''}" onclick="SoundFX.whoosh(); activeStage.subTab='flashcards'; renderStudentView();">
                <span class="nbt-ico">🃏</span>
                <span>فلش‌کارت بی‌نهایت ♾️</span>
                <span class="nbt-sub">کارت‌های ورق‌زدنی و تازه</span>
              </button>
            </div>

            ${s.subTab === 'notes' ? `
              <div>${combinedNotesHtml}</div>
              <div style="margin-top:14px; display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn-primary" style="flex:1;" onclick="SoundFX.whoosh(); activeStage.subTab='flashcards'; renderStudentView();">🃏 رفتن به فلش‌کارت‌های بی‌نهایت</button>
              </div>
            ` : `
              ${curCard ? `
                <div class="fc-scene">
                  <div id="activeFlashcard" class="fc-card ${s.flipped ? 'is-back' : ''}" onclick="flipFlashcard()">
                    <span class="fc-tag">${s.flipped ? '✅ پاسخ کلیدی' : `❓ پرسش ${toFaNum(s.cardIdx + 1)} از ${toFaNum(cards.length)}`}</span>
                    ${curCard.tag ? `<span class="fc-subtag">${escapeHtml(curCard.tag)}</span>` : ''}
                    <div class="fc-text">${renderRichHtml(s.flipped ? curCard.a : curCard.q)}</div>
                    <span class="fc-hint">${s.flipped ? 'دوباره ضربه بزن تا برگردد 🔄' : 'برای دیدن پاسخ روی کارت ضربه بزن 👆'}</span>
                  </div>
                </div>

                <div style="display:flex; justify-content:center; gap:8px; margin-top:12px; flex-wrap:wrap;">
                  <button class="btn-outline" onclick="stepFlashcard(1)">→ کارت بعدی</button>
                  <button class="btn-outline" onclick="flipFlashcard()">🔄 برگرداندن</button>
                  <button class="btn-outline" ${s.cardIdx === 0 ? 'disabled' : ''} onclick="stepFlashcard(-1)">کارت قبلی ←</button>
                </div>

                <div style="margin-top:12px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
                  <button class="mini-btn" style="padding:8px 14px; font-size:0.8rem;" onclick="loadMoreInfiniteFlashcards(true)">♾️ ساخت کارت‌های جدیدتر</button>
                  ${s.rewardClaimed
? `<span class="badge-tag badge-open">✓ مرور این درس ثبت شد!</span>`
: `<button class="btn-primary" style="width:auto; padding:9px 16px; font-size:0.85rem;" onclick="claimNotesReviewReward()">✨ ثبت مرور (+۱۰ 🪙 +۱۵ XP)</button>`}
                </div>
              ` : '<p class="section-sub">فلش‌کارتی برای این بخش ثبت نشده است.</p>'}
            `}
          </div>
        `;
}
if (s.mode === 'practice_setup') {
const subj = SUBJECTS.find(x => x.id === s.subjectId) || SUBJECTS[0];
const locks = (teacher.chapterLocks && teacher.chapterLocks[subj.id]) || [];
const openChapters = subj.chapters.map((t, i) => ({ t, i })).filter(x => locks[x.i] === true && !x.t.includes('درس آزاد'));
const openSet = new Set(openChapters.map(x => x.i));
let selChs = (Array.isArray(s.selectedChapters) ? s.selectedChapters : []).filter(i => openSet.has(i));
if (!selChs.length && openChapters.length) selChs = [openChapters[0].i];
const chSummary = selChs.length ? formatChaptersSummary(subj, selChs) : 'هیچ فصل بازی در این کتاب وجود ندارد';
const isInf = !!getCurrentInfiniteBank();
return `
          <div class="stage-topbar">
            <button class="btn-outline" onclick="exitActiveStage()">→ بازگشت</button>
            <span class="badge-tag badge-open">${subj.icon} ${subj.name}</span>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">📝 تنظیمات تمرین هوشمند ${isInf ? '♾️' : ''}</div>
                <div class="section-sub">${escapeHtml(chSummary)} • کتاب، درس‌ها، سطح و تعداد سوال را انتخاب کن</div>
              </div>
            </div>

            <div class="form-label">۱. انتخاب کتاب درسی:</div>
            ${renderStudentDropdown(
'prac_subj',
'📚 کتاب درسی:',
`${subj.icon} ${subj.name}`,
SUBJECTS.map(sub => `<button type="button" class="lb-subj-dd-item ${s.subjectId === sub.id ? 'active' : ''}" onclick="switchPracticeSubject('${sub.id}')">${sub.icon} ${sub.name}</button>`).join('')
)}

            ${openChapters.length > 0 ? `
              <div class="ch-picker-box">
                <div class="ch-picker-head">
                  <span style="font-size:0.8rem; font-weight:900;">۲. انتخاب درس‌ها / فصل‌های تمرین (${toFaNum(selChs.length)} انتخاب‌شده):</span>
                  <button type="button" class="mini-btn" onclick="selectAllOpenStageChapters(getCurrentTeacher())">همه فصل‌های باز</button>
                </div>
                <div class="ch-picker-grid">
                  ${openChapters.map(x => {
const isSel = selChs.includes(x.i);
return `
                      <label class="ch-check-item ${isSel ? 'checked' : ''}" onclick="event.preventDefault(); toggleStageChapter(${x.i});">
                        <input type="checkbox" ${isSel ? 'checked' : ''} readonly />
                        <span>${escapeHtml(x.t)}</span>
                      </label>
                    `;
}).join('')}
                </div>
              </div>
            ` : `<div class="alert-box alert-danger"><span>🔒</span><span>معلم هنوز فصلی از کتاب «${subj.name}» را باز نکرده است. کتاب دیگری را از بالا انتخاب کن.</span></div>`}

            <div class="form-label">۳. سطح دشواری سوالات:</div>
            <div class="diff-grid-4">
              <div class="diff-card ${s.diff === 'all' ? 'active' : ''}" onclick="SoundFX.click(); activeStage.diff='all'; renderStudentView();">
                <div class="d-ico">🌟</div>
                <h4>همه سطوح</h4>
                <p>ترکیبی کامل</p>
              </div>
              <div class="diff-card ${s.diff === 'easy' ? 'active' : ''}" onclick="SoundFX.click(); activeStage.diff='easy'; renderStudentView();">
                <div class="d-ico">🌱</div>
                <h4>آسان</h4>
                <p>شروع مطمئن</p>
              </div>
              <div class="diff-card ${s.diff === 'medium' ? 'active' : ''}" onclick="SoundFX.click(); activeStage.diff='medium'; renderStudentView();">
                <div class="d-ico">⚡</div>
                <h4>متوسط</h4>
                <p>تسلط امتحانی</p>
              </div>
              <div class="diff-card ${s.diff === 'hard' ? 'active' : ''}" onclick="SoundFX.click(); activeStage.diff='hard'; renderStudentView();">
                <div class="d-ico">🔥</div>
                <h4>چالشی</h4>
                <p>سطح قهرمانان</p>
              </div>
            </div>

            <div class="form-label" style="margin-top:10px;">۴. تعداد سوالات تمرین (۵ تا ۵۰ سوال):</div>
            <div class="q-slider-row">
              <input type="range" min="5" max="50" step="1" value="${s.qCount}" oninput="activeStage.qCount=Number(this.value); document.getElementById('pracQVal').textContent=toFaNum(this.value)+' سوال';" />
              <span id="pracQVal" class="q-slider-badge">${toFaNum(s.qCount)} سوال</span>
            </div>
            <div class="q-count-pills">
              ${[5, 10, 15, 20, 30, 40, 50].map(v => `<button type="button" class="pill-tab ${s.qCount === v ? 'active' : ''}" style="padding:5px 11px; font-size:0.77rem;" onclick="SoundFX.click(); activeStage.qCount=${v}; renderStudentView();">${toFaNum(v)} سوال</button>`).join('')}
            </div>

            <div class="alert-box" style="background:var(--primary-soft); color:var(--primary);">
              <span>♾️</span>
              <span>سوالات تازه و بدون تکرار از <strong>${toFaNum(selChs.length)} درس انتخابی</strong> همراه با <strong>توضیح گام‌به‌گام و جزئی</strong>!</span>
            </div>

            <button class="btn-primary" ${openChapters.length === 0 ? 'disabled' : ''} onclick="startPracticeSession('${s.subjectId}', ${JSON.stringify(selChs)}, null, '${s.diff}', ${s.qCount})">🚀 شروع تمرین</button>
          </div>
        `;
}
if (s.mode === 'practice') {
const subj = SUBJECTS.find(x => x.id === s.subjectId) || SUBJECTS[0];
if (s.finished && s.summary) {
const sum = s.summary;
const dg = getDescriptiveGrade(sum.percent);
return `
            <div class="card" style="text-align:center; padding:26px 18px;">
              <div style="font-size:48px; margin-bottom:6px;">${sum.percent >= 80 ? '🏆' : sum.percent >= 60 ? '🌟' : '💪'}</div>
              <h2 style="font-size:1.25rem; font-weight:900; margin-bottom:6px;">تمرین ${subj.name} تمام شد!</h2>
              <div style="margin-bottom:14px;"><span class="badge-tag ${dg.cls}" style="font-size:0.9rem; padding:6px 16px;">${dg.label} (${toFaNum(sum.percent)}٪)</span></div>

              <div class="grid-3" style="max-width:440px; margin:0 auto 16px;">
                <div class="stat-card"><div class="s-label">پاسخ درست</div><div class="s-val">${toFaNum(sum.correct)} از ${toFaNum(sum.total)}</div></div>
                <div class="stat-card"><div class="s-label">سکه دریافتی</div><div class="s-val" style="color:var(--gold);">+${toFaNum(sum.coins)} 🪙</div></div>
                <div class="stat-card"><div class="s-label">تجربه (XP)</div><div class="s-val" style="color:var(--sky);">+${toFaNum(sum.xp)} ⭐</div></div>
              </div>

              ${sum.streakBonusPct > 0 ? `<div class="alert-box" style="background:var(--flame-soft); color:var(--flame); justify-content:center;">🔥 پاداش زنجیره (${toFaNum(student.streak)} روز): +${toFaNum(sum.streakBonusPct)}٪ سکه و تجربه بیشتر!</div>` : ''}
              ${sum.vgBonus ? `<div class="alert-box" style="background:var(--primary-soft); color:var(--primary); justify-content:center;">🎁 پاداش نمره «خیلی خوب»: +۱۵ سکه و +۲۵ تجربه!</div>` : ''}
              ${sum.asgBonus ? `<div class="alert-box" style="background:var(--sky-soft); color:var(--sky); justify-content:center;">📝 پاداش تحویل تکلیف معلم: +۴۰ سکه و +۷۰ تجربه!</div>` : ''}
              ${sum.rankedUp ? `<div class="alert-box" style="background:var(--gold-soft); color:var(--gold); justify-content:center;">🛡️ تبریک! قفل سپر رنک جدید تو شکسته شد!</div>` : ''}
              ${sum.farmingNote ? `<p class="section-sub" style="margin-bottom:12px;">ℹ️ ${sum.farmingNote}</p>` : ''}

              <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:12px;">
                <button class="btn-outline" onclick="openMistakesNotebook()">📒 دفترچه اشتباهات</button>
                <button class="btn-primary" style="width:auto;" onclick="exitActiveStage()">🏠 بازگشت به خانه</button>
              </div>
            </div>
          `;
}
const q = s.questions[s.idx];
const pct = Math.round(((s.idx + (s.answered ? 1 : 0)) / s.questions.length) * 100);
const diffLabel = q.diff === 'hard' ? 'چالشی 🔥' : q.diff === 'medium' ? 'متوسط ⚡' : 'آسان 🌱';
return `
          <div class="stage-topbar">
            <button class="btn-outline" onclick="exitActiveStage()">→ خروج از تمرین</button>
            <span class="badge-tag badge-open">${subj.icon} سوال ${toFaNum(s.idx + 1)} از ${toFaNum(s.questions.length)}</span>
          </div>
          <div class="stage-progress"><div class="stage-progress-fill" style="width:${pct}%"></div></div>

          <div class="q-box">
            <div class="q-meta">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="badge-tag badge-phase">${diffLabel}</span>
                <span class="badge-tag badge-lock">${getQuestionTypeBadgeLabel(q)}</span>
                ${q.editedByTeacher ? '<span class="q-edited-pill">✏️ اصلاح‌شده</span>' : ''}
              </div>
              <button type="button" class="q-appeal-btn" onclick="openQuestionAppealModal(event, 'تمرین')">🚩 اعتراض به سوال</button>
            </div>
            <div class="q-stem">${renderRichHtml(q.stem)}</div>

            ${renderInteractiveQuestionBody(q, 'practice', s.typedVal, s.answered, s.selectedOpt)}

            ${s.answered && s.lastResult ? `
              <div class="explain-box ${s.lastResult.ok ? 'ok' : 'bad'}">
                <div class="explain-title">
                  ${s.lastResult.ok
? (s.lastResult.typoForgiven ? '✅ آفرین! درست بود (یک غلط املایی کوچک بخشیده شد!)' : '✅ آفرین! کاملاً درست جواب دادی!')
: '❌ اشتباه بود — به دفترچه اشتباهات اضافه شد تا شب امتحان مرورش کنی!'}
                </div>
                ${!s.lastResult.ok && q.type !== 'mcq' && q.type !== 'tf' && !(q.type === 'visual' && Array.isArray(q.options)) ? `<div style="margin-bottom:4px;">پاسخ درست: <strong>${renderRichHtml(s.lastResult.correctAnsText || (q.accepted || [])[0] || '')}</strong></div>` : ''}
                <div>💡 <strong>پاسخ کوتاه:</strong> ${renderRichHtml(q.exp)}</div>
                ${q.detailedExp ? `
                  <div class="detailed-exp-box">
                    <div class="detailed-exp-title">📚 آموزش گام‌به‌گام و جزئی‌تر:</div>
                    <div>${renderRichHtml(q.detailedExp)}</div>
                  </div>
                ` : ''}
              </div>
              <button class="btn-primary" style="margin-top:14px;" onclick="nextPracticeQuestion()">
                ${s.idx + 1 < s.questions.length ? 'سوال بعدی ←' : '🏁 مشاهده نتیجه و دریافت جایزه'}
              </button>
            ` : ''}
          </div>
        `;
}
if (s.mode === 'sim_setup') {
const subj = SUBJECTS.find(x => x.id === s.subjectId) || SUBJECTS[0];
const locksSim = (teacher.chapterLocks && teacher.chapterLocks[s.subjectId]) || [];
const openChapters = subj.chapters.map((t, i) => ({ t, i })).filter(x => locksSim[x.i] === true && !x.t.includes('درس آزاد'));
if (!Array.isArray(s.selectedChapters) || !s.selectedChapters.length || s.selectedChapters.some(ci => !locksSim[ci])) {
s.selectedChapters = openChapters.map(x => x.i);
}
const selChs = s.selectedChapters;
const availableCount = selChs.length > 0 ? (getCurrentInfiniteBank(teacher?.grade) ? 999 : collectUnlockedQuestions(teacher, s.subjectId, s.diff, 20).length) : 0;
const qVal = Math.min(50, Math.max(5, Number(s.qCount) || 10));
s.qCount = qVal;
return `
          <div class="stage-topbar">
            <button class="btn-outline" onclick="exitActiveStage()">→ بازگشت</button>
            <span class="badge-tag badge-phase">⚡ شبیه‌ساز امتحان</span>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">⚡ تنظیمات شبیه‌ساز امتحان</div>
                <div class="section-sub">فصل‌های دلخواه را از بین فصل‌های باز انتخاب کن و تا ۵۰ سوال امتحان شبیه‌ساز یا PDF بساز.</div>
              </div>
            </div>

            <div class="form-label">۱. درس مورد نظر را انتخاب کن:</div>
            ${renderStudentDropdown(
'sim_subj',
'📚 کتاب درسی:',
`${subj.icon} ${subj.name}`,
SUBJECTS.map(sub => `<button type="button" class="lb-subj-dd-item ${s.subjectId === sub.id ? 'active' : ''}" onclick="SoundFX.click(); openStudentDdMenu=null; activeStage.subjectId='${sub.id}'; activeStage.selectedChapters=[]; renderStudentView();">${sub.icon} ${sub.name}</button>`).join('')
)}

            ${openChapters.length > 0 ? `
              <div class="ch-picker-box">
                <div class="ch-picker-head">
                  <span style="font-size:0.79rem; font-weight:900;">۲. فصل‌های آزمون (${toFaNum(selChs.length)} از ${toFaNum(openChapters.length)} باز):</span>
                  <button type="button" class="mini-btn" onclick="selectAllOpenStageChapters(getCurrentTeacher())">انتخاب همه</button>
                </div>
                <div class="ch-picker-grid">
                  ${openChapters.map(x => {
const isSel = selChs.includes(x.i);
return `
                      <label class="ch-check-item ${isSel ? 'checked' : ''}" onclick="event.preventDefault(); toggleStageChapter(${x.i});">
                        <input type="checkbox" ${isSel ? 'checked' : ''} readonly />
                        <span>${escapeHtml(x.t)}</span>
                      </label>
                    `;
}).join('')}
                </div>
              </div>
            ` : `<div class="alert-box alert-danger"><span>🔒</span><span>معلم هنوز فصلی از این درس را باز نکرده است.</span></div>`}

            <div class="form-label" style="margin-top:6px;">۳. سطح دشواری امتحان:</div>
            <div class="diff-grid">
              <div class="diff-card ${s.diff === 'easy' ? 'active' : ''}" onclick="SoundFX.click(); activeStage.diff='easy'; renderStudentView();">
                <div class="d-ico">🌱</div>
                <h4>آسان</h4>
                <p>۵ 🪙 + ۱۰ XP</p>
              </div>
              <div class="diff-card ${s.diff === 'medium' ? 'active' : ''}" onclick="SoundFX.click(); activeStage.diff='medium'; renderStudentView();">
                <div class="d-ico">⚡</div>
                <h4>متوسط</h4>
                <p>۸ 🪙 + ۱۵ XP</p>
              </div>
              <div class="diff-card ${s.diff === 'hard' ? 'active' : ''}" onclick="SoundFX.click(); activeStage.diff='hard'; renderStudentView();">
                <div class="d-ico">🔥</div>
                <h4>چالشی</h4>
                <p>۱۲ 🪙 + ۲۲ XP</p>
              </div>
            </div>

            <div class="form-label" style="margin-top:6px;">۴. تعداد سوالات (۵ تا ۵۰ سوال):</div>
            <div class="q-slider-row">
              <input type="range" min="5" max="50" step="1" value="${qVal}" oninput="activeStage.qCount=Number(this.value); document.getElementById('simQVal').textContent=toFaNum(this.value)+' سوال';" />
              <span id="simQVal" class="q-slider-badge">${toFaNum(qVal)} سوال</span>
            </div>
            <div class="q-count-pills">
              ${[5, 10, 15, 20, 30, 40, 50].map(v => `<button type="button" class="pill-tab ${qVal === v ? 'active' : ''}" style="padding:5px 11px; font-size:0.77rem;" onclick="SoundFX.click(); activeStage.qCount=${v}; renderStudentView();">${toFaNum(v)} سوال</button>`).join('')}
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px;">
              <button class="btn-primary" id="startSimBtn" style="flex:1.2; min-width:190px;" ${availableCount === 0 ? 'disabled' : ''} onclick="startSimulatorRun(this)">🚀 شروع شبیه‌ساز آنلاین</button>
              <button class="btn-outline" style="flex:1; min-width:190px; padding:12px 14px;" ${availableCount === 0 ? 'disabled' : ''} onclick="runWithBtnLoader(this, 'در حال ساخت PDF...', () => printSimulatorWorksheetPdf())">🖨️ خروجی PDF کاربرگ امتحانی</button>
            </div>
          </div>
        `;
}
if (s.mode === 'sim_run') {
const subj = SUBJECTS.find(x => x.id === s.subjectId) || SUBJECTS[0];
if (s.finished && s.result) {
const r = s.result;
const dg = getDescriptiveGrade(r.percent);
return `
            <div class="card" style="text-align:center; padding:24px 16px;">
              <div style="font-size:48px; margin-bottom:6px;">${r.percent >= 80 ? '🏆' : r.percent >= 60 ? '🎯' : '📘'}</div>
              <h2 style="font-size:1.22rem; font-weight:900; margin-bottom:6px;">کارنامه شبیه‌ساز ${subj.name} ثبت شد!</h2>
              <div style="margin-bottom:14px;"><span class="badge-tag ${dg.cls}" style="font-size:0.95rem; padding:6px 18px;">${dg.label} — ${toFaNum(r.percent)}٪</span></div>

              <div class="grid-3" style="max-width:440px; margin:0 auto 14px;">
                <div class="stat-card"><div class="s-label">درست</div><div class="s-val">${toFaNum(r.correct)}/${toFaNum(r.total)}</div></div>
                <div class="stat-card"><div class="s-label">سکه</div><div class="s-val" style="color:var(--gold);">+${toFaNum(r.coins)} 🪙</div></div>
                <div class="stat-card"><div class="s-label">تجربه</div><div class="s-val" style="color:var(--sky);">+${toFaNum(r.xp)} ⭐</div></div>
              </div>

              ${r.streakBonusPct > 0 ? `<div class="alert-box" style="background:var(--flame-soft); color:var(--flame); justify-content:center;">🔥 پاداش زنجیره (${toFaNum(student.streak)} روز): +${toFaNum(r.streakBonusPct)}٪ سکه و تجربه بیشتر!</div>` : ''}
              ${r.hardVgBonus ? `<div class="alert-box" style="background:var(--gold-soft); color:var(--gold); justify-content:center;">🔥 پاداش «خیلی خوب» در سطح چالشی: +۳۰ سکه و +۵۰ تجربه!</div>` : ''}
              ${r.capped ? `<p class="section-sub" style="margin-bottom:10px;">ℹ️ جلوگیری از تکرار بی‌هدف: در این نوبت <strong>${toFaNum(r.simTierPct)}٪</strong> سکه و تجربه محاسبه شد (بار اول ۱۰۰٪، بار دوم ۵۰٪، بار سوم به بعد ۲۰٪).</p>` : ''}
              ${r.rankedUp ? `<div class="alert-box" style="background:var(--primary-soft); color:var(--primary); justify-content:center;">🛡️ هورا! سپر رنک جدید باز شد!</div>` : ''}

              <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:10px;">
                <button class="btn-outline" onclick="exitActiveStage(); setStudentTab('report');">📊 دیدن در کارنامه</button>
                <button class="btn-primary" style="width:auto;" onclick="exitActiveStage()">🏠 بازگشت به خانه</button>
              </div>
            </div>

            <div class="card">
              <div class="card-header"><div class="card-title">🔍 مرور پاسخ‌ها و توضیحات کامل</div></div>
              ${r.review.map((item, i) => `
                <div class="explain-box ${item.ok ? 'ok' : 'bad'}" style="margin-top:0; margin-bottom:10px;">
                  <div class="explain-title">${item.ok ? '✅' : '❌'} سوال ${toFaNum(i + 1)}: ${renderRichHtml(item.q.stem)}</div>
                  <div>پاسخ تو: <strong>${item.q.type === 'mcq' ? (item.userAns !== null ? escapeHtml(item.q.options[item.userAns]) : 'بی‌پاسخ') : escapeHtml(item.userAns || 'بی‌پاسخ')}</strong></div>
                  ${!item.ok ? `<div>پاسخ درست: <strong>${item.q.type === 'mcq' ? escapeHtml(item.q.options[item.q.ans]) : escapeHtml((item.q.accepted || [])[0])}</strong></div>` : ''}
                  <div style="margin-top:4px;">💡 ${renderRichHtml(item.q.exp)}</div>
                </div>
              `).join('')}
            </div>
          `;
}
const q = s.questions[s.idx];
const curAns = s.answers[s.idx];
const answeredCount = s.answers.filter(a => a !== null && String(a).trim() !== '').length;
return `
          <div class="stage-topbar">
            <span class="badge-tag badge-open">${subj.icon} شبیه‌ساز ${subj.name}</span>
            <span class="stat-pill streak-pill">⏱️ <span id="simTimerDisplay">${formatTimer(s.timeLeft)}</span></span>
          </div>

          <div class="q-nav-dots">
            ${s.questions.map((_, i) => {
const isAns = s.answers[i] !== null && String(s.answers[i]).trim() !== '';
return `<button class="q-dot-btn ${i === s.idx ? 'current' : (isAns ? 'answered' : '')}" onclick="SoundFX.click(); activeStage.idx=${i}; renderStudentView();">${toFaNum(i + 1)}</button>`;
}).join('')}
          </div>

          <div class="q-box">
            <div class="q-meta">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="badge-tag badge-lock">سوال ${toFaNum(s.idx + 1)} از ${toFaNum(s.questions.length)}</span>
                <span class="section-sub">پاسخ‌داده‌شده: ${toFaNum(answeredCount)} از ${toFaNum(s.questions.length)}</span>
                ${q.editedByTeacher ? '<span class="q-edited-pill">✏️ اصلاح‌شده</span>' : ''}
              </div>
              <button type="button" class="q-appeal-btn" onclick="openQuestionAppealModal(event, 'شبیه‌ساز امتحان')">🚩 اعتراض به سوال</button>
            </div>
            <div class="q-stem">${renderRichHtml(q.stem)}</div>

            ${q.type === 'mcq' ? `
              <div class="mcq-list">
                ${q.options.map((opt, oi) => `
                  <button class="mcq-opt ${curAns === oi ? 'selected' : ''}" onclick="setSimAnswer(${oi})">
                    <span class="opt-idx">${toFaNum(oi + 1)}</span>
                    <span>${renderRichHtml(opt)}</span>
                  </button>
                `).join('')}
              </div>
            ` : (q.type === 'desc'
? `<textarea class="input-field" rows="3" placeholder="پاسخ تشریحی خودت را بنویس..." oninput="activeStage.answers[${s.idx}]=this.value">${escapeHtml(curAns || '')}</textarea>`
: `<input type="text" class="input-field" placeholder="پاسخ کوتاه یا عددی را بنویس..." value="${escapeHtml(curAns || '')}" oninput="activeStage.answers[${s.idx}]=this.value" autocomplete="off" />`)}

            <div style="display:flex; justify-content:space-between; gap:10px; margin-top:18px; flex-wrap:wrap;">
              <button class="btn-outline" ${s.idx === 0 ? 'disabled' : ''} onclick="SoundFX.click(); activeStage.idx--; renderStudentView();">→ قبلی</button>
              ${s.idx + 1 < s.questions.length
? `<button class="btn-primary" style="width:auto; flex:1;" onclick="SoundFX.click(); activeStage.idx++; renderStudentView();">سوال بعدی ←</button>`
: `<button class="btn-primary" style="width:auto; flex:1;" onclick="submitSimulatorExam(this)">🏁 پایان و ثبت کارنامه</button>`}
            </div>
          </div>
        `;
}
if (s.mode === 'mistakes_list') {
ensureStudentPhase2Fields(student);
const allItems = student.mistakes.map(m => {
const found = findQuestionById(m.qid, m);
const remDays = Math.max(1, Math.ceil((MISTAKE_TTL_MS - (Date.now() - getMistakeAddedTs(m))) / 86400000));
return found ? { ...m, q: found.q, subj: SUBJECTS.find(x => x.id === found.subjectId) || SUBJECTS[0], remDays } : null;
}).filter(Boolean);
const items = mistakesSubjectFilter === 'all'
? allItems
: allItems.filter(it => it.subjectId === mistakesSubjectFilter);
const curMistSubj = mistakesSubjectFilter === 'all'
? `🌟 همه درس‌ها (${toFaNum(allItems.length)})`
: (() => {
const so = SUBJECTS.find(x => x.id === mistakesSubjectFilter) || SUBJECTS[0];
return `${so.icon} ${so.name} (${toFaNum(items.length)})`;
})();
const mistDdItems = `
          <button type="button" class="lb-subj-dd-item ${mistakesSubjectFilter === 'all' ? 'active' : ''}" onclick="SoundFX.click(); mistakesSubjectFilter='all'; openStudentDdMenu=null; renderStudentView();">🌟 همه درس‌ها (${toFaNum(allItems.length)})</button>
          ${SUBJECTS.map(sub => {
const cnt = allItems.filter(x => x.subjectId === sub.id).length;
return `<button type="button" class="lb-subj-dd-item ${mistakesSubjectFilter === sub.id ? 'active' : ''}" onclick="SoundFX.click(); mistakesSubjectFilter='${sub.id}'; openStudentDdMenu=null; renderStudentView();">${sub.icon} ${sub.name} (${toFaNum(cnt)})</button>`;
}).join('')}
        `;
return `
          <div class="stage-topbar">
            <button class="btn-outline" onclick="exitActiveStage()">→ بازگشت</button>
            <span class="badge-tag badge-phase">📒 دفترچه اشتباهات هوشمند</span>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">📒 سوالات نیازمند مرور (${toFaNum(items.length)})</div>
                <div class="section-sub">هر سوال را ۲ بار پشت‌سرهم درست بزن تا تسویه شود (+۱۰ 🪙 +۱۵ XP) • سوالات بعد از ۷ روز خودکار پاک می‌شوند</div>
              </div>
              ${items.length ? `<button class="btn-primary" style="width:auto;" onclick="startMistakesDrill(null, '${mistakesSubjectFilter}')">🔥 مرور و تسویه ${mistakesSubjectFilter === 'all' ? 'همه' : 'این درس'}</button>` : ''}
            </div>

            ${renderStudentDropdown('mistakes_subj', '📚 فیلتر بر اساس درس:', curMistSubj, mistDdItems)}

            ${items.length ? items.map(it => `
              <div class="chapter-card" style="margin-bottom:9px;">
                <div class="chapter-info">
                  <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px; flex-wrap:wrap;">
                    <span class="badge-tag badge-lock">${it.subj.icon} ${it.subj.name}</span>
                    <span class="settle-dots" title="پیشرفت تسویه (۲ پاسخ درست متوالی)">
                      <span class="s-dot ${it.consecutiveCorrect >= 1 ? 'done' : ''}"></span>
                      <span class="s-dot ${it.consecutiveCorrect >= 2 ? 'done' : ''}"></span>
                    </span>
                    <span class="section-sub">(${toFaNum(it.consecutiveCorrect || 0)} از ۲ درست)</span>
                    <span class="badge-tag" style="background:var(--bg-surface-2); color:var(--text-muted); font-size:0.68rem;">⏳ ${toFaNum(it.remDays)} روز تا پاک‌سازی</span>
                  </div>
                  <h4>${renderRichHtml(it.q.stem)}</h4>
                </div>
                <button class="mini-btn green" onclick="startMistakesDrill('${it.qid}')">مرور</button>
              </div>
            `).join('') : `
              <div style="text-align:center; padding:26px 10px;">
                <div style="font-size:44px; margin-bottom:8px;">✨</div>
                <h4 style="font-weight:900; margin-bottom:4px;">${mistakesSubjectFilter === 'all' ? 'دفترچه اشتباهاتت خالی است!' : 'هیچ سوال اشتباهی برای این درس ثبت نشده!'}</h4>
                <p class="section-sub">هر وقت در تمرین یا شبیه‌ساز سوالی را اشتباه بزنی، خودکار اینجا ذخیره می‌شود و پس از ۷ روز پاک می‌گردد.</p>
              </div>
            `}
          </div>
        `;
}
if (s.mode === 'mistakes_drill') {
if (s.finished) {
return `
            <div class="card" style="text-align:center; padding:26px 16px;">
              <div style="font-size:46px; margin-bottom:6px;">📒✨</div>
              <h2 style="font-size:1.2rem; font-weight:900; margin-bottom:8px;">مرور دفترچه اشتباهات تمام شد!</h2>
              <div class="grid-3" style="max-width:440px; margin:0 auto 16px;">
                <div class="stat-card"><div class="s-label">سوالات تسویه‌شده</div><div class="s-val" style="color:var(--primary);">${toFaNum(s.settledCount)} ✓</div></div>
                <div class="stat-card"><div class="s-label">سکه جایزه</div><div class="s-val" style="color:var(--gold);">+${toFaNum(s.earnedCoins)} 🪙</div></div>
                <div class="stat-card"><div class="s-label">تجربه</div><div class="s-val" style="color:var(--sky);">+${toFaNum(s.earnedXp)} ⭐</div></div>
              </div>
              <div style="display:flex; gap:10px; justify-content:center;">
                <button class="btn-outline" onclick="openMistakesNotebook()">📒 بازگشت به دفترچه</button>
                <button class="btn-primary" style="width:auto;" onclick="exitActiveStage()">🏠 خانه</button>
              </div>
            </div>
          `;
}
const q = s.questions[s.idx];
const subj = SUBJECTS.find(x => x.id === q.subjectId) || SUBJECTS[0];
return `
          <div class="stage-topbar">
            <button class="btn-outline" onclick="openMistakesNotebook()">→ بازگشت به دفترچه</button>
            <span class="badge-tag badge-phase">📒 مرور ${toFaNum(s.idx + 1)} از ${toFaNum(s.questions.length)}</span>
          </div>

          <div class="q-box">
            <div class="q-meta">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="badge-tag badge-open">${subj.icon} ${subj.name}</span>
                <span class="section-sub">۲ پاسخ درست پشت‌سرهم = تسویه (+۱۰ 🪙)</span>
                ${q.editedByTeacher ? '<span class="q-edited-pill">✏️ اصلاح‌شده</span>' : ''}
              </div>
              <button type="button" class="q-appeal-btn" onclick="openQuestionAppealModal(event, 'دفترچه اشتباهات')">🚩 اعتراض به سوال</button>
            </div>
            <div class="q-stem">${renderRichHtml(q.stem)}</div>

            ${renderInteractiveQuestionBody(q, 'mistakes', s.typedVal, s.answered, s.selectedOpt)}

            ${s.answered && s.lastResult ? `
              <div class="explain-box ${s.lastResult.ok ? 'ok' : 'bad'}">
                <div class="explain-title">
                  ${s.lastResult.settledNow
? '🎉 ایول! ۲ بار درست زدی — این سوال تسویه و از دفترچه پاک شد (+۱۰ سکه و +۱۵ XP)!'
: (s.lastResult.ok ? '✅ آفرین! ۱ بار درست زدی — یک بار دیگر درست بزنی کامل تسویه می‌شود!' : '❌ اشکال نداره! دوباره توضیحش را بخوان تا یاد بگیری.')}
                </div>
                <div>💡 ${renderRichHtml(q.exp)}</div>
              </div>
              <button class="btn-primary" style="margin-top:14px;" onclick="nextMistakeQuestion()">
                ${s.idx + 1 < s.questions.length ? 'سوال بعدی ←' : '🏁 پایان مرور'}
              </button>
            ` : ''}
          </div>
        `;
}
return '';
}
function setStudentTab(tab) {
if (simTimerInterval) { clearInterval(simTimerInterval); simTimerInterval = null; }
if (streakClockInterval) { clearInterval(streakClockInterval); streakClockInterval = null; }
if (typeof stopActiveGameLoops === 'function') stopActiveGameLoops();
activeStage = null;
if (studentTab !== tab) SoundFX.whoosh();
else SoundFX.click();
studentTab = tab; editingBio = false;
document.querySelectorAll('#studentBottomNav .nav-item').forEach(btn => {
btn.classList.toggle('active', btn.dataset.tab === tab);
});
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
CloudSync.smartSync();
}
function renderStudentView(opts = {}) {
syncActiveCurriculum();
const student = getCurrentStudent();
const teacher = getCurrentTeacher();
if (!student || !teacher) { logout(); return; }
const _prevScrollY = window.scrollY;
const topTitleEl = document.getElementById('topTitle'); topTitleEl.textContent = 'پله پله'; topTitleEl.classList.remove('brand-fancy');
document.getElementById('topSubtitle').textContent = `${teacher.school} • کلاس ${teacher.className}`;
document.getElementById('topCoins').textContent = toFaNum(student.coins);
document.getElementById('topStreak').textContent = toFaNum(student.streak);
const sBtn = document.getElementById('topStreakBtn');
const sIco = document.getElementById('topStreakIco');
if (sBtn && sIco) {
sBtn.classList.toggle('frozen', !!student.streakFrozen);
const stIcoKey = student.streakFrozen ? 'ice' : 'flame';
if (sIco.dataset.curIco !== stIcoKey) { sIco.innerHTML = uiIcon(stIcoKey, 'sm'); sIco.dataset.curIco = stIcoKey; }
}
document.querySelectorAll('#studentBottomNav .nav-item').forEach(btn => {
btn.classList.toggle('active', btn.dataset.tab === studentTab);
});
ensureStudentPhase2Fields(student);
captureTabScrolls();
const container = document.getElementById('mainContent');
const inGamesZone = !!(activeStage && (activeStage.mode === 'games_hub' || activeStage.mode === 'game_play'));
document.body.classList.toggle('games-fantasy-mode', inGamesZone);
const _mtc = document.getElementById('metaThemeColor');
if (_mtc) {
if (inGamesZone) _mtc.setAttribute('content', document.documentElement.getAttribute('data-theme') === 'dark' ? '#0f172a' : '#4f46e5');
else _mtc.setAttribute('content', document.documentElement.getAttribute('data-theme') === 'dark' ? '#0d1117' : '#edf4fb');
}
let _nextHtml = renderGuestBannerHtml();
if (activeStage) _nextHtml += renderActiveStage(student, teacher);
else if (studentTab === 'home') _nextHtml += renderStudentHome(student, teacher);
else if (studentTab === 'exam') _nextHtml += renderStudentExamTab(student, teacher);
else if (studentTab === 'report') _nextHtml += renderStudentReportTab(student, teacher);
else if (studentTab === 'leaderboard') _nextHtml += renderStudentLeaderboardTab(student, teacher);
else if (studentTab === 'profile') _nextHtml += renderStudentProfileTab(student, teacher);
if (opts && opts.fromBackground && _nextHtml === _lastMainRenderedHtml) {
return;
}
container.innerHTML = _nextHtml;
_lastMainRenderedHtml = _nextHtml;
if (activeStage && activeStage.mode === 'game_play' && typeof mountActiveGameStage === 'function') {
mountActiveGameStage();
}
restoreTabScrolls();
if (opts && opts.preserveScroll) window.scrollTo(0, _prevScrollY);
if (typeof LivePresence !== 'undefined') LivePresence.reportStudentActivity(false);
}
function renderStudentHome(student, teacher) {
const rankInfo = getRankInfo(student.xp);
const subj = SUBJECTS.find(s => s.id === selectedSubject) || SUBJECTS[0];
const locks = (teacher.chapterLocks && teacher.chapterLocks[subj.id]) || [];
const annText = (teacher.announcement && teacher.announcement.text || '').trim();
const bulletinHtml = annText ? `
        <div class="bulletin-banner">
          <div class="bulletin-head">
            <div class="bulletin-title">📢 تابلو اعلانات کلاس (${escapeHtml(teacher.name)})</div>
            ${teacher.announcement.updatedAt ? `<span class="bulletin-time">🕒 ${escapeHtml(teacher.announcement.updatedAt)}</span>` : ''}
          </div>
          <div class="bulletin-body">${renderRichHtml(annText)}</div>
        </div>
      ` : '';
return `
        ${bulletinHtml}
        <div class="student-hero ${getBannerClass(student.bannerTheme)}">${renderLiveBannerFx(student.bannerTheme)}
          <div class="hero-top">
            <div class="hero-user">
              <div onclick="setStudentTab('profile')" title="پروفایل">${renderAvatar(student.avatarConfig, 'hero-avatar')}</div>
              <div>
                <h2>سلام ${escapeHtml(student.name)} 👋</h2>
                <p>${escapeHtml(teacher.school)} • پایه ${escapeHtml(teacher.grade)} (کلاس ${escapeHtml(teacher.className)})</p>
              </div>
            </div>
            <div onclick="profileSubTab='ranks'; setStudentTab('profile');" style="cursor:pointer;" title="مشاهده مسیر ۷ رنک">
              ${renderRankShield(student.xp, 'md')}
            </div>
          </div>

          <div class="xp-progress-wrap">
            <div class="xp-progress-meta">
              <span>تجربه کل: ${toFaNum(student.xp)} XP</span>
              <span>${rankInfo.next ? `تا سپر بعدی: ${toFaNum(rankInfo.next.minXp - student.xp)} XP` : 'بالاترین سپر افسانه‌ای! 👑'}</span>
            </div>
            <div class="xp-bar"><div class="xp-bar-fill" style="width:${rankInfo.progress}%"></div></div>
          </div>
        </div>

        <div class="grid-4" data-tour="home-quick-actions" style="margin-bottom:16px;">
          <button class="action-tile" onclick="openLessonNotes(selectedSubject, 0)">
            <div class="action-icon" style="background:#0284c7; color:#ffffff;">${uiIcon('notes', 'lg')}</div>
            <div><h4>درس‌نامه جیبی</h4><p>فلش‌کارت سریع</p></div>
          </button>
          <button class="action-tile" onclick="openSimulatorSetup()">
            <div class="action-icon" style="background:#16a34a; color:#ffffff;">${uiIcon('simulator', 'lg')}</div>
            <div><h4>شبیه‌ساز امتحان</h4><p>سوالات بی‌نهایت</p></div>
          </button>
          <button class="action-tile" onclick="openMistakesNotebook()">
            <div class="action-icon" style="background:#d97706; color:#ffffff;">${uiIcon('mistakes', 'lg')}</div>
            <div><h4>دفترچه اشتباهات</h4><p>${toFaNum(student.mistakesCount)} سوال</p></div>
          </button>
          <button class="action-tile" onclick="openPracticeSetup(selectedSubject, null)">
            <div class="action-icon" style="background:#4f46e5; color:#ffffff;">${uiIcon('practice', 'lg')}</div>
            <div><h4>تمرین هوشمند</h4><p>انتخاب کتاب، سطح و تعداد</p></div>
          </button>
        </div>

        <div class="card" data-tour="home-assignments">
          <div class="card-header">
            <div class="card-title">${uiIcon('exam', 'md')} تکالیف من (کلاس ${escapeHtml(teacher.className)})</div>
            <span class="badge-tag badge-phase">پاداش ویژه: ۴۰ 🪙 + ۷۰ XP</span>
          </div>
          ${teacher.assignments && teacher.assignments.length
? teacher.assignments.map(a => {
const subObj = SUBJECTS.find(s => s.id === (a.subject || 'math')) || SUBJECTS[0];
const chIdxs = Array.isArray(a.chapterIdxs) && a.chapterIdxs.length ? a.chapterIdxs : [typeof a.chapterIdx === 'number' ? a.chapterIdx : 0];
const chName = formatChaptersSummary(subObj, chIdxs);
const diffLbl = a.diff === 'hard' ? 'چالشی' : a.diff === 'medium' ? 'متوسط' : a.diff === 'easy' ? 'آسان' : 'همه سطوح';
const cntLbl = a.qCount && a.qCount > 0 ? `${toFaNum(a.qCount)} سوال` : '۱۰ سوال';
const done = (student.completedAssignments || []).includes(a.id);
const expired = !done && isAssignmentExpired(a);
const chArg = JSON.stringify(chIdxs);
const cdInfo = (!done && !expired) ? formatAssignmentCountdown(a) : null;
return `
                  <div class="chapter-card ${expired ? 'locked' : ''}" style="margin-bottom:8px;">
                    <div class="chapter-info">
                      <h4>📝 ${escapeHtml(a.title)}</h4>
                      <span>${subObj.icon} ${subObj.name} (${escapeHtml(chName)}) • سطح: ${diffLbl} • ${cntLbl} • مهلت: ${escapeHtml(a.due)}</span>
                      ${cdInfo ? `<div><span class="asg-timer-badge ${cdInfo.cls}" data-asg-due="${a.dueTimestamp}">${cdInfo.text}</span></div>` : ''}
                    </div>
                    ${done
? '<span class="badge-tag badge-open">تحویل شد ✓</span>'
: (expired
? '<span class="badge-tag grade-n">⏰ تایم تحویل گذشته</span>'
: `<button class="mini-btn green" onclick="startAssignmentById('${a.id}')">شروع</button>`)}
                  </div>
                `;
}).join('')
: `<p class="section-sub">فعلاً تکلیف جدیدی ثبت نشده است.</p>`}
        </div>

        <div class="card" data-tour="home-books">
          <div class="card-header">
            <div class="card-title">${uiIcon('books', 'md')} کتاب‌های درسی پایه ${escapeHtml(teacher.grade)}</div>
            <span class="badge-tag badge-open">${getCurrentInfiniteBank(teacher.grade) ? '♾️ بانک سوالات بی‌نهایت' : 'همگام با پنل معلم'}</span>
          </div>
          ${renderStudentDropdown(
'home_subj',
'📚 کتاب انتخاب‌شده:',
`${subj.icon} ${subj.name}`,
SUBJECTS.map(s => `<button type="button" class="lb-subj-dd-item ${s.id === selectedSubject ? 'active' : ''}" onclick="SoundFX.click(); selectedSubject='${s.id}'; openStudentDdMenu=null; renderStudentView();">${s.icon} ${s.name}</button>`).join('')
)}
          <div style="display:flex; flex-direction:column; gap:9px;">
            ${subj.chapters.map((title, idx) => {
const isOpen = locks[idx] === true;
const isFreeLesson = title.includes('درس آزاد');
return `
                <div class="chapter-card ${isOpen ? '' : 'locked'}">
                  <div class="chapter-info">
                    <h4>${isOpen ? '📖' : '🔒'} ${escapeHtml(title)}</h4>
                    <span>${isFreeLesson ? 'درس آزاد (پروژه کلاسی)' : (isOpen ? 'باز شده توسط معلم • سوالات بی‌نهایت' : 'قفل توسط معلم')}</span>
                  </div>
                  <div class="chapter-actions">
                    ${isOpen && !isFreeLesson
? `<button class="mini-btn" onclick="runWithBtnLoader(this, 'بارگذاری...', () => openLessonNotes('${subj.id}', ${idx}))">درس‌نامه</button>
                         <button class="mini-btn green" onclick="runWithBtnLoader(this, 'بارگذاری...', () => openPracticeSetup('${subj.id}', ${idx}))">تمرین</button>`
: `<span class="badge-tag badge-lock">${isFreeLesson ? 'درس آزاد' : 'قفل'}</span>`}
                  </div>
                </div>
              `;
}).join('')}
          </div>
        </div>
      `;
}
function renderStudentExamTab(student, teacher) {
const activeRooms = (teacher.examRooms || []).filter(r => r.active);
return `
        <div class="card" data-tour="exam-join-card" style="text-align:center; padding:26px 16px;">
          <div style="margin-bottom:8px; animation: floatSoft 3s ease-in-out infinite;">${uiIcon('exam', 'xl')}</div>
          <h2 style="font-size:1.18rem; font-weight:900; margin-bottom:6px;">اتاق آزمون اصلی کلاس ${escapeHtml(teacher.className)}</h2>
          <p class="section-sub" style="max-width:440px; margin:0 auto 18px;">
            کد ۳ رقمی که ${escapeHtml(teacher.name)} اعلام کرده را وارد کن. در آزمون اصلی هر پاسخ درست <strong>۱۵ سکه و ۳۰ تجربه</strong> و نمره «خیلی خوب» <strong>+۶۰ سکه و +۱۰۰ تجربه</strong> پاداش دارد!
          </p>
          <form onsubmit="handleJoinExamRoom(event)" style="max-width:290px; margin:0 auto;">
            <input type="text" inputmode="numeric" maxlength="3" id="examRoomCodeInput" class="input-field code-input" placeholder="•••" required style="margin-bottom:12px;" />
            <button type="submit" class="btn-primary" id="joinMainExamBtn">${uiIcon('login', 'sm')} ورود و شروع آزمون اصلی</button>
          </form>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">🟢 اتاق‌های آزمون فعال کلاس شما (${toFaNum(activeRooms.length)})</div>
            <span class="badge-tag badge-open">فقط ۱ بار شرکت • قفل ضدخروج</span>
          </div>
          ${activeRooms.length ? activeRooms.map(r => {
const sub = r.submissions && r.submissions[student.id];
const subj = SUBJECTS.find(s => s.id === r.subject) || SUBJECTS[0];
return `
              <div class="chapter-card" style="margin-bottom:8px;">
                <div class="chapter-info">
                  <h4>${subj.icon} ${escapeHtml(r.title)}</h4>
                  <span>مدت: ${toFaNum(r.durationMin || 10)} دقیقه • کد اختصاصی کلاس ${escapeHtml(teacher.className)}</span>
                </div>
                <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
                  <span class="code-pill">${escapeHtml(r.code)}</span>
                  ${sub
? `<span class="badge-tag ${getDescriptiveGrade(sub.percent).cls}">شرکت کردی (${toFaNum(sub.percent)}٪) ✓</span>`
: `<button class="mini-btn green" onclick="document.getElementById('examRoomCodeInput').value='${escapeHtml(r.code)}'; handleJoinExamRoom(null, this);">شروع</button>`}
                </div>
              </div>
            `;
}).join('') : '<p class="section-sub">در حال حاضر آزمون فعالی برای کلاس شما باز نیست.</p>'}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">${uiIcon('flag', 'md')} بخش اعتراضات من و پاسخ معلم</div>
              <div class="section-sub">وضعیت اعتراض‌هایی که از بخش کارنامه ثبت کرده‌ای اینجا نمایش داده می‌شود</div>
            </div>
          </div>
          ${(() => {
const myGradeAppeals = getGradeAppealsOnly(teacher).filter(a => a.studentId === student.id);
const myQAppeals = getStudentQuestionAppeals(student, teacher);
if (!myGradeAppeals.length && !myQAppeals.length) return '<p class="section-sub">فعلاً هیچ اعتراضی ثبت نکرده‌ای.</p>';
const gradeHtml = myGradeAppeals.length ? `
              <div style="font-size:0.82rem; font-weight:900; color:var(--sky); margin-bottom:8px;">📋 اعتراضات نمره و کارنامه (${toFaNum(myGradeAppeals.length)})</div>
              ${myGradeAppeals.map(ap => {
const stBadge = ap.status === 'replied'
? '<span class="badge-tag badge-open">✅ پاسخ داده شد</span>'
: (ap.status === 'rejected'
? '<span class="badge-tag grade-n">❌ رد شد</span>'
: '<span class="badge-tag grade-a">⏳ در انتظار بررسی معلم</span>');
return `
                  <div class="appeal-card ${ap.status}">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                      <strong style="font-size:0.88rem;">${escapeHtml(ap.reportTitle)}</strong>
                      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        ${stBadge}
                        <button type="button" class="tbl-act-btn del" title="حذف این اعتراض (از پنل معلم هم حذف می‌شود)" onclick="openDeleteStudentAppealModal('${escapeHtml(ap.id)}', 'grade')">${uiIcon('trash', 'xs')}</button>
                      </div>
                    </div>
                    <div class="section-sub" style="margin-bottom:4px;">موضوع: <strong>${escapeHtml(ap.topic)}</strong> • ${escapeHtml(ap.createdAt || '')}</div>
                    <div style="font-size:0.83rem; font-weight:700;">پیام تو: ${escapeHtml(ap.message)}</div>
                    ${ap.teacherReply ? `<div class="appeal-reply-box">👨‍🏫 <strong>پاسخ معلم:</strong> ${escapeHtml(ap.teacherReply)}</div>` : ''}
                    ${ap.status === 'rejected' && !ap.teacherReply ? `<div class="section-sub" style="margin-top:6px; color:var(--danger);">معلم این اعتراض را بررسی و رد کرده است.</div>` : ''}
                  </div>
                `;
}).join('')}
            ` : '';
const qHtml = myQAppeals.length ? `
              <div style="font-size:0.82rem; font-weight:900; color:#7c3aed; margin:${myGradeAppeals.length ? '14px' : '0'} 0 8px;">🚩 اعتراضات سوالات (${toFaNum(myQAppeals.length)})</div>
              ${myQAppeals.map(ap => {
const stBadge = ap.status === 'replied'
? '<span class="badge-tag badge-open">✅ بررسی شد</span>'
: (ap.status === 'rejected'
? '<span class="badge-tag grade-n">❌ رد شد</span>'
: '<span class="badge-tag grade-a">⏳ در انتظار بررسی معلم</span>');
return `
                  <div class="q-appeal-card ${ap.status}">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:5px;">
                      <strong style="font-size:0.87rem;">🚩 ${escapeHtml(ap.title || String(ap.topic || '').replace(/^\[سوال\]\s*/, ''))}</strong>
                      <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                        ${ap.editedQuestion ? '<span class="q-edited-pill">✏️ سوال اصلاح شد</span>' : ''}
                        ${stBadge}
                        <button type="button" class="tbl-act-btn del" title="حذف این اعتراض (از پنل معلم هم حذف می‌شود)" onclick="openDeleteStudentAppealModal('${escapeHtml(ap.id)}', 'question')">${uiIcon('trash', 'xs')}</button>
                      </div>
                    </div>
                    <div class="section-sub" style="margin-bottom:4px;">${escapeHtml(ap.subjectName || '')} • ${escapeHtml(ap.sourceMode || '')} • ${escapeHtml(ap.createdAt || '')}</div>
                    ${ap.questionSnapshot ? `<div class="q-appeal-preview">${renderRichHtml(ap.questionSnapshot.stem)}</div>` : ''}
                    ${ap.message ? `<div style="font-size:0.83rem; font-weight:700;">توضیح تو: ${escapeHtml(ap.message)}</div>` : ''}
                    ${ap.teacherReply ? `<div class="appeal-reply-box">👨‍🏫 <strong>پاسخ معلم:</strong> ${escapeHtml(ap.teacherReply)}</div>` : ''}
                  </div>
                `;
}).join('')}
            ` : '';
return gradeHtml + qHtml;
})()}
        </div>
      `;
}
async function handleJoinExamRoom(e, triggerBtn = null) {
if (e && e.preventDefault) e.preventDefault();
if (isGuestMode()) { openGuestLockedModal('شرکت در اتاق آزمون اصلی زنده'); return; }
const btn = triggerBtn || document.getElementById('joinMainExamBtn');
const code = toEnDigits(document.getElementById('examRoomCodeInput').value);
if (!code) return;
setBtnLoading(btn, true, 'در حال ورود به آزمون...');
try {
let teacher = getCurrentTeacher();
let room = (teacher?.examRooms || []).find(r => r.code === code && r.active);
if (!room && CloudSync.isConfigured()) {
setBtnLoading(btn, true, 'بررسی آنلاین کد اتاق...');
await CloudSync.pull(true, true);
teacher = getCurrentTeacher();
room = (teacher?.examRooms || []).find(r => r.code === code && r.active);
}
const student = getCurrentStudent();
if (!room) { SoundFX.error(); showToast('❌ این کد ۳ رقمی در کلاس شما فعال نیست!'); return; }
if (room.submissions && room.submissions[student.id]) {
SoundFX.click();
const sub = room.submissions[student.id];
showToast(`✅ قبلاً در این آزمون شرکت کرده‌ای (نمره: ${toFaNum(sub.percent)}٪).`);
const repIdx = (student.reports || []).findIndex(r => r.id === sub.reportId);
if (repIdx !== -1) openReportDetailModal(student.id, repIdx);
return;
}
startMainExamSession(room, null);
} finally {
if (btn && document.body.contains(btn)) setBtnLoading(btn, false);
}
}
function renderStudentReportTab(student, teacher) {
const allReports = student.reports || [];
const filteredReports = filterReportsByPeriodAndSubject(allReports, studentReportSubject, 'all');
const hasReports = filteredReports.length > 0;
const avg = hasReports ? Math.round(filteredReports.reduce((a, b) => a + b.percent, 0) / filteredReports.length) : 0;
const g = getDescriptiveGrade(avg);
let parentMsg = `هنوز آزمونی در این بخش ثبت نشده است. پس از انجام اولین شبیه‌ساز یا آزمون اصلی، تحلیل نقاط قوت و فصل‌های نیازمند مرور برای اولیا اینجا نمایش داده می‌شود.`;
let parentDetailsHtml = '';
if (allReports.length > 0) {
const bySubj = {};
allReports.forEach(r => {
const sid = r.subjectId || 'math';
if (!bySubj[sid]) bySubj[sid] = [];
bySubj[sid].push(r.percent);
});
const subjAvgs = Object.keys(bySubj).map(sid => {
const sObj = SUBJECTS.find(x => x.id === sid) || { name: 'ریاضی', icon: '📘' };
return {
sid, icon: sObj.icon, name: sObj.name,
count: bySubj[sid].length,
avg: Math.round(bySubj[sid].reduce((a, b) => a + b, 0) / bySubj[sid].length)
};
}).sort((a, b) => b.avg - a.avg);
const allAvg = Math.round(allReports.reduce((a, b) => a + b.percent, 0) / allReports.length);
const best = subjAvgs[0];
const weak = subjAvgs[subjAvgs.length - 1];
const mainExamCnt = allReports.filter(r => r.isMainExam).length;
const simExamCnt = allReports.length - mainExamCnt;
const mistCount = student.mistakesCount || 0;
const mistTxt = mistCount > 0
? ` همچنین ${toFaNum(mistCount)} سوال در دفترچه اشتباهات آماده مرور است.`
: ' دفترچه اشتباهات او نیز کاملاً تمیز و بدون سوال غلط است!';
parentMsg = `عملکرد کلی ${escapeHtml(student.name)} با میانگین ${toFaNum(allAvg)}٪ در سطح «${getDescriptiveGrade(allAvg).label}» قرار دارد. ` +
(best ? `بیشترین تسلط در درس «${best.name}» (${toFaNum(best.avg)}٪)` : '') +
(weak && weak.sid !== best.sid ? ` و بیشترین نیاز به تمرین در درس «${weak.name}» (${toFaNum(weak.avg)}٪) دیده می‌شود.` : ' ثبت شده است.') +
mistTxt;
let trendText = 'روند آزمون‌ها پایدار است.';
if (allReports.length >= 2) {
const latest = allReports[0].percent;
const prev = allReports[1].percent;
if (latest > prev) trendText = `📈 رشد مثبت (+${toFaNum(latest - prev)}٪ نسبت به آزمون قبلی)!`;
else if (latest < prev) trendText = `📉 افت جزئی (${toFaNum(prev - latest)}٪ کمتر از آزمون قبلی — مرور دوباره پیشنهاد می‌شود).`;
}
const advice = weak && weak.avg < 80
? `پیشنهاد مطالعه در منزل: روزانه ۱۰ تا ۱۵ دقیقه مرور «درس‌نامه جیبی و فلش‌کارت» درس ${weak.name} و حل ۱۰ سوال تمرین متوسط، میانگین این درس را به‌سرعت به سطح «خیلی خوب» می‌رساند.`
: `پیشنهاد مطالعه در منزل: تسلط دانش‌آموز بسیار عالی است! برای تثبیت یادگیری، حل سوالات سطح «چالشی» و حفظ زنجیره روزانه توصیه می‌شود.`;
parentDetailsHtml = `
          <div class="parent-details-box">
            <div style="font-size:0.8rem; font-weight:800; color:var(--text-main);">
              📊 <strong>آمار دقیق فعالیت:</strong> ${toFaNum(allReports.length)} کارنامه (${toFaNum(mainExamCnt)} آزمون اصلی و ${toFaNum(simExamCnt)} شبیه‌ساز) • زنجیره تمرین روزانه: <strong>${toFaNum(student.streak || 0)} روز</strong> • تجربه کل: <strong>${toFaNum(student.xp)} XP</strong>
            </div>
            <div style="font-size:0.8rem; font-weight:800; color:var(--sky);">${trendText}</div>
            <div>
              <div style="font-size:0.78rem; font-weight:900; margin-bottom:6px; color:var(--text-main);">📚 میانگین عملکرد به تفکیک هر درس:</div>
              <div class="parent-subj-grid">
                ${subjAvgs.map(sa => {
const dg = getDescriptiveGrade(sa.avg);
return `
                    <div class="parent-subj-item">
                      <span>${sa.icon} ${sa.name} <small style="color:var(--text-muted);">(${toFaNum(sa.count)} آزمون)</small></span>
                      <span class="badge-tag ${dg.cls}">${toFaNum(sa.avg)}٪ • ${dg.label}</span>
                    </div>
                  `;
}).join('')}
              </div>
            </div>
            <div style="background:var(--bg-surface); border:1.5px solid rgba(22,163,74,0.3); border-radius:12px; padding:9px 11px; font-size:0.79rem; font-weight:700; line-height:1.7;">
              💡 ${advice}
            </div>
          </div>
        `;
} else {
parentDetailsHtml = `
          <div class="parent-details-box">
            <div style="font-size:0.8rem; font-weight:700; line-height:1.7;">
              💡 پس از شرکت دانش‌آموز در اولین آزمون اصلی یا شبیه‌ساز امتحان، در این بخش <strong>میانگین تک‌تک کتاب‌ها، روند رشد یا افت نمرات، وضعیت زنجیره مطالعه روزانه و برنامه پیشنهادی تمرین در منزل</strong> به‌صورت خودکار برای والدین نمایش داده می‌شود.
            </div>
          </div>
        `;
}
const chartPts = buildStudentProgressPoints(student, studentReportSubject, 'all');
return `
        <div class="parent-summary ${parentSummaryExpanded ? 'expanded' : ''}">
          <div class="parent-summary-head" onclick="SoundFX.click(); parentSummaryExpanded=!parentSummaryExpanded; renderStudentView();">
            <h4 style="margin-bottom:0;">👨‍👩‍👦 خلاصه هوشمند برای والدین</h4>
            <span class="parent-chevron" title="نمایش جزئیات بیشتر برای والدین">▾</span>
          </div>
          <p style="margin-top:6px;">${parentMsg}</p>
          ${parentSummaryExpanded ? parentDetailsHtml : ''}
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">📈 نمودار پیشرفت من</div>
            <button class="mini-btn" onclick="printStudentFullPdf('${student.id}', 'all')">🖨️ چاپ کارنامه کل (PDF)</button>
          </div>
          ${renderStudentDropdown(
'report_subj',
'📚 فیلتر درس:',
studentReportSubject === 'all' ? '🌟 همه درس‌ها' : (() => { const so = SUBJECTS.find(x => x.id === studentReportSubject) || SUBJECTS[0]; return `${so.icon} ${so.name}`; })(),
`<button type="button" class="lb-subj-dd-item ${studentReportSubject === 'all' ? 'active' : ''}" onclick="SoundFX.click(); studentReportSubject='all'; openStudentDdMenu=null; renderStudentView();">🌟 همه درس‌ها</button>` +
SUBJECTS.map(s => `<button type="button" class="lb-subj-dd-item ${studentReportSubject === s.id ? 'active' : ''}" onclick="SoundFX.click(); studentReportSubject='${s.id}'; openStudentDdMenu=null; renderStudentView();">${s.icon} ${s.name}</button>`).join('')
)}
          <div class="chart-shell">${buildProgressChartSvg(chartPts, 'پیشرفت من')}</div>
        </div>

        <div class="card" data-tour="report-list-card">
          <div class="card-header">
            <div>
              <div class="card-title">🧾 کارنامه‌های من (${toFaNum(filteredReports.length)})</div>
              <div class="section-sub">روی فلش هر کارنامه بزن تا سوالات درست و غلط باز شوند و با کلیک روی هر سوال، صفحه آزمونش را ببینی</div>
            </div>
            ${hasReports ? `<span class="badge-tag ${g.cls}">میانگین: ${toFaNum(avg)}٪ (${g.label})</span>` : ''}
          </div>
          ${hasReports ? filteredReports.map(r => {
const realIdx = allReports.indexOf(r);
const repKey = r.id || ('r_' + realIdx);
const isExp = expandedReportKey === repKey;
const dg = getDescriptiveGrade(r.percent);
const details = r.details || [];
return `
              <div class="report-acc-card ${isExp ? 'expanded' : ''}">
                <div class="report-acc-head" onclick="toggleReportAccordion('${repKey}')">
                  <div class="chapter-info">
                    <h4>${escapeHtml(r.title)}</h4>
                    <span>${escapeHtml(r.date || '')} ${r.month ? `• ماه ${r.month}` : ''} • ${toFaNum(r.percent)}٪ ${r.total ? `(${toFaNum(r.correct)}/${toFaNum(r.total)} درست)` : ''}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:7px;">
                    <span class="badge-tag ${dg.cls}">${dg.label}</span>
                    <span class="report-acc-chevron" title="باز و بسته کردن جزئیات">⌄</span>
                  </div>
                </div>

                ${isExp ? `
                  <div class="report-acc-body">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                      <span class="section-sub">برای دیدن صفحه هر سوال، روی آن کلیک کن:</span>
                      <button class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="openAppealModal(${realIdx})">⚠️ اعتراض به نمره</button>
                    </div>
                    ${details.length ? details.map((d, qi) => `
                      <div class="report-q-row ${d.ok ? 'q-ok' : 'q-bad'}" onclick="openReportQuestionReview(${realIdx}, ${qi})">
                        <div style="min-width:0; flex:1;">
                          <div style="font-size:0.84rem; font-weight:900;">${d.ok ? '✅' : '❌'} سوال ${toFaNum(qi + 1)}: ${renderRichHtml(d.stem)}</div>
                          <div class="section-sub">پاسخ تو: ${escapeHtml(d.userAnsText || 'بی‌پاسخ')}</div>
                        </div>
                        <span class="mini-btn">مشاهده سوال ❮</span>
                      </div>
                    `).join('') : '<p class="section-sub">جزئیات سوال‌به‌سوال برای این آزمون ثبت نشده است.</p>'}
                  </div>
                ` : ''}
              </div>
            `;
}).join('') : `<p class="section-sub">کارنامه‌ای برای این درس ثبت نشده است.</p>`}
        </div>
      `;
}
function renderStudentLeaderboardTab(student, teacher) {
const classmates = DB.students.filter(s => s.classId === teacher.id);
const sorted = [...classmates].sort((a, b) => {
if (lbMode === 'coins') return b.coins - a.coins;
if (lbMode === 'streak') return b.streak - a.streak;
if (lbSubjectFilter !== 'all') return (b.subjectXp?.[lbSubjectFilter] || 0) - (a.subjectXp?.[lbSubjectFilter] || 0);
return b.xp - a.xp;
});
const getMetricText = (st) => {
if (lbMode === 'coins') return `🪙 ${toFaNum(st.coins)}`;
if (lbMode === 'streak') return `🔥 ${toFaNum(st.streak)} روز`;
const v = lbSubjectFilter === 'all' ? st.xp : (st.subjectXp?.[lbSubjectFilter] || 0);
return `⭐ ${toFaNum(v)} XP`;
};
const getLbThemeCls = (st) => (st && st.bannerTheme && st.bannerTheme !== 'default') ? `lb-themed ${getBannerClass(st.bannerTheme)}` : '';
const podiumHtml = sorted.length >= 3 ? `
        <div class="podium-grid">
          <div class="podium-card ${getLbThemeCls(sorted[1])}" onclick="openProfileModal('${sorted[1].id}')">
            ${sorted[1].bannerTheme && sorted[1].bannerTheme !== 'default' ? renderLiveBannerFx(sorted[1].bannerTheme) : ''}
            ${renderAvatar(sorted[1].avatarConfig, 'podium-av')}
            <span class="podium-rank-num">🥈 نفر دوم</span>
            <div class="podium-name"><span class="${getFontClass(sorted[1].nameStyle)}">${escapeHtml(sorted[1].name)}</span></div>
            <div class="podium-val">${getMetricText(sorted[1])}</div>
          </div>
          <div class="podium-card first ${getLbThemeCls(sorted[0])}" onclick="openProfileModal('${sorted[0].id}')">
            ${sorted[0].bannerTheme && sorted[0].bannerTheme !== 'default' ? renderLiveBannerFx(sorted[0].bannerTheme) : ''}
            <span class="podium-crown">👑</span>
            ${renderAvatar(sorted[0].avatarConfig, 'podium-av')}
            <span class="podium-rank-num">🥇 نفر اول</span>
            <div class="podium-name"><span class="${getFontClass(sorted[0].nameStyle)}">${escapeHtml(sorted[0].name)}</span></div>
            <div class="podium-val" style="color:var(--gold);">${getMetricText(sorted[0])}</div>
          </div>
          <div class="podium-card ${getLbThemeCls(sorted[2])}" onclick="openProfileModal('${sorted[2].id}')">
            ${sorted[2].bannerTheme && sorted[2].bannerTheme !== 'default' ? renderLiveBannerFx(sorted[2].bannerTheme) : ''}
            ${renderAvatar(sorted[2].avatarConfig, 'podium-av')}
            <span class="podium-rank-num">🥉 نفر سوم</span>
            <div class="podium-name"><span class="${getFontClass(sorted[2].nameStyle)}">${escapeHtml(sorted[2].name)}</span></div>
            <div class="podium-val">${getMetricText(sorted[2])}</div>
          </div>
        </div>
      ` : '';
const curLbSubjObj = lbSubjectFilter === 'all' ? null : SUBJECTS.find(s => s.id === lbSubjectFilter);
const curLbSubjLabel = curLbSubjObj ? `${curLbSubjObj.icon} ${curLbSubjObj.name}` : '🌟 کل دروس';
const subjectFilterHtml = lbMode === 'xp' ? `
        <div class="lb-subj-dd-wrap">
          <button type="button" class="lb-subj-dd-btn ${lbSubjectMenuOpen ? 'open' : ''}" onclick="event.stopPropagation(); SoundFX.click(); lbSubjectMenuOpen=!lbSubjectMenuOpen; renderStudentView();">
            <span>📚 فیلتر درس: <strong>${curLbSubjLabel}</strong></span>
            <span class="lb-subj-dd-arrow">▾</span>
          </button>
          ${lbSubjectMenuOpen ? `
            <div class="lb-subj-dd-menu" onclick="event.stopPropagation()">
              <button type="button" class="lb-subj-dd-item ${lbSubjectFilter === 'all' ? 'active' : ''}" onclick="SoundFX.click(); lbSubjectFilter='all'; lbSubjectMenuOpen=false; renderStudentView();">🌟 کل دروس</button>
              ${SUBJECTS.map(s => `<button type="button" class="lb-subj-dd-item ${lbSubjectFilter === s.id ? 'active' : ''}" onclick="SoundFX.click(); lbSubjectFilter='${s.id}'; lbSubjectMenuOpen=false; renderStudentView();">${s.icon} ${s.name}</button>`).join('')}
            </div>
          ` : ''}
        </div>
      ` : '';
const cardsHtml = sorted.map((st, idx) => {
const pos = idx + 1;
const posCls = pos === 1 ? 'top1' : pos === 2 ? 'top2' : pos === 3 ? 'top3' : '';
const xpVal = lbSubjectFilter === 'all' ? st.xp : (st.subjectXp?.[lbSubjectFilter] || 0);
const cardThemeCls = getLbThemeCls(st);
return `
          <div class="lb-card ${st.id === student.id ? 'me' : ''} ${cardThemeCls}" onclick="openProfileModal('${st.id}')">
            ${st.bannerTheme && st.bannerTheme !== 'default' ? renderLiveBannerFx(st.bannerTheme) : ''}
            <div class="lb-card-top">
              <div class="lb-pos ${posCls}">${toFaNum(pos)}</div>
              ${renderAvatar(st.avatarConfig, 'lb-avatar')}
              <div class="lb-identity">
                <div class="lb-fullname">
                  <span class="${getFontClass(st.nameStyle)}">${escapeHtml(st.name)}</span> ${st.id === student.id ? '<span class="badge-tag badge-open" style="margin-right:4px;">شما</span>' : ''}
                </div>
              </div>
              <!-- Visual-Only Rank Shield (No text!) -->
              ${renderRankShield(st.xp, 'sm')}
            </div>
            <div class="lb-stats-strip">
              <div class="lb-stat-box ${lbMode === 'xp' ? 'hl-xp' : ''}">⭐ ${toFaNum(xpVal)} تجربه</div>
              <div class="lb-stat-box ${lbMode === 'coins' ? 'hl-coin' : ''}">🪙 ${toFaNum(st.coins)} سکه</div>
              <div class="lb-stat-box ${lbMode === 'streak' ? 'hl-streak' : ''}">🔥 ${toFaNum(st.streak)} روز</div>
            </div>
          </div>
        `;
}).join('');
return `
        <div class="card" data-tour="leaderboard-card">
          <div class="card-header">
            <div>
              <div class="card-title">🏆 جدول امتیازات کلاس ${escapeHtml(teacher.className)}</div>
              <div class="section-sub">فقط هم‌کلاسی‌های شما (${toFaNum(classmates.length)} نفر) • روی هر کارت بزن تا پروفایلش باز شود</div>
            </div>
          </div>

          <div class="lb-mode-grid">
            <button type="button" class="lb-mode-btn ${lbMode === 'xp' ? 'active' : ''}" onclick="SoundFX.whoosh(); lbMode='xp'; lbSubjectMenuOpen=false; renderStudentView();">🏆 رنک و تجربه</button>
            <button type="button" class="lb-mode-btn ${lbMode === 'coins' ? 'active' : ''}" onclick="SoundFX.whoosh(); lbMode='coins'; lbSubjectMenuOpen=false; renderStudentView();">🪙 برترین سکه</button>
            <button type="button" class="lb-mode-btn ${lbMode === 'streak' ? 'active' : ''}" onclick="SoundFX.whoosh(); lbMode='streak'; lbSubjectMenuOpen=false; renderStudentView();">🔥 زنجیره</button>
          </div>

          ${subjectFilterHtml}
          ${podiumHtml}
          <div>${cardsHtml}</div>
        </div>
      `;
}
function renderStudentProfileTab(student, teacher) {
const rankInfo = getRankInfo(student.xp);
const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
const bioContentHtml = editingBio
? `
          <form onsubmit="saveStudentBio(event)" style="margin-top:6px;">
            <textarea id="bioInput" class="input-field" rows="2" maxlength="100" placeholder="مثلاً: عاشق بی‌ام‌و، فوتبال و ریاضی ششم ⚽🚗" style="resize:none;" oninput="document.getElementById('bioCharCount').textContent=toFaNum(this.value.length)+'/۱۰۰'">${escapeHtml(student.bio || '')}</textarea>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; gap:8px;">
              <span class="section-sub" id="bioCharCount">${toFaNum((student.bio || '').length)}/۱۰۰</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn-outline" style="padding:6px 11px;" onclick="SoundFX.click(); editingBio=false; renderStudentView();">انصراف</button>
                <button type="submit" class="btn-primary" style="width:auto; padding:7px 15px; font-size:0.82rem;">ذخیره ✓</button>
              </div>
            </div>
          </form>
        `
: (student.bio
? `<div class="tg-bio-text">${escapeHtml(student.bio)}</div>`
: `<div class="tg-bio-empty">هنوز درباره خودت چیزی ننوشتی! روی «ویرایش» بزن تا هم‌کلاسی‌ها ببینند ✨</div>`);
let subBodyHtml = '';
if (profileSubTab === 'shop') {
const totalPartsCount = Object.values(AVATAR_PARTS).flat().filter(p => p.price > 0).length;
const ownedPartsPaid = (student.ownedParts || []).filter(id => !DEFAULT_FREE_PARTS.includes(id)).length;
const totalBannersPaid = BANNER_THEMES.filter(b => b.price > 0).length;
const ownedBannersPaid = (student.ownedBanners || []).filter(id => id !== 'default').length;
const totalFontsPaid = NAME_FONTS.filter(f => f.price > 0).length;
const ownedFontsPaid = (student.ownedFonts || []).filter(id => id !== 'normal').length;
const totalCollectibles = totalPartsCount + totalBannersPaid + totalFontsPaid;
const ownedCollectibles = ownedPartsPaid + ownedBannersPaid + ownedFontsPaid;
const shopHeroHtml = `
          <div class="shop-hero-banner">
            <div>
              <div style="font-size:1.06rem; font-weight:900; display:flex; align-items:center; gap:7px;">🛍️ فروشگاه جادویی پله پله</div>
              <div style="font-size:0.76rem; opacity:0.9; font-weight:700; margin-top:2px;">کلکسیون تو: <strong>${toFaNum(ownedCollectibles)}</strong> از ${toFaNum(totalCollectibles)} آیتم خاص • همه‌چیز را قبل از خرید پرو کن!</div>
            </div>
            <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
              <span class="stat-pill coin-pill" style="background:rgba(255,255,255,0.16); border-color:rgba(253,224,71,0.65); color:#fef08a;">🪙 ${toFaNum(student.coins)} سکه</span>
              <button type="button" class="mini-btn" style="background:rgba(255,255,255,0.2); color:#ffffff; border:1.5px solid rgba(255,255,255,0.38);" onclick="randomizeAvatarPreview()">🎲 استایل تصادفی</button>
            </div>
          </div>
        `;
const shopHeaderTabs = `
          <div class="shop-tabs-4">
            <button type="button" class="lb-mode-btn ${shopSection === 'avatars' ? 'active' : ''}" onclick="SoundFX.whoosh(); shopSection='avatars'; openStudentDdMenu=null; renderStudentView();">🎭 کاراکتر و لباس</button>
            <button type="button" class="lb-mode-btn ${shopSection === 'bundles' ? 'active' : ''}" onclick="SoundFX.whoosh(); shopSection='bundles'; openStudentDdMenu=null; renderStudentView();">🎁 پکیج و شانس</button>
            <button type="button" class="lb-mode-btn ${shopSection === 'banners' ? 'active' : ''}" onclick="SoundFX.whoosh(); shopSection='banners'; openStudentDdMenu=null; renderStudentView();">🌈 پس‌زمینه زنده</button>
            <button type="button" class="lb-mode-btn ${shopSection === 'fonts' ? 'active' : ''}" onclick="SoundFX.whoosh(); shopSection='fonts'; openStudentDdMenu=null; renderStudentView();">✨ فونت اسم</button>
          </div>
        `;
const hasPreview = isFittingRoomActive();
const effectiveAvCfg = getEffectivePreviewAvatar(student);
const previewBuyInfo = getPreviewPurchaseSummary(student, rankInfo.current.id);
const fittingBarHtml = hasPreview ? `
          <div class="fitting-room-banner">
            <span>👁️ <strong>اتاق پرو فعال است!</strong> روی آواتار و بنر بالا ببین چطور شد.</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${previewBuyInfo.buyableCount > 0 ? `<button type="button" class="mini-btn green" onclick="buyAllPreviewItems()">🛒 خرید ${toFaNum(previewBuyInfo.buyableCount)} آیتم (${toFaNum(previewBuyInfo.totalCost)} 🪙)</button>` : ''}
              <button type="button" class="mini-btn" onclick="clearFittingRoom()">↩️ خروج از پرو</button>
            </div>
          </div>
        ` : '';
if (shopSection === 'bundles') {
subBodyHtml = `
            <div class="card">
              ${shopHeroHtml}
              ${shopHeaderTabs}
              ${fittingBarHtml}

              <div class="mystery-box-card">
                <div style="display:flex; align-items:center; gap:13px; flex:1; min-width:220px;">
                  <div class="mystery-chest-ico">🎁</div>
                  <div>
                    <div style="font-size:1.02rem; font-weight:900;">صندوقچه شانس شگفت‌انگیز! ✨</div>
                    <p style="font-size:0.78rem; opacity:0.95; font-weight:700; line-height:1.6; margin-top:2px;">
                      با باز کردن صندوقچه، یک آیتم شانسی جدید (لباس، کلاه، حیوان همراه، پس‌زمینه زنده یا فونت!) برنده می‌شوی — حتی آیتم‌های کمیاب و حماسی!
                    </p>
                  </div>
                </div>
                <button type="button" class="btn-primary" style="width:auto; background:#ffffff; color:#c2410c; border-bottom-color:#fed7aa; padding:11px 18px;" onclick="openMysteryBox()">🎲 باز کردن صندوقچه (۳۵۰ 🪙)</button>
              </div>

              <div class="card-header" style="margin-bottom:10px;">
                <div>
                  <div class="card-title">🔥 پکیج‌های ست کامل (تا ۳۵٪ تخفیف ویژه!)</div>
                  <div class="section-sub">اگر بخشی از پکیج را قبلاً خریده باشی، مبلغش خودکار از قیمت کم می‌شود!</div>
                </div>
              </div>

              <div class="bundle-grid">
                ${SHOP_BUNDLES.map(bun => {
const calc = evaluateBundleForStudent(bun, student, rankInfo.current.id);
const previewAv = buildBundlePreviewAvatar(bun, effectiveAvCfg);
const rm = RARITY_META[bun.rarity] || RARITY_META.rare;
return `
                    <div class="bundle-card">
                      <span class="bundle-discount-tag">${toFaNum(bun.discountPct)}٪ تخفیف</span>
                      <div class="bundle-banner ${getBannerClass(bun.bannerPreview)}">
                        ${renderLiveBannerFx(bun.bannerPreview)}
                        ${renderAvatar(previewAv, 'builder-preview-av')}
                        <div>
                          <span class="rarity-pill ${rm.cls}" style="position:static; display:inline-block; margin-bottom:4px; background:rgba(15,23,42,0.65); color:#ffffff;">${rm.label}</span>
                          <h4 style="font-size:0.93rem; font-weight:900; line-height:1.35;">${bun.name}</h4>
                          <p style="font-size:0.72rem; opacity:0.92; font-weight:700;">${bun.desc}</p>
                        </div>
                      </div>
                      <div class="bundle-body">
                        <div class="bundle-items-chips">
                          ${calc.detailedItems.map(di => `<span class="bundle-chip ${di.owned ? 'owned' : ''}">${di.owned ? '✓ ' : ''}${escapeHtml(di.name)}</span>`).join('')}
                        </div>
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:auto; padding-top:6px; border-top:1.5px dashed var(--border-soft); flex-wrap:wrap;">
                          ${calc.allOwned
? `<span class="badge-tag badge-open">✓ کل این پکیج را داری!</span>`
: `<div>
                                 <span class="price-strike">${toFaNum(calc.originalPrice)} 🪙</span>
                                 <strong style="color:var(--gold); font-size:0.92rem;">🪙 ${toFaNum(calc.finalPrice)} سکه</strong>
                               </div>`}
                          <div style="display:flex; gap:6px;">
                            <button type="button" class="try-btn" onclick="tryShopBundle('${bun.id}')">👁️ پرو کل ست</button>
                            ${!calc.allOwned
? (calc.lockedByRank
? `<span class="lock-banner">🔒 ${renderShieldById(bun.minRank, 'sm')}</span>`
: `<button type="button" class="mini-btn green" onclick="buyShopBundle('${bun.id}')">خرید پکیج</button>`)
: `<button type="button" class="mini-btn" onclick="equipShopBundle('${bun.id}')">پوشیدن ست</button>`}
                          </div>
                        </div>
                      </div>
                    </div>
                  `;
}).join('')}
              </div>
            </div>
          `;
} else if (shopSection === 'avatars') {
const allPartsList = AVATAR_PARTS[shopPartCat] || AVATAR_PARTS.outfit;
const partsList = allPartsList.filter(p => {
const owned = p.price === 0 || (student.ownedParts || []).includes(p.id);
if (shopOwnedFilter === 'owned') return owned;
if (shopOwnedFilter === 'unowned') return !owned;
return true;
});
const isBlankNow = !effectiveAvCfg || effectiveAvCfg.blank;
subBodyHtml = `
            <div class="card">
              ${shopHeroHtml}
              ${shopHeaderTabs}
              ${fittingBarHtml}

              <div class="builder-preview-bar">
                <div class="builder-preview-left">
                  ${renderAvatar(effectiveAvCfg, 'builder-preview-av')}
                  <div>
                    <h4 style="font-size:0.94rem; font-weight:900;">${hasPreview ? 'پیش‌نمایش زنده اتاق پرو 👁️' : (isBlankNow ? 'آدمک بی‌چهره (تازه‌وارد)' : 'کاراکتر زنده اختصاصی تو! ✨')}</h4>
                    <p class="section-sub">${isBlankNow ? 'از دسته‌های زیر لباس، مو، چشم و همراه انتخاب کن تا کاراکترت زنده شود!' : 'با چشمک‌زدن و حرکت زنده • دکمه «🎲 استایل تصادفی» را امتحان کن!'}</p>
                  </div>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  ${!isBlankNow && !hasPreview ? `<button class="btn-outline" style="padding:6px 11px; font-size:0.76rem;" onclick="resetToFaceless()">بی‌چهره</button>` : ''}
                </div>
              </div>

              <div class="shop-cat-strip">
                ${AVATAR_PART_CATS.map(c => {
const cnt = (AVATAR_PARTS[c.id] || []).length;
return `<button type="button" class="shop-cat-pill ${shopPartCat === c.id ? 'active' : ''}" onclick="SoundFX.click(); shopPartCat='${c.id}'; renderStudentView();">${c.label} <span class="shop-cat-cnt">${toFaNum(cnt)}</span></button>`;
}).join('')}
              </div>

              <div class="shop-filter-bar">
                <div class="shop-filter-pills">
                  <button type="button" class="shop-flt-btn ${shopOwnedFilter === 'all' ? 'active' : ''}" onclick="SoundFX.click(); shopOwnedFilter='all'; renderStudentView();">همه (${toFaNum(allPartsList.length)})</button>
                  <button type="button" class="shop-flt-btn ${shopOwnedFilter === 'owned' ? 'active' : ''}" onclick="SoundFX.click(); shopOwnedFilter='owned'; renderStudentView();">دارم ✓</button>
                  <button type="button" class="shop-flt-btn ${shopOwnedFilter === 'unowned' ? 'active' : ''}" onclick="SoundFX.click(); shopOwnedFilter='unowned'; renderStudentView();">قابل خرید 🛒</button>
                </div>
                <span class="section-sub">${(AVATAR_PART_CATS.find(c => c.id === shopPartCat) || AVATAR_PART_CATS[0]).label}</span>
              </div>

              <div class="shop-grid">
                ${partsList.length ? partsList.map(part => {
const isOwned = part.price === 0 || (student.ownedParts || []).includes(part.id);
const isEquipped = !(!student.avatarConfig || student.avatarConfig.blank) && (student.avatarConfig[shopPartCat] || '') === part.id;
const isTrying = shopPreview.parts[shopPartCat] === part.id;
const lockedByRank = !isOwned && rankInfo.current.id < part.minRank;
const rKey = getItemRarity(part);
const rm = RARITY_META[rKey];
const previewCfg = { ...(effectiveAvCfg || createBlankAvatarConfig()), blank: false, [shopPartCat]: part.id };
let actionBtn = '';
if (isEquipped) actionBtn = `<span class="badge-tag badge-open">✓ روی کاراکتر</span>`;
else if (isOwned) actionBtn = `<button class="mini-btn" onclick="equipAvatarPart('${shopPartCat}', '${part.id}')">انتخاب</button>`;
else if (lockedByRank) actionBtn = `<div class="shop-btn-row"><span class="lock-banner">🔒 ${renderShieldById(part.minRank, 'sm')}</span><button type="button" class="try-btn ${isTrying ? 'active' : ''}" onclick="toggleTryPart('${shopPartCat}', '${part.id}')">${isTrying ? '✓ در پرو' : '👁️ پرو'}</button></div>`;
else actionBtn = `<div class="shop-btn-row"><button class="mini-btn green" onclick="buyAvatarPart('${shopPartCat}', '${part.id}')">خرید (${toFaNum(part.price)} 🪙)</button><button type="button" class="try-btn ${isTrying ? 'active' : ''}" onclick="toggleTryPart('${shopPartCat}', '${part.id}')">${isTrying ? '✓ پرو' : '👁️ پرو'}</button></div>`;
return `
                    <div class="shop-item ${rm.cls} ${isEquipped ? 'equipped' : ''} ${lockedByRank ? 'locked-rank' : ''}">
                      <span class="rarity-pill ${rm.cls}">${rm.label}</span>
                      ${renderAvatar(previewCfg, 'shop-av-preview')}
                      <h5>${part.name}</h5>
                      <div class="shop-price">${part.price === 0 ? '🎁 رایگان' : `🪙 ${toFaNum(part.price)} سکه`}</div>
                      ${actionBtn}
                    </div>
                  `;
}).join('') : `<div style="grid-column:1/-1; text-align:center; padding:22px;" class="section-sub">در این فیلتر آیتمی وجود ندارد! فیلتر را روی «همه» بگذار.</div>`}
              </div>
            </div>
          `;
} else if (shopSection === 'banners') {
subBodyHtml = `
            <div class="card">
              ${shopHeroHtml}
              ${shopHeaderTabs}
              ${fittingBarHtml}
              <div class="shop-grid">
                ${BANNER_THEMES.map(bg => {
const isOwned = bg.price === 0 || (student.ownedBanners || []).includes(bg.id);
const isEquipped = student.bannerTheme === bg.id;
const isTrying = shopPreview.banner === bg.id;
const lockedByRank = !isOwned && rankInfo.current.id < bg.minRank;
const rm = RARITY_META[getItemRarity(bg)];
let actionBtn = '';
if (isEquipped) actionBtn = `<span class="badge-tag badge-open">✓ فعال</span>`;
else if (isOwned) actionBtn = `<button class="mini-btn" onclick="equipBanner('${bg.id}')">انتخاب</button>`;
else if (lockedByRank) actionBtn = `<div class="shop-btn-row"><span class="lock-banner">🔒 ${renderShieldById(bg.minRank, 'sm')}</span><button type="button" class="try-btn ${isTrying ? 'active' : ''}" onclick="toggleTryBanner('${bg.id}')">${isTrying ? '✓ در پرو' : '👁️ پرو'}</button></div>`;
else actionBtn = `<div class="shop-btn-row"><button class="mini-btn green" onclick="buyBanner('${bg.id}')">خرید (${toFaNum(bg.price)} 🪙)</button><button type="button" class="try-btn ${isTrying ? 'active' : ''}" onclick="toggleTryBanner('${bg.id}')">${isTrying ? '✓ پرو' : '👁️ پرو'}</button></div>`;
return `
                    <div class="shop-item ${rm.cls} ${isEquipped ? 'equipped' : ''} ${lockedByRank ? 'locked-rank' : ''}">
                      <span class="rarity-pill ${rm.cls}">${rm.label}</span>
                      <div class="shop-bg-preview ${bg.cls}">${renderLiveBannerFx(bg.id)}</div>
                      <h5>${bg.name}</h5>
                      ${bg.desc ? `<div style="font-size:0.7rem; color:var(--text-muted); font-weight:700; line-height:1.45;">${bg.desc}</div>` : ''}
                      <div class="shop-price">${bg.price === 0 ? '🎁 رایگان' : `🪙 ${toFaNum(bg.price)} سکه`}</div>
                      ${actionBtn}
                    </div>
                  `;
}).join('')}
              </div>
            </div>
          `;
} else {
subBodyHtml = `
            <div class="card">
              ${shopHeroHtml}
              ${shopHeaderTabs}
              ${fittingBarHtml}
              <div class="shop-grid">
                ${NAME_FONTS.map(ft => {
const isOwned = ft.price === 0 || (student.ownedFonts || []).includes(ft.id);
const isEquipped = student.nameStyle === ft.id;
const isTrying = shopPreview.font === ft.id;
const lockedByRank = !isOwned && rankInfo.current.id < ft.minRank;
const rm = RARITY_META[getItemRarity(ft)];
let actionBtn = '';
if (isEquipped) actionBtn = `<span class="badge-tag badge-open">✓ فعال</span>`;
else if (isOwned) actionBtn = `<button class="mini-btn" onclick="equipFont('${ft.id}')">انتخاب</button>`;
else if (lockedByRank) actionBtn = `<div class="shop-btn-row"><span class="lock-banner">🔒 ${renderShieldById(ft.minRank, 'sm')}</span><button type="button" class="try-btn ${isTrying ? 'active' : ''}" onclick="toggleTryFont('${ft.id}')">${isTrying ? '✓ در پرو' : '👁️ پرو'}</button></div>`;
else actionBtn = `<div class="shop-btn-row"><button class="mini-btn green" onclick="buyFont('${ft.id}')">خرید (${toFaNum(ft.price)} 🪙)</button><button type="button" class="try-btn ${isTrying ? 'active' : ''}" onclick="toggleTryFont('${ft.id}')">${isTrying ? '✓ پرو' : '👁️ پرو'}</button></div>`;
return `
                    <div class="shop-item ${rm.cls} ${isEquipped ? 'equipped' : ''} ${lockedByRank ? 'locked-rank' : ''}">
                      <span class="rarity-pill ${rm.cls}">${rm.label}</span>
                      <div class="shop-font-preview"><span class="${ft.cls}">${escapeHtml(student.name.split(' ')[0])}</span></div>
                      <h5>${ft.name}</h5>
                      <div class="shop-price">${ft.price === 0 ? '🎁 رایگان' : `🪙 ${toFaNum(ft.price)} سکه`}</div>
                      ${actionBtn}
                    </div>
                  `;
}).join('')}
              </div>
            </div>
          `;
}
} else if (profileSubTab === 'ranks') {
subBodyHtml = `
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">🛡️ مسیر ۷ سپر رنک</div>
                <div class="section-sub">با هر کسب تجربه، نوار سپر بعدی ذره‌ذره پر می‌شود تا قفلش بشکند!</div>
              </div>
              <span class="stat-pill" style="color:var(--sky);">⭐ ${toFaNum(student.xp)} XP</span>
            </div>

            <div>
              ${RANKS.map((r, idx) => {
const prevMin = idx === 0 ? 0 : RANKS[idx - 1].minXp;
const unlocked = student.xp >= r.minXp;
const isNextTarget = !unlocked && (idx === 0 || student.xp >= prevMin);
let pct = 0;
if (unlocked) {
pct = 100;
} else if (isNextTarget) {
const span = Math.max(1, r.minXp - prevMin);
pct = Math.max(0, Math.min(99, Math.round(((student.xp - prevMin) / span) * 100)));
}
const cardCls = unlocked ? 'unlocked' : (isNextTarget ? 'next-target' : 'future-lock');
const statusBadge = unlocked
? `<span class="badge-tag badge-open">🔓 قفل شکسته شد</span>`
: (isNextTarget
? `<span class="badge-tag" style="background:var(--sky-soft); color:var(--sky);">⏳ ${toFaNum(pct)}٪ پر شده</span>`
: `<span class="badge-tag badge-lock">🔒 قفل</span>`);
return `
                  <div class="rank-road-card ${cardCls}">
                    <div class="rank-road-top">
                      <div class="rank-road-shield-slot">${renderShieldById(r.id, 'lg')}</div>
                      <div class="rank-road-meta">
                        <div class="rank-road-title">
                          <span>سپر سطح ${toFaNum(r.id)}</span>
                          ${statusBadge}
                        </div>
                        <div class="rank-road-desc">باز می‌کند: ${r.unlockDesc}</div>
                        <div class="road-bar"><div class="road-bar-fill" style="width:${pct}%"></div></div>
                        <div class="road-bar-text">
                          <span>${unlocked ? 'تکمیل شد ✓' : (isNextTarget ? `${toFaNum(r.minXp - student.xp)} XP تا شکستن قفل` : `نیازمند ${toFaNum(r.minXp)} XP`)}</span>
                          <span>${toFaNum(Math.min(student.xp, r.minXp))} / ${toFaNum(r.minXp)} XP</span>
                        </div>
                      </div>
                    </div>
                  </div>
                `;
}).join('')}
            </div>
          </div>
        `;
} else {
subBodyHtml = `
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">${uiIcon('key', 'md')} نام کاربری و رمز عبور من</div>
                <div class="section-sub">می‌توانی نام کاربری و رمز عبور خودت را تغییر بدهی (نام کاربری باید یکتا و غیرتکراری باشد)</div>
              </div>
              <span class="code-pill">@${escapeHtml(getUserUsername(student))}</span>
            </div>
            <form onsubmit="handleStudentSaveCredentials(event)" class="cred-box" style="margin-bottom:0;">
              <div class="form-group">
                <label class="form-label" for="stuCredUsername">نام کاربری جدید (۳ تا ۲۴ کاراکتر بدون فاصله):</label>
                <input type="text" id="stuCredUsername" minlength="3" maxlength="24" class="input-field auth-user-input" value="${escapeHtml(getUserUsername(student))}" required />
              </div>
              <div class="grid-2">
                <div class="form-group" style="margin-bottom:10px;">
                  <label class="form-label" for="stuCredPass">رمز عبور جدید (۴ تا ۲۴ کاراکتر):</label>
                  <div class="pass-field-wrap">
                    <input type="text" id="stuCredPass" minlength="4" maxlength="24" class="pass-masked input-field teacher-pass-input" value="${escapeHtml(getUserPassword(student))}" required  autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-form-type="other" />
                    <button type="button" id="stuCredPassEye" class="pass-eye-btn" onclick="togglePassVisibility('stuCredPass', 'stuCredPassEye')" title="نمایش / مخفی کردن رمز">${uiIcon('eye', 'sm')}</button>
                  </div>
                </div>
                <div class="form-group" style="margin-bottom:10px;">
                  <label class="form-label" for="stuCredPassConfirm">تکرار رمز عبور جدید:</label>
                  <div class="pass-field-wrap">
                    <input type="text" id="stuCredPassConfirm" minlength="4" maxlength="24" class="pass-masked input-field teacher-pass-input" value="${escapeHtml(getUserPassword(student))}" required  autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-form-type="other" />
                    <button type="button" id="stuCredPassConfEye" class="pass-eye-btn" onclick="togglePassVisibility('stuCredPassConfirm', 'stuCredPassConfEye')" title="نمایش / مخفی کردن رمز">${uiIcon('eye', 'sm')}</button>
                  </div>
                </div>
              </div>
              <button type="submit" id="stuCredSaveBtn" class="btn-primary">${uiIcon('save', 'sm')} ذخیره نام کاربری و رمز عبور</button>
            </form>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">${uiIcon('settings', 'md')} تنظیمات برنامه</div>
            </div>

            <div class="setting-row">
              <div class="setting-info">
                <h4>🔊 صدای افکت‌های سایت</h4>
                <p>صدای کلیک، فوت باد بین تب‌ها و صدای خرید در فروشگاه</p>
              </div>
              <label class="switch">
                <input type="checkbox" ${SoundFX.enabled ? 'checked' : ''} onchange="SoundFX.setEnabled(this.checked); showToast(this.checked ? 'صدای سایت وصل شد 🔊' : 'صدای سایت قطع شد 🔇');" />
                <span class="slider"></span>
              </label>
            </div>

            <div class="setting-row">
              <div class="setting-info">
                <h4>${isDark ? '🌙 حالت تاریک فعال است' : '☀️ حالت روشن فعال است'}</h4>
                <p>تغییر ظاهر سایت بین تم روشن روز و تم تاریک گیمینگ</p>
              </div>
              <label class="switch">
                <input type="checkbox" ${isDark ? 'checked' : ''} onchange="toggleTheme()" />
                <span class="slider"></span>
              </label>
            </div>

            <div class="setting-row" data-tour="guide-setting-row">
              <div class="setting-info">
                <h4>🧭 راهنمای شروع هنگام ورود</h4>
                <p>اگر غیرفعال باشد، هنگام ورود به سایت راهنمای معرفی بخش‌ها نمایش داده نمی‌شود</p>
              </div>
              <label class="switch">
                <input type="checkbox" ${!isStudentGuideHidden(student) ? 'checked' : ''} onchange="SoundFX.click(); setStudentGuideHidden(getCurrentStudent(), !this.checked); showToast(this.checked ? 'راهنمای شروع هنگام ورود فعال شد 🧭' : 'راهنمای شروع غیرفعال شد');" />
                <span class="slider"></span>
              </label>
            </div>

            <button type="button" class="btn-outline" style="width:100%; margin-top:4px;" onclick="openOnboardingGuide(0, true)">📖 مشاهده دوباره راهنمای تعاملی سایت</button>

          </div>
        `;
}
const topCardBanner = shopPreview.banner || student.bannerTheme;
const topCardFont = shopPreview.font || student.nameStyle;
const topCardAvatar = getEffectivePreviewAvatar(student);
return `
        <div class="tg-profile-card">
          <div class="tg-banner-extended ${getBannerClass(topCardBanner)}">${renderLiveBannerFx(topCardBanner)}
            <div class="tg-identity-frame">
              <div class="tg-avatar-ring">
                <div class="tg-avatar-inner">${renderAvatar(topCardAvatar)}</div>
                <div class="tg-shield-float" title="سپر رنک فعلی">${renderRankShield(student.xp, 'sm')}</div>
              </div>
              <div class="tg-name-pill">
                <div class="tg-name ${getFontClass(topCardFont)}">${escapeHtml(student.name)}</div>
              </div>
              <div class="tg-handle-pill">
                <div class="tg-handle">${escapeHtml(teacher.school)} • کلاس ${escapeHtml(teacher.className)} • <span style="direction:ltr; display:inline-block;">@${escapeHtml(getUserUsername(student))}</span></div>
              </div>
            </div>
          </div>
          <div class="tg-profile-body-below">
            <div class="tg-stats-bar" style="margin-top:0;">
              <div class="tg-stat-item clickable" onclick="openRanksShortcut()" title="مشاهده مسیر ۷ سپر رنک"><span class="tg-stat-ico">${uiIcon('star', 'md')}</span><span class="tg-stat-val">${toFaNum(student.xp)}</span><span class="tg-stat-lbl">تجربه (۷ رنک)</span></div>
              <div class="tg-stat-item clickable" onclick="openShopShortcut()" title="ورود به فروشگاه سکه"><span class="tg-stat-ico">${uiIcon('coin', 'md')}</span><span class="tg-stat-val">${toFaNum(student.coins)}</span><span class="tg-stat-lbl">سکه (فروشگاه)</span></div>
              <div class="tg-stat-item clickable" onclick="openStreakPage()" title="مشاهده صفحه زنجیره"><span class="tg-stat-ico">${uiIcon(student.streakFrozen ? 'ice' : 'flame', 'md')}</span><span class="tg-stat-val">${toFaNum(student.streak)} روز</span><span class="tg-stat-lbl">زنجیره</span></div>
            </div>

            <div class="tg-bio-section">
              <div class="tg-bio-header">
                <span class="tg-bio-label">💬 بیوگرافی (درباره من)</span>
                ${!editingBio ? `<button class="mini-btn" onclick="SoundFX.click(); editingBio=true; renderStudentView();">${uiIcon('edit', 'xs')} ویرایش</button>` : ''}
              </div>
              ${bioContentHtml}
            </div>

            <div style="display:flex; gap:8px; width:100%; max-width:520px; margin-top:12px;">
              <button type="button" class="btn-outline" style="flex:1.1; padding:10px;" onclick="SoundFX.whoosh(); profileSubTab='settings'; renderStudentView(); setTimeout(()=>document.getElementById('profileSubSectionAnchor')?.scrollIntoView({behavior:'smooth'}), 60);">${uiIcon('key', 'sm')} نام کاربری و رمز</button>
              <button type="button" class="btn-primary btn-danger" style="flex:0.9; padding:10px 14px;" onclick="logout()">${uiIcon('logout', 'sm')} خروج از پنل</button>
            </div>
          </div>
        </div>

        <div id="profileSubSectionAnchor" data-tour="profile-subtabs" class="sub-tabs-3">
          <button class="pill-tab ${profileSubTab === 'shop' ? 'active' : ''}" style="justify-content:center;" onclick="SoundFX.whoosh(); profileSubTab='shop'; renderStudentView();">${uiIcon('shop', 'sm')} فروشگاه</button>
          <button class="pill-tab ${profileSubTab === 'ranks' ? 'active' : ''}" style="justify-content:center;" onclick="SoundFX.whoosh(); profileSubTab='ranks'; renderStudentView();">${uiIcon('shield', 'sm')} ۷ رنک</button>
          <button class="pill-tab ${profileSubTab === 'settings' ? 'active' : ''}" style="justify-content:center;" onclick="SoundFX.whoosh(); profileSubTab='settings'; renderStudentView();">${uiIcon('settings', 'sm')} تنظیمات</button>
        </div>

        ${subBodyHtml}
      `;
}
function saveStudentBio(e) {
e.preventDefault();
const student = getCurrentStudent();
if (!student) return;
student.bio = document.getElementById('bioInput').value.replace(/\s+/g, ' ').trim().slice(0, 100);
DataService.save(DB);
SoundFX.unlock();
editingBio = false;
renderStudentView();
showToast('بیوگرافی پروفایلت ذخیره شد ✨');
}
async function handleStudentSaveCredentials(e) {
e.preventDefault();
if (isGuestMode()) { openGuestLockedModal('تغییر نام کاربری و رمز عبور'); return; }
const student = getCurrentStudent();
if (!student) return;
const btn = document.getElementById('stuCredSaveBtn');
const rawUser = document.getElementById('stuCredUsername')?.value || '';
const rawPass = document.getElementById('stuCredPass')?.value || '';
const rawConf = document.getElementById('stuCredPassConfirm')?.value || '';
const uCheck = validateUsernameFormat(rawUser);
if (!uCheck.ok) { SoundFX.error(); showToast('⚠️ ' + uCheck.msg); return; }
const pCheck = validatePasswordFormat(rawPass);
if (!pCheck.ok) { SoundFX.error(); showToast('⚠️ ' + pCheck.msg); return; }
if (toEnDigits(rawConf).trim() !== pCheck.value) {
SoundFX.error();
showToast('⚠️ رمز عبور جدید با تکرار آن یکسان نیست!');
return;
}
const oldUser = getUserUsername(student);
const oldPass = getUserPassword(student);
if (uCheck.value === oldUser && pCheck.value === oldPass) {
showToast('تغییری در نام کاربری یا رمز عبور داده نشد.');
return;
}
setBtnLoading(btn, true, 'در حال بررسی یکتا بودن نام کاربری...');
try {
if (normalizeUsername(uCheck.value) !== normalizeUsername(oldUser)) {
const taken = await isUsernameTakenAnywhere(uCheck.value, 'student', student.id);
if (taken) {
SoundFX.error();
showToast('⚠️ این نام کاربری قبلاً توسط فرد دیگری انتخاب شده! نام کاربری دیگری انتخاب کن.');
return;
}
}
student.username = uCheck.value;
student.password = pCheck.value;
student.code = uCheck.value;
AuditLog.record({
category: 'security',
severity: 'info',
actorRole: 'student',
actorId: student.id,
actorName: student.name,
classId: student.classId,
actionTitle: '🔑 تغییر نام کاربری / رمز عبور دانش‌آموز',
details: `${student.name} اطلاعات ورودش را بروزرسانی کرد (نام کاربری: ${oldUser} ← ${uCheck.value}).`
});
DataService.save(DB);
SoundFX.unlock();
renderStudentView();
showToast('✅ نام کاربری و رمز عبور جدیدت با موفقیت ذخیره شد!');
} finally {
setBtnLoading(btn, false);
}
}
function resetToFaceless() {
const st = getCurrentStudent(); if (!st) return;
st.avatarConfig.blank = true;
DataService.save(DB); SoundFX.click(); renderStudentView();
showToast('آواتار به حالت آدمک بی‌چهره برگشت.');
}
function equipAvatarPart(cat, partId) {
const st = getCurrentStudent(); if (!st) return;
if (!st.avatarConfig) st.avatarConfig = createBlankAvatarConfig();
st.avatarConfig.blank = false;
st.avatarConfig[cat] = partId;
delete shopPreview.parts[cat];
DataService.save(DB); SoundFX.click(); renderStudentView();
showToast('کاراکترت آپدیت شد! ✨');
}
function buyAvatarPart(cat, partId) {
if (isGuestMode()) { openGuestLockedModal('خرید آیتم‌های فروشگاه'); return; }
const st = getCurrentStudent();
const item = (AVATAR_PARTS[cat] || []).find(p => p.id === partId);
if (!st || !item) return;
if (getRankInfo(st.xp).current.id < item.minRank) { SoundFX.error(); showToast(`🔒 نیازمند سپر سطح ${toFaNum(item.minRank)}!`); return; }
if (st.coins < item.price) { SoundFX.error(); showToast(`🪙 ${toFaNum(item.price - st.coins)} سکه کم داری!`); return; }
st.coins -= item.price;
if (!st.ownedParts) st.ownedParts = [...DEFAULT_FREE_PARTS];
if (!st.ownedParts.includes(partId)) st.ownedParts.push(partId);
if (!st.avatarConfig) st.avatarConfig = createBlankAvatarConfig();
st.avatarConfig.blank = false;
st.avatarConfig[cat] = partId;
delete shopPreview.parts[cat];
AuditLog.record({ category: 'shop', severity: 'info', actorRole: 'student', actorId: st.id, actorName: st.name, classId: st.classId, actionTitle: '🛍️ خرید از فروشگاه', details: `${st.name} آیتم «${item.name}» را به قیمت ${toFaNum(item.price)} سکه خرید (مانده: ${toFaNum(st.coins)} سکه).` });
DataService.save(DB); SoundFX.buy(); renderStudentView();
showToast(`🎉 «${item.name}» خریداری و روی کاراکترت گذاشته شد!`);
}
function equipBanner(id) {
const st = getCurrentStudent(); if (!st) return;
st.bannerTheme = id; shopPreview.banner = null; DataService.save(DB); SoundFX.click(); renderStudentView(); showToast('پس‌زمینه انیمیشنی فعال شد! 🌈');
}
function buyBanner(id) {
if (isGuestMode()) { openGuestLockedModal('خرید پس‌زمینه متحرک'); return; }
const st = getCurrentStudent(), item = BANNER_THEMES.find(b => b.id === id);
if (!st || !item) return;
if (getRankInfo(st.xp).current.id < item.minRank) { SoundFX.error(); showToast(`🔒 نیازمند سپر سطح ${toFaNum(item.minRank)}!`); return; }
if (st.coins < item.price) { SoundFX.error(); showToast(`🪙 ${toFaNum(item.price - st.coins)} سکه کم داری!`); return; }
st.coins -= item.price;
if (!st.ownedBanners.includes(id)) st.ownedBanners.push(id);
AuditLog.record({ category: 'shop', severity: 'info', actorRole: 'student', actorId: st.id, actorName: st.name, classId: st.classId, actionTitle: '🛍️ خرید پس‌زمینه', details: `${st.name} پس‌زمینه «${item.name}» را به قیمت ${toFaNum(item.price)} سکه خرید (مانده: ${toFaNum(st.coins)} سکه).` });
st.bannerTheme = id; shopPreview.banner = null; DataService.save(DB); SoundFX.buy(); renderStudentView();
showToast(`🎉 پس‌زمینه «${item.name}» خریداری و فعال شد!`);
}
function equipFont(id) {
const st = getCurrentStudent(); if (!st) return;
st.nameStyle = id; shopPreview.font = null; DataService.save(DB); SoundFX.click(); renderStudentView(); showToast('فونت اسم فعال شد! ✨');
}
function buyFont(id) {
if (isGuestMode()) { openGuestLockedModal('خرید فونت اختصاصی نام'); return; }
const st = getCurrentStudent(), item = NAME_FONTS.find(f => f.id === id);
if (!st || !item) return;
if (getRankInfo(st.xp).current.id < item.minRank) { SoundFX.error(); showToast(`🔒 نیازمند سپر سطح ${toFaNum(item.minRank)}!`); return; }
if (st.coins < item.price) { SoundFX.error(); showToast(`🪙 ${toFaNum(item.price - st.coins)} سکه کم داری!`); return; }
st.coins -= item.price;
if (!st.ownedFonts.includes(id)) st.ownedFonts.push(id);
AuditLog.record({ category: 'shop', severity: 'info', actorRole: 'student', actorId: st.id, actorName: st.name, classId: st.classId, actionTitle: '🛍️ خرید فونت اسم', details: `${st.name} فونت «${item.name}» را به قیمت ${toFaNum(item.price)} سکه خرید (مانده: ${toFaNum(st.coins)} سکه).` });
st.nameStyle = id; shopPreview.font = null; DataService.save(DB); SoundFX.buy(); renderStudentView();
showToast(`🎉 «${item.name}» خریداری و فعال شد!`);
}
let shopPreview = { parts: {}, banner: null, font: null };
function isFittingRoomActive() {
return Object.keys(shopPreview.parts).length > 0 || !!shopPreview.banner || !!shopPreview.font;
}
function getEffectivePreviewAvatar(student) {
const base = student?.avatarConfig ? { ...student.avatarConfig } : createBlankAvatarConfig();
const previewKeys = Object.keys(shopPreview.parts);
if (previewKeys.length) {
base.blank = false;
previewKeys.forEach(k => { base[k] = shopPreview.parts[k]; });
}
return base;
}
function toggleTryPart(cat, partId) {
SoundFX.click();
if (shopPreview.parts[cat] === partId) delete shopPreview.parts[cat];
else shopPreview.parts[cat] = partId;
renderStudentView();
}
function toggleTryBanner(bgId) {
SoundFX.click();
shopPreview.banner = (shopPreview.banner === bgId) ? null : bgId;
renderStudentView();
}
function toggleTryFont(ftId) {
SoundFX.click();
shopPreview.font = (shopPreview.font === ftId) ? null : ftId;
renderStudentView();
}
function clearFittingRoom() {
SoundFX.click();
shopPreview = { parts: {}, banner: null, font: null };
renderStudentView();
}
function randomizeAvatarPreview() {
SoundFX.whoosh();
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
shopPreview.parts = {
bg: pick(AVATAR_PARTS.bg),
skin: pick(AVATAR_PARTS.skin),
eyes: pick(AVATAR_PARTS.eyes),
nose: pick(AVATAR_PARTS.nose),
mouth: pick(AVATAR_PARTS.mouth),
hair: pick(AVATAR_PARTS.hair.filter(x => x.id !== 'hair_none')),
hat: Math.random() > 0.3 ? pick(AVATAR_PARTS.hat.filter(x => x.id !== 'hat_none')) : 'hat_none',
glasses: Math.random() > 0.45 ? pick(AVATAR_PARTS.glasses.filter(x => x.id !== 'gl_none')) : 'gl_none',
outfit: pick(AVATAR_PARTS.outfit),
frame: Math.random() > 0.35 ? pick(AVATAR_PARTS.frame.filter(x => x.id !== 'fr_none')) : 'fr_none',
pet: Math.random() > 0.35 ? pick(AVATAR_PARTS.pet.filter(x => x.id !== 'pet_none')) : 'pet_none'
};
shopPreview.banner = pick(BANNER_THEMES);
shopPreview.font = pick(NAME_FONTS);
renderStudentView();
showToast('🎲 یک استایل تصادفی خفن توی اتاق پرو ساخته شد!');
}
function getPreviewPurchaseSummary(student, curRankId) {
let totalCost = 0, buyableCount = 0;
const buyList = [];
Object.entries(shopPreview.parts || {}).forEach(([cat, id]) => {
const it = (AVATAR_PARTS[cat] || []).find(p => p.id === id);
if (!it || it.price <= 0) return;
if ((student.ownedParts || []).includes(id)) return;
if (curRankId >= it.minRank) {
totalCost += it.price;
buyableCount++;
buyList.push({ kind: 'part', cat, item: it });
}
});
if (shopPreview.banner) {
const bg = BANNER_THEMES.find(b => b.id === shopPreview.banner);
if (bg && bg.price > 0 && !(student.ownedBanners || []).includes(bg.id) && curRankId >= bg.minRank) {
totalCost += bg.price;
buyableCount++;
buyList.push({ kind: 'banner', item: bg });
}
}
if (shopPreview.font) {
const ft = NAME_FONTS.find(f => f.id === shopPreview.font);
if (ft && ft.price > 0 && !(student.ownedFonts || []).includes(ft.id) && curRankId >= ft.minRank) {
totalCost += ft.price;
buyableCount++;
buyList.push({ kind: 'font', item: ft });
}
}
return { totalCost, buyableCount, buyList };
}
function buyAllPreviewItems() {
const st = getCurrentStudent();
if (!st) return;
const curRankId = getRankInfo(st.xp).current.id;
const info = getPreviewPurchaseSummary(st, curRankId);
if (!info.buyableCount) { SoundFX.click(); showToast('آیتم قابل خریدی در اتاق پرو نیست.'); return; }
if (st.coins < info.totalCost) { SoundFX.error(); showToast(`🪙 ${toFaNum(info.totalCost - st.coins)} سکه دیگر نیاز داری!`); return; }
st.coins -= info.totalCost;
if (!st.ownedParts) st.ownedParts = [...DEFAULT_FREE_PARTS];
if (!st.avatarConfig) st.avatarConfig = createBlankAvatarConfig();
st.avatarConfig.blank = false;
info.buyList.forEach(entry => {
if (entry.kind === 'part') {
if (!st.ownedParts.includes(entry.item.id)) st.ownedParts.push(entry.item.id);
st.avatarConfig[entry.cat] = entry.item.id;
delete shopPreview.parts[entry.cat];
} else if (entry.kind === 'banner') {
if (!st.ownedBanners.includes(entry.item.id)) st.ownedBanners.push(entry.item.id);
st.bannerTheme = entry.item.id;
shopPreview.banner = null;
} else if (entry.kind === 'font') {
if (!st.ownedFonts.includes(entry.item.id)) st.ownedFonts.push(entry.item.id);
st.nameStyle = entry.item.id;
shopPreview.font = null;
}
});
DataService.save(DB);
SoundFX.buy();
renderStudentView();
showToast(`🎉 ${toFaNum(info.buyableCount)} آیتم با موفقیت خریداری و فعال شد!`);
}
function resolveBundleItemObj(entry) {
if (entry.kind === 'part') return (AVATAR_PARTS[entry.cat] || []).find(p => p.id === entry.id);
if (entry.kind === 'banner') return BANNER_THEMES.find(b => b.id === entry.id);
if (entry.kind === 'font') return NAME_FONTS.find(f => f.id === entry.id);
return null;
}
function evaluateBundleForStudent(bun, student, curRankId) {
let originalPrice = 0;
let remainingRaw = 0;
let allOwned = true;
const detailedItems = (bun.items || []).map(entry => {
const obj = resolveBundleItemObj(entry);
const price = obj ? (obj.price || 0) : 0;
let owned = price === 0;
if (entry.kind === 'part') owned = owned || (student.ownedParts || []).includes(entry.id);
else if (entry.kind === 'banner') owned = owned || (student.ownedBanners || []).includes(entry.id);
else if (entry.kind === 'font') owned = owned || (student.ownedFonts || []).includes(entry.id);
originalPrice += price;
if (!owned) { remainingRaw += price; allOwned = false; }
return { ...entry, name: obj ? obj.name : entry.id, price, owned };
});
const finalPrice = allOwned ? 0 : Math.max(50, Math.round(remainingRaw * (1 - (bun.discountPct || 25) / 100)));
const lockedByRank = !allOwned && curRankId < (bun.minRank || 1);
return { detailedItems, originalPrice: remainingRaw || originalPrice, finalPrice, allOwned, lockedByRank };
}
function buildBundlePreviewAvatar(bun, baseCfg) {
const cfg = { ...(baseCfg || createBlankAvatarConfig()), blank: false };
(bun.items || []).forEach(entry => {
if (entry.kind === 'part') cfg[entry.cat] = entry.id;
});
return cfg;
}
function tryShopBundle(bundleId) {
const bun = SHOP_BUNDLES.find(b => b.id === bundleId);
if (!bun) return;
SoundFX.whoosh();
(bun.items || []).forEach(entry => {
if (entry.kind === 'part') shopPreview.parts[entry.cat] = entry.id;
else if (entry.kind === 'banner') shopPreview.banner = entry.id;
else if (entry.kind === 'font') shopPreview.font = entry.id;
});
renderStudentView();
window.scrollTo({ top: 0, behavior: 'smooth' });
showToast(`👁️ کل «${bun.name}» روی پروفایلت پرو شد!`);
}
function equipShopBundle(bundleId) {
const st = getCurrentStudent();
const bun = SHOP_BUNDLES.find(b => b.id === bundleId);
if (!st || !bun) return;
if (!st.avatarConfig) st.avatarConfig = createBlankAvatarConfig();
st.avatarConfig.blank = false;
(bun.items || []).forEach(entry => {
if (entry.kind === 'part') st.avatarConfig[entry.cat] = entry.id;
else if (entry.kind === 'banner') st.bannerTheme = entry.id;
else if (entry.kind === 'font') st.nameStyle = entry.id;
});
clearFittingRoom();
DataService.save(DB);
SoundFX.unlock();
renderStudentView();
showToast(`✨ کل «${bun.name}» روی کاراکترت فعال شد!`);
}
function buyShopBundle(bundleId) {
if (isGuestMode()) { openGuestLockedModal('خرید بسته‌های تخفیف‌دار'); return; }
const st = getCurrentStudent();
const bun = SHOP_BUNDLES.find(b => b.id === bundleId);
if (!st || !bun) return;
const curRankId = getRankInfo(st.xp).current.id;
const calc = evaluateBundleForStudent(bun, st, curRankId);
if (calc.allOwned) { equipShopBundle(bundleId); return; }
if (calc.lockedByRank) { SoundFX.error(); showToast(`🔒 برای این پکیج به سپر سطح ${toFaNum(bun.minRank)} نیاز داری!`); return; }
if (st.coins < calc.finalPrice) { SoundFX.error(); showToast(`🪙 ${toFaNum(calc.finalPrice - st.coins)} سکه دیگر نیاز داری!`); return; }
st.coins -= calc.finalPrice;
if (!st.ownedParts) st.ownedParts = [...DEFAULT_FREE_PARTS];
if (!st.avatarConfig) st.avatarConfig = createBlankAvatarConfig();
st.avatarConfig.blank = false;
calc.detailedItems.forEach(entry => {
if (entry.kind === 'part') {
if (!st.ownedParts.includes(entry.id)) st.ownedParts.push(entry.id);
st.avatarConfig[entry.cat] = entry.id;
delete shopPreview.parts[entry.cat];
} else if (entry.kind === 'banner') {
if (!st.ownedBanners.includes(entry.id)) st.ownedBanners.push(entry.id);
st.bannerTheme = entry.id;
shopPreview.banner = null;
} else if (entry.kind === 'font') {
if (!st.ownedFonts.includes(entry.id)) st.ownedFonts.push(entry.id);
st.nameStyle = entry.id;
shopPreview.font = null;
}
});
AuditLog.record({ category: 'shop', severity: 'info', actorRole: 'student', actorId: st.id, actorName: st.name, classId: st.classId, actionTitle: '🎁 خرید پکیج فروشگاه', details: `${st.name} پکیج «${bun.name}» را به قیمت ${toFaNum(calc.finalPrice)} سکه خرید (مانده: ${toFaNum(st.coins)} سکه).` });
DataService.save(DB);
SoundFX.buy();
renderStudentView();
showToast(`🎉 تبریک! «${bun.name}» با تخفیف ویژه خریداری و پوشیده شد!`);
}
function openMysteryBox() {
if (isGuestMode()) { openGuestLockedModal('باز کردن جعبه شانسی'); return; }
const st = getCurrentStudent();
if (!st) return;
const boxPrice = 350;
if (st.coins < boxPrice) {
SoundFX.error();
showToast(`🪙 برای باز کردن صندوقچه به ${toFaNum(boxPrice - st.coins)} سکه دیگر نیاز داری!`);
return;
}
const pool = [];
Object.entries(AVATAR_PARTS).forEach(([cat, arr]) => {
arr.forEach(p => {
if (p.price > 0 && !(st.ownedParts || []).includes(p.id) && p.minRank <= 5) {
pool.push({ kind: 'part', cat, item: p });
}
});
});
BANNER_THEMES.forEach(b => {
if (b.price > 0 && !(st.ownedBanners || []).includes(b.id) && b.minRank <= 5) {
pool.push({ kind: 'banner', item: b });
}
});
NAME_FONTS.forEach(f => {
if (f.price > 0 && !(st.ownedFonts || []).includes(f.id) && f.minRank <= 5) {
pool.push({ kind: 'font', item: f });
}
});
if (!pool.length) {
SoundFX.unlock();
showToast('🏆 واو! همه‌ی آیتم‌های صندوقچه را جمع کرده‌ای!');
return;
}
st.coins -= boxPrice;
const win = pool[Math.floor(Math.random() * pool.length)];
if (!st.ownedParts) st.ownedParts = [...DEFAULT_FREE_PARTS];
if (!st.avatarConfig) st.avatarConfig = createBlankAvatarConfig();
st.avatarConfig.blank = false;
let previewHtml = '';
if (win.kind === 'part') {
st.ownedParts.push(win.item.id);
st.avatarConfig[win.cat] = win.item.id;
previewHtml = `<div style="display:flex; justify-content:center; margin:12px 0;">${renderAvatar(st.avatarConfig, 'builder-preview-av')}</div>`;
} else if (win.kind === 'banner') {
st.ownedBanners.push(win.item.id);
st.bannerTheme = win.item.id;
previewHtml = `<div class="shop-bg-preview ${win.item.cls}" style="max-width:260px; margin:12px auto;">${renderLiveBannerFx(win.item.id)}</div>`;
} else if (win.kind === 'font') {
st.ownedFonts.push(win.item.id);
st.nameStyle = win.item.id;
previewHtml = `<div class="shop-font-preview" style="max-width:240px; margin:12px auto;"><span class="${win.item.cls}" style="font-size:1.3rem;">${escapeHtml(st.name.split(' ')[0])}</span></div>`;
}
DataService.save(DB);
SoundFX.buy();
renderStudentView();
const rm = RARITY_META[getItemRarity(win.item)];
document.getElementById('actionModalContent').innerHTML = `
        <div style="text-align:center;">
          <div style="font-size:48px; animation: bounceIcon 0.7s ease;">🎉</div>
          <span class="rarity-pill ${rm.cls}" style="position:static; display:inline-block; margin-bottom:6px;">${rm.label}</span>
          <h3 style="font-size:1.12rem; font-weight:900; margin-bottom:4px;">برنده شدی: ${escapeHtml(win.item.name)}</h3>
          <p class="section-sub">ارزش واقعی: <strong>${toFaNum(win.item.price)} 🪙</strong> • خودکار روی پروفایلت فعال شد!</p>
          ${previewHtml}
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="closeActionModal()">عالیه! 🥳</button>
        </div>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function ensureStudentGameFields(st) {
if (!st) return;
const today = getTodayKey();
if (typeof st.gameTickets !== 'number') st.gameTickets = 2;
if (st.gameTicketDate !== today) {
st.gameTickets = Math.max(st.gameTickets || 0, 2);
st.gameTicketDate = today;
}
const v2Keys = ['fraction_scale', 'math_workshop', 'farsi_game', 'amirza', 'crossword', 'brain_duel'];
if ((st.gamesHubVer || 0) < 2 || !st.gameRecords || typeof st.gameRecords !== 'object') {
st.gameRecords = {};
v2Keys.forEach(k => { st.gameRecords[k] = 0; });
st.gameProgress = {};
st.gameStats = { played: 0, wins: 0, totalGameScore: 0 };
delete st.amirzaStageIdx;
delete st.crosswordStageIdx;
delete st.lastWheelDate;
st.gamesHubVer = 2;
} else {
v2Keys.forEach(k => { if (typeof st.gameRecords[k] !== 'number') st.gameRecords[k] = 0; });
if (!st.gameProgress || typeof st.gameProgress !== 'object') st.gameProgress = {};
if (!st.gameStats || typeof st.gameStats !== 'object') st.gameStats = { played: 0, wins: 0, totalGameScore: 0 };
}
if (!st.gameDailyCoins || st.gameDailyCoins.date !== today) {
st.gameDailyCoins = { date: today, earned: 0 };
}
}
function getStudentGameTickets(st) {
if (!st) return 0;
ensureStudentGameFields(st);
return st.gameTickets || 0;
}
function grantGameTicket(st, amount = 1) {
if (!st) return;
ensureStudentGameFields(st);
st.gameTickets = Math.min(8, (st.gameTickets || 0) + amount);
}
async function openGamesHub() {
if (activeStage && activeStage.mode === 'main_exam_run' && !activeStage.finished) return;
if (!ModuleLoader.loaded['games.js']) {
AppLoader.show('در حال بارگذاری زنگ تفریح و بازی‌ها...');
try {
const ok = await ModuleLoader.ensure('games.js');
if (!ok || typeof _openGamesHubImpl !== 'function') {
SoundFX.error();
showToast('⚠️ فایل js/games.js پیدا نشد!');
return;
}
} finally {
AppLoader.hide();
}
}
_openGamesHubImpl();
}
