/* === PELEPELE ACADEMY MODULAR BUNDLE: exam-builder.js (Lazy-Load Architecture) === */
const EB_COLOR_THEMES = [
{ id: 'navy',    name: 'سرمه‌ای رسمی',     primary: '#1e3a8a', soft: '#eff6ff', border: '#93c5fd', dark: '#172554' },
{ id: 'sky',     name: 'آبی آسمانی',       primary: '#0284c7', soft: '#f0f9ff', border: '#7dd3fc', dark: '#0369a1' },
{ id: 'emerald', name: 'سبز زمردی',        primary: '#0f766e', soft: '#f0fdfa', border: '#5eead4', dark: '#115e59' },
{ id: 'purple',  name: 'بنفش فانتزی',      primary: '#7c3aed', soft: '#f5f3ff', border: '#c4b5fd', dark: '#5b21b6' },
{ id: 'rose',    name: 'زرشکی و گلی',      primary: '#be123c', soft: '#fff1f2', border: '#fda4af', dark: '#881337' },
{ id: 'orange',  name: 'نارنجی شاد',       primary: '#ea580c', soft: '#fff7ed', border: '#fdba74', dark: '#9a3412' },
{ id: 'bw',      name: 'سیاه‌وسفید پرینتر', primary: '#1f2937', soft: '#f8fafc', border: '#94a3b8', dark: '#0f172a' }
];
const EB_BORDER_STYLES = [
{ id: 'classic', label: '🏛️ کادر دولایه رسمی' },
{ id: 'fantasy', label: '🌟 فانتزی و ستاره‌ای' },
{ id: 'ornate',  label: '📜 گوشه‌آرایی مدرسه‌ای' },
{ id: 'modern',  label: '🎨 مدرن با نوار بالا' },
{ id: 'minimal', label: '📄 ساده بدون کادر' }
];
const EB_FONT_STYLES = [
{ id: 'standard',  label: '📝 رسمی خوانا (وزیرمتن)' },
{ id: 'fantasy',   label: '🎈 فانتزی و کودکانه' },
{ id: 'classic',   label: '📖 کلاسیک کتابی' },
{ id: 'bold_kids', label: '🔎 درشت و پررنگ ابتدایی' }
];
const EB_HEADER_STYLES = [
{ id: 'boxed',  label: '📋 جدول رسمی مدرسه‌ای' },
{ id: 'banner', label: '🏷️ بنر رنگی مدرن' },
{ id: 'simple', label: '➖ ساده و خلوت' }
];
let examBuilderState = null;
function ensureExamBuilderState(teacher) {
if (examBuilderState && examBuilderState.teacherId === teacher.id) {
if (!SUBJECTS.some(s => s.id === examBuilderState.subjectId)) {
examBuilderState.subjectId = SUBJECTS[0].id;
examBuilderState.chapterIdxs = [0];
examBuilderState.questions = [];
}
return examBuilderState;
}
const defSubj = SUBJECTS[0];
examBuilderState = {
teacherId: teacher.id,
step: 1,
subjectId: defSubj.id,
chapterIdxs: [0, 1].filter(i => i < defSubj.chapters.length && !defSubj.chapters[i].includes('درس آزاد')),
diff: 'all',
totalCount: 10,
useCustomTypes: false,
typeCounts: { mcq: 2, desc: 2, tf: 2, fill: 2, table: 1, match: 1, visual: 1 },
needsRegen: true,
showBasmala: true,
basmalaText: 'باسمه تعالی',
examTitle: `آزمون ارزشیابی ${defSubj.name}`,
showTeacherName: true,
teacherName: teacher.name || '',
showSchoolName: true,
schoolName: teacher.school || '',
showClassInfo: true,
classInfo: `پایه ${teacher.grade || 'ششم'} — کلاس ${teacher.className || ''}`,
showDate: true,
examDate: getCurrentJalaliDateStr(),
showAcademicYear: true,
academicYear: '۱۴۰۵ - ۱۴۰۶',
showDuration: true,
durationText: '۴۵ دقیقه',
showStudentBox: true,
showGradeScale: true,
footerNote: 'موفق و پیروز باشید 🌟',
colorId: 'navy',
borderStyle: 'classic',
fontStyle: 'standard',
headerStyle: 'boxed',
fontSize: 'md',
answerKeyMode: 'combined',
addBankType: 'mcq',
questions: []
};
if (!examBuilderState.chapterIdxs.length) examBuilderState.chapterIdxs = [0];
return examBuilderState;
}
function ebSetStep(newStep) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const clamped = Math.max(1, Math.min(5, Number(newStep) || 1));
if (clamped >= 2 && !st.chapterIdxs.length) {
SoundFX.error();
showToast('⚠️ ابتدا حداقل یک فصل یا درس را در مرحله اول تیک بزنید.');
return;
}
if (clamped >= 3 && (st.needsRegen || !st.questions.length)) {
ebRegenerateQuestions(t, true);
}
SoundFX.whoosh();
st.step = clamped;
renderTeacherView();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function ebRegenerateQuestions(teacher = null, silent = false) {
if (!silent && !consumeGuestAction('تولید سوالات در آزمون‌ساز')) return;
const t = teacher || getCurrentTeacher();
if (!t) return;
const st = examBuilderState || ensureExamBuilderState(t);
const useCustom = !!st.useCustomTypes && sumTypeCounts(st.typeCounts) > 0;
const countToMake = useCustom ? sumTypeCounts(st.typeCounts) : Math.max(1, Math.min(50, Number(st.totalCount) || 10));
st.questions = generateTypedQuestionsForSelection(
t,
st.subjectId,
st.chapterIdxs.length ? st.chapterIdxs : [0],
st.diff,
useCustom ? st.typeCounts : null,
countToMake,
'eb_' + Date.now() + '_' + Math.random()
);
st.needsRegen = false;
if (!silent) {
SoundFX.unlock();
ebRefreshPreviewDom();
showToast(`✨ ${toFaNum(st.questions.length)} سوال تازه برای برگه امتحان تولید شد!`);
}
}
function ebApplyPreset(presetId) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
st.useCustomTypes = true;
if (presetId === 'standard') {
st.typeCounts = { mcq: 2, desc: 3, tf: 2, fill: 2, table: 0, match: 1, visual: 0 };
} else if (presetId === 'full') {
st.typeCounts = { mcq: 3, desc: 3, tf: 2, fill: 2, table: 2, match: 1, visual: 2 };
} else {
st.typeCounts = { mcq: 2, desc: 1, tf: 1, fill: 1, table: 0, match: 0, visual: 1 };
}
st.needsRegen = true;
SoundFX.click();
renderTeacherView({ preserveScroll: true });
showToast('الگوی سوالات روی انتخاب دستی اعمال شد ✨');
}
function ebChangeSubject(subjectId) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const subj = SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0];
st.subjectId = subj.id;
st.chapterIdxs = [0];
st.examTitle = `آزمون ارزشیابی ${subj.name}`;
st.needsRegen = true;
SoundFX.click();
renderTeacherView({ preserveScroll: true });
}
function ebToggleChapter(chIdx, checked) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const set = new Set(st.chapterIdxs);
if (checked) set.add(chIdx);
else set.delete(chIdx);
st.chapterIdxs = Array.from(set).sort((a, b) => a - b);
st.needsRegen = true;
}
function ebToggleAllChapters(allOn) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const subj = SUBJECTS.find(s => s.id === st.subjectId) || SUBJECTS[0];
st.chapterIdxs = allOn
? subj.chapters.map((c, i) => (c.includes('درس آزاد') ? -1 : i)).filter(i => i >= 0)
: [];
st.needsRegen = true;
SoundFX.click();
renderTeacherView({ preserveScroll: true });
}
function ebToggleCustomTypes(enable) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
st.useCustomTypes = !!enable;
st.needsRegen = true;
SoundFX.click();
renderTeacherView({ preserveScroll: true });
}
function ebSetTotalCount(val) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
st.totalCount = Math.max(1, Math.min(50, Number(toEnDigits(val)) || 10));
st.needsRegen = true;
const rng = document.getElementById('ebTotalSlider');
const inp = document.getElementById('ebTotalNumInp');
const bdg = document.getElementById('ebTotalCountBadge');
if (rng) rng.value = st.totalCount;
if (inp) inp.value = st.totalCount;
if (bdg) bdg.textContent = `${toFaNum(st.totalCount)} سوال`;
}
function ebSyncTypesFromDom() {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
st.typeCounts = readTypeCountsFromDom('eb');
st.needsRegen = true;
}
function ebUpdateField(key, val, rerenderFull = false) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
st[key] = val;
if (key === 'diff') st.needsRegen = true;
if (rerenderFull) {
SoundFX.click();
renderTeacherView({ preserveScroll: true });
} else {
ebRefreshPreviewDom();
}
}
function ebSwapSingleQuestion(qIndex) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const cur = st.questions[qIndex];
if (!cur) return;
const singleCounts = { mcq: 0, desc: 0, tf: 0, fill: 0, table: 0, match: 0, visual: 0 };
const key = QUESTION_TYPE_CATALOG.some(x => x.id === cur.type) ? cur.type : 'desc';
singleCounts[key] = 3;
const candidates = generateTypedQuestionsForSelection(
t, st.subjectId, st.chapterIdxs.length ? st.chapterIdxs : [0], st.diff, singleCounts, 3, 'swap_' + Date.now()
);
const existingStems = new Set(st.questions.map(x => normalizeQuestionStemKey(x.stem)));
const fresh = candidates.find(c => !existingStems.has(normalizeQuestionStemKey(c.stem))) || candidates[0];
if (fresh) {
st.questions[qIndex] = fresh;
SoundFX.whoosh();
ebRefreshPreviewDom();
showToast(`🔄 سوال ${toFaNum(qIndex + 1)} تعویض شد!`);
}
}
function ebMoveQuestion(qIndex, delta) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const target = qIndex + delta;
if (target < 0 || target >= st.questions.length) return;
const tmp = st.questions[qIndex];
st.questions[qIndex] = st.questions[target];
st.questions[target] = tmp;
SoundFX.click();
ebRefreshPreviewDom();
}
function ebDeleteSingleQuestion(qIndex) {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
st.questions.splice(qIndex, 1);
SoundFX.click();
ebRefreshPreviewDom();
showToast('سوال از برگه حذف شد 🗑️');
}
function ebAddOneFromBank() {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const selEl = document.getElementById('ebAddBankTypeSel');
const kind = selEl ? selEl.value : (st.addBankType || 'mcq');
st.addBankType = kind;
const oneMap = { mcq: 0, desc: 0, tf: 0, fill: 0, table: 0, match: 0, visual: 0 };
oneMap[kind] = 3;
const cands = generateTypedQuestionsForSelection(
t, st.subjectId, st.chapterIdxs.length ? st.chapterIdxs : [0], st.diff, oneMap, 3, 'add_' + Date.now()
);
const existing = new Set(st.questions.map(x => normalizeQuestionStemKey(x.stem)));
const pick = cands.find(c => !existing.has(normalizeQuestionStemKey(c.stem))) || cands[0];
if (!pick) {
SoundFX.error();
showToast('سوال تازه‌ای از این نوع برای فصل‌های انتخاب‌شده یافت نشد.');
return;
}
st.questions.push(pick);
SoundFX.unlock();
ebRefreshPreviewDom();
showToast(`➕ یک سوال جدید (${getQuestionTypeBadgeLabel(pick)}) به انتهای برگه اضافه شد!`);
}
function openEbEditQuestionModal(qIndex = -1) {
SoundFX.click();
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const isNew = qIndex < 0;
const q = isNew ? { type: 'desc', stem: '', options: ['', '', '', ''], ans: 0, accepted: [''], exp: '', detailedExp: '' } : st.questions[qIndex];
if (!q) return;
const curType = (q.type === 'tf' || q.isTf) ? 'tf' : (q.type === 'mcq' ? 'mcq' : (q.type === 'fill' ? 'fill' : 'desc'));
const opts = Array.isArray(q.options) && q.options.length >= 2 ? q.options : ['', '', '', ''];
const ansTxt = Array.isArray(q.accepted) ? (q.accepted[0] || '') : '';
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
          <div>
            <h3 style="font-size:1.03rem; font-weight:900;">${isNew ? '✍️ افزودن سوال دستی به برگه امتحان' : `✏️ ویرایش سوال شماره ${toFaNum(qIndex + 1)}`}</h3>
            <span class="section-sub">تغییرات بلافاصله در برگه و کلید پاسخ‌نامه اعمال می‌شود (برای کسرها مثل ۳/۵ بنویسید)</span>
          </div>
          <button type="button" class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>

        <form onsubmit="handleSaveEbQuestionModal(event, ${qIndex})">
          <div class="form-group">
            <label class="form-label" for="ebEditQType">نوع سوال:</label>
            <select id="ebEditQType" class="input-field" onchange="toggleEbEditQTypeFields(this.value)">
              <option value="desc" ${curType === 'desc' ? 'selected' : ''}>✍️ تشریحی / پاسخ کوتاه</option>
              <option value="mcq" ${curType === 'mcq' ? 'selected' : ''}>☑️ تستی (۴ گزینه‌ای)</option>
              <option value="tf" ${curType === 'tf' ? 'selected' : ''}>⚖️ صحیح و غلط</option>
              <option value="fill" ${curType === 'fill' ? 'selected' : ''}>🧩 جای خالی</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="ebEditQStem">صورت سوال:</label>
            <textarea id="ebEditQStem" class="input-field" rows="3" required placeholder="متن سوال را بنویسید...">${escapeHtml(stripHtmlPlain(q.stem || ''))}</textarea>
          </div>

          <div id="ebEditMcqBox" class="${curType === 'mcq' ? '' : 'hidden'}" style="margin-bottom:12px;">
            <label class="form-label">گزینه‌ها (گزینه درست را تیک بزنید):</label>
            ${[0, 1, 2, 3].map(i => `
              <div class="q-edit-opt-row">
                <input type="radio" name="ebEditCorrectOpt" value="${i}" ${Number(q.ans || 0) === i ? 'checked' : ''} />
                <input type="text" id="ebEditOpt_${i}" class="input-field" value="${escapeHtml(stripHtmlPlain(opts[i] || ''))}" placeholder="گزینه ${toFaNum(i + 1)}" />
              </div>
            `).join('')}
          </div>

          <div id="ebEditTfBox" class="${curType === 'tf' ? '' : 'hidden'}" style="margin-bottom:12px;">
            <label class="form-label">پاسخ درست (صحیح یا غلط):</label>
            <div style="display:flex; gap:10px;">
              <label class="ch-check-item" style="flex:1;"><input type="radio" name="ebEditTfAns" value="true" ${q.tfAns !== false && q.ans !== 1 ? 'checked' : ''} /><span>✅ صحیح (درست)</span></label>
              <label class="ch-check-item" style="flex:1;"><input type="radio" name="ebEditTfAns" value="false" ${q.tfAns === false || q.ans === 1 ? 'checked' : ''} /><span>❌ غلط (نادرست)</span></label>
            </div>
          </div>

          <div id="ebEditTextBox" class="${(curType === 'desc' || curType === 'fill') ? '' : 'hidden'}" style="margin-bottom:12px;">
            <label class="form-label" for="ebEditAnsText">پاسخ صحیح (برای کلید پاسخ‌نامه):</label>
            <input type="text" id="ebEditAnsText" class="input-field" value="${escapeHtml(ansTxt)}" placeholder="پاسخ کوتاه یا نمونه پاسخ درست..." />
          </div>

          <div class="form-group">
            <label class="form-label" for="ebEditQExp">راه‌حل گام‌به‌گام و توضیح کلید (اختیاری ولی برای کلید بسیار مفید):</label>
            <textarea id="ebEditQExp" class="input-field" rows="2" placeholder="راه‌حل دقیق و جزئی برای درج در کلید پاسخ‌نامه...">${escapeHtml(stripHtmlPlain(q.detailedExp || q.exp || ''))}</textarea>
          </div>

          <div style="display:flex; gap:8px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">انصراف</button>
            <button type="submit" class="btn-primary btn-teacher" style="flex:1.4;">💾 ذخیره در برگه امتحان</button>
          </div>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function toggleEbEditQTypeFields(val) {
document.getElementById('ebEditMcqBox')?.classList.toggle('hidden', val !== 'mcq');
document.getElementById('ebEditTfBox')?.classList.toggle('hidden', val !== 'tf');
document.getElementById('ebEditTextBox')?.classList.toggle('hidden', val !== 'desc' && val !== 'fill');
}
function handleSaveEbQuestionModal(e, qIndex) {
e.preventDefault();
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const type = document.getElementById('ebEditQType')?.value || 'desc';
const stem = (document.getElementById('ebEditQStem')?.value || '').trim();
const exp = (document.getElementById('ebEditQExp')?.value || '').trim();
if (!stem) { SoundFX.error(); showToast('لطفاً صورت سوال را بنویسید.'); return; }
const existing = qIndex >= 0 ? (st.questions[qIndex] || {}) : {};
const updated = {
...existing,
id: existing.id || ('eb_custom_' + Date.now()),
subjectId: st.subjectId,
type,
stem,
exp,
detailedExp: exp
};
if (type === 'mcq') {
const opts = [0, 1, 2, 3].map(i => (document.getElementById('ebEditOpt_' + i)?.value || '').trim()).filter(Boolean);
if (opts.length < 2) { SoundFX.error(); showToast('حداقل ۲ گزینه برای سوال تستی بنویسید.'); return; }
const checkedAns = Number(document.querySelector('input[name="ebEditCorrectOpt"]:checked')?.value || 0);
updated.options = opts;
updated.ans = Math.min(checkedAns, opts.length - 1);
updated.isTf = false;
} else if (type === 'tf') {
const isTrue = document.querySelector('input[name="ebEditTfAns"]:checked')?.value !== 'false';
updated.isTf = true;
updated.tfAns = isTrue;
updated.options = ['صحیح (درست)', 'غلط (نادرست)'];
updated.ans = isTrue ? 0 : 1;
updated.accepted = isTrue ? ['صحیح', 'درست'] : ['غلط', 'نادرست'];
} else {
const ansText = (document.getElementById('ebEditAnsText')?.value || '').trim();
updated.options = null;
updated.ans = null;
updated.isTf = false;
updated.accepted = ansText ? [ansText] : [];
updated.pdfLines = type === 'desc' ? 3 : 1;
}
if (qIndex < 0) st.questions.push(updated);
else st.questions[qIndex] = updated;
SoundFX.unlock();
closeActionModal(false);
ebRefreshPreviewDom();
showToast(qIndex < 0 ? '➕ سوال دستی شما به برگه اضافه شد!' : '✅ ویرایش سوال ذخیره شد!');
}
function buildExamSheetCss(st) {
const pal = EB_COLOR_THEMES.find(c => c.id === st.colorId) || EB_COLOR_THEMES[0];
const fontMap = {
standard: "'Vazirmatn', Tahoma, sans-serif",
fantasy:  "'Vazirmatn', Tahoma, sans-serif",
classic:  "'B Nazanin', 'Vazirmatn', Georgia, serif",
bold_kids:"'Vazirmatn', Tahoma, sans-serif"
};
const headFont = st.fontStyle === 'fantasy'
? "'Lalezar', 'Vazirmatn', Tahoma, sans-serif"
: fontMap[st.fontStyle] || fontMap.standard;
const baseSize = st.fontSize === 'sm' ? '12px' : (st.fontSize === 'lg' ? '15px' : '13.4px');
const stemWeight = st.fontStyle === 'bold_kids' ? '900' : '800';
const lineGap = st.fontSize === 'sm' ? '18px' : (st.fontSize === 'lg' ? '26px' : '22px');
let frameCss = '';
if (st.borderStyle === 'classic') {
frameCss = `border: 3.5px double ${pal.primary}; outline: 1px solid ${pal.border}; outline-offset: -7px; border-radius: 6px;`;
} else if (st.borderStyle === 'fantasy') {
frameCss = `border: 3.5px dashed ${pal.primary}; border-radius: 24px; box-shadow: inset 0 0 0 6px ${pal.soft};`;
} else if (st.borderStyle === 'ornate') {
frameCss = `border: 2.5px solid ${pal.primary}; box-shadow: inset 0 0 0 4px #ffffff, inset 0 0 0 6px ${pal.border}; border-radius: 12px;`;
} else if (st.borderStyle === 'modern') {
frameCss = `border: 1.5px solid ${pal.border}; border-top: 10px solid ${pal.primary}; border-radius: 16px;`;
} else {
frameCss = `border: none; border-radius: 4px;`;
}
return `
        .eb-sheet-root {
          font-family: ${fontMap[st.fontStyle] || fontMap.standard};
          font-size: ${baseSize};
          color: #0f172a;
          line-height: 1.8;
          ${frameCss}
          padding: 18px 20px 16px;
          background: #ffffff;
          position: relative;
        }
        .eb-corner-deco {
          position: absolute;
          font-size: 16px;
          color: ${pal.primary};
          opacity: 0.78;
          pointer-events: none;
        }
        .eb-bismillah {
          text-align: center;
          font-family: ${headFont};
          font-size: ${st.fontStyle === 'fantasy' ? '1.35em' : '1.08em'};
          font-weight: 900;
          color: ${pal.primary};
          margin-bottom: 6px;
        }
        .eb-hdr-boxed {
          border: 2px solid ${pal.primary};
          border-radius: ${st.fontStyle === 'fantasy' ? '18px' : '10px'};
          overflow: hidden;
          margin-bottom: 12px;
        }
        .eb-hdr-boxed-top {
          background: ${pal.soft};
          border-bottom: 1.5px solid ${pal.border};
          padding: 9px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .eb-hdr-banner {
          background: ${pal.primary};
          color: #ffffff;
          border-radius: ${st.fontStyle === 'fantasy' ? '20px' : '12px'};
          padding: 12px 16px;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .eb-hdr-simple {
          border-bottom: 2.5px solid ${pal.primary};
          padding-bottom: 8px;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .eb-exam-title {
          font-family: ${headFont};
          font-size: ${st.fontStyle === 'fantasy' ? '1.45em' : '1.22em'};
          font-weight: 900;
          line-height: 1.35;
        }
        .eb-sheet-root.eb-header-cut {
          border-bottom: none !important;
          border-bottom-left-radius: 0 !important;
          border-bottom-right-radius: 0 !important;
          padding: 16px 18px 14px !important;
        }
        .eb-header-cut-tail {
          margin-top: 8px;
          padding-top: 8px;
          border-top: 1.5px dashed ${pal.border};
          text-align: center;
          font-size: 0.82em;
          font-weight: 800;
          color: #94a3b8;
        }
        .eb-meta-grid {
          display: grid;
          gap: 1.2px;
          background: ${pal.border};
        }
        .eb-meta-cell {
          padding: 7px 10px;
          font-size: 0.86em;
          font-weight: 800;
          color: #1e293b;
          background: #ffffff;
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
          line-height: 1.55;
        }
        .eb-meta-strip {
          display: flex;
          flex-wrap: wrap;
          gap: 6px 8px;
          padding: 8px 10px;
          font-size: 0.86em;
          font-weight: 800;
          background: #ffffff;
        }
        .eb-meta-chip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 3px 9px;
          border-radius: 7px;
          background: ${pal.soft};
          border: 1.1px solid ${pal.border};
          color: #1e293b;
        }
        .eb-stu-bar {
          display: grid;
          grid-template-columns: 1.55fr 1fr;
          gap: 12px;
          margin-bottom: 12px;
          padding: 9px 12px;
          border-radius: ${st.fontStyle === 'fantasy' ? '14px' : '8px'};
          background: ${pal.soft};
          border: 1.5px solid ${pal.border};
          font-size: 0.9em;
          font-weight: 800;
        }
        .eb-stu-field {
          display: flex;
          align-items: baseline;
          gap: 6px;
          min-width: 0;
          white-space: nowrap;
        }
        .eb-dot-fill {
          flex: 1;
          min-width: 36px;
          border-bottom: 1.6px dotted #475569;
          transform: translateY(-2px);
        }
        .eb-q-item {
          padding: 8px 10px;
          margin-bottom: 8px;
          border: 1.2px solid ${st.fontStyle === 'fantasy' ? pal.border : '#cbd5e1'};
          border-radius: ${st.fontStyle === 'fantasy' ? '16px' : '8px'};
          background: #ffffff;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        .eb-q-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 24px;
          height: 24px;
          padding: 0 6px;
          margin-left: 6px;
          border-radius: ${st.fontStyle === 'fantasy' ? '50%' : '6px'};
          background: ${st.fontStyle === 'fantasy' ? pal.primary : pal.soft};
          color: ${st.fontStyle === 'fantasy' ? '#ffffff' : pal.dark};
          border: 1.2px solid ${pal.primary};
          font-weight: 900;
          font-size: 0.88em;
        }
        .eb-q-stem {
          font-weight: ${stemWeight};
          font-size: 1em;
          margin-bottom: 6px;
        }
        .eb-q-opts {
          display: grid;
          gap: 5px 14px;
          font-size: 0.92em;
          font-weight: 700;
          margin-top: 4px;
        }
        .eb-q-line {
          border-bottom: 1.3px dotted #64748b;
          height: ${lineGap};
          margin-bottom: 3px;
        }
        .eb-tbl {
          width: 100%;
          border-collapse: collapse;
          margin: 6px 0 4px;
          font-size: 0.9em;
        }
        .eb-tbl th, .eb-tbl td {
          border: 1.4px solid ${pal.primary};
          padding: 6px 8px;
          text-align: center;
        }
        .eb-tbl th {
          background: ${pal.soft};
          color: ${pal.dark};
          font-weight: 900;
        }
        .eb-match-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px 26px;
          margin-top: 6px;
          font-size: 0.9em;
          font-weight: 700;
        }
        .eb-match-box {
          padding: 5px 9px;
          border: 1.3px solid ${pal.border};
          border-radius: 8px;
          background: ${pal.soft};
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
        }
        .eb-visual-box {
          margin: 6px auto 8px;
          text-align: center;
        }
        .eb-visual-box svg { max-width: 260px; max-height: 115px; height: auto; }
        .eb-grade-scale {
          margin-top: 12px;
          padding: 8px 12px;
          border-radius: 10px;
          border: 1.5px solid ${pal.border};
          background: ${pal.soft};
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
          font-size: 0.88em;
          font-weight: 900;
          page-break-inside: avoid;
        }
        .eb-footer-row {
          margin-top: 12px;
          padding-top: 8px;
          border-top: 1.5px dashed ${pal.border};
          display: flex;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          font-size: 0.86em;
          font-weight: 800;
          color: #334155;
          page-break-inside: avoid;
        }
        .eb-key-card {
          border: 1.4px solid ${pal.border};
          border-right: 4.5px solid ${pal.primary};
          border-radius: 10px;
          padding: 9px 12px;
          margin-bottom: 9px;
          background: #ffffff;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        .eb-key-ans-box {
          margin-top: 5px;
          padding: 6px 10px;
          border-radius: 8px;
          background: #f0fdf4;
          border: 1.2px solid #86efac;
          color: #14532d;
          font-weight: 800;
          font-size: 0.94em;
        }
        .eb-key-exp-box {
          margin-top: 5px;
          padding: 6px 10px;
          border-radius: 8px;
          background: ${pal.soft};
          border: 1px dashed ${pal.border};
          color: #1e293b;
          font-size: 0.88em;
          line-height: 1.8;
          white-space: pre-line;
        }
      `;
}
function buildExamHeaderBlockHtml(st, teacher) {
const subj = SUBJECTS.find(s => s.id === st.subjectId) || SUBJECTS[0];
const chSummary = formatChaptersSummary(subj, st.chapterIdxs);
const isFan = st.fontStyle === 'fantasy';
const metaBits = [];
if (st.showSchoolName && st.schoolName.trim()) metaBits.push(`🏫 آموزشگاه: <strong>${escapeHtml(st.schoolName)}</strong>`);
if (st.showTeacherName && st.teacherName.trim()) metaBits.push(`👨‍🏫 آموزگار: <strong>${escapeHtml(st.teacherName)}</strong>`);
if (st.showClassInfo && st.classInfo.trim()) metaBits.push(`🎓 ${escapeHtml(st.classInfo)}`);
if (st.showDate && st.examDate.trim()) metaBits.push(`📅 تاریخ: <strong>${escapeHtml(st.examDate)}</strong>`);
if (st.showAcademicYear && st.academicYear.trim()) metaBits.push(`🗓️ سال تحصیلی: <strong>${escapeHtml(st.academicYear)}</strong>`);
if (st.showDuration && st.durationText.trim()) metaBits.push(`⏱️ فرصت امتحان: <strong>${escapeHtml(st.durationText)}</strong>`);
let headerBlock = '';
if (st.headerStyle === 'banner') {
headerBlock = `
          <div class="eb-hdr-banner">
            <div>
              <div class="eb-exam-title">${isFan ? '✨ ' : ''}${escapeHtml(st.examTitle || subj.name)}</div>
              <div style="font-size:0.84em; opacity:0.92;">کتاب ${escapeHtml(subj.name)} • ${escapeHtml(chSummary)}</div>
            </div>
            <div style="text-align:left; font-size:0.82em; line-height:1.65;">
              ${st.showSchoolName && st.schoolName ? `<div>${escapeHtml(st.schoolName)}</div>` : ''}
              ${st.showTeacherName && st.teacherName ? `<div>آموزگار: ${escapeHtml(st.teacherName)}</div>` : ''}
              ${st.showDate && st.examDate ? `<div>تاریخ: ${escapeHtml(st.examDate)}</div>` : ''}
            </div>
          </div>
          ${metaBits.length ? `<div class="eb-meta-strip" style="padding:0 2px 10px;">${metaBits.map(m => `<span class="eb-meta-chip">${m}</span>`).join('')}</div>` : ''}
        `;
} else if (st.headerStyle === 'simple') {
headerBlock = `
          <div class="eb-hdr-simple">
            <div>
              <div class="eb-exam-title">${escapeHtml(st.examTitle || subj.name)}</div>
              <div style="font-size:0.84em; color:#475569;">کتاب ${escapeHtml(subj.name)} (${escapeHtml(chSummary)})</div>
            </div>
            <div style="font-size:0.82em; color:#334155; text-align:left; line-height:1.7;">
              ${metaBits.slice(0, 3).join('<br/>')}
            </div>
          </div>
          ${metaBits.length > 3 ? `<div class="eb-meta-strip" style="padding:0 2px 10px;">${metaBits.slice(3).map(m => `<span class="eb-meta-chip">${m}</span>`).join('')}</div>` : ''}
        `;
} else {
const metaCols = metaBits.length <= 2 ? Math.max(1, metaBits.length) : (metaBits.length === 4 ? 2 : 3);
headerBlock = `
          <div class="eb-hdr-boxed">
            <div class="eb-hdr-boxed-top">
              <div>
                <div class="eb-exam-title">${isFan ? '🌟 ' : ''}${escapeHtml(st.examTitle || subj.name)}</div>
                <div style="font-size:0.83em; color:#475569;">درس: ${escapeHtml(subj.name)} • ${escapeHtml(chSummary)}</div>
              </div>
              <div style="text-align:left; font-size:0.84em; font-weight:900; padding:4px 10px; border-radius:8px; background:#ffffff; border:1.2px solid rgba(15,23,42,0.14);">
                تعداد سوالات: ${toFaNum(st.questions.length || st.totalCount)}
              </div>
            </div>
            ${metaBits.length ? `<div class="eb-meta-grid" style="grid-template-columns:repeat(${metaCols}, minmax(0, 1fr));">${metaBits.map((m, mi) => `<div class="eb-meta-cell"${metaBits.length === 5 && mi === 4 ? ' style="grid-column:span 2;"' : ''}>${m}</div>`).join('')}</div>` : ''}
          </div>
        `;
}
const stuBar = st.showStudentBox ? `
        <div class="eb-stu-bar">
          <div class="eb-stu-field"><span>نام و نام خانوادگی دانش‌آموز:</span><span class="eb-dot-fill"></span></div>
          <div class="eb-stu-field"><span>شماره / کلاس:</span><span class="eb-dot-fill"></span></div>
        </div>
      ` : '';
return `
        ${st.showBasmala && st.basmalaText.trim() ? `<div class="eb-bismillah">${escapeHtml(st.basmalaText)}</div>` : ''}
        ${headerBlock}
        ${stuBar}
      `;
}
function buildExamSheetInnerHtml(st, teacher, mode = 'full_edit') {
const forPrint = mode === 'print';
const showTools = mode === 'full_edit';
const isMini = mode === 'mini_page1';
let cornersHtml = '';
if (st.borderStyle === 'fantasy') {
cornersHtml = `
          <span class="eb-corner-deco" style="top:6px; right:10px;">⭐</span>
          <span class="eb-corner-deco" style="top:6px; left:10px;">🌟</span>
          <span class="eb-corner-deco" style="bottom:6px; right:10px;">✏️</span>
          <span class="eb-corner-deco" style="bottom:6px; left:10px;">📚</span>
        `;
} else if (st.borderStyle === 'ornate') {
cornersHtml = `
          <span class="eb-corner-deco" style="top:4px; right:8px;">✦</span>
          <span class="eb-corner-deco" style="top:4px; left:8px;">✦</span>
          <span class="eb-corner-deco" style="bottom:4px; right:8px;">✦</span>
          <span class="eb-corner-deco" style="bottom:4px; left:8px;">✦</span>
        `;
}
if (mode === 'header_only') {
const topCorners = st.borderStyle === 'fantasy'
? '<span class="eb-corner-deco" style="top:6px; right:10px;">⭐</span><span class="eb-corner-deco" style="top:6px; left:10px;">🌟</span>'
: (st.borderStyle === 'ornate'
? '<span class="eb-corner-deco" style="top:4px; right:8px;">✦</span><span class="eb-corner-deco" style="top:4px; left:8px;">✦</span>'
: '');
return `
          <style id="ebHeaderOnlyStyle">${buildExamSheetCss(st)}</style>
          <div class="eb-sheet-root eb-header-cut">
            ${topCorners}
            ${buildExamHeaderBlockHtml(st, teacher)}
            <div class="eb-header-cut-tail">⋯ ادامه سوالات آزمون در زیر این بخش چاپ می‌شود ⋯</div>
          </div>
        `;
}
const listToShow = isMini ? st.questions.slice(0, 3) : st.questions;
const letters = ['الف', 'ب', 'ج', 'د'];
const qsHtml = listToShow.length
? listToShow.map((q, idx) => {
const tools = showTools ? `
              <span class="eb-q-preview-tools">
                <button type="button" class="eb-q-tool-btn" onclick="openEbEditQuestionModal(${idx})" title="ویرایش متن و پاسخ این سوال">${uiIcon('edit', 'xs')} ویرایش</button>
                <button type="button" class="eb-q-tool-btn" onclick="ebSwapSingleQuestion(${idx})" title="تعویض این سوال">${uiIcon('refresh', 'xs')}</button>
                <button type="button" class="eb-q-tool-btn" onclick="ebMoveQuestion(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="بالا بردن">▲</button>
                <button type="button" class="eb-q-tool-btn" onclick="ebMoveQuestion(${idx}, 1)" ${idx === st.questions.length - 1 ? 'disabled' : ''} title="پایین آوردن">▼</button>
                <button type="button" class="eb-q-tool-btn del" onclick="ebDeleteSingleQuestion(${idx})" title="حذف از برگه">${uiIcon('trash', 'xs')}</button>
              </span>
            ` : '';
const numSpan = `<span class="eb-q-num">${toFaNum(idx + 1)}</span>`;
if (q.type === 'tf' || q.isTf) {
return `
                <div class="eb-q-item" style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                  <div class="eb-q-stem" style="margin-bottom:0; flex:1;">${numSpan}${renderRichHtml(q.stem)}${tools}</div>
                  <div style="white-space:nowrap; font-size:0.9em; font-weight:900;">صحیح ☐ &nbsp;&nbsp; غلط ☐</div>
                </div>
              `;
}
if (q.type === 'visual') {
const optsPart = Array.isArray(q.options) && q.options.length
? `<div class="eb-q-opts" style="grid-template-columns:1fr 1fr;">${q.options.map((o, oi) => `<div>☐ <strong>${letters[oi] || toFaNum(oi + 1)})</strong> ${renderRichHtml(o)}</div>`).join('')}</div>`
: `<div class="eb-q-line"></div><div class="eb-q-line"></div>`;
return `
                <div class="eb-q-item">
                  <div class="eb-q-stem">${numSpan}${renderRichHtml(q.stem)}${tools}</div>
                  ${q.svgHtml ? `<div class="eb-visual-box">${q.svgHtml}</div>` : ''}
                  ${optsPart}
                </div>
              `;
}
if (q.type === 'table' && q.tableData) {
return `
                <div class="eb-q-item">
                  <div class="eb-q-stem">${numSpan}${renderRichHtml(q.stem)}${tools}</div>
                  <table class="eb-tbl">
                    <thead><tr>${(q.tableData.headers || []).map(h => `<th>${renderRichHtml(h)}</th>`).join('')}</tr></thead>
                    <tbody>
                      ${(q.tableData.rows || []).map(row => `<tr>${row.map(c => `<td>${c !== null ? renderRichHtml(c) : '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'}</td>`).join('')}</tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              `;
}
if (q.type === 'match' && Array.isArray(q.pairs)) {
const rightCol = Array.isArray(q.shuffledRight) && q.shuffledRight.length ? q.shuffledRight : q.pairs.map(p => p.right);
return `
                <div class="eb-q-item">
                  <div class="eb-q-stem">${numSpan}${renderRichHtml(q.stem)}${tools}</div>
                  <div class="eb-match-grid">
                    <div style="display:flex; flex-direction:column; gap:5px;">
                      ${q.pairs.map((p, pi) => `<div class="eb-match-box"><span>${toFaNum(pi + 1)}) ${renderRichHtml(p.left)}</span><span>●</span></div>`).join('')}
                    </div>
                    <div style="display:flex; flex-direction:column; gap:5px;">
                      ${rightCol.map((r, ri) => `<div class="eb-match-box"><span>○</span><span>${letters[ri] || toFaNum(ri + 1)}) ${renderRichHtml(r)}</span></div>`).join('')}
                    </div>
                  </div>
                </div>
              `;
}
if (q.type === 'mcq' && Array.isArray(q.options)) {
const maxLen = q.options.reduce((mx, o) => Math.max(mx, stripHtmlPlain(o).length), 0);
const cols = maxLen > 38 ? '1fr' : '1fr 1fr';
return `
                <div class="eb-q-item">
                  <div class="eb-q-stem">${numSpan}${renderRichHtml(q.stem)}${tools}</div>
                  <div class="eb-q-opts" style="grid-template-columns:${cols};">
                    ${q.options.map((o, oi) => `<div>☐ <strong>${letters[oi] || toFaNum(oi + 1)})</strong> ${renderRichHtml(o)}</div>`).join('')}
                  </div>
                </div>
              `;
}
if (q.type === 'fill') {
return `
                <div class="eb-q-item">
                  <div class="eb-q-stem" style="margin-bottom:2px;">${numSpan}${renderRichHtml(q.stem)}${tools}</div>
                </div>
              `;
}
const linesCnt = q.pdfLines || (q.type === 'desc' ? 3 : 2);
return `
              <div class="eb-q-item">
                <div class="eb-q-stem">${numSpan}${renderRichHtml(q.stem)}${tools}</div>
                ${Array.from({ length: linesCnt }).map(() => `<div class="eb-q-line"></div>`).join('')}
              </div>
            `;
}).join('')
: '<div style="text-align:center; padding:26px; color:#64748b; font-weight:800;">هنوز سوالی در برگه وجود ندارد؛ با دکمه افزودن یا تولید سوالات برگه را بسازید.</div>';
const gradeScaleHtml = st.showGradeScale ? `
        <div class="eb-grade-scale">
          <span>ارزیابی کیفی معلم:</span>
          <span>☐ خیلی خوب</span>
          <span>☐ خوب</span>
          <span>☐ قابل قبول</span>
          <span>☐ نیاز به تلاش بیشتر</span>
        </div>
      ` : '';
const footerHtml = `
        <div class="eb-footer-row">
          <span>${escapeHtml(st.footerNote || 'موفق باشید 🌟')}</span>
          ${st.showTeacherName && st.teacherName ? `<span>امضای آموزگار: ${escapeHtml(st.teacherName)}</span>` : ''}
          <span>امضای ولی دانش‌آموز</span>
        </div>
      `;
return `
        <style id="${forPrint ? 'ebPrintStyle' : 'ebLivePreviewStyle_' + mode}">${buildExamSheetCss(st)}</style>
        <div class="eb-sheet-root">
          ${cornersHtml}
          ${buildExamHeaderBlockHtml(st, teacher)}
          <div>${qsHtml}</div>
          ${gradeScaleHtml + footerHtml}
        </div>
      `;
}
function buildDetailedAnswerKeyHtml(st, teacher, standalone = false) {
const subj = SUBJECTS.find(s => s.id === st.subjectId) || SUBJECTS[0];
const chSummary = formatChaptersSummary(subj, st.chapterIdxs);
const letters = ['الف', 'ب', 'ج', 'د'];
const cardsHtml = st.questions.map((q, idx) => {
const typeLbl = getQuestionTypeBadgeLabel(q);
let ansBlock = '';
let stepGuide = '';
if (q.type === 'tf' || q.isTf) {
const isTrue = (typeof q.ans === 'number') ? (q.ans === 0) : (q.tfAns !== false);
ansBlock = `پاسخ دقیق: <strong>${isTrue ? '✅ صحیح (درست)' : '❌ غلط (نادرست)'}</strong>`;
stepGuide = q.detailedExp || q.exp || (isTrue ? 'عبارت مطرح‌شده مطابق متن کتاب درسی کاملاً درست است.' : 'این عبارت نادرست است؛ در تصحیح، دقت به کلیدواژه اصلی جمله مد نظر قرار گیرد.');
} else if ((q.type === 'mcq' || q.type === 'visual') && Array.isArray(q.options) && q.options.length) {
const cIdx = Math.max(0, Math.min(q.options.length - 1, Number(q.ans || 0)));
const letter = letters[cIdx] || toFaNum(cIdx + 1);
ansBlock = `پاسخ صحیح: گزینه <strong>«${letter}) ${renderRichHtml(q.options[cIdx])}»</strong>`;
stepGuide = q.detailedExp || q.exp || `از میان گزینه‌های مطرح‌شده، گزینه «${letter}» پاسخ درست است.`;
} else if (q.type === 'table' && q.tableData) {
const filledTable = `
            <table class="eb-tbl" style="margin-top:6px;">
              <thead><tr>${(q.tableData.headers || []).map(h => `<th>${renderRichHtml(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${(q.tableData.rows || []).map((row, ri) => `
                  <tr>
                    ${row.map((cell, ci) => {
if (cell !== null) return `<td>${renderRichHtml(cell)}</td>`;
const val = (q.tableData.answers && q.tableData.answers[`${ri}_${ci}`]) || '—';
return `<td style="background:#dcfce7; color:#14532d; font-weight:900;">✅ ${renderRichHtml(val)}</td>`;
}).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `;
ansBlock = `جدول تکمیل‌شده (خانه‌های سبز پاسخ‌های دانش‌آموز هستند):${filledTable}`;
stepGuide = q.detailedExp || q.exp || 'تکمیل درست تمام خانه‌های خالی جدول ملاک نمره کامل است.';
} else if (q.type === 'match' && Array.isArray(q.pairs)) {
ansBlock = `تطبیق کامل و دقیق موارد:<div style="margin-top:4px; line-height:1.9;">${q.pairs.map((p, pi) => `<div>${toFaNum(pi + 1)}) <strong>${renderRichHtml(p.left)}</strong> &nbsp;⟵&nbsp; <strong style="color:#15803d;">${renderRichHtml(p.right)}</strong></div>`).join('')}</div>`;
stepGuide = q.detailedExp || q.exp || 'وصل کردن صحیح هر مورد ستون راست به همتای دقیق آن در ستون چپ.';
} else {
const accList = Array.isArray(q.accepted) ? q.accepted.filter(Boolean) : [];
const primaryAns = accList[0] || (q.exp ? stripHtmlPlain(q.exp) : 'پاسخ تشریحی مطابق کتاب درسی');
const alts = accList.slice(1, 4);
ansBlock = `پاسخ کلیدی و دقیق: <strong>${renderRichHtml(primaryAns)}</strong>${alts.length ? `<div style="font-size:0.86em; color:#166534; margin-top:3px;">پاسخ‌های معادل قابل قبول: ${alts.map(a => renderRichHtml(a)).join(' ، ')}</div>` : ''}`;
stepGuide = q.detailedExp || q.exp || 'در تصحیح پاسخ تشریحی، بیان درست مفهوم اصلی به زبان خود دانش‌آموز نیز قابل قبول است.';
}
const extraNote = (q.detailedExp && q.exp && q.detailedExp !== q.exp)
? `<strong>خلاصه:</strong> ${renderRichHtml(q.exp)}\n<strong>توضیح گام‌به‌گام:</strong> ${renderRichHtml(q.detailedExp)}`
: renderRichHtml(stepGuide);
return `
          <div class="eb-key-card">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <div><span class="eb-q-num">${toFaNum(idx + 1)}</span> <strong>${renderRichHtml(q.stem)}</strong></div>
              <span style="font-size:0.76em; font-weight:900; padding:2px 8px; border-radius:99px; background:#f1f5f9; color:#334155;">${typeLbl}</span>
            </div>
            <div class="eb-key-ans-box">${ansBlock}</div>
            <div class="eb-key-exp-box">💡 <strong>راهنمای تصحیح و راه‌حل دقیق:</strong> ${extraNote}</div>
          </div>
        `;
}).join('');
return `
        ${standalone ? `<style id="ebPrintKeyStyle">${buildExamSheetCss(st)}</style>` : ''}
        <div class="eb-sheet-root" style="${standalone ? '' : 'page-break-before: always; break-before: page; margin-top: 16px;'}">
          <div class="eb-bismillah">🔑 کلید پاسخ‌نامه و راهنمای تفصیلی تصحیح معلم</div>
          <div class="eb-hdr-boxed">
            <div class="eb-hdr-boxed-top">
              <div>
                <div class="eb-exam-title">${escapeHtml(st.examTitle || subj.name)}</div>
                <div style="font-size:0.84em; color:#475569;">کتاب ${escapeHtml(subj.name)} • ${escapeHtml(chSummary)}</div>
              </div>
              <div style="text-align:left; font-size:0.83em; font-weight:800;">
                ${st.teacherName ? `<div>آموزگار: ${escapeHtml(st.teacherName)}</div>` : ''}
                ${st.examDate ? `<div>تاریخ: ${escapeHtml(st.examDate)}</div>` : ''}
              </div>
            </div>
          </div>
          ${cardsHtml}
        </div>
      `;
}
let ebMiniPinnedMobile = false;
function ebToggleMiniPin() {
ebMiniPinnedMobile = !ebMiniPinnedMobile;
const col = document.getElementById('ebMiniPreviewCol');
const btn = document.getElementById('ebMiniPinBtn');
if (col) col.classList.toggle('is-pinned', ebMiniPinnedMobile);
if (btn) btn.textContent = ebMiniPinnedMobile ? '📌 آزاد کردن پیش‌نمایش' : '📌 سنجاق به بالای صفحه';
ebFitPreviewScales();
}
function ebFitPreviewScales() {
const A4_W = 720;
const isMobile = window.innerWidth <= 760;
const hdrVp = document.getElementById('ebHeaderViewport');
const hdrPaper = document.getElementById('ebHeaderLivePreview');
if (hdrVp && hdrPaper) {
const avail = hdrVp.clientWidth;
if (avail > 40) {
const sc = Math.min(1, avail / A4_W);
hdrPaper.style.width = A4_W + 'px';
hdrPaper.style.transform = `scale(${sc.toFixed(4)})`;
const rawH = Math.max(hdrPaper.scrollHeight, hdrPaper.offsetHeight, 140);
hdrVp.style.height = Math.ceil(rawH * sc) + 'px';
}
}
const miniVp = document.getElementById('ebMiniViewport');
const miniPaper = document.getElementById('ebMiniPage1Paper');
if (miniVp && miniPaper) {
const avail = miniVp.clientWidth;
if (avail > 40) {
const sc = Math.min(1, avail / A4_W);
miniPaper.style.width = A4_W + 'px';
miniPaper.style.transform = `scale(${sc.toFixed(4)})`;
const rawH = Math.max(miniPaper.scrollHeight, miniPaper.offsetHeight, 360);
const naturalH = Math.ceil(rawH * sc);
const maxH = isMobile ? (ebMiniPinnedMobile ? 195 : Math.min(430, Math.round(avail * 1.44))) : 490;
miniVp.style.height = Math.max(160, Math.min(naturalH, maxH)) + 'px';
}
}
}
function ebScheduleFit() {
requestAnimationFrame(() => {
ebFitPreviewScales();
setTimeout(ebFitPreviewScales, 80);
setTimeout(ebFitPreviewScales, 260);
});
}
if (!window.__ebResizeBound) {
window.__ebResizeBound = true;
window.addEventListener('resize', () => {
if (document.getElementById('ebHeaderViewport') || document.getElementById('ebMiniViewport')) {
ebFitPreviewScales();
}
});
}
function ebRefreshPreviewDom() {
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
const hdrBox = document.getElementById('ebHeaderLivePreview');
if (hdrBox) hdrBox.innerHTML = buildExamSheetInnerHtml(st, t, 'header_only');
const miniBox = document.getElementById('ebMiniPage1Paper');
if (miniBox) miniBox.innerHTML = buildExamSheetInnerHtml(st, t, 'mini_page1');
const fullBox = document.getElementById('ebLivePreviewPaper');
if (fullBox) fullBox.innerHTML = buildExamSheetInnerHtml(st, t, 'full_edit');
const cntBadge = document.getElementById('ebPreviewCountBadge');
if (cntBadge) cntBadge.textContent = `${toFaNum(st.questions.length)} سوال آماده چاپ`;
ebScheduleFit();
}
function ebExportPdf(exportTarget = 'auto') {
if (isGuestMode()) { openGuestLockedModal('خروجی و چاپ PDF آزمون‌ساز'); return; }
const t = getCurrentTeacher();
if (!t) return;
const st = ensureExamBuilderState(t);
if (!st.questions.length) {
SoundFX.error();
showToast('⚠️ هیچ سوالی در برگه وجود ندارد! ابتدا سوالات را تولید یا اضافه کنید.');
return;
}
SoundFX.unlock();
const win = window.open('', '_blank');
if (!win) { SoundFX.error(); showToast('لطفاً اجازه باز شدن پنجره چاپ (Popup) را در مرورگر بدهید.'); return; }
const mode = exportTarget === 'auto'
? (st.answerKeyMode === 'combined' ? 'combined' : 'exam_only')
: exportTarget;
let bodyInner = '';
let docTitle = st.examTitle || 'برگه آزمون';
if (mode === 'key_only') {
docTitle = `کلید پاسخ‌نامه - ${st.examTitle || 'آزمون'}`;
bodyInner = buildDetailedAnswerKeyHtml(st, t, true);
} else if (mode === 'combined') {
bodyInner = buildExamSheetInnerHtml(st, t, 'print') + buildDetailedAnswerKeyHtml(st, t, false);
} else {
bodyInner = buildExamSheetInnerHtml(st, t, 'print');
}
const printDoc = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(docTitle)} - پله پله</title>
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@500;700;900&family=Lalezar&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 portrait; margin: 10mm 11mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
    body { margin: 0; padding: 14px; background: #e2e8f0; font-family: 'Vazirmatn', Tahoma, sans-serif; color: #0f172a; }
    .print-bar { max-width: 210mm; margin: 0 auto 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px; background: #ffffff; padding: 10px 14px; border-radius: 14px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
    .p-btn { border: none; border-radius: 10px; padding: 9px 18px; background: #0f766e; color: #fff; font-family: inherit; font-weight: 900; font-size: 0.88rem; cursor: pointer; }
    .print-sheet-wrap { max-width: 210mm; margin: 0 auto; background: #ffffff; padding: 10mm; border-radius: 10px; box-shadow: 0 12px 32px rgba(15,23,42,0.16); }
    .math { direction: ltr; unicode-bidi: isolate; display: inline-block; font-weight: 900; }
    .frac { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 4px; line-height: 1.05; font-weight: 900; direction: ltr; unicode-bidi: isolate; text-align: center; }
    .frac .num { border-bottom: 1.8px solid #0f172a; padding: 0 5px 2px; font-size: 0.88em; min-width: 16px; }
    .frac .den { padding: 2px 5px 0; font-size: 0.88em; min-width: 16px; }
    .mixed-frac { display: inline-flex; align-items: center; vertical-align: middle; gap: 2px; margin: 0 3px; direction: ltr; unicode-bidi: isolate; font-weight: 900; }
    .mixed-frac .whole { font-size: 1.05em; }
    .poem-box { display: block; margin: 6px auto; padding: 7px 11px; border-radius: 9px; background: #f8fafc; border: 1px solid #cbd5e1; text-align: center; font-weight: 800; }
    @media print {
      body { background: #ffffff !important; padding: 0 !important; }
      .print-bar { display: none !important; }
      .print-sheet-wrap { max-width: 100% !important; padding: 0 !important; box-shadow: none !important; border-radius: 0 !important; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span style="font-size:0.84rem; font-weight:800;">🖨️ ${escapeHtml(docTitle)} • برگه A4 آماده چاپ و ذخیره PDF (تیک Background graphics روشن باشد)</span>
    <button class="p-btn" onclick="window.print()">🖨️ چاپ / ذخیره PDF</button>
  </div>
  <div class="print-sheet-wrap">
    ${bodyInner}
  </div>
</body>
</html>`;
win.document.open();
win.document.write(printDoc);
win.document.close();
setTimeout(() => { try { win.focus(); win.print(); } catch (e) {} }, 550);
}
function renderTeacherExamBuilder(teacher) {
const st = ensureExamBuilderState(teacher);
const subj = SUBJECTS.find(s => s.id === st.subjectId) || SUBJECTS[0];
const chSet = new Set(st.chapterIdxs);
const wizardSteps = [
{ n: 1, title: 'کتاب و درس' },
{ n: 2, title: 'تعداد و نوع' },
{ n: 3, title: 'سربرگ برگه' },
{ n: 4, title: 'ظاهر و فونت' },
{ n: 5, title: 'ویرایش و PDF' }
];
const stepperHtml = `
        <div class="eb-wizard-steps">
          ${wizardSteps.map(ws => {
const cls = st.step === ws.n ? 'active' : (st.step > ws.n ? 'done' : '');
return `
              <button type="button" class="eb-step-pill ${cls}" onclick="ebSetStep(${ws.n})">
                <span class="eb-step-num">${st.step > ws.n ? '✓' : toFaNum(ws.n)}</span>
                <span>${ws.title}</span>
              </button>
            `;
}).join('')}
        </div>
      `;
let stepBody = '';
if (st.step === 1) {
stepBody = `
          <div style="margin-bottom:12px;">
            <div class="card-title" style="margin-bottom:4px;">${uiIcon('books', 'md')} مرحله ۱: انتخاب کتاب درسی، درس‌ها و سطح سختی</div>
            <div class="section-sub">ابتدا کتاب و فصل‌هایی که می‌خواهید از آن‌ها امتحان بگیرید را انتخاب کنید.</div>
          </div>

          <div class="grid-2" style="margin-bottom:12px;">
            <div>
              <label class="form-label" for="ebSubjectSel">📚 انتخاب کتاب درسی:</label>
              <select id="ebSubjectSel" class="input-field book-select-highlight" onchange="ebChangeSubject(this.value)">
                ${SUBJECTS.map(s => `<option value="${s.id}" ${s.id === st.subjectId ? 'selected' : ''}>${s.icon} ${s.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label" for="ebDiffSel">⚡ سطح سختی سوالات:</label>
              <select id="ebDiffSel" class="input-field" onchange="ebUpdateField('diff', this.value, false)">
                <option value="all" ${st.diff === 'all' ? 'selected' : ''}>🌟 همه سطوح (متعادل)</option>
                <option value="easy" ${st.diff === 'easy' ? 'selected' : ''}>🌱 آسان</option>
                <option value="medium" ${st.diff === 'medium' ? 'selected' : ''}>⚡ متوسط</option>
                <option value="hard" ${st.diff === 'hard' ? 'selected' : ''}>🔥 چالشی و تیزهوشان</option>
              </select>
            </div>
          </div>

          <div class="ch-picker-box">
            <div class="ch-picker-head">
              <span class="form-label" style="margin-bottom:0;">📖 انتخاب فصل‌ها / درس‌های آزمون (چندانتخابی):</span>
              <div style="display:flex; gap:5px;">
                <button type="button" class="mini-btn" onclick="ebToggleAllChapters(true)">انتخاب همه</button>
                <button type="button" class="mini-btn" style="background:var(--bg-surface-2); color:var(--text-muted);" onclick="ebToggleAllChapters(false)">هیچ‌کدام</button>
              </div>
            </div>
            <div class="ch-picker-grid" style="max-height:240px;">
              ${subj.chapters.map((ch, idx) => {
const isFree = ch.includes('درس آزاد');
const checked = !isFree && chSet.has(idx);
return `
                  <label class="ch-check-item ${checked ? 'checked' : ''}" style="${isFree ? 'opacity:0.5;' : ''}">
                    <input type="checkbox" value="${idx}" ${checked ? 'checked' : ''} ${isFree ? 'disabled' : ''} onchange="this.closest('.ch-check-item').classList.toggle('checked', this.checked); ebToggleChapter(${idx}, this.checked);" />
                    <span>${escapeHtml(ch)}</span>
                  </label>
                `;
}).join('')}
            </div>
          </div>

          <div class="eb-wizard-footer">
            <span class="section-sub">کتاب انتخابی: <strong>${subj.icon} ${subj.name}</strong></span>
            <button type="button" class="btn-primary btn-teacher" style="width:auto; padding:11px 22px;" onclick="ebSetStep(2)">مرحله بعدی: تعداد و نوع سوالات ←</button>
          </div>
        `;
} else if (st.step === 2) {
const customSum = sumTypeCounts(st.typeCounts);
stepBody = `
          <div style="margin-bottom:12px;">
            <div class="card-title" style="margin-bottom:4px;">${uiIcon('clipboard', 'md')} مرحله ۲: تعداد سوالات و انتخاب اختیاری نوع سوالات</div>
            <div class="section-sub">یا تعداد کل سوالات را بالا انتخاب کنید، یا بخش اختیاری پایین را باز کنید تا دقیقاً مشخص کنید چند سوال تستی، تشریحی، صحیح‌غلط، جدولی و... باشد.</div>
          </div>

          <div class="qtype-mix-box ${st.useCustomTypes ? 'eb-disabled-block' : ''}" style="margin-bottom:10px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
              <label class="form-label" style="margin-bottom:0;" for="ebTotalNumInp">🔢 تعداد کل سوالات آزمون (حالت خودکار):</label>
              ${st.useCustomTypes
? `<span class="badge-tag grade-a">🔒 غیرفعال — تعداد از انتخاب دستی پایین محاسبه می‌شود</span>`
: `<span id="ebTotalCountBadge" class="badge-tag badge-open">${toFaNum(st.totalCount)} سوال</span>`}
            </div>
            <div class="q-slider-row">
              <input type="range" id="ebTotalSlider" min="1" max="50" value="${st.totalCount}" ${st.useCustomTypes ? 'disabled' : ''} oninput="ebSetTotalCount(this.value)" />
              <input type="number" id="ebTotalNumInp" min="1" max="50" class="input-field" style="width:76px; text-align:center; direction:ltr; padding:7px;" value="${st.totalCount}" ${st.useCustomTypes ? 'disabled' : ''} oninput="ebSetTotalCount(this.value)" />
            </div>
            <div class="quick-amt-chips">
              ${[6, 10, 12, 15, 20, 25].map(n => `<button type="button" class="quick-amt-chip" ${st.useCustomTypes ? 'disabled' : ''} onclick="SoundFX.click(); ebSetTotalCount(${n})">${toFaNum(n)} سوال</button>`).join('')}
            </div>
          </div>

          <div class="eb-opt-dropdown ${st.useCustomTypes ? 'open' : ''}">
            <div class="eb-opt-dd-head" onclick="ebToggleCustomTypes(${!st.useCustomTypes})">
              <div style="display:flex; align-items:center; gap:9px;">
                <input type="checkbox" style="width:19px; height:19px; accent-color:var(--teacher-accent); pointer-events:none;" ${st.useCustomTypes ? 'checked' : ''} />
                <div>
                  <strong style="font-size:0.9rem; display:block;">🎛️ انتخاب دستی تعداد هر نوع سوال (اختیاری)</strong>
                  <span class="section-sub" style="font-size:0.74rem;">تستی، تشریحی، صحیح‌غلط، جای خالی، جدولی، وصل‌کردنی، شکلی — با فعال‌سازی، بخش تعداد کل بالا غیرفعال می‌شود</span>
                </div>
              </div>
              <span class="badge-tag ${st.useCustomTypes ? 'badge-open' : 'badge-lock'}">${st.useCustomTypes ? `فعال (${toFaNum(customSum)} سوال) ▴` : 'باز کردن ▾'}</span>
            </div>

            ${st.useCustomTypes ? `
              <div class="eb-opt-dd-body">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                  <span id="ebTypeTotalBadge" class="badge-tag badge-open">جمع انتخابی: ${toFaNum(customSum)} سوال</span>
                  <div style="display:flex; gap:5px; flex-wrap:wrap;">
                    <button type="button" class="mini-btn" onclick="ebApplyPreset('quiz')">⚡ کوئیز ۶ سوال</button>
                    <button type="button" class="mini-btn" onclick="ebApplyPreset('standard')">📄 استاندارد ۱۰ سوال</button>
                    <button type="button" class="mini-btn green" onclick="ebApplyPreset('full')">🌟 جامع ۱۵ سوال همه‌نوع</button>
                  </div>
                </div>
                ${renderTypeCountsGridHtml('eb', st.typeCounts, 'ebSyncTypesFromDom()')}
              </div>
            ` : ''}
          </div>

          <div class="eb-wizard-footer">
            <button type="button" class="btn-outline" onclick="ebSetStep(1)">→ مرحله قبلی</button>
            <button type="button" class="btn-primary btn-teacher" style="width:auto; padding:11px 22px;" onclick="ebSetStep(3)">مرحله بعدی: تنظیم سربرگ برگه ←</button>
          </div>
        `;
} else if (st.step === 3) {
stepBody = `
          <div style="margin-bottom:10px;">
            <div class="card-title" style="margin-bottom:4px;">${uiIcon('edit', 'md')} مرحله ۳: طراحی و ویرایش بالای برگه آزمون (سربرگ)</div>
            <div class="section-sub">بالای برگه آزمون را زنده ببینید و هر موردی را که می‌خواهید تیک بزنید یا متن آن را ویرایش کنید.</div>
          </div>

          <div class="eb-header-preview-shell">
            <div class="eb-preview-bar-label">📄 پیش‌نمایش دقیق بالای برگه امتحان (مقیاس واقعی A4)</div>
            <div id="ebHeaderViewport" class="eb-scaled-viewport eb-header-viewport">
              <div id="ebHeaderLivePreview" class="eb-scaled-paper">
                ${buildExamSheetInnerHtml(st, teacher, 'header_only')}
              </div>
            </div>
          </div>

          <div class="grid-2" style="gap:8px; margin-bottom:12px;">
            <div class="eb-meta-row">
              <input type="checkbox" ${st.showBasmala ? 'checked' : ''} onchange="ebUpdateField('showBasmala', this.checked)" title="نمایش سرآغاز" />
              <input type="text" class="input-field" value="${escapeHtml(st.basmalaText)}" placeholder="باسمه تعالی / به نام خدا" oninput="ebUpdateField('basmalaText', this.value)" />
            </div>
            <div class="eb-meta-row">
              <span style="font-size:0.78rem; font-weight:900; white-space:nowrap;">عنوان:</span>
              <input type="text" class="input-field" value="${escapeHtml(st.examTitle)}" placeholder="عنوان آزمون" oninput="ebUpdateField('examTitle', this.value)" />
            </div>
            <div class="eb-meta-row">
              <input type="checkbox" ${st.showTeacherName ? 'checked' : ''} onchange="ebUpdateField('showTeacherName', this.checked)" title="نمایش نام معلم" />
              <input type="text" class="input-field" value="${escapeHtml(st.teacherName)}" placeholder="نام معلم (اختیاری)" oninput="ebUpdateField('teacherName', this.value)" />
            </div>
            <div class="eb-meta-row">
              <input type="checkbox" ${st.showSchoolName ? 'checked' : ''} onchange="ebUpdateField('showSchoolName', this.checked)" title="نمایش نام مدرسه" />
              <input type="text" class="input-field" value="${escapeHtml(st.schoolName)}" placeholder="نام مدرسه (اختیاری)" oninput="ebUpdateField('schoolName', this.value)" />
            </div>
            <div class="eb-meta-row">
              <input type="checkbox" ${st.showDate ? 'checked' : ''} onchange="ebUpdateField('showDate', this.checked)" title="نمایش تاریخ" />
              <input type="text" class="input-field" value="${escapeHtml(st.examDate)}" placeholder="تاریخ امتحان" oninput="ebUpdateField('examDate', this.value)" />
            </div>
            <div class="eb-meta-row">
              <input type="checkbox" ${st.showAcademicYear ? 'checked' : ''} onchange="ebUpdateField('showAcademicYear', this.checked)" title="نمایش سال تحصیلی" />
              <input type="text" class="input-field" value="${escapeHtml(st.academicYear)}" placeholder="سال تحصیلی (مثلاً ۱۴۰۵ - ۱۴۰۶)" oninput="ebUpdateField('academicYear', this.value)" />
            </div>
            <div class="eb-meta-row">
              <input type="checkbox" ${st.showDuration ? 'checked' : ''} onchange="ebUpdateField('showDuration', this.checked)" title="نمایش فرصت امتحان" />
              <input type="text" class="input-field" value="${escapeHtml(st.durationText)}" placeholder="فرصت امتحان (مثلاً ۴۵ دقیقه)" oninput="ebUpdateField('durationText', this.value)" />
            </div>
            <div class="eb-meta-row">
              <input type="checkbox" ${st.showClassInfo ? 'checked' : ''} onchange="ebUpdateField('showClassInfo', this.checked)" title="نمایش پایه و کلاس" />
              <input type="text" class="input-field" value="${escapeHtml(st.classInfo)}" placeholder="پایه و کلاس" oninput="ebUpdateField('classInfo', this.value)" />
            </div>
          </div>

          <div class="grid-2" style="gap:8px; margin-bottom:10px;">
            <div class="eb-meta-row">
              <span style="font-size:0.78rem; font-weight:900; white-space:nowrap;">پیام پایانی:</span>
              <input type="text" class="input-field" value="${escapeHtml(st.footerNote)}" placeholder="موفق باشید 🌟" oninput="ebUpdateField('footerNote', this.value)" />
            </div>
            <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; padding:4px 6px; font-size:0.81rem; font-weight:800;">
              <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                <input type="checkbox" style="width:17px; height:17px; accent-color:var(--teacher-accent);" ${st.showStudentBox ? 'checked' : ''} onchange="ebUpdateField('showStudentBox', this.checked)" />
                <span>کادر نام دانش‌آموز</span>
              </label>
              <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                <input type="checkbox" style="width:17px; height:17px; accent-color:var(--teacher-accent);" ${st.showGradeScale ? 'checked' : ''} onchange="ebUpdateField('showGradeScale', this.checked)" />
                <span>جدول ارزیابی پایین برگه</span>
              </label>
            </div>
          </div>

          <div class="eb-wizard-footer">
            <button type="button" class="btn-outline" onclick="ebSetStep(2)">→ مرحله قبلی</button>
            <button type="button" class="btn-primary btn-teacher" style="width:auto; padding:11px 22px;" onclick="ebSetStep(4)">مرحله بعدی: ظاهر، رنگ و فونت ←</button>
          </div>
        `;
} else if (st.step === 4) {
stepBody = `
          <div style="margin-bottom:10px;">
            <div class="card-title" style="margin-bottom:4px;">${uiIcon('magic', 'md')} مرحله ۴: ظاهر برگه امتحان (فونت، کادر و رنگ‌بندی زنده بدون اسکرول)</div>
            <div class="section-sub">صفحه اول برگه در حالت کوچک‌شده کنار ابزارها نمایش داده شده تا در لحظه بهترین طرح را انتخاب کنید.</div>
          </div>

          <div class="eb-style-split">
            <div class="eb-style-controls-col">
              <div>
                <div class="form-label" style="margin-bottom:2px;">🎨 رنگ‌آمیزی دور برگه و سربرگ:</div>
                <div class="eb-color-swatches">
                  ${EB_COLOR_THEMES.map(c => `
                    <button type="button" class="eb-swatch ${st.colorId === c.id ? 'active' : ''}" style="background:${c.primary};" title="${c.name}" onclick="ebUpdateField('colorId', '${c.id}', true)"></button>
                  `).join('')}
                </div>
              </div>

              <div>
                <div class="form-label" style="margin-bottom:2px;">🖼️ مدل کادر و حاشیه برگه:</div>
                <div class="eb-style-chips">
                  ${EB_BORDER_STYLES.map(b => `
                    <button type="button" class="eb-style-chip ${st.borderStyle === b.id ? 'active' : ''}" onclick="ebUpdateField('borderStyle', '${b.id}', true)">${b.label}</button>
                  `).join('')}
                </div>
              </div>

              <div>
                <div class="form-label" style="margin-bottom:2px;">🔤 سبک فونت برگه:</div>
                <div class="eb-style-chips">
                  ${EB_FONT_STYLES.map(f => `
                    <button type="button" class="eb-style-chip ${st.fontStyle === f.id ? 'active' : ''}" onclick="ebUpdateField('fontStyle', '${f.id}', true)">${f.label}</button>
                  `).join('')}
                </div>
              </div>

              <div>
                <div class="form-label" style="margin-bottom:2px;">🏷️ چیدمان سربرگ:</div>
                <div class="eb-style-chips">
                  ${EB_HEADER_STYLES.map(h => `
                    <button type="button" class="eb-style-chip ${st.headerStyle === h.id ? 'active' : ''}" onclick="ebUpdateField('headerStyle', '${h.id}', true)">${h.label}</button>
                  `).join('')}
                </div>
              </div>

              <div>
                <div class="form-label" style="margin-bottom:2px;">🔎 اندازه فونت و فاصله خطوط:</div>
                <div class="eb-style-chips">
                  <button type="button" class="eb-style-chip ${st.fontSize === 'sm' ? 'active' : ''}" onclick="ebUpdateField('fontSize', 'sm', true)">فشرده</button>
                  <button type="button" class="eb-style-chip ${st.fontSize === 'md' ? 'active' : ''}" onclick="ebUpdateField('fontSize', 'md', true)">استاندارد</button>
                  <button type="button" class="eb-style-chip ${st.fontSize === 'lg' ? 'active' : ''}" onclick="ebUpdateField('fontSize', 'lg', true)">درشت و راحت</button>
                </div>
              </div>
            </div>

            <div id="ebMiniPreviewCol" class="eb-mini-preview-col ${ebMiniPinnedMobile ? 'is-pinned' : ''}">
              <div class="eb-mini-preview-head">
                <span class="eb-preview-bar-label" style="margin-bottom:0;">📄 پیش‌نمایش کوچک‌شده برگه A4</span>
                <button type="button" id="ebMiniPinBtn" class="eb-pin-btn" onclick="ebToggleMiniPin()">${ebMiniPinnedMobile ? '📌 آزاد کردن پیش‌نمایش' : '📌 سنجاق به بالای صفحه'}</button>
              </div>
              <div id="ebMiniViewport" class="eb-mini-viewport">
                <div id="ebMiniPage1Paper" class="eb-mini-scaler">
                  ${buildExamSheetInnerHtml(st, teacher, 'mini_page1')}
                </div>
              </div>
            </div>
          </div>

          <div class="eb-wizard-footer">
            <button type="button" class="btn-outline" onclick="ebSetStep(3)">→ مرحله قبلی</button>
            <button type="button" class="btn-primary btn-teacher" style="width:auto; padding:11px 22px;" onclick="ebSetStep(5)">مرحله آخر: ویرایش سوالات و خروجی PDF ←</button>
          </div>
        `;
} else {
stepBody = `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <div>
              <div class="card-title" style="margin-bottom:2px;">${uiIcon('printer', 'md')} مرحله ۵ (نهایی): پیش‌نمایش، ویرایش سوالات و خروجی PDF</div>
              <div class="section-sub">می‌توانید هر سوال را ویرایش (✏️)، تعویض (🔄)، جابه‌جا (⬆️⬇️) یا حذف (🗑️) کنید و سوال جدید اضافه نمایید.</div>
            </div>
            <span id="ebPreviewCountBadge" class="badge-tag badge-open">${toFaNum(st.questions.length)} سوال آماده چاپ</span>
          </div>

          <div class="qtype-mix-box" style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; flex:1;">
              <select id="ebAddBankTypeSel" class="input-field" style="width:auto; min-width:150px; padding:7px 10px; font-size:0.82rem;" onchange="ebUpdateField('addBankType', this.value, false)">
                ${QUESTION_TYPE_CATALOG.map(c => `<option value="${c.id}" ${st.addBankType === c.id ? 'selected' : ''}>${c.icon} ${c.label}</option>`).join('')}
              </select>
              <button type="button" class="mini-btn green" style="padding:8px 12px;" onclick="ebAddOneFromBank()">${uiIcon('plus', 'xs')} افزودن سوال از بانک</button>
              <button type="button" class="mini-btn" style="padding:8px 12px;" onclick="openEbEditQuestionModal(-1)">${uiIcon('edit', 'xs')} نوشتن سوال دستی معلم</button>
            </div>
            <button type="button" class="btn-outline" style="padding:7px 12px; font-size:0.78rem;" onclick="ebRegenerateQuestions()">${uiIcon('refresh', 'xs')} تولید مجدد کل سوالات</button>
          </div>

          <div class="eb-preview-stage" style="margin-bottom:14px;">
            <div id="ebLivePreviewPaper" class="eb-paper">
              ${buildExamSheetInnerHtml(st, teacher, 'full_edit')}
            </div>
          </div>

          <div class="qtype-mix-box" style="margin-bottom:0;">
            <div class="form-label" style="margin-bottom:4px;">🔑 نحوه خروجی کلید پاسخ‌نامه تفصیلی و دقیق:</div>
            <div class="eb-key-mode-grid">
              <label class="room-mode-opt ${st.answerKeyMode === 'combined' ? 'selected' : ''}">
                <input type="radio" name="ebKeyMode" value="combined" ${st.answerKeyMode === 'combined' ? 'checked' : ''} onchange="ebUpdateField('answerKeyMode', 'combined', true)" />
                <div>
                  <strong style="font-size:0.82rem; display:block;">📄 داخل خود فایل PDF</strong>
                  <span class="section-sub" style="font-size:0.71rem;">کلید دقیق در صفحه آخر فایل برگه آزمون چاپ شود</span>
                </div>
              </label>
              <label class="room-mode-opt ${st.answerKeyMode === 'separate' ? 'selected' : ''}">
                <input type="radio" name="ebKeyMode" value="separate" ${st.answerKeyMode === 'separate' ? 'checked' : ''} onchange="ebUpdateField('answerKeyMode', 'separate', true)" />
                <div>
                  <strong style="font-size:0.82rem; display:block;">📁 جداجدا دانلود شوند</strong>
                  <span class="section-sub" style="font-size:0.71rem;">یک فایل PDF فقط سوالات + یک فایل PDF مجزا برای کلید</span>
                </div>
              </label>
              <label class="room-mode-opt ${st.answerKeyMode === 'none' ? 'selected' : ''}">
                <input type="radio" name="ebKeyMode" value="none" ${st.answerKeyMode === 'none' ? 'checked' : ''} onchange="ebUpdateField('answerKeyMode', 'none', true)" />
                <div>
                  <strong style="font-size:0.82rem; display:block;">📝 فقط برگه امتحان</strong>
                  <span class="section-sub" style="font-size:0.71rem;">خروجی PDF فقط سوالات بدون کلید پاسخ‌نامه</span>
                </div>
              </label>
            </div>

            <div style="display:flex; gap:9px; flex-wrap:wrap; margin-top:10px;">
              ${st.answerKeyMode === 'separate' ? `
                <button type="button" class="btn-primary btn-teacher" style="flex:1; min-width:185px;" onclick="ebExportPdf('exam_only')">${uiIcon('printer', 'sm')} خروجی PDF برگه امتحان</button>
                <button type="button" class="btn-primary" style="flex:1; min-width:185px;" onclick="ebExportPdf('key_only')">${uiIcon('key', 'sm')} خروجی PDF کلید پاسخ‌نامه (جدا)</button>
              ` : (st.answerKeyMode === 'combined' ? `
                <button type="button" class="btn-primary btn-teacher" style="flex:1;" onclick="ebExportPdf('combined')">${uiIcon('printer', 'sm')} خروجی PDF برگه امتحان + کلید پاسخ‌نامه (در یک فایل)</button>
              ` : `
                <button type="button" class="btn-primary btn-teacher" style="flex:1;" onclick="ebExportPdf('exam_only')">${uiIcon('printer', 'sm')} خروجی PDF برگه امتحان</button>
              `)}
            </div>
          </div>

          <div class="eb-wizard-footer">
            <button type="button" class="btn-outline" onclick="ebSetStep(4)">→ بازگشت به ظاهر و فونت</button>
            <button type="button" class="btn-outline" onclick="ebSetStep(1)">🔁 شروع آزمون جدید</button>
          </div>
        `;
}
if (st.step === 3 || st.step === 4) ebScheduleFit();
return `
        <div class="card" data-tour="t-exam-builder">
          ${stepperHtml}
          ${stepBody}
        </div>
      `;
}
