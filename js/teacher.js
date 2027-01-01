/* === PELEPELE ACADEMY MODULAR BUNDLE: teacher.js (Lazy-Load Architecture) === */
function printClassSubjectPdf(subjectId, month) {
if (isGuestMode()) { openGuestLockedModal('چاپ PDF کارنامه کل کلاس'); return; }
SoundFX.click();
const teacher = getCurrentTeacher();
const myStudents = DB.students.filter(s => s.classId === teacher.id);
const subj = subjectId === 'all' ? { name: 'همه دروس' } : (SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0]);
const periodLabel = month === 'all' ? 'از ابتدای سال تا الان' : `ماه ${month}`;
let sumAvg = 0, counted = 0;
const rowItems = myStudents.map((st, idx) => {
const reps = filterReportsByPeriodAndSubject(st.reports, subjectId, month);
const avg = reps.length ? Math.round(reps.reduce((a, b) => a + b.percent, 0) / reps.length) : null;
if (avg !== null) { sumAvg += avg; counted++; }
return `<tr>
          <td>${toFaNum(idx + 1)}</td>
          <td><strong>${escapeHtml(st.name)}</strong></td>
          <td>${toFaNum(reps.length)} آزمون</td>
          <td>${avg !== null ? toFaNum(avg) + '٪' : '—'}</td>
          <td>${avg !== null ? pdfGradePill(avg) : 'ثبت نشده'}</td>
        </tr>`;
});
const classAvg = counted ? Math.round(sumAvg / counted) : 0;
const headerHtml = `
        <div class="bismillah">باسمه تعالی</div>
        <div class="pdf-header">
          <div>
            <h1>کارنامه کلاسی درس ${escapeHtml(subj.name)}</h1>
            <p>${escapeHtml(teacher.school)} • پایه ${escapeHtml(teacher.grade)} (کلاس ${escapeHtml(teacher.className)})</p>
          </div>
          <div style="text-align:left;">
            <p>آموزگار: ${escapeHtml(teacher.name)}</p>
            <p>بازه زمانی: ${escapeHtml(periodLabel)}</p>
          </div>
        </div>
        <div class="meta-grid">
          <div class="meta-box"><span>تعداد دانش‌آموزان</span><strong>${toFaNum(myStudents.length)} نفر</strong></div>
          <div class="meta-box"><span>میانگین کل کلاس</span><strong>${counted ? toFaNum(classAvg) + '٪' : '—'}</strong></div>
          <div class="meta-box"><span>تاریخ صدور</span><strong>${getCurrentJalaliDateStr()}</strong></div>
        </div>
      `;
const signHtml = `
        <div class="sign-row">
          <span>امضای آموزگار: ${escapeHtml(teacher.name)}</span>
          <span>مهر و امضای مدیریت ${escapeHtml(teacher.school)}</span>
        </div>
      `;
const pagesHtml = `
        <div class="a4-flow-sheet">
          ${headerHtml}
          <table>
            <thead><tr><th>ردیف</th><th>نام و نام خانوادگی</th><th>تعداد آزمون</th><th>میانگین درصد</th><th>ارزیابی توصیفی</th></tr></thead>
            <tbody>${rowItems.join('')}</tbody>
          </table>
          ${signHtml}
          <div class="a4-page-footer">
            <span>پلتفرم آموزشی پله پله • ${escapeHtml(teacher.school)}</span>
            <span>کارنامه کلاسی ${escapeHtml(subj.name)} — کلاس ${escapeHtml(teacher.className)}</span>
          </div>
        </div>
      `;
openPrintablePdfWindow(`کارنامه کلاسی ${subj.name} - ${periodLabel}`, pagesHtml, true);
}
function printChartPdf(mode) {
if (isGuestMode()) { openGuestLockedModal('چاپ PDF نمودار پیشرفت'); return; }
SoundFX.click();
const teacher = getCurrentTeacher();
const myStudents = DB.students.filter(s => s.classId === teacher.id);
const subj = teacherChartSubject === 'all' ? { name: 'همه دروس' } : (SUBJECTS.find(s => s.id === teacherChartSubject) || SUBJECTS[0]);
const periodLabel = teacherReportMonth === 'all' ? 'از ابتدای سال تا الان' : `ماه ${teacherReportMonth}`;
let title = '', points = [], extraInfo = '';
if (mode === 'class') {
title = `نمودار پیشرفت تحصیلی کل کلاس ${teacher.className} — ${subj.name}`;
points = buildClassProgressPoints(myStudents, teacherChartSubject, teacherReportMonth);
extraInfo = `تعداد دانش‌آموزان: ${toFaNum(myStudents.length)} نفر`;
} else {
const st = myStudents.find(s => s.id === teacherChartStudentId) || myStudents[0];
if (!st) return;
title = `نمودار پیشرفت تحصیلی ${st.name} — ${subj.name}`;
points = buildStudentProgressPoints(st, teacherChartSubject, teacherReportMonth);
extraInfo = `دانش‌آموز: ${st.name} (کد ${st.code})`;
}
const svgHtml = buildProgressChartSvg(points, title);
const body = `
        <div class="bismillah">باسمه تعالی</div>
        <div class="pdf-header">
          <div>
            <h1>${escapeHtml(title)}</h1>
            <p>${escapeHtml(teacher.school)} • پایه ${escapeHtml(teacher.grade)} • ${escapeHtml(extraInfo)}</p>
          </div>
          <div style="text-align:left;">
            <p>آموزگار: ${escapeHtml(teacher.name)}</p>
            <p>بازه: ${escapeHtml(periodLabel)}</p>
          </div>
        </div>
        <div style="margin: 18px 0;">${svgHtml}</div>
        <div class="sign-row">
          <span>تاریخ گزارش: ${getCurrentJalaliDateStr()}</span>
          <span>امضای آموزگار: ${escapeHtml(teacher.name)}</span>
        </div>
      `;
openPrintablePdfWindow(title, body, false);
}
function buildClassProgressPoints(students, subjectId, month) {
if (month === 'all') {
const pts = [];
JALALI_MONTHS.forEach(m => {
const vals = [];
students.forEach(st => {
filterReportsByPeriodAndSubject(st.reports, subjectId, m).forEach(r => vals.push(r.percent));
});
if (vals.length) {
pts.push({ label: m, val: Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) });
}
});
if (pts.length) return pts;
}
const allReps = [];
students.forEach(st => {
const list = filterReportsByPeriodAndSubject(st.reports, subjectId, month).slice().reverse();
list.forEach((r, idx) => {
if (!allReps[idx]) allReps[idx] = [];
allReps[idx].push(r.percent);
});
});
return allReps.map((arr, idx) => ({
label: `آزمون ${toFaNum(idx + 1)}`,
val: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)
}));
}
function openRoomSubmissionsModal(roomId) {
SoundFX.click();
const teacher = getCurrentTeacher();
const room = (teacher.examRooms || []).find(r => r.id === roomId);
if (!room) return;
const myStudents = DB.students.filter(s => s.classId === teacher.id);
const subs = room.submissions || {};
const takenCount = Object.keys(subs).length;
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
          <div>
            <h3 style="font-size:1rem; font-weight:900;">📊 نتایج اتاق «${escapeHtml(room.title)}»</h3>
            <span class="section-sub">کد ${escapeHtml(room.code)} • شرکت‌کنندگان: ${toFaNum(takenCount)} از ${toFaNum(myStudents.length)} نفر</span>
          </div>
          <button class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>

        <div style="max-height:60vh; overflow-y:auto;">
          ${myStudents.map(st => {
const sub = subs[st.id];
if (!sub) {
return `
                <div class="chapter-card locked" style="margin-bottom:7px; padding:10px 12px;">
                  <div class="chapter-info">
                    <h4>${escapeHtml(st.name)}</h4>
                    <span>هنوز در این آزمون شرکت نکرده است</span>
                  </div>
                  <span class="badge-tag badge-lock">غایب / منتظر</span>
                </div>
              `;
}
const dg = getDescriptiveGrade(sub.percent);
const repIdx = (st.reports || []).findIndex(r => r.id === sub.reportId);
return `
              <div class="chapter-card" style="margin-bottom:7px; padding:10px 12px;">
                <div class="chapter-info">
                  <h4>${escapeHtml(st.name)}</h4>
                  <span>${toFaNum(sub.correct)}/${toFaNum(sub.total)} درست (${toFaNum(sub.percent)}٪) ${sub.exitWarnings > 0 ? `• ⚠️ ${toFaNum(sub.exitWarnings)} خروج` : ''}</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px;">
                  <span class="badge-tag ${dg.cls}">${dg.label}</span>
                  ${repIdx !== -1 ? `<button class="mini-btn" onclick="openReportDetailModal('${st.id}', ${repIdx})">بازبینی</button>` : ''}
                </div>
              </div>
            `;
}).join('')}
        </div>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function teacherToggleAnswerGrade(studentId, reportIdx, detailIdx) {
const st = DB.students.find(s => s.id === studentId);
if (!st || !st.reports || !st.reports[reportIdx]) return;
const rep = st.reports[reportIdx];
const d = (rep.details || [])[detailIdx];
if (!d) return;
d.ok = !d.ok;
d.manualOverride = true;
rep.correct = rep.details.filter(x => x.ok).length;
rep.total = rep.details.length;
rep.percent = Math.round((rep.correct / Math.max(1, rep.total)) * 100);
if (rep.roomId) {
const teacher = DB.teachers.find(t => t.id === st.classId);
const room = teacher && (teacher.examRooms || []).find(r => r.id === rep.roomId);
if (room && room.submissions && room.submissions[st.id]) {
room.submissions[st.id].correct = rep.correct;
room.submissions[st.id].percent = rep.percent;
}
}
const ovT = getCurrentTeacher();
AuditLog.record({
category: 'exam',
severity: 'warn',
actorRole: ovT?.isAdmin ? 'admin' : 'teacher',
actorId: ovT?.id || st.classId,
actorName: ovT?.name || 'معلم',
classId: st.classId,
actionTitle: '✏️ تغییر دستی نمره سوال',
details: `${ovT?.name || 'معلم'} وضعیت سوال ${toFaNum(detailIdx + 1)} از «${rep.title}» برای «${st.name}» را به «${d.ok ? 'درست' : 'غلط'}» تغییر داد (نمره جدید: ${toFaNum(rep.percent)}٪).`
});
DataService.save(DB);
SoundFX.unlock();
openReportDetailModal(studentId, reportIdx);
if (currentSession?.role === 'teacher') renderTeacherView();
showToast(`نمره سوال با بازبینی معلم تغییر کرد (نمره جدید: ${toFaNum(rep.percent)}٪) ✅`);
}
function openAddCustomQuestionModal(roomId) {
SoundFX.click();
const teacher = getCurrentTeacher();
const room = (teacher.examRooms || []).find(r => r.id === roomId);
if (!room) return;
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <div>
            <h3 style="font-size:1rem; font-weight:900;">➕ افزودن سوال اختصاصی به اتاق</h3>
            <span class="section-sub">${escapeHtml(room.title)} (فعلاً ${toFaNum((room.customQuestions || []).length)} سوال اختصاصی)</span>
          </div>
          <button class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>
        <form onsubmit="handleSaveCustomQuestion(event, '${room.id}')">
          <div class="form-group">
            <label class="form-label">نوع سوال</label>
            <select id="cqType" class="input-field" onchange="document.getElementById('cqMcqFields').classList.toggle('hidden', this.value!=='mcq'); document.getElementById('cqTextFields').classList.toggle('hidden', this.value!=='text');">
              <option value="mcq">چهارگزینه‌ای (تستی)</option>
              <option value="text">تشریحی / جای‌خالی (تصحیح هوشمند)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">متن سوال</label>
            <textarea id="cqStem" class="input-field" rows="2" placeholder="صورت سوال را بنویسید..." required></textarea>
          </div>
          <div id="cqMcqFields">
            <div class="grid-2">
              <div class="form-group"><label class="form-label">گزینه ۱</label><input type="text" id="cqOpt0" class="input-field" /></div>
              <div class="form-group"><label class="form-label">گزینه ۲</label><input type="text" id="cqOpt1" class="input-field" /></div>
              <div class="form-group"><label class="form-label">گزینه ۳</label><input type="text" id="cqOpt2" class="input-field" /></div>
              <div class="form-group"><label class="form-label">گزینه ۴</label><input type="text" id="cqOpt3" class="input-field" /></div>
            </div>
            <div class="form-group">
              <label class="form-label">شماره گزینه صحیح</label>
              <select id="cqAnsIdx" class="input-field">
                <option value="0">گزینه ۱</option><option value="1">گزینه ۲</option><option value="2">گزینه ۳</option><option value="3">گزینه ۴</option>
              </select>
            </div>
          </div>
          <div id="cqTextFields" class="hidden">
            <div class="form-group">
              <label class="form-label">پاسخ‌های قابل قبول (با ویرگول جدا کنید)</label>
              <input type="text" id="cqAccepted" class="input-field" placeholder="مثلاً: فرضیه، فرضیه سازی" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">توضیح پاسخ (اختیاری)</label>
            <input type="text" id="cqExp" class="input-field" placeholder="توضیح کوتاه برای مرور پس از آزمون..." />
          </div>
          <button type="submit" class="btn-primary btn-teacher">💾 افزودن سوال به اتاق آزمون</button>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function handleSaveCustomQuestion(e, roomId) {
e.preventDefault();
const teacher = getCurrentTeacher();
const room = (teacher.examRooms || []).find(r => r.id === roomId);
if (!room) return;
const type = document.getElementById('cqType').value;
const stem = document.getElementById('cqStem').value.trim();
const exp = document.getElementById('cqExp').value.trim() || 'پاسخ ثبت‌شده توسط معلم.';
if (!stem) return;
let qObj;
if (type === 'mcq') {
const opts = [0, 1, 2, 3].map(i => document.getElementById('cqOpt' + i).value.trim());
if (opts.some(o => !o)) { SoundFX.error(); showToast('⚠️ لطفاً هر ۴ گزینه را پر کنید.'); return; }
qObj = { id: 'cq_' + Date.now(), diff: 'medium', type: 'mcq', stem, options: opts, ans: Number(document.getElementById('cqAnsIdx').value), exp };
} else {
const rawAcc = document.getElementById('cqAccepted').value.trim();
const accepted = rawAcc.split(/[،,]/).map(x => x.trim()).filter(Boolean);
if (!accepted.length) { SoundFX.error(); showToast('⚠️ حداقل یک پاسخ صحیح بنویسید.'); return; }
qObj = { id: 'cq_' + Date.now(), diff: 'medium', type: 'text', stem, accepted, exp };
}
if (!Array.isArray(room.customQuestions)) room.customQuestions = [];
room.customQuestions.push(qObj);
DataService.save(DB);
SoundFX.unlock();
closeActionModal(false);
renderTeacherView();
showToast('سوال اختصاصی به اتاق آزمون اضافه شد ✅');
}
function deleteExamRoom(idx) {
const teacher = getCurrentTeacher();
teacher.examRooms.splice(idx, 1);
DataService.save(DB);
SoundFX.whoosh();
renderTeacherView();
showToast('اتاق آزمون حذف شد 🗑️');
}
async function teacherReplyAppeal(appealId, btn = null) {
if (isGuestMode()) { openGuestLockedModal('پاسخ به اعتراض دانش‌آموز'); return; }
const teacher = getCurrentTeacher();
const ap = (teacher?.appeals || []).find(a => a.id === appealId);
if (!ap) return;
const inp = document.getElementById('replyInp_' + appealId);
const replyText = inp ? inp.value.trim() : '';
if (!replyText) { SoundFX.error(); showToast('لطفاً متن پاسخ را بنویسید یا دکمه رد کردن را بزنید.'); return; }
ap.teacherReply = replyText;
ap.status = 'replied';
ap.repliedAt = getCurrentJalaliDateStr();
if (btn) { setBtnLoading(btn, true, 'در حال ارسال...');  }
DataService.save(DB);
SoundFX.unlock();
renderTeacherView();
showToast('پاسخ شما برای دانش‌آموز ارسال شد ✅');
}
function teacherRejectAppeal(appealId) {
const teacher = getCurrentTeacher();
const ap = (teacher?.appeals || []).find(a => a.id === appealId);
if (!ap) return;
ap.status = 'rejected';
ap.repliedAt = getCurrentJalaliDateStr();
DataService.save(DB);
SoundFX.whoosh();
renderTeacherView();
showToast('اعتراض دانش‌آموز رد شد.');
}
function teacherOpenAppealReport(studentId, reportId, reportTitle) {
const st = DB.students.find(s => s.id === studentId);
if (!st || !st.reports || !st.reports.length) {
SoundFX.error(); showToast('کارنامه‌ای برای این دانش‌آموز یافت نشد.'); return;
}
let idx = reportId ? st.reports.findIndex(r => r.id === reportId) : -1;
if (idx === -1 && reportTitle) idx = st.reports.findIndex(r => r.title === reportTitle);
if (idx === -1) idx = 0;
openReportDetailModal(studentId, idx);
}
function renderAdminClassesTab(adminTeacher) {
if (!adminTeacher.isAdmin) return '';
return `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">🏫 ساخت کلاس و معلم جدید (ویژه مدیر سایت)</div>
              <div class="section-sub">این بخش فقط در پنل مدیریت شما قابل مشاهده است و برای سایر معلم‌ها نمایش داده نمی‌شود.</div>
            </div>
            <span class="badge-tag badge-open">دسترسی ادمین 👑</span>
          </div>

          <form autocomplete="off" onsubmit="handleAdminCreateClass(event)">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">نام و نام خانوادگی معلم</label>
                <input type="text" id="adminRegTeacherName" class="input-field" placeholder="مثلاً: خانم رضایی" required />
              </div>
              <div class="form-group">
                <label class="form-label">نام مدرسه</label>
                <input type="text" id="adminRegSchoolName" class="input-field" placeholder="مثلاً: دبستان معرفت" required />
              </div>
            </div>
            <div class="grid-3">
              <div class="form-group">
                <label class="form-label">پایه تحصیلی</label>
                <select id="adminRegGrade" class="input-field">
                  <option value="اول">اول ابتدایی</option>
                  <option value="دوم">دوم ابتدایی</option>
                  <option value="سوم">سوم ابتدایی</option>
                  <option value="چهارم">چهارم ابتدایی</option>
                  <option value="پنجم">پنجم ابتدایی</option>
                  <option value="ششم" selected>ششم ابتدایی</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">نام کلاس</label>
                <input type="text" id="adminRegClassName" class="input-field" placeholder="مثلاً: ۶/۲" required />
              </div>
              <div class="form-group">
                <label class="form-label">نام کاربری معلم (یکتا)</label>
                <input type="text" minlength="3" maxlength="24" id="adminRegTeacherUser" class="input-field auth-user-input" placeholder="مثلاً: rezaei یا 5544" required />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">رمز عبور اولیه معلم (۴ تا ۲۴ کاراکتر)</label>
              <div class="pass-field-wrap">
                <input type="text" minlength="4" maxlength="24" id="adminRegTeacherCode" class="pass-masked input-field teacher-pass-input" placeholder="مثلاً: 5544 یا رمز دلخواه" required  autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-form-type="other" />
                <button type="button" id="adminRegPassEye" class="pass-eye-btn" onclick="togglePassVisibility('adminRegTeacherCode', 'adminRegPassEye')" title="نمایش / مخفی کردن رمز">${uiIcon('eye', 'sm')}</button>
              </div>
            </div>
            <button type="submit" id="adminCreateClassBtn" class="btn-primary btn-teacher">${uiIcon('plus', 'sm')} ایجاد کلاس مستقل جدید</button>
          </form>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">📋 لیست کلاس‌ها و معلمان ثبت‌شده (${toFaNum(DB.teachers.length)} کلاس)</div></div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>نام معلم</th><th>مدرسه</th><th>پایه و کلاس</th><th>نام کاربری / رمز</th><th>دانش‌آموزان</th><th>عملیات</th></tr>
              </thead>
              <tbody>
                ${DB.teachers.map(t => {
const stCnt = DB.students.filter(s => s.classId === t.id).length;
return `
                    <tr>
                      <td><strong>${escapeHtml(t.name)}</strong> ${t.isAdmin ? '<span class="badge-tag badge-open">مدیر</span>' : ''}</td>
                      <td>${escapeHtml(t.school)}</td>
                      <td>${escapeHtml(t.grade)} • ${escapeHtml(t.className)}</td>
                      <td><span class="code-pill" style="letter-spacing:0.03em; font-size:0.8rem;">@${escapeHtml(getUserUsername(t))}</span> <span class="section-sub" style="direction:ltr; display:inline-block;">(${escapeHtml(getUserPassword(t))})</span></td>
                      <td>${toFaNum(stCnt)} نفر</td>
                      <td>
                        ${t.isAdmin
? '<span class="section-sub">کلاس اصلی</span>'
: `<button class="tbl-act-btn del" title="حذف کلاس" onclick="adminDeleteClass('${t.id}')">${uiIcon('trash', 'sm')}</button>`}
                      </td>
                    </tr>
                  `;
}).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">🕵️ گزارش تغییرات کد پنل معلم‌ها (ویژه ادمین)</div>
              <div class="section-sub">هر معلمی کد پنل خودش را ویرایش کند، سابقه آن بلافاصله اینجا ثبت و نمایش داده می‌شود</div>
            </div>
          </div>
          ${(() => {
const logs = [];
DB.teachers.forEach(t => {
(t.codeHistory || []).forEach(h => {
logs.push({ teacherName: t.name, className: t.className, school: t.school, ...h });
});
});
if (!logs.length) return '<p class="section-sub">تاکنون هیچ معلمی کد پنل خود را تغییر نداده است.</p>';
return logs.map(lg => `
              <div class="chapter-card" style="margin-bottom:8px;">
                <div class="chapter-info">
                  <h4>👨‍🏫 ${escapeHtml(lg.teacherName)} (کلاس ${escapeHtml(lg.className)} — ${escapeHtml(lg.school)})</h4>
                  <span>تغییر کد: <span class="code-pill">${escapeHtml(lg.oldCode)}</span> ← <span class="code-pill" style="border-color:var(--primary); color:var(--primary);">${escapeHtml(lg.newCode)}</span> • ${escapeHtml(lg.changedAt || '')}</span>
                </div>
                <span class="badge-tag badge-open">ثبت‌شده</span>
              </div>
            `).join('');
})()}
        </div>
      `;
}
async function handleAdminCreateClass(e) {
e.preventDefault();
const btn = document.getElementById('adminCreateClassBtn');
const name = document.getElementById('adminRegTeacherName').value.trim();
const school = document.getElementById('adminRegSchoolName').value.trim();
const grade = document.getElementById('adminRegGrade').value;
const className = document.getElementById('adminRegClassName').value.trim();
const rawUser = document.getElementById('adminRegTeacherUser')?.value || '';
const rawPass = document.getElementById('adminRegTeacherCode')?.value || '';
const uCheck = validateUsernameFormat(rawUser);
if (!uCheck.ok) { SoundFX.error(); showToast('⚠️ ' + uCheck.msg); return; }
const pCheck = validatePasswordFormat(rawPass);
if (!pCheck.ok) { SoundFX.error(); showToast('⚠️ ' + pCheck.msg); return; }
setBtnLoading(btn, true, 'در حال بررسی نام کاربری...');
try {
const dup = await isUsernameTakenAnywhere(uCheck.value);
if (dup) { SoundFX.error(); showToast('⚠️ این نام کاربری قبلاً در سیستم ثبت شده؛ نام دیگری انتخاب کنید.'); return; }
DB.teachers.push({
id: 't_' + Date.now(), name, school, grade, className,
code: uCheck.value, username: uCheck.value, password: pCheck.value, isAdmin: false,
subscriptionTier: 'free', chapterLocks: buildDefaultLocks(grade), examRooms: [], assignments: [], appeals: []
});
AuditLog.record({
category: 'security',
severity: 'info',
actorRole: 'admin',
actorId: currentSession?.id || 't_akbari',
actorName: getCurrentTeacher()?.name || 'ادمین',
classId: 't_akbari',
actionTitle: '🏫 ایجاد کلاس جدید',
details: `کلاس ${className} (${name} - پایه ${grade} - مدرسه ${school}) با نام کاربری «${uCheck.value}» ساخته شد.`
});
DataService.save(DB, 'full');
SoundFX.unlock();
renderTeacherView();
showToast(`کلاس ${className} (${name}) با نام کاربری ${uCheck.value} ساخته شد ✨`);
} finally {
setBtnLoading(btn, false);
}
}
function adminDeleteClass(teacherId) {
const idx = DB.teachers.findIndex(t => t.id === teacherId && !t.isAdmin);
if (idx === -1) return;
const removed = DB.teachers.splice(idx, 1)[0];
DB.students = DB.students.filter(s => s.classId !== teacherId);
AuditLog.record({
category: 'security',
severity: 'alert',
actorRole: 'admin',
actorId: currentSession?.id || 't_akbari',
actorName: getCurrentTeacher()?.name || 'ادمین',
classId: 't_akbari',
actionTitle: '🗑️ حذف کلاس',
details: `کلاس ${removed.className} (${removed.name}) همراه با دانش‌آموزانش حذف شد.`
});
DataService.save(DB, 'full');
SoundFX.whoosh();
renderTeacherView();
showToast(`کلاس ${removed.className} حذف شد 🗑️`);
}
let teacherOnlineFilter = 'all';
function handleSaveClassAnnouncement(e) {
e.preventDefault();
if (isGuestMode()) { openGuestLockedModal('انتشار اطلاعیه کلاسی'); return; }
const teacher = getCurrentTeacher();
if (!teacher) return;
const inp = document.getElementById('classAnnouncementInput');
const txt = inp ? inp.value.trim() : '';
if (!txt) {
SoundFX.error();
showToast('⚠️ لطفاً متن اطلاعیه را بنویسید (یا دکمه پاک کردن را بزنید).');
return;
}
const timeStr = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
teacher.announcement = {
id: 'ann_' + Date.now(),
text: txt,
updatedAt: `${getCurrentJalaliDateStr()} ساعت ${timeStr}`
};
DataService.save(DB);
SoundFX.unlock();
renderTeacherView({ preserveScroll: true });
showToast('📢 اطلاعیه روی صفحه خانه همه دانش‌آموزان کلاس منتشر شد!');
}
function exportAuditLogsJson() {
SoundFX.click();
const logs = DB.auditLogs || [];
const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json;charset=utf-8' });
const a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download = `pelle-pelle-security-logs-${getTodayKey()}.json`;
a.click();
showToast('فایل لاگ امنیتی دانلود شد 🛡️');
}
function renderAdminLogsTab(adminTeacher) {
if (!adminTeacher || !adminTeacher.isAdmin) return '';
const allLogs = Array.isArray(DB.auditLogs) ? DB.auditLogs : [];
const q = (adminLogSearchQuery || '').trim().toLowerCase();
const filtered = allLogs.filter(l => {
if (adminLogCategoryFilter === 'alert' && l.severity !== 'alert') return false;
else if (adminLogCategoryFilter !== 'all' && adminLogCategoryFilter !== 'alert' && l.category !== adminLogCategoryFilter) return false;
if (q) {
const hay = `${l.actorName || ''} ${l.actionTitle || ''} ${l.details || ''} ${l.className || ''} ${l.dateStr || ''}`.toLowerCase();
if (!hay.includes(q)) return false;
}
return true;
});
const alertCnt = allLogs.filter(l => l.severity === 'alert').length;
const cats = [
{ id: 'all',      label: `همه (${toFaNum(allLogs.length)})` },
{ id: 'alert',    label: `🚨 هشدارها (${toFaNum(alertCnt)})` },
{ id: 'security', label: '🔐 امنیت و رمز' },
{ id: 'economy',  label: '🪙 سکه و امتیاز' },
{ id: 'teacher',  label: '👨‍🏫 تغییرات معلم' },
{ id: 'shop',     label: '🛍️ فروشگاه' },
{ id: 'exam',     label: '🎯 آزمون' }
];
const roleLabels = { student: '🎒 دانش‌آموز', teacher: '👨‍🏫 معلم', admin: '👑 ادمین', guest: '❓ مهمان', system: '⚙️ سیستم' };
return `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">🛡️ لاگ فعالیت‌های مهم و امنیت سیستم (فقط ادمین)</div>
              <div class="section-sub">ثبت لحظه‌ای دریافت سکه و امتیاز، تغییر رمزها، ویرایش‌ها، ورودهای ناموفق و هشدارهای ضدتقلب برای جلوگیری از هک و باگ</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="mini-btn green" onclick="runWithBtnLoader(this, 'در حال دریافت...', async () => { await AuditLog.fetchFromServer(true); showToast('لاگ‌ها از سرور بروزرسانی شد 🛡️'); })">🔄 بروزرسانی از سرور</button>
              <button type="button" class="mini-btn" onclick="exportAuditLogsJson()">⬇️ خروجی JSON</button>
            </div>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <input type="text" id="adminLogSearchInput" class="input-field" style="flex:1; min-width:180px; padding:9px 13px; font-size:0.84rem;" placeholder="🔍 جستجو بر اساس نام دانش‌آموز، معلم، تاریخ یا کلمه..." value="${escapeHtml(adminLogSearchQuery)}" oninput="adminLogSearchQuery=this.value; renderTeacherView({ preserveScroll: true }); const el=document.getElementById('adminLogSearchInput'); if(el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); }" />
          </div>

          <div class="subject-pills" style="margin-bottom:12px;">
            ${cats.map(c => `<button type="button" class="pill-tab ${adminLogCategoryFilter === c.id ? 'active' : ''}" onclick="SoundFX.click(); adminLogCategoryFilter='${c.id}'; renderTeacherView({ preserveScroll: true });">${c.label}</button>`).join('')}
          </div>

          ${!filtered.length
? `<div style="text-align:center; padding:26px 10px; color:var(--text-muted); font-size:0.85rem; font-weight:700;">
                ${adminLogsLoading ? '⏳ در حال دریافت لاگ‌ها از سرور...' : 'فعلاً لاگی در این فیلتر ثبت نشده است. با انجام فعالیت دانش‌آموزان یا معلم‌ها، گزارش‌ها خودکار اینجا ثبت می‌شوند.'}
              </div>`
: filtered.slice(0, 180).map(l => {
const sevCls = l.severity === 'alert' ? 'sev-alert' : (l.severity === 'warn' ? 'sev-warn' : '');
const roleTag = roleLabels[l.actorRole] || '👤 کاربر';
return `
                  <div class="audit-log-row ${sevCls}">
                    <div class="audit-log-head">
                      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        <strong style="font-size:0.88rem;">${escapeHtml(l.actionTitle)}</strong>
                        <span class="badge-tag badge-lock" style="font-size:0.68rem;">${roleTag}: ${escapeHtml(l.actorName)}</span>
                        ${l.className ? `<span class="badge-tag" style="background:var(--sky-soft); color:var(--sky); font-size:0.68rem;">کلاس ${escapeHtml(l.className)}</span>` : ''}
                      </div>
                      <span class="section-sub" style="font-size:0.73rem; font-weight:800;">🗓️ ${escapeHtml(l.dateStr || '')} • 🕒 ${escapeHtml(l.timeStr || '')}</span>
                    </div>
                    <div style="font-size:0.83rem; font-weight:700; line-height:1.7;">${escapeHtml(l.details)}</div>
                  </div>
                `;
}).join('')}
        </div>
      `;
}
async function adminReplySupportTicket(ticketId, btn = null) {
const admin = getCurrentTeacher();
if (!admin || !admin.isAdmin) return;
const tk = (DB.supportTickets || []).find(t => t.id === ticketId);
if (!tk) return;
const inp = document.getElementById('supReplyInp_' + ticketId);
const reply = inp ? inp.value.trim() : '';
if (!reply) { SoundFX.error(); showToast('لطفاً متن پاسخ را بنویسید.'); return; }
if (btn) setBtnLoading(btn, true, 'در حال ارسال...');
const timeStr = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
tk.adminReply = reply;
tk.status = 'replied';
tk.repliedAt = `${getCurrentJalaliDateStr()} ساعت ${timeStr}`;
localStorage.setItem(DB_KEY, JSON.stringify(DB));
await CloudSync.pushAppealRecord(tk.classId || admin.id, tk, 'support');
SoundFX.unlock();
renderTeacherView({ preserveScroll: true });
showToast('✅ پاسخ پشتیبانی ثبت و برای فرستنده ارسال شد!');
}
async function adminMarkSupportClosed(ticketId, removeCompletely = false) {
const admin = getCurrentTeacher();
if (!admin || !admin.isAdmin) return;
const tk = (DB.supportTickets || []).find(t => t.id === ticketId);
if (!tk) return;
if (removeCompletely) {
tk.deletedByAdmin = true;
tk.status = 'closed';
} else {
tk.status = 'closed';
}
localStorage.setItem(DB_KEY, JSON.stringify(DB));
await CloudSync.pushAppealRecord(tk.classId || admin.id, tk, 'support');
SoundFX.whoosh();
renderTeacherView({ preserveScroll: true });
showToast(removeCompletely ? 'تیکت پشتیبانی بسته و حذف شد 🗑️' : 'تیکت به عنوان بررسی‌شده علامت خورد ✔️');
}
function renderAdminSupportTab(adminTeacher) {
if (!adminTeacher || !adminTeacher.isAdmin) return '';
const all = getAllSupportTickets();
const pendCnt = all.filter(t => t.status === 'pending').length;
const teaCnt = all.filter(t => t.senderRole === 'teacher').length;
const stuCnt = all.filter(t => t.senderRole === 'student').length;
const filtered = all.filter(t => {
if (adminSupportRoleFilter !== 'all' && t.senderRole !== adminSupportRoleFilter) return false;
if (adminSupportStatusFilter === 'pending' && t.status !== 'pending') return false;
if (adminSupportStatusFilter === 'replied' && t.status === 'pending') return false;
return true;
});
return `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">🎧 پیام‌ها و تیکت‌های پشتیبانی (فقط ادمین)</div>
              <div class="section-sub">تمام پیام‌های ارسال‌شده از طرف معلم‌ها و دانش‌آموزان کل سایت در بخش پشتیبانی سایدبار</div>
            </div>
            <span class="badge-tag ${pendCnt > 0 ? 'grade-a' : 'badge-open'}">${toFaNum(pendCnt)} در انتظار بررسی</span>
          </div>

          <div style="display:flex; gap:7px; flex-wrap:wrap; margin-bottom:12px;">
            <button type="button" class="pill-tab ${adminSupportRoleFilter === 'all' ? 'active' : ''}" onclick="SoundFX.click(); adminSupportRoleFilter='all'; renderTeacherView({ preserveScroll: true });">همه (${toFaNum(all.length)})</button>
            <button type="button" class="pill-tab ${adminSupportRoleFilter === 'teacher' ? 'active' : ''}" onclick="SoundFX.click(); adminSupportRoleFilter='teacher'; renderTeacherView({ preserveScroll: true });">👨‍🏫 معلم‌ها (${toFaNum(teaCnt)})</button>
            <button type="button" class="pill-tab ${adminSupportRoleFilter === 'student' ? 'active' : ''}" onclick="SoundFX.click(); adminSupportRoleFilter='student'; renderTeacherView({ preserveScroll: true });">🎒 دانش‌آموزان (${toFaNum(stuCnt)})</button>
            <button type="button" class="pill-tab ${adminSupportStatusFilter === 'pending' ? 'active' : ''}" onclick="SoundFX.click(); adminSupportStatusFilter = adminSupportStatusFilter==='pending' ? 'all' : 'pending'; renderTeacherView({ preserveScroll: true });">⏳ فقط جدیدها</button>
          </div>

          ${!filtered.length
? '<p class="section-sub" style="text-align:center; padding:22px 8px;">فعلاً هیچ تیکت پشتیبانی در این فیلتر وجود ندارد.</p>'
: filtered.map(tk => {
const isTea = tk.senderRole === 'teacher';
const stBadge = tk.status === 'replied'
? '<span class="badge-tag badge-open">✅ پاسخ داده شد</span>'
: (tk.status === 'closed'
? '<span class="badge-tag badge-lock">✔️ بررسی شد</span>'
: '<span class="badge-tag grade-a">⏳ جدید</span>');
return `
                  <div class="support-ticket-card ${tk.status}">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        <span class="badge-tag ${isTea ? 'badge-open' : 'badge-phase'}">${isTea ? '👨‍🏫 معلم' : '🎒 دانش‌آموز'}</span>
                        <strong style="font-size:0.93rem;">${escapeHtml(tk.senderName)}</strong>
                        ${tk.className ? `<span class="section-sub">• ${escapeHtml(tk.school || '')} کلاس ${escapeHtml(tk.className)} (${escapeHtml(tk.grade || '')})</span>` : ''}
                      </div>
                      <div style="display:flex; align-items:center; gap:6px;">
                        ${stBadge}
                        <button type="button" class="tbl-act-btn del" title="حذف تیکت" onclick="adminMarkSupportClosed('${tk.id}', true)">🗑️</button>
                      </div>
                    </div>
                    <div style="font-size:0.92rem; font-weight:900; color:var(--sky); margin-bottom:4px;">📌 ${escapeHtml(tk.title)}</div>
                    <div style="font-size:0.85rem; font-weight:700; line-height:1.75; margin-bottom:6px; white-space:pre-line;">${escapeHtml(tk.message)}</div>
                    <div class="section-sub" style="margin-bottom:9px;">🕒 ${escapeHtml(tk.createdAt || '')}</div>
                    ${tk.adminReply ? `<div class="appeal-reply-box" style="margin-bottom:9px;">👑 پاسخ ثبت‌شده شما: ${escapeHtml(tk.adminReply)}</div>` : ''}
                    <div style="display:flex; gap:7px; flex-wrap:wrap; align-items:center;">
                      <input type="text" id="supReplyInp_${tk.id}" class="input-field" style="flex:1; min-width:180px; padding:8px 12px; font-size:0.83rem;" placeholder="پاسخ مدیریت به فرستنده..." value="${escapeHtml(tk.adminReply || '')}" />
                      <button type="button" class="mini-btn green" style="padding:8px 12px;" onclick="adminReplySupportTicket('${tk.id}', this)">💬 ارسال پاسخ</button>
                      ${tk.status === 'pending' ? `<button type="button" class="mini-btn" style="padding:8px 11px;" onclick="adminMarkSupportClosed('${tk.id}', false)">✔️ بررسی شد</button>` : ''}
                    </div>
                  </div>
                `;
}).join('')}
        </div>
      `;
}
function clearClassAnnouncement() {
const teacher = getCurrentTeacher();
if (!teacher) return;
teacher.announcement = { text: '', updatedAt: '' };
DataService.save(DB);
SoundFX.whoosh();
renderTeacherView();
showToast('🗑️ اطلاعیه تابلو اعلانات پاک شد.');
}
function buildOnlineCardsHtml(onlineStudents, compact = false) {
if (!onlineStudents.length) {
return `<div style="text-align:center; padding:16px 8px; color:var(--text-muted); font-size:0.83rem; font-weight:700;">
          در حال حاضر هیچ دانش‌آموزی از این کلاس آنلاین نیست. (لیست به‌صورت لحظه‌ای و زنده بروزرسانی می‌شود ⚡)
        </div>`;
}
const list = compact ? onlineStudents.slice(0, 6) : onlineStudents;
return list.map(st => {
const ls = st.liveStatus || {};
const catCls = ls.category === 'exam' ? 'cat-exam' : (ls.category === 'study' ? 'cat-study' : '');
return `
          <div class="online-stu-card ${catCls}" style="cursor:pointer;" onclick="openProfileModal('${st.id}')">
            <div class="online-stu-main">
              <span class="live-dot" title="آنلاین"></span>
              ${renderAvatar(st.avatarConfig, 'online-av')}
              <div style="min-width:0; flex:1;">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
                  <strong style="font-size:0.9rem;">${escapeHtml(st.name)}</strong>
                  <span style="font-size:0.71rem; color:var(--text-muted); font-weight:800;">🟢 ${formatRelativeSeen(ls.at)}</span>
                </div>
                <div class="online-activity-pill">
                  <span>${ls.icon || '🎓'}</span>
                  <span>${escapeHtml(ls.text || 'آنلاین در سایت')}</span>
                </div>
              </div>
            </div>
          </div>
        `;
}).join('') + (compact && onlineStudents.length > 6
? `<div style="text-align:center; margin-top:8px;"><button class="mini-btn" onclick="setTeacherTab('online')">مشاهده همه ${toFaNum(onlineStudents.length)} دانش‌آموز آنلاین ←</button></div>`
: '');
}
function buildTeacherOnlineFullBody(myStudents) {
const onlineAll = myStudents.filter(isStudentOnlineNow).sort((a, b) => (b.liveStatus?.at || 0) - (a.liveStatus?.at || 0));
const offlineAll = myStudents.filter(st => !isStudentOnlineNow(st)).sort((a, b) => (b.liveStatus?.at || 0) - (a.liveStatus?.at || 0));
const filteredOnline = teacherOnlineFilter === 'all'
? onlineAll
: onlineAll.filter(st => (st.liveStatus?.category || 'browse') === teacherOnlineFilter);
const examCnt = onlineAll.filter(st => st.liveStatus?.category === 'exam').length;
const studyCnt = onlineAll.filter(st => st.liveStatus?.category === 'study').length;
const browseCnt = onlineAll.length - examCnt - studyCnt;
return `
        <div class="grid-4" style="margin-bottom:14px;">
          <div class="stat-card" style="padding:11px; text-align:center;">
            <div class="s-label">کل آنلاین‌ها</div>
            <div class="s-val" style="color:var(--primary); font-size:1.2rem;">🟢 ${toFaNum(onlineAll.length)}</div>
          </div>
          <div class="stat-card" style="padding:11px; text-align:center;">
            <div class="s-label">در حال آزمون</div>
            <div class="s-val" style="color:var(--danger); font-size:1.2rem;">🎯 ${toFaNum(examCnt)}</div>
          </div>
          <div class="stat-card" style="padding:11px; text-align:center;">
            <div class="s-label">تمرین و مطالعه</div>
            <div class="s-val" style="color:var(--sky); font-size:1.2rem;">📝 ${toFaNum(studyCnt)}</div>
          </div>
          <div class="stat-card" style="padding:11px; text-align:center;">
            <div class="s-label">سایر بخش‌ها</div>
            <div class="s-val" style="font-size:1.2rem;">🏠 ${toFaNum(browseCnt)}</div>
          </div>
        </div>

        <div class="subject-pills" style="margin-bottom:12px;">
          <button class="pill-tab ${teacherOnlineFilter === 'all' ? 'active' : ''}" onclick="SoundFX.click(); teacherOnlineFilter='all'; LivePresence.patchTeacherOnlineDom();">🟢 همه آنلاین‌ها (${toFaNum(onlineAll.length)})</button>
          <button class="pill-tab ${teacherOnlineFilter === 'exam' ? 'active' : ''}" onclick="SoundFX.click(); teacherOnlineFilter='exam'; LivePresence.patchTeacherOnlineDom();">🎯 در حال آزمون (${toFaNum(examCnt)})</button>
          <button class="pill-tab ${teacherOnlineFilter === 'study' ? 'active' : ''}" onclick="SoundFX.click(); teacherOnlineFilter='study'; LivePresence.patchTeacherOnlineDom();">📝 تمرین و مطالعه (${toFaNum(studyCnt)})</button>
          <button class="pill-tab ${teacherOnlineFilter === 'browse' ? 'active' : ''}" onclick="SoundFX.click(); teacherOnlineFilter='browse'; LivePresence.patchTeacherOnlineDom();">🏠 سایر بخش‌ها (${toFaNum(browseCnt)})</button>
        </div>

        <div style="margin-bottom:18px;">
          ${buildOnlineCardsHtml(filteredOnline, false)}
        </div>

        <div style="border-top:2px dashed var(--border-soft); padding-top:14px;">
          <div style="font-size:0.9rem; font-weight:900; margin-bottom:10px; color:var(--text-muted);">⚪ دانش‌آموزان آفلاین (${toFaNum(offlineAll.length)} نفر)</div>
          ${offlineAll.map(st => {
const ls = st.liveStatus;
const seenTxt = ls && ls.at ? `آخرین حضور: ${formatRelativeSeen(ls.at)}${ls.text ? ` • آخرین فعالیت: ${escapeHtml(ls.text)}` : ''}` : 'هنوز وارد سایت نشده است';
return `
              <div class="online-stu-card offline-card" style="cursor:pointer;" onclick="openProfileModal('${st.id}')">
                <div class="online-stu-main">
                  <span class="live-dot off"></span>
                  ${renderAvatar(st.avatarConfig, 'online-av')}
                  <div style="min-width:0; flex:1;">
                    <strong style="font-size:0.87rem;">${escapeHtml(st.name)}</strong>
                    <div class="section-sub" style="margin-top:2px;">${seenTxt}</div>
                  </div>
                </div>
                <span class="badge-tag badge-lock">آفلاین</span>
              </div>
            `;
}).join('')}
        </div>
      `;
}
function renderTeacherOnlineTab(teacher, myStudents) {
return `
        <div class="card" data-tour="t-online-body">
          <div class="card-header">
            <div>
              <div class="card-title"><span class="live-dot"></span> رصد زنده دانش‌آموزان آنلاین کلاس ${escapeHtml(teacher.className)}</div>
              <div class="section-sub">به‌صورت لحظه‌ای و بدون نیاز به رفرش، حضور و فعالیت دقیق دانش‌آموزان را ببینید • <span id="liveOnlineLastTick" style="color:var(--primary); font-weight:900;">⚡ اتصال لحظه‌ای برقرار است</span></div>
            </div>
            <button type="button" class="btn-outline" onclick="runWithBtnLoader(this, 'در حال بروزرسانی...', () => LivePresence.refreshTeacherOnline(false))">🔄 بروزرسانی لحظه‌ای</button>
          </div>
          <div id="liveOnlineTabBody">${buildTeacherOnlineFullBody(myStudents)}</div>
        </div>
      `;
}
function openEditQuestionModal(appealId) {
SoundFX.click();
const teacher = getCurrentTeacher();
if (!teacher || !teacher.isAdmin) return;
const list = getAllAdminQuestionAppeals();
const ap = list.find(a => a.id === appealId);
if (!ap || !ap.questionSnapshot) {
SoundFX.error(); showToast('اطلاعات سوال یافت نشد.'); return;
}
const q = applyQuestionOverride(ap.questionSnapshot, teacher);
const isMcq = q.type === 'mcq' && Array.isArray(q.options) && q.options.length >= 2;
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
          <div>
            <h3 style="font-size:1.02rem; font-weight:900;">✏️ ویرایش دستی سوال و جواب</h3>
            <span class="section-sub">پس از ذخیره، نسخه اصلاح‌شده برای کل کلاس اعمال می‌شود</span>
          </div>
          <button type="button" class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>

        <form onsubmit="handleSaveQuestionOverride(event, '${ap.id}')">
          <div class="form-group">
            <label class="form-label" for="editQStem">صورت سوال:</label>
            <textarea id="editQStem" class="input-field" rows="3" required>${escapeHtml(String(q.stem || '').replace(/<[^>]+>/g, ''))}</textarea>
          </div>

          ${isMcq ? `
            <div class="form-group">
              <label class="form-label">گزینه‌ها (گزینه صحیح را با دایره کنارش انتخاب کنید):</label>
              ${q.options.map((opt, oi) => `
                <div class="q-edit-opt-row">
                  <input type="radio" name="editQAnsRadio" value="${oi}" ${Number(q.ans) === oi ? 'checked' : ''} title="گزینه صحیح" />
                  <input type="text" id="editQOpt_${oi}" class="input-field" value="${escapeHtml(String(opt || '').replace(/<[^>]+>/g, ''))}" placeholder="متن گزینه ${toFaNum(oi + 1)}" required />
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="form-group">
              <label class="form-label" for="editQAccepted">پاسخ‌های قابل قبول (با ویرگول «،» جدا کنید):</label>
              <textarea id="editQAccepted" class="input-field" rows="2" required>${escapeHtml((q.accepted || []).join('، '))}</textarea>
            </div>
          `}

          <div class="form-group">
            <label class="form-label" for="editQExp">توضیح کوتاه پاسخ (اختیاری):</label>
            <textarea id="editQExp" class="input-field" rows="2">${escapeHtml(String(q.exp || '').replace(/<[^>]+>/g, ''))}</textarea>
          </div>

          <div class="form-group">
            <label class="form-label" for="editQDetailedExp">توضیح کامل / گام‌به‌گام (اختیاری):</label>
            <textarea id="editQDetailedExp" class="input-field" rows="2">${escapeHtml(String(q.detailedExp || '').replace(/<[^>]+>/g, ''))}</textarea>
          </div>

          <div class="form-group">
            <label class="form-label" for="editQReplyMsg">پیام کوتاه برای دانش‌آموز (اختیاری):</label>
            <input type="text" id="editQReplyMsg" class="input-field" value="${escapeHtml(ap.teacherReply || 'سوال و پاسخ اصلاح شد. ممنون از گزارش دقیقت! ✅')}" />
          </div>

          <div style="display:flex; gap:8px; margin-top:12px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">انصراف</button>
            <button type="submit" class="btn-primary btn-teacher" style="flex:1.5;">💾 ذخیره اصلاحات سوال</button>
          </div>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function handleSaveQuestionOverride(e, appealId) {
e.preventDefault();
const teacher = getCurrentTeacher();
if (!teacher || !teacher.isAdmin) return;
if (!Array.isArray(DB.adminQuestionAppeals)) DB.adminQuestionAppeals = [];
let ap = DB.adminQuestionAppeals.find(a => a.id === appealId);
if (!ap) {
const found = getAllAdminQuestionAppeals().find(a => a.id === appealId);
if (!found) return;
ap = { ...found };
DB.adminQuestionAppeals.unshift(ap);
}
const q = ap.questionSnapshot;
const newStem = (document.getElementById('editQStem')?.value || '').trim();
const newExp = (document.getElementById('editQExp')?.value || '').trim();
const newDetailedExp = (document.getElementById('editQDetailedExp')?.value || '').trim();
const replyMsg = (document.getElementById('editQReplyMsg')?.value || '').trim() || 'سوال و پاسخ اصلاح شد. ممنون از گزارش دقیقت! ✅';
if (!newStem) { SoundFX.error(); showToast('صورت سوال نمی‌تواند خالی باشد.'); return; }
const override = {
stem: newStem,
exp: newExp,
detailedExp: newDetailedExp,
updatedAt: getCurrentJalaliDateStr()
};
if (q.type === 'mcq' && Array.isArray(q.options)) {
const newOpts = q.options.map((_, oi) => (document.getElementById('editQOpt_' + oi)?.value || '').trim());
if (newOpts.some(o => !o)) { SoundFX.error(); showToast('لطفاً تمام گزینه‌ها را پر کنید.'); return; }
const checkedRadio = document.querySelector('input[name="editQAnsRadio"]:checked');
override.options = newOpts;
override.ans = checkedRadio ? Number(checkedRadio.value) : Number(q.ans || 0);
} else {
const rawAcc = (document.getElementById('editQAccepted')?.value || '').trim();
const accepted = rawAcc.split(/[،,]/).map(x => x.trim()).filter(Boolean);
if (!accepted.length) { SoundFX.error(); showToast('حداقل یک پاسخ قابل قبول بنویسید.'); return; }
override.accepted = accepted;
}
if (!teacher.questionOverrides || typeof teacher.questionOverrides !== 'object') teacher.questionOverrides = {};
if (q.id) teacher.questionOverrides['id:' + q.id] = override;
const origStemKey = normalizeQuestionStemKey(q.origStem || q.stem);
if (origStemKey) teacher.questionOverrides['st:' + origStemKey] = override;
(teacher.examRooms || []).forEach(rm => {
(rm.customQuestions || []).forEach(cq => {
if ((q.id && cq.id === q.id) || normalizeQuestionStemKey(cq.stem) === origStemKey) {
cq.stem = override.stem;
if (override.options) { cq.options = override.options.slice(); cq.ans = override.ans; }
if (override.accepted) cq.accepted = override.accepted.slice();
cq.exp = override.exp;
cq.detailedExp = override.detailedExp;
}
});
});
DB.students.filter(s => s.classId === teacher.id).forEach(st => {
(st.mistakes || []).forEach(m => {
if (m.qSnapshot && ((q.id && m.qid === q.id) || normalizeQuestionStemKey(m.qSnapshot.stem) === origStemKey)) {
m.qSnapshot.stem = override.stem;
if (override.options) { m.qSnapshot.options = override.options.slice(); m.qSnapshot.ans = override.ans; }
if (override.accepted) m.qSnapshot.accepted = override.accepted.slice();
m.qSnapshot.exp = override.exp;
m.qSnapshot.detailedExp = override.detailedExp;
}
});
(st.questionAppeals || []).forEach(sa => {
if (sa.id === appealId) {
sa.status = 'replied';
sa.editedQuestion = true;
sa.teacherReply = replyMsg;
sa.repliedAt = getCurrentJalaliDateStr();
}
});
});
const origT = ap.classId ? DB.teachers.find(x => x.id === ap.classId) : null;
if (origT && origT.id !== teacher.id) {
if (!origT.questionOverrides || typeof origT.questionOverrides !== 'object') origT.questionOverrides = {};
if (q.id) origT.questionOverrides['id:' + q.id] = override;
if (origStemKey) origT.questionOverrides['st:' + origStemKey] = override;
}
ap.questionSnapshot = { ...ap.questionSnapshot, origStem: ap.questionSnapshot.origStem || ap.questionSnapshot.stem, ...override };
ap.status = 'replied';
ap.editedQuestion = true;
ap.teacherReply = replyMsg;
ap.repliedAt = getCurrentJalaliDateStr();
(DB.teachers || []).forEach(tObj => {
(tObj.questionAppeals || []).forEach(x => { if (x.id === appealId) Object.assign(x, ap); });
});
CloudSync.pushAppealRecord(ap.classId || teacher.id, ap, 'question');
AuditLog.record({
category: 'teacher',
severity: 'warn',
actorRole: 'admin',
actorId: teacher.id,
actorName: teacher.name,
classId: ap.classId || teacher.id,
actionTitle: 'ویرایش دستی سوال بانک',
details: `${teacher.name} سوال گزارش‌شده در درس «${ap.subjectName || ''}» را ویرایش و اصلاح کرد.`
});
DataService.save(DB);
SoundFX.unlock();
closeActionModal(false);
renderTeacherView({ preserveScroll: true });
showToast('✅ سوال و جواب با موفقیت اصلاح شد و برای کل سایت اعمال گردید!');
}
function syncQuestionAppealLocalCopies(ap) {
if (!ap || !ap.id) return;
if (!Array.isArray(DB.adminQuestionAppeals)) DB.adminQuestionAppeals = [];
const ai = DB.adminQuestionAppeals.findIndex(x => x.id === ap.id);
if (ai !== -1) DB.adminQuestionAppeals[ai] = ap;
else DB.adminQuestionAppeals.unshift(ap);
(DB.teachers || []).forEach(tObj => {
(tObj.questionAppeals || []).forEach(x => { if (x.id === ap.id) Object.assign(x, ap); });
});
(DB.students || []).forEach(st => {
(st.questionAppeals || []).forEach(sa => {
if (sa.id === ap.id) {
sa.status = ap.status;
sa.teacherReply = ap.teacherReply;
sa.repliedAt = ap.repliedAt;
if (ap.editedQuestion) sa.editedQuestion = true;
if (ap.closedByTeacher) sa.closedByTeacher = true;
}
});
});
}
async function teacherReplyQuestionAppeal(appealId, btn = null) {
const teacher = getCurrentTeacher();
if (!teacher || !teacher.isAdmin) return;
const inp = document.getElementById('qReplyInp_' + appealId);
const replyText = inp ? inp.value.trim() : '';
if (!replyText) { SoundFX.error(); showToast('لطفاً متن پاسخ را بنویسید یا اعتراض را رد کنید.'); return; }
const found = getAllAdminQuestionAppeals().find(a => a.id === appealId);
if (!found) return;
const ap = { ...found, teacherReply: replyText, status: 'replied', repliedAt: getCurrentJalaliDateStr() };
syncQuestionAppealLocalCopies(ap);
if (btn) setBtnLoading(btn, true, 'در حال ارسال...');
await CloudSync.pushAppealRecord(ap.classId || teacher.id, ap, 'question');
DataService.save(DB);
SoundFX.unlock();
renderTeacherView({ preserveScroll: true });
showToast('پاسخ اعتراض سوال ارسال شد ✅');
}
async function teacherRejectQuestionAppeal(appealId) {
const teacher = getCurrentTeacher();
if (!teacher || !teacher.isAdmin) return;
const found = getAllAdminQuestionAppeals().find(a => a.id === appealId);
if (!found) return;
const ap = { ...found, status: 'rejected', repliedAt: getCurrentJalaliDateStr() };
syncQuestionAppealLocalCopies(ap);
await CloudSync.pushAppealRecord(ap.classId || teacher.id, ap, 'question');
DataService.save(DB);
SoundFX.whoosh();
renderTeacherView({ preserveScroll: true });
showToast('اعتراض سوال رد شد.');
}
async function teacherCloseQuestionAppeal(appealId) {
const teacher = getCurrentTeacher();
if (!teacher || !teacher.isAdmin) return;
const found = getAllAdminQuestionAppeals().find(a => a.id === appealId);
if (!found) return;
const ap = { ...found, closedByTeacher: true };
syncQuestionAppealLocalCopies(ap);
await CloudSync.pushAppealRecord(ap.classId || teacher.id, ap, 'question');
DataService.save(DB);
SoundFX.whoosh();
renderTeacherView({ preserveScroll: true });
showToast('اعتراض سوال بسته و از پنل مدیریت حذف شد 🗑️');
}
function renderAdminQuestionAppealsTab(adminTeacher) {
if (!adminTeacher || !adminTeacher.isAdmin) return '';
const allOpen = getAllAdminQuestionAppeals().filter(a => !a.closedByTeacher);
const pendTotal = allOpen.filter(a => a.status === 'pending').length;
const allBooks = [
{ id: 'math',    name: 'ریاضی',           icon: '📐' },
{ id: 'farsi',   name: 'فارسی',           icon: '📖' },
{ id: 'science', name: 'علوم تجربی',      icon: '🔬' },
{ id: 'hedyeh',  name: 'هدیه‌های آسمان',  icon: '🌟' },
{ id: 'social',  name: 'مطالعات اجتماعی', icon: '🌍' }
];
const visibleQ = allOpen.filter(ap => {
if (adminQAppealSubjectFilter !== 'all' && ap.subjectId !== adminQAppealSubjectFilter) return false;
if (adminQAppealStatusFilter === 'pending' && ap.status !== 'pending') return false;
if (adminQAppealStatusFilter === 'replied' && ap.status === 'pending') return false;
return true;
});
return `
        <div class="card" data-tour="t-question-appeals">
          <div class="card-header">
            <div>
              <div class="card-title">🚩 اعتراضات سوالات کل سایت (فقط ادمین)</div>
              <div class="section-sub">فقط برای شما قابل مشاهده است • فیلتر بر اساس کتاب درسی + امکان ویرایش سراسری سوال و جواب</div>
            </div>
            <span class="badge-tag ${pendTotal > 0 ? 'grade-a' : 'badge-open'}">${toFaNum(pendTotal)} در انتظار بررسی</span>
          </div>

          <div style="margin-bottom:10px;">
            <div class="section-sub" style="margin-bottom:6px; font-weight:800;">📚 فیلتر بر اساس کتاب درسی:</div>
            <div class="subject-pills" style="margin-bottom:6px;">
              <button type="button" class="pill-tab ${adminQAppealSubjectFilter === 'all' ? 'active' : ''}" onclick="SoundFX.click(); adminQAppealSubjectFilter='all'; renderTeacherView({ preserveScroll: true });">📚 همه کتاب‌ها (${toFaNum(allOpen.length)})</button>
              ${allBooks.map(bk => {
const cnt = allOpen.filter(a => a.subjectId === bk.id).length;
return `<button type="button" class="pill-tab ${adminQAppealSubjectFilter === bk.id ? 'active' : ''}" onclick="SoundFX.click(); adminQAppealSubjectFilter='${bk.id}'; renderTeacherView({ preserveScroll: true });">${bk.icon} ${bk.name}${cnt > 0 ? ` (${toFaNum(cnt)})` : ''}</button>`;
}).join('')}
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="shop-flt-btn ${adminQAppealStatusFilter === 'open' ? 'active' : ''}" onclick="SoundFX.click(); adminQAppealStatusFilter='open'; renderTeacherView({ preserveScroll: true });">همه موارد باز</button>
              <button type="button" class="shop-flt-btn ${adminQAppealStatusFilter === 'pending' ? 'active' : ''}" onclick="SoundFX.click(); adminQAppealStatusFilter='pending'; renderTeacherView({ preserveScroll: true });">⏳ در انتظار بررسی (${toFaNum(pendTotal)})</button>
              <button type="button" class="shop-flt-btn ${adminQAppealStatusFilter === 'replied' ? 'active' : ''}" onclick="SoundFX.click(); adminQAppealStatusFilter='replied'; renderTeacherView({ preserveScroll: true });">✅ بررسی‌شده</button>
            </div>
          </div>

          ${!visibleQ.length
? '<p class="section-sub" style="text-align:center; padding:22px 8px;">فعلاً هیچ اعتراضی به سوالات در این کتاب / فیلتر ثبت نشده است.</p>'
: visibleQ.map(ap => {
const q = ap.questionSnapshot ? applyQuestionOverride(ap.questionSnapshot, adminTeacher) : null;
const stBadge = ap.status === 'replied'
? '<span class="badge-tag badge-open">✅ بررسی شد</span>'
: (ap.status === 'rejected'
? '<span class="badge-tag grade-n">❌ رد شده</span>'
: '<span class="badge-tag grade-a">⏳ جدید</span>');
const clsObj = ap.classId ? DB.teachers.find(t => t.id === ap.classId) : null;
const clsLabel = ap.className || clsObj?.className || '';
const gradeLabel = ap.grade || clsObj?.grade || '';
let ansPreview = '';
if (q) {
if (q.type === 'mcq' && Array.isArray(q.options)) {
ansPreview = q.options.map((opt, oi) => `<div style="${oi === Number(q.ans) ? 'color:var(--primary); font-weight:900;' : 'color:var(--text-muted);'}">${oi === Number(q.ans) ? '✅' : '○'} گزینه ${toFaNum(oi + 1)}: ${renderRichHtml(opt)}</div>`).join('');
} else {
ansPreview = `<div style="color:var(--primary); font-weight:900;">✅ پاسخ ثبت‌شده: ${renderRichHtml((q.accepted || []).join(' ، '))}</div>`;
}
}
return `
                  <div class="q-appeal-card ${ap.status}">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        <strong style="font-size:0.92rem;">👤 ${escapeHtml(ap.studentName)}</strong>
                        <span class="badge-tag" style="background:var(--sky-soft); color:var(--sky); font-size:0.7rem;">📚 ${escapeHtml(ap.subjectName || '')}</span>
                        ${clsLabel ? `<span class="badge-tag badge-lock" style="font-size:0.69rem;">کلاس ${escapeHtml(clsLabel)}${gradeLabel ? ' • پایه ' + escapeHtml(gradeLabel) : ''}</span>` : ''}
                        <span class="section-sub">(${escapeHtml(ap.sourceMode || 'تمرین')})</span>
                      </div>
                      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        ${ap.editedQuestion ? '<span class="q-edited-pill">✏️ اصلاح‌شده</span>' : ''}
                        ${stBadge}
                        <button type="button" class="tbl-act-btn del" title="بستن و پاک کردن" onclick="teacherCloseQuestionAppeal('${ap.id}')">🗑️</button>
                      </div>
                    </div>
                    <div class="section-sub" style="margin-bottom:4px;">عنوان اعتراض: <strong style="color:var(--danger);">${escapeHtml(ap.title || String(ap.topic || '').replace(/^\[سوال\]\s*/, ''))}</strong> • ${escapeHtml(ap.createdAt || '')}</div>
                    ${ap.message ? `<div style="font-size:0.84rem; font-weight:700; margin-bottom:6px;">💬 توضیح دانش‌آموز: ${escapeHtml(ap.message)}</div>` : ''}
                    ${q ? `
                      <div class="q-appeal-preview">
                        <div style="font-weight:900; margin-bottom:5px;">❓ ${renderRichHtml(q.stem)}</div>
                        <div style="font-size:0.8rem;">${ansPreview}</div>
                        ${q.exp ? `<div class="section-sub" style="margin-top:4px;">💡 توضیح فعلی: ${renderRichHtml(q.exp)}</div>` : ''}
                      </div>
                    ` : ''}
                    ${ap.teacherReply ? `<div class="appeal-reply-box" style="margin-bottom:10px;">پاسخ ثبت‌شده شما: ${escapeHtml(ap.teacherReply)}</div>` : ''}
                    <div style="display:flex; gap:7px; flex-wrap:wrap; align-items:center;">
                      <button type="button" class="mini-btn" style="padding:8px 12px; background:rgba(124,58,237,0.14); color:#7c3aed;" onclick="openEditQuestionModal('${ap.id}')">✏️ ویرایش دستی سوال و جواب</button>
                      <input type="text" id="qReplyInp_${ap.id}" class="input-field" style="flex:1; min-width:170px; padding:8px 12px; font-size:0.82rem;" placeholder="پاسخ مدیریت به دانش‌آموز..." value="${escapeHtml(ap.teacherReply || '')}" />
                      <button type="button" class="mini-btn green" style="padding:8px 12px;" onclick="teacherReplyQuestionAppeal('${ap.id}', this)">💬 ارسال پاسخ</button>
                      ${ap.status !== 'rejected' ? `<button type="button" class="mini-btn" style="padding:8px 12px; background:var(--danger-soft); color:var(--danger);" onclick="teacherRejectQuestionAppeal('${ap.id}')">✖️ رد</button>` : ''}
                      <button type="button" class="btn-outline" style="padding:6px 11px; font-size:0.76rem;" onclick="teacherCloseQuestionAppeal('${ap.id}')">🗑️ بستن</button>
                    </div>
                  </div>
                `;
}).join('')}
        </div>
      `;
}
function teacherCloseAppeal(appealId) {
if (isGuestMode()) { openGuestLockedModal('حذف اعتراض'); return; }
const teacher = getCurrentTeacher();
const ap = (teacher?.appeals || []).find(a => a.id === appealId);
if (!ap) return;
ap.closedByTeacher = true;
DataService.save(DB);
SoundFX.whoosh();
renderTeacherView();
showToast('اعتراض بسته و از پنل معلم پاک شد 🗑️');
}
async function handleSaveCloudUrl(e) {
e.preventDefault();
const btn = document.getElementById('saveCloudUrlBtn');
const inp = document.getElementById('adminCloudUrlInput');
const url = inp ? inp.value.trim() : '';
if (!url) {
CloudSync.setUrl('');
renderTeacherView();
showToast(DEFAULT_CLOUD_API_URL ? 'لینک سفارشی پاک شد و به لینک پیش‌فرض سایت بازگشت.' : 'اتصال ابری غیرفعال شد (حالت محلی).');
return;
}
if (!/^https?:\/\/.+/i.test(url)) {
SoundFX.error();
showToast('⚠️ آدرس سرور PocketBase باید با https:// شروع شود!');
return;
}
setBtnLoading(btn, true, 'در حال تست سرور PocketBase...');
try {
const test = await CloudSync.ping(url);
if (!test || !test.ok) {
SoundFX.error();
showToast('❌ ' + (test?.error || 'اتصال برقرار نشد.'));
return;
}
CloudSync.setUrl(url);
SoundFX.unlock();
setBtnLoading(btn, true, 'در حال همگام‌سازی...');
await CloudSync.pull(true, true);
CloudSync.startRealtime();
renderTeacherView();
showToast('⚡ سرور PocketBase متصل و همگام‌سازی لحظه‌ای فعال شد!');
} finally {
if (btn && document.body.contains(btn)) setBtnLoading(btn, false);
}
}
function exportBackupJson() {
SoundFX.click();
const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json;charset=utf-8' });
const a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download = `pelle-pelle-backup-${getTodayKey()}.json`;
a.click();
showToast('فایل پشتیبان دانلود شد 💾');
}
function importBackupJson(event) {
const file = event.target.files && event.target.files[0];
if (!file) return;
const reader = new FileReader();
reader.onload = () => {
try {
const parsed = JSON.parse(reader.result);
if (!Array.isArray(parsed.teachers) || !Array.isArray(parsed.students)) {
SoundFX.error(); showToast('⚠️ فرمت فایل پشتیبان معتبر نیست.'); return;
}
DB = DataService.normalize(parsed);
AuditLog.record({ category: 'security', severity: 'alert', actorRole: 'admin', actorId: currentSession?.id || 't_akbari', actorName: getCurrentTeacher()?.name || 'ادمین', classId: 't_akbari', actionTitle: '💾 بازیابی فایل پشتیبان (JSON)', details: 'کل دیتابیس سایت از یک فایل پشتیبان JSON بازیابی و روی سرور ارسال شد.' });
DataService.save(DB, 'full');
SoundFX.unlock();
renderTeacherView();
showToast('✅ فایل پشتیبان با موفقیت بازیابی شد!');
} catch (err) {
SoundFX.error(); showToast('❌ خطا در خواندن فایل پشتیبان.');
}
};
reader.readAsText(file);
}
function renderAdminCloudTab(adminTeacher) {
if (!adminTeacher.isAdmin) return '';
const curUrl = CloudSync.getUrl();
const connected = CloudSync.isConfigured();
return `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">⚡ سرور اختصاصی زنده (PocketBase روی لیارا)</div>
              <div class="section-sub">همگام‌سازی لحظه‌ای واقعی (Realtime زیر نیم ثانیه) بدون نیاز به فیلترشکن — مناسب ۲٬۰۰۰+ دانش‌آموز هم‌زمان بدون تداخل.</div>
            </div>
            <span class="badge-tag ${connected ? 'badge-open' : 'badge-lock'}">${connected ? (CloudSync.realtimeConnected ? '⚡ زنده (Realtime)' : '🟢 متصل') : '🟡 آفلاین (محلی)'}</span>
          </div>

          <form onsubmit="handleSaveCloudUrl(event)">
            <div class="form-group">
              <label class="form-label">آدرس سرور PocketBase (لیارا یا دامنه‌ی اختصاصی .ir):</label>
              <input type="url" id="adminCloudUrlInput" class="input-field" style="direction:ltr; text-align:left; font-size:0.84rem;" placeholder="https://pelle-api-vxdamptovg.liara.run" value="${escapeHtml(curUrl)}" />
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="submit" id="saveCloudUrlBtn" class="btn-primary btn-teacher" style="flex:1.2;">🔗 تست و ذخیره سرور PocketBase</button>
              ${connected ? `
                <button type="button" class="btn-outline" onclick="runWithBtnLoader(this, 'در حال دریافت...', async () => { await CloudSync.pull(false, true); })">⬇️ دریافت از سرور</button>
                <button type="button" class="btn-outline" onclick="runWithBtnLoader(this, 'در حال ارسال...', () => CloudSync.pushFull(false))">⬆️ ارسال کامل به PocketBase</button>
              ` : ''}
            </div>
          </form>

          ${CloudSync.lastSyncAt ? `<p class="section-sub" style="margin-top:10px;">🕒 آخرین همگام‌سازی موفق: <strong id="adminCloudLastSync">${CloudSync.lastSyncAt}</strong></p>` : ''}
          <p class="section-sub" style="margin-top:6px;">
            👥 آمار دانش‌آموزان این مرورگر: <strong>${toFaNum(DB.students.length)} نفر</strong>
            (کلاس ۶/۱: <strong>${toFaNum(DB.students.filter(s => s.classId === 't_akbari').length)}</strong> •
            کلاس ۴/۲: <strong>${toFaNum(DB.students.filter(s => s.classId === 't_demo4').length)}</strong>)
            ${typeof CloudSync.serverStudentCounts['t_akbari'] === 'number'
? ` | تأییدشده روی سرور (۶/۱): <strong>${toFaNum(CloudSync.serverStudentCounts['t_akbari'])} نفر</strong>`
: ''}
          </p>
          <div style="margin-top:12px; display:flex; flex-direction:column; gap:8px;">
            ${['ششم', 'پنجم', 'چهارم'].map(gk => {
              const m = BANK_MANIFEST[gk];
              const bk = window[m.globalKey];
              const err = BankLoader.errors[gk];
              const bgSt = bk ? 'background:var(--primary-soft); color:var(--primary);' : (err ? 'background:var(--danger-soft); color:var(--danger);' : 'background:var(--sky-soft); color:var(--sky);');
              return `<div class="alert-box" style="margin:0; justify-content:space-between; flex-wrap:wrap; ${bgSt}">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span>${bk ? '♾️' : (err ? '⚠️' : '⚡')}</span>
                  <span>${bk
                    ? `بانک بی‌نهایت <strong>${m.label}</strong> بارگذاری شد: ${toFaNum(bk.totalStaticQuestions)} سوال پایه + موتور بی‌نهایت (۵ کتاب)`
                    : (err
                      ? `فایل <code>${m.file}</code> (${m.label}) در پوشه <code>banks/</code> پیدا نشد!`
                      : `<strong>${m.label}</strong> در حالت <strong>Lazy Load</strong> است (فایل <code>${m.file}</code> هنگام ورود دانش‌آموز یا معلم این پایه خودکار لود می‌شود).`)}</span>
                </div>
                ${bk ? '' : `<button type="button" class="mini-btn" onclick="adminTestLoadGradeBank('${gk}', this)">⬇️ بارگذاری و تست</button>`}
              </div>`;
            }).join('')}
          <div class="alert-box" style="margin:0; background:var(--primary-soft); color:var(--primary);">
            <span>🚀</span>
            <span>معماری ماژولار فعال است — ماژول‌های بارگذاری‌شده تا این لحظه: <strong>${Object.keys(ModuleLoader.loaded).length ? Object.keys(ModuleLoader.loaded).join('، ') : 'فقط core.js'}</strong></span>
          </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">📖 راهنمای راه‌اندازی و انتقال به PocketBase</div></div>
          <div class="note-point"><span class="note-bullet">۱</span><span>وارد پنل مدیریت PocketBase شوید (<code>${escapeHtml(curUrl || DEFAULT_CLOUD_API_URL)}/_/</code>) و از منوی بالا به بخش <strong>Settings ← Import collections</strong> بروید.</span></div>
          <div class="note-point"><span class="note-bullet">۲</span><span>فایل یکپارچه‌ی <strong>pb_schema_merged.json</strong> را انتخاب کنید (تا جدول‌های سیستمی دست‌نخورده بمانند) و روی <strong>Review ← Confirm and import</strong> بزنید تا ۴ جدول <code>classes</code>، <code>students</code>، <code>exam_submissions</code> و <code>appeals</code> ساخته شوند.</span></div>
          <div class="note-point"><span class="note-bullet">۳</span><span>دکمه‌ی <strong>«⬆️ ارسال کامل به PocketBase»</strong> در بالا را یک‌بار بزنید تا همه‌ی کلاس‌ها، دانش‌آموزان و تنظیمات فعلی روی سرور جدید ذخیره شوند.</span></div>
          <div class="note-point"><span class="note-bullet">۴</span><span>از این لحظه هر تغییری در پنل معلم (قفل فصل، اطلاعیه، تکلیف یا اتاق آزمون) در کمتر از نیم ثانیه و بدون رفرش روی گوشی همه‌ی دانش‌آموزان اعمال می‌شود!</span></div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">💾 پشتیبان‌گیری و بازیابی فایل (JSON)</div></div>
          <div style="display:flex; gap:9px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn-outline" onclick="exportBackupJson()">⬇️ دانلود فایل پشتیبان کل سایت</button>
            <label class="btn-outline" style="cursor:pointer;">
              ⬆️ بازیابی از فایل پشتیبان
              <input type="file" accept=".json" style="display:none;" onchange="importBackupJson(event)" />
            </label>
          </div>
        </div>
      `;
}
function openEditTeacherCodeModal() {
if (isGuestMode()) { openGuestLockedModal('تغییر نام کاربری و رمز معلم'); return; }
SoundFX.click();
const teacher = getCurrentTeacher();
if (!teacher) return;
const curUser = getUserUsername(teacher);
const curPass = getUserPassword(teacher);
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
          <div>
            <h3 style="font-size:1.04rem; font-weight:900; display:flex; align-items:center; gap:6px;">${uiIcon('key', 'sm')} ویرایش نام کاربری و رمز عبور معلم</h3>
            <span class="section-sub">نام کاربری باید در کل سایت یکتا (غیرتکراری) باشد</span>
          </div>
          <button class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>
        <form autocomplete="off" onsubmit="handleSaveTeacherOwnCode(event)">
          <div class="form-group">
            <label class="form-label" for="newTeacherOwnUserInput">نام کاربری (۳ تا ۲۴ کاراکتر بدون فاصله):</label>
            <input type="text" minlength="3" maxlength="24" id="newTeacherOwnUserInput" class="input-field auth-user-input" value="${escapeHtml(curUser)}" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="newTeacherOwnPassInput">رمز عبور جدید (۴ تا ۲۴ کاراکتر):</label>
            <div class="pass-field-wrap">
              <input type="text" minlength="4" maxlength="24" id="newTeacherOwnPassInput" class="pass-masked input-field teacher-pass-input" value="${escapeHtml(curPass)}" required  autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-form-type="other" />
              <button type="button" id="tOwnPassEye" class="pass-eye-btn" onclick="togglePassVisibility('newTeacherOwnPassInput', 'tOwnPassEye')" title="نمایش / مخفی کردن رمز">${uiIcon('eye', 'sm')}</button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="newTeacherOwnPassConf">تکرار رمز عبور جدید:</label>
            <div class="pass-field-wrap">
              <input type="text" minlength="4" maxlength="24" id="newTeacherOwnPassConf" class="pass-masked input-field teacher-pass-input" value="${escapeHtml(curPass)}" required  autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-form-type="other" />
              <button type="button" id="tOwnPassConfEye" class="pass-eye-btn" onclick="togglePassVisibility('newTeacherOwnPassConf', 'tOwnPassConfEye')" title="نمایش / مخفی کردن رمز">${uiIcon('eye', 'sm')}</button>
            </div>
          </div>
          <div style="display:flex; gap:8px; margin-top:14px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">انصراف</button>
            <button type="submit" id="saveTeacherCodeBtn" class="btn-primary btn-teacher" style="flex:1.4;">${uiIcon('save', 'sm')} ذخیره اطلاعات ورود</button>
          </div>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
async function handleSaveTeacherOwnCode(e) {
e.preventDefault();
const teacher = getCurrentTeacher();
if (!teacher) return;
const btn = document.getElementById('saveTeacherCodeBtn');
const rawUser = document.getElementById('newTeacherOwnUserInput')?.value || '';
const rawPass = document.getElementById('newTeacherOwnPassInput')?.value || '';
const rawConf = document.getElementById('newTeacherOwnPassConf')?.value || '';
const uCheck = validateUsernameFormat(rawUser);
if (!uCheck.ok) { SoundFX.error(); showToast('⚠️ ' + uCheck.msg); return; }
const pCheck = validatePasswordFormat(rawPass);
if (!pCheck.ok) { SoundFX.error(); showToast('⚠️ ' + pCheck.msg); return; }
if (toEnDigits(rawConf).trim() !== pCheck.value) {
SoundFX.error();
showToast('⚠️ رمز عبور جدید با تکرار آن مطابقت ندارد.');
return;
}
const oldUser = getUserUsername(teacher);
const oldPass = getUserPassword(teacher);
if (uCheck.value === oldUser && pCheck.value === oldPass) { closeActionModal(); return; }
setBtnLoading(btn, true, 'در حال بررسی یکتا بودن نام کاربری...');
try {
if (normalizeUsername(uCheck.value) !== normalizeUsername(oldUser)) {
const dup = await isUsernameTakenAnywhere(uCheck.value, 'teacher', teacher.id);
if (dup) { SoundFX.error(); showToast('⚠️ این نام کاربری قبلاً در سیستم ثبت شده؛ نام کاربری دیگری انتخاب کنید.'); return; }
}
teacher.username = uCheck.value;
teacher.password = pCheck.value;
teacher.code = uCheck.value;
if (!Array.isArray(teacher.codeHistory)) teacher.codeHistory = [];
teacher.codeHistory.unshift({
oldCode: oldUser, newCode: uCheck.value,
changedAt: getCurrentJalaliDateStr() + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
});
AuditLog.record({
category: 'security',
severity: 'warn',
actorRole: teacher.isAdmin ? 'admin' : 'teacher',
actorId: teacher.id,
actorName: teacher.name,
classId: teacher.id,
actionTitle: '🔑 تغییر نام کاربری / رمز معلم',
details: `${teacher.name} اطلاعات ورود پنل معلم را تغییر داد (نام کاربری: ${oldUser} ← ${uCheck.value}).`
});
DataService.save(DB);
SoundFX.unlock();
closeActionModal(false);
renderTeacherView();
showToast(`✅ نام کاربری و رمز عبور شما با موفقیت ذخیره شد!`);
} finally {
setBtnLoading(btn, false);
}
}
function setRewardAdjustMode(mode) {
SoundFX.click();
const inp = document.getElementById('rwAdjMode');
const bR = document.getElementById('rwModeBtnReward');
const bP = document.getElementById('rwModeBtnPenalty');
const sub = document.getElementById('rwAdjSubmitBtn');
const rsn = document.getElementById('rwAdjReason');
if (inp) inp.value = mode;
if (bR) bR.className = 'reward-mode-btn' + (mode === 'reward' ? ' active-reward' : '');
if (bP) bP.className = 'reward-mode-btn' + (mode === 'penalty' ? ' active-penalty' : '');
if (sub) {
sub.className = mode === 'reward' ? 'btn-primary' : 'btn-primary btn-danger';
sub.textContent = mode === 'reward' ? '🌟 ثبت تشویق و ارسال پاپ‌آپ' : '⚠️ ثبت تنبیه (کسر) و ارسال پاپ‌آپ';
}
if (rsn && !rsn.value.trim()) {
rsn.placeholder = mode === 'reward' ? 'مثلاً: مشارکت عالی در کلاس امروز 🌟' : 'مثلاً: انجام ندادن تکلیف یا بی‌نظمی در کلاس';
}
}
function handleTeacherAdjustStudentPoints(e, studentId) {
e.preventDefault();
if (isGuestMode()) { openGuestLockedModal('ثبت تشویق و تنبیه دانش‌آموز'); return; }
const teacher = getCurrentTeacher();
const st = DB.students.find(s => s.id === studentId);
if (!teacher || !st) return;
const mode = document.getElementById('rwAdjMode')?.value === 'penalty' ? 'penalty' : 'reward';
const coinsVal = Math.max(0, Math.min(50000, Math.round(Number(document.getElementById('rwAdjCoins')?.value || 0))));
const xpVal = Math.max(0, Math.min(50000, Math.round(Number(document.getElementById('rwAdjXp')?.value || 0))));
const reasonRaw = (document.getElementById('rwAdjReason')?.value || '').trim();
if (coinsVal <= 0 && xpVal <= 0) {
SoundFX.error();
showToast('⚠️ لطفاً مقدار سکه یا امتیاز (XP) را بیشتر از صفر وارد کنید.');
return;
}
const prevCoins = st.coins || 0;
const prevXp = st.xp || 0;
let coinsDelta = 0;
let xpDelta = 0;
if (mode === 'reward') {
st.coins = prevCoins + coinsVal;
st.xp = prevXp + xpVal;
coinsDelta = coinsVal;
xpDelta = xpVal;
} else {
st.coins = Math.max(0, prevCoins - coinsVal);
st.xp = Math.max(0, prevXp - xpVal);
coinsDelta = st.coins - prevCoins;
xpDelta = st.xp - prevXp;
}
const timeStr = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
const reason = reasonRaw || (mode === 'reward'
? 'تشویق ویژه از طرف معلم بابت تلاش و عملکرد عالی! 🌟'
: 'کسر امتیاز و تذکر آموزشی از طرف معلم.');
if (!Array.isArray(st.rewardAlerts)) st.rewardAlerts = [];
st.rewardAlerts.unshift({
id: 'rw_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
type: mode,
coinsDelta,
xpDelta,
reason,
teacherName: teacher.name,
createdAt: `${getCurrentJalaliDateStr()} ساعت ${timeStr}`,
seen: false
});
if (st.rewardAlerts.length > 20) st.rewardAlerts.length = 20;
AuditLog.record({
category: 'teacher',
severity: (coinsVal >= 1000 || xpVal >= 2000) ? 'warn' : 'info',
actorRole: teacher.isAdmin ? 'admin' : 'teacher',
actorId: teacher.id,
actorName: teacher.name,
classId: teacher.id,
actionTitle: mode === 'reward' ? '🌟 تشویق دستی دانش‌آموز' : '⚠️ تنبیه / کسر امتیاز دانش‌آموز',
details: `${teacher.name} برای «${st.name}» ${coinsDelta !== 0 ? `${coinsDelta > 0 ? '+' : ''}${toFaNum(coinsDelta)} سکه` : ''}${coinsDelta !== 0 && xpDelta !== 0 ? ' و ' : ''}${xpDelta !== 0 ? `${xpDelta > 0 ? '+' : ''}${toFaNum(xpDelta)} تجربه` : ''} ثبت کرد. دلیل: «${reason}» (موجودی جدید: ${toFaNum(st.coins)} سکه | ${toFaNum(st.xp)} XP)`
});
DataService.save(DB);
if (mode === 'reward') SoundFX.buy();
else SoundFX.whoosh();
openProfileModal(studentId);
renderTeacherView({ preserveScroll: true });
showToast(mode === 'reward'
? `🌟 تشویق برای «${st.name}» ثبت شد و به‌صورت پاپ‌آپ برایش ارسال می‌گردد!`
: `⚠️ کسر امتیاز برای «${st.name}» ثبت شد و به‌صورت پاپ‌آپ برایش ارسال می‌گردد!`);
}
function teacherClearBio(studentId) {
const st = DB.students.find(s => s.id === studentId);
if (!st) return;
st.bio = ''; DataService.save(DB); SoundFX.click(); openProfileModal(studentId);
showToast('بیوگرافی دانش‌آموز پاک شد 🧹');
}
let teacherStudentsSearch = '';
let teacherStudentsSort = 'name';
let teacherExamsSubTab = 'rooms';
let teacherAddStudentOpen = false;
const PERSIAN_ALPHA_ORDER = 'اآبپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی';
function normalizeForPersianSort(str) {
return String(str || '')
.trim()
.replace(/ي/g, 'ی')
.replace(/ك/g, 'ک')
.replace(/ة/g, 'ه')
.replace(/[أإآ]/g, 'ا')
.replace(/[\u200c\s]+/g, ' ');
}
function comparePersianNames(a, b) {
const sa = normalizeForPersianSort(a);
const sb = normalizeForPersianSort(b);
const len = Math.min(sa.length, sb.length);
for (let i = 0; i < len; i++) {
if (sa[i] === sb[i]) continue;
const ia = PERSIAN_ALPHA_ORDER.indexOf(sa[i]);
const ib = PERSIAN_ALPHA_ORDER.indexOf(sb[i]);
if (ia !== -1 && ib !== -1) return ia - ib;
if (ia !== -1) return -1;
if (ib !== -1) return 1;
return sa.charCodeAt(i) - sb.charCodeAt(i);
}
return sa.length - sb.length;
}
function setTeacherTab(tab) {
closeTeacherMoreSheet();
if (teacherTab !== tab) SoundFX.whoosh();
else SoundFX.click();
teacherTab = tab;
lbSubjectMenuOpen = false;
if (tab === 'exam_builder' && !ModuleLoader.loaded['exam-builder.js']) {
renderTeacherView();
ModuleLoader.ensure('exam-builder.js').then((ok) => {
if (ok && teacherTab === 'exam_builder') renderTeacherView({ preserveScroll: true });
else if (!ok) showToast('⚠️ فایل js/exam-builder.js پیدا نشد!');
});
} else {
renderTeacherView();
}
window.scrollTo({ top: 0, behavior: 'smooth' });
CloudSync.smartSync();
if (tab === 'admin_logs') AuditLog.fetchFromServer(false);
if (tab === 'online') LivePresence.pullStudentsLiveOnly();
}
function getTeacherTabMeta(tab, teacher, myStudents) {
const map = {
overview:        { ico: 'home',     title: 'خانه (میز کار معلم)', sub: `${teacher.school} • پایه ${teacher.grade} (کلاس ${teacher.className})` },
online:          { ico: 'compass',  title: 'رصد زنده آنلاین‌های کلاس', sub: 'مشاهده لحظه‌ای حضور و فعالیت دانش‌آموزان بدون نیاز به رفرش' },
students:        { ico: 'students', title: `دانش‌آموزان کلاس ${teacher.className}`, sub: `${toFaNum(myStudents.length)} دانش‌آموز (مرتب‌شده به ترتیب حروف الفبا) • جستجو، تشویق و ویرایش` },
leaderboard:     { ico: 'trophy',   title: `جدول امتیازات کلاس ${teacher.className}`, sub: 'رنکینگ تجربه، سکه و زنجیره هم‌کلاسی‌ها • روی هر دانش‌آموز بزنید تا پروفایلش باز شود' },
chapters:        { ico: 'unlock',   title: 'مدیریت فصل‌ها و زنگ تفریح', sub: 'باز و قفل کردن درس‌ها و کنترل دسترسی بازی‌های آموزشی' },
exams:           { ico: 'exam',     title: 'آزمون اصلی زنده و تکالیف', sub: 'ساخت اتاق آزمون ضدتقلب و تعریف تکلیف با تایمر شمارش معکوس' },
exam_builder:    { ico: 'printer',  title: 'آزمون‌ساز مرحله‌ای (PDF)', sub: 'طراحی برگه امتحان استاندارد A4 و کلید پاسخ‌نامه تفصیلی در ۵ مرحله' },
reports:         { ico: 'report',   title: 'کارنامه‌ها و نمودار پیشرفت', sub: 'تحلیل عملکرد فردی و کلاسی + خروجی PDF رسمی' },
admin_q_appeals: { ico: 'flag',     title: 'اعتراضات سوالات (ادمین)', sub: 'بررسی و ویرایش مستقیم سوالات بانک درسی' },
admin_support:   { ico: 'support',  title: 'تیکت‌ها و پشتیبانی (ادمین)', sub: 'پیام‌های معلمان و دانش‌آموزان سراسر سامانه' },
admin_logs:      { ico: 'shield',   title: 'لاگ فعالیت‌ها و امنیت', sub: 'ثبت لحظه‌ای رخدادهای کلیدی و امنیتی سیستم' },
admin_classes:   { ico: 'school',   title: 'مدیریت کلاس‌ها و معلمان', sub: 'ایجاد کلاس مستقل جدید و مشاهده کل کلاس‌های فعال' },
admin_cloud:     { ico: 'cloud',    title: 'سرور ابری PocketBase', sub: 'تنظیمات اتصال زنده، همگام‌سازی و پشتیبان‌گیری' }
};
return map[tab] || map.overview;
}
function buildTeacherRailHtml(teacher, myStudents) {
const onlineNowCount = myStudents.filter(isStudentOnlineNow).length;
const gp = getGradeAppealsOnly(teacher).filter(a => !a.closedByTeacher && a.status === 'pending').length;
const qp = teacher.isAdmin ? getAllAdminQuestionAppeals().filter(a => !a.closedByTeacher && a.status === 'pending').length : 0;
const sp = teacher.isAdmin ? getAllSupportTickets().filter(t => t.status === 'pending').length : 0;
const alertLogs = teacher.isAdmin ? (DB.auditLogs || []).filter(l => l.severity === 'alert').length : 0;
const navBtn = (id, icoHtml, label, badgeHtml = '') => `
        <button type="button" class="tp-nav-item ${teacherTab === id ? 'active' : ''}" data-tp-nav="${id}" onclick="setTeacherTab('${id}')">
          <span class="tp-nav-item-main">${icoHtml}<span>${label}</span></span>
          ${badgeHtml}
        </button>
      `;
return `
        <div class="tp-rail-identity">
          <div class="tp-rail-id-top">
            <span class="tp-rail-class-pill">کلاس ${escapeHtml(teacher.className)} • ${escapeHtml(teacher.grade)}</span>
            ${teacher.isAdmin ? '<span class="tp-rail-class-pill" style="background:rgba(250,204,21,0.28); color:#fef08a;">👑 مدیر</span>' : ''}
          </div>
          <div class="tp-rail-name">${escapeHtml(teacher.name)}</div>
          <div class="tp-rail-school">${escapeHtml(teacher.school)}</div>
          <div class="tp-rail-cred">
            <span style="direction:ltr; overflow:hidden; text-overflow:ellipsis;">@${escapeHtml(getUserUsername(teacher))}</span>
            <button type="button" class="tp-rail-cred-btn" onclick="openEditTeacherCodeModal()">ویرایش رمز</button>
          </div>
        </div>

        <div class="tp-rail-group">کلاس من</div>
        ${navBtn('overview', uiIcon('home', 'sm'), 'خانه (میز کار)', gp > 0 ? `<span class="tp-nav-badge warn" id="tpBadgeGp">${toFaNum(gp)}</span>` : `<span class="tp-nav-badge hidden" id="tpBadgeGp"></span>`)}
        ${navBtn('online', `<span id="liveOnlineDotNav" class="live-dot" style="width:11px; height:11px; margin:0 5px;"></span>`, 'آنلاین‌های زنده', `<span class="tp-nav-badge live" id="liveOnlineCountNav">${toFaNum(onlineNowCount)}</span>`)}
        ${navBtn('students', uiIcon('students', 'sm'), 'دانش‌آموزان', `<span class="tp-nav-badge" id="tpBadgeStuCnt">${toFaNum(myStudents.length)}</span>`)}
        ${navBtn('leaderboard', uiIcon('trophy', 'sm'), 'امتیازات کلاس')}
        ${navBtn('chapters', uiIcon('unlock', 'sm'), 'دسترسی فصل‌ها')}

        <div class="tp-rail-group">آزمون و ارزیابی</div>
        ${navBtn('exams', uiIcon('exam', 'sm'), 'آزمون اصلی و تکالیف')}
        ${navBtn('exam_builder', uiIcon('printer', 'sm'), 'آزمون‌ساز PDF')}
        ${navBtn('reports', uiIcon('report', 'sm'), 'کارنامه‌ها و نمودار')}

        ${teacher.isAdmin ? `
          <div class="tp-rail-group">مدیریت کل (ادمین)</div>
          ${navBtn('admin_q_appeals', uiIcon('flag', 'sm'), 'اعتراضات سوالات', qp > 0 ? `<span class="tp-nav-badge warn" id="tpBadgeQp">${toFaNum(qp)}</span>` : `<span class="tp-nav-badge hidden" id="tpBadgeQp"></span>`)}
          ${navBtn('admin_support', uiIcon('support', 'sm'), 'پشتیبانی و تیکت', sp > 0 ? `<span class="tp-nav-badge warn" id="tpBadgeSp">${toFaNum(sp)}</span>` : `<span class="tp-nav-badge hidden" id="tpBadgeSp"></span>`)}
          ${navBtn('admin_logs', uiIcon('shield', 'sm'), 'لاگ امنیت', alertLogs > 0 ? `<span class="tp-nav-badge warn">${toFaNum(alertLogs)}</span>` : '')}
          ${navBtn('admin_classes', uiIcon('school', 'sm'), 'مدیریت کلاس‌ها')}
          ${navBtn('admin_cloud', uiIcon('cloud', 'sm'), 'سرور PocketBase')}
        ` : ''}
      `;
}
function syncTeacherNavActiveAndBadges(teacher, myStudents) {
document.querySelectorAll('#tpRailNav .tp-nav-item').forEach(btn => {
btn.classList.toggle('active', btn.dataset.tpNav === teacherTab);
});
const stuB = document.getElementById('tpBadgeStuCnt');
if (stuB) stuB.textContent = toFaNum(myStudents.length);
const gp = getGradeAppealsOnly(teacher).filter(a => !a.closedByTeacher && a.status === 'pending').length;
const gpEl = document.getElementById('tpBadgeGp');
if (gpEl) { gpEl.textContent = toFaNum(gp); gpEl.classList.toggle('hidden', gp === 0); }
const onlineNowCount = myStudents.filter(isStudentOnlineNow).length;
const navC = document.getElementById('liveOnlineCountNav');
if (navC) navC.textContent = toFaNum(onlineNowCount);
const navD = document.getElementById('liveOnlineDotNav');
if (navD) navD.classList.remove('off');
const coreMobileTabs = new Set(['overview', 'students', 'exams', 'exam_builder']);
document.querySelectorAll('#teacherMobileDock .tp-dock-btn').forEach(btn => {
const key = btn.dataset.ttab;
if (key === '__more') btn.classList.toggle('active', !coreMobileTabs.has(teacherTab));
else btn.classList.toggle('active', key === teacherTab);
});
const moreAlert = onlineNowCount + (teacher.isAdmin ? getAllAdminQuestionAppeals().filter(a => !a.closedByTeacher && a.status === 'pending').length + getAllSupportTickets().filter(t => t.status === 'pending').length : 0);
const dockBdg = document.getElementById('tpDockMoreBadge');
if (dockBdg) {
dockBdg.textContent = toFaNum(moreAlert);
dockBdg.classList.toggle('hidden', moreAlert === 0);
}
}
function toggleTeacherMoreSheet() {
const sheet = document.getElementById('teacherMoreSheet');
if (!sheet) return;
if (!sheet.classList.contains('hidden')) { closeTeacherMoreSheet(); return; }
SoundFX.click();
const teacher = getCurrentTeacher();
if (!teacher) return;
const myStudents = DB.students.filter(s => s.classId === teacher.id);
const onlineNowCount = myStudents.filter(isStudentOnlineNow).length;
const qp = teacher.isAdmin ? getAllAdminQuestionAppeals().filter(a => !a.closedByTeacher && a.status === 'pending').length : 0;
const sp = teacher.isAdmin ? getAllSupportTickets().filter(t => t.status === 'pending').length : 0;
const tile = (id, icoHtml, label, badge = '') => `
        <button type="button" class="tp-sheet-tile ${teacherTab === id ? 'active' : ''}" onclick="setTeacherTab('${id}')">
          <span style="display:flex; align-items:center; gap:8px;">${icoHtml}<span>${label}</span></span>
          ${badge}
        </button>
      `;
sheet.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
          <div>
            <strong style="font-size:0.98rem;">بخش‌های بیشتر پنل معلم</strong>
            <div class="section-sub">${escapeHtml(teacher.school)} • کلاس ${escapeHtml(teacher.className)}</div>
          </div>
          <button type="button" class="icon-btn" style="width:34px; height:34px;" onclick="closeTeacherMoreSheet()">✕</button>
        </div>
        <div class="tp-sheet-grid">
          ${tile('leaderboard', uiIcon('trophy', 'sm'), 'امتیازات کلاس')}
          ${tile('online', `<span class="live-dot" style="width:11px; height:11px;"></span>`, 'آنلاین‌های زنده', `<span id="tpSheetOnlineCount" class="badge-tag badge-open">${toFaNum(onlineNowCount)}</span>`)}
          ${tile('chapters', uiIcon('unlock', 'sm'), 'دسترسی فصل‌ها')}
          ${tile('reports', uiIcon('report', 'sm'), 'کارنامه‌ها و نمودار')}
          <button type="button" class="tp-sheet-tile" style="grid-column: 1 / -1;" onclick="closeTeacherMoreSheet(); openEditTeacherCodeModal();">
            <span style="display:flex; align-items:center; gap:8px;">${uiIcon('key', 'sm')}<span>ویرایش نام کاربری و رمز عبور معلم</span></span>
          </button>
        </div>
        ${teacher.isAdmin ? `
          <div class="tp-rail-group" style="margin-top:12px;">ابزارهای مدیر سایت</div>
          <div class="tp-sheet-grid">
            ${tile('admin_q_appeals', uiIcon('flag', 'sm'), 'اعتراضات سوالات', qp > 0 ? `<span class="badge-tag grade-a">${toFaNum(qp)}</span>` : '')}
            ${tile('admin_support', uiIcon('support', 'sm'), 'پشتیبانی', sp > 0 ? `<span class="badge-tag grade-a">${toFaNum(sp)}</span>` : '')}
            ${tile('admin_logs', uiIcon('shield', 'sm'), 'لاگ امنیت')}
            ${tile('admin_classes', uiIcon('school', 'sm'), 'مدیریت کلاس‌ها')}
            ${tile('admin_cloud', uiIcon('cloud', 'sm'), 'سرور PocketBase')}
          </div>
        ` : ''}
      `;
document.getElementById('teacherMoreBackdrop')?.classList.remove('hidden');
sheet.classList.remove('hidden');
sheet.setAttribute('aria-hidden', 'false');
}
function renderTeacherLeaderboardTab(teacher, myStudents) {
const sorted = [...myStudents].sort((a, b) => {
if (lbMode === 'coins') return (b.coins || 0) - (a.coins || 0);
if (lbMode === 'streak') return (b.streak || 0) - (a.streak || 0);
if (lbSubjectFilter !== 'all') return (b.subjectXp?.[lbSubjectFilter] || 0) - (a.subjectXp?.[lbSubjectFilter] || 0);
return (b.xp || 0) - (a.xp || 0);
});
const getMetricText = (st) => {
if (lbMode === 'coins') return `🪙 ${toFaNum(st.coins || 0)}`;
if (lbMode === 'streak') return `🔥 ${toFaNum(st.streak || 0)} روز`;
const v = lbSubjectFilter === 'all' ? (st.xp || 0) : (st.subjectXp?.[lbSubjectFilter] || 0);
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
          <button type="button" class="lb-subj-dd-btn ${lbSubjectMenuOpen ? 'open' : ''}" onclick="event.stopPropagation(); SoundFX.click(); lbSubjectMenuOpen=!lbSubjectMenuOpen; renderTeacherView({preserveScroll:true});">
            <span>📚 فیلتر درس: <strong>${curLbSubjLabel}</strong></span>
            <span class="lb-subj-dd-arrow">▾</span>
          </button>
          ${lbSubjectMenuOpen ? `
            <div class="lb-subj-dd-menu" onclick="event.stopPropagation()">
              <button type="button" class="lb-subj-dd-item ${lbSubjectFilter === 'all' ? 'active' : ''}" onclick="SoundFX.click(); lbSubjectFilter='all'; lbSubjectMenuOpen=false; renderTeacherView({preserveScroll:true});">🌟 کل دروس</button>
              ${SUBJECTS.map(s => `<button type="button" class="lb-subj-dd-item ${lbSubjectFilter === s.id ? 'active' : ''}" onclick="SoundFX.click(); lbSubjectFilter='${s.id}'; lbSubjectMenuOpen=false; renderTeacherView({preserveScroll:true});">${s.icon} ${s.name}</button>`).join('')}
            </div>
          ` : ''}
        </div>
      ` : '';
const cardsHtml = sorted.length ? sorted.map((st, idx) => {
const pos = idx + 1;
const posCls = pos === 1 ? 'top1' : pos === 2 ? 'top2' : pos === 3 ? 'top3' : '';
const xpVal = lbSubjectFilter === 'all' ? (st.xp || 0) : (st.subjectXp?.[lbSubjectFilter] || 0);
const cardThemeCls = getLbThemeCls(st);
return `
          <div class="lb-card ${cardThemeCls}" onclick="openProfileModal('${st.id}')">
            ${st.bannerTheme && st.bannerTheme !== 'default' ? renderLiveBannerFx(st.bannerTheme) : ''}
            <div class="lb-card-top">
              <div class="lb-pos ${posCls}">${toFaNum(pos)}</div>
              ${renderAvatar(st.avatarConfig, 'lb-avatar')}
              <div class="lb-identity">
                <div class="lb-fullname">
                  <span class="${getFontClass(st.nameStyle)}">${escapeHtml(st.name)}</span>
                </div>
              </div>
              ${renderRankShield(st.xp, 'sm')}
            </div>
            <div class="lb-stats-strip">
              <div class="lb-stat-box ${lbMode === 'xp' ? 'hl-xp' : ''}">⭐ ${toFaNum(xpVal)} تجربه</div>
              <div class="lb-stat-box ${lbMode === 'coins' ? 'hl-coin' : ''}">🪙 ${toFaNum(st.coins || 0)} سکه</div>
              <div class="lb-stat-box ${lbMode === 'streak' ? 'hl-streak' : ''}">🔥 ${toFaNum(st.streak || 0)} روز</div>
            </div>
          </div>
        `;
}).join('') : '<p class="section-sub" style="text-align:center; padding:18px;">هنوز دانش‌آموزی در این کلاس ثبت نشده است.</p>';
return `
        <div class="card" data-tour="leaderboard-card">
          <div class="card-header">
            <div>
              <div class="card-title">${uiIcon('trophy', 'md')} جدول امتیازات کلاس ${escapeHtml(teacher.className)}</div>
              <div class="section-sub">${toFaNum(myStudents.length)} دانش‌آموز • روی هر کارت بزنید تا پروفایل و بخش تشویق/تنبیه باز شود</div>
            </div>
          </div>

          <div class="lb-mode-grid">
            <button type="button" class="lb-mode-btn ${lbMode === 'xp' ? 'active' : ''}" onclick="SoundFX.whoosh(); lbMode='xp'; lbSubjectMenuOpen=false; renderTeacherView({preserveScroll:true});">🏆 رنک و تجربه</button>
            <button type="button" class="lb-mode-btn ${lbMode === 'coins' ? 'active' : ''}" onclick="SoundFX.whoosh(); lbMode='coins'; lbSubjectMenuOpen=false; renderTeacherView({preserveScroll:true});">🪙 برترین سکه</button>
            <button type="button" class="lb-mode-btn ${lbMode === 'streak' ? 'active' : ''}" onclick="SoundFX.whoosh(); lbMode='streak'; lbSubjectMenuOpen=false; renderTeacherView({preserveScroll:true});">🔥 زنجیره</button>
          </div>

          ${subjectFilterHtml}
          ${podiumHtml}
          <div>${cardsHtml}</div>
        </div>
      `;
}
function renderTeacherView(opts = {}) {
syncActiveCurriculum();
const teacher = getCurrentTeacher();
if (!teacher) { logout(); return; }
const _prevScrollY = window.scrollY;
const topTitleEl = document.getElementById('topTitle'); topTitleEl.textContent = `پله پله | ${teacher.name}`; topTitleEl.classList.remove('brand-fancy');
document.getElementById('topSubtitle').textContent = `${teacher.school} • پایه ${teacher.grade} (کلاس ${teacher.className})`;
const myStudents = DB.students.filter(s => s.classId === teacher.id);
captureTabScrolls();
let bodyHtml = '';
if (teacherTab === 'overview') bodyHtml = renderTeacherOverview(teacher, myStudents);
else if (teacherTab === 'online') bodyHtml = renderTeacherOnlineTab(teacher, myStudents);
else if (teacherTab === 'students') bodyHtml = renderTeacherStudents(teacher, myStudents);
else if (teacherTab === 'leaderboard') bodyHtml = renderTeacherLeaderboardTab(teacher, myStudents);
else if (teacherTab === 'chapters') bodyHtml = renderTeacherChapters(teacher);
else if (teacherTab === 'exams') bodyHtml = renderTeacherExams(teacher);
else if (teacherTab === 'exam_builder') bodyHtml = (typeof renderTeacherExamBuilder === 'function')
? renderTeacherExamBuilder(teacher)
: '<div class="card" style="text-align:center; padding:34px 18px;"><div style="font-size:2.2rem; margin-bottom:10px;">🖨️</div><h3>در حال بارگذاری آزمون‌ساز حرفه‌ای PDF...</h3><p class="section-sub" style="margin-top:6px;">فقط یک لحظه صبر کنید (Lazy Load)</p></div>';
else if (teacherTab === 'reports') bodyHtml = renderTeacherReports(teacher, myStudents);
else if (teacherTab === 'admin_q_appeals' && teacher.isAdmin) bodyHtml = renderAdminQuestionAppealsTab(teacher);
else if (teacherTab === 'admin_support' && teacher.isAdmin) bodyHtml = renderAdminSupportTab(teacher);
else if (teacherTab === 'admin_logs' && teacher.isAdmin) bodyHtml = renderAdminLogsTab(teacher);
else if (teacherTab === 'admin_classes' && teacher.isAdmin) bodyHtml = renderAdminClassesTab(teacher);
else if (teacherTab === 'admin_cloud' && teacher.isAdmin) bodyHtml = renderAdminCloudTab(teacher);
const meta = getTeacherTabMeta(teacherTab, teacher, myStudents);
const contextActionHtml = teacherTab === 'students'
? `<button type="button" class="btn-primary btn-teacher" style="width:auto; padding:9px 14px; font-size:0.82rem;" onclick="SoundFX.click(); teacherAddStudentOpen=!teacherAddStudentOpen; renderTeacherView({preserveScroll:true});">${uiIcon('plus', 'xs')} ${teacherAddStudentOpen ? 'بستن فرم' : 'دانش‌آموز جدید'}</button>`
: (teacherTab === 'online'
? `<button type="button" class="btn-outline" style="padding:8px 13px;" onclick="runWithBtnLoader(this, 'در حال بروزرسانی...', () => LivePresence.refreshTeacherOnline(false))">${uiIcon('refresh', 'xs')} بروزرسانی زنده</button>`
: '');
const headHtml = teacherTab === 'overview' ? '' : `
        <div class="tp-workspace-head">
          <div>
            <div class="tp-ws-title">${teacherTab === 'online' ? '<span class="live-dot" style="width:12px; height:12px;"></span>' : uiIcon(meta.ico, 'md')}<span>${escapeHtml(meta.title)}</span></div>
            <div class="tp-ws-sub">${escapeHtml(meta.sub)}</div>
          </div>
          ${contextActionHtml ? `<div class="tp-ws-actions">${contextActionHtml}</div>` : ''}
        </div>
      `;
const _tContainer = document.getElementById('mainContent');
const existingShell = document.getElementById('tpStudioShell');
const _nextInner = renderGuestBannerHtml() + headHtml + bodyHtml;
if (existingShell && _tpMountedTeacherId === teacher.id) {
syncTeacherNavActiveAndBadges(teacher, myStudents);
if (opts && opts.fromBackground && _nextInner === _lastMainRenderedHtml) {
return;
}
const wsEl = document.getElementById('tpWorkspaceBody');
if (wsEl) {
wsEl.innerHTML = _nextInner;
_lastMainRenderedHtml = _nextInner;
restoreTabScrolls();
if (opts && opts.preserveScroll) window.scrollTo(0, _prevScrollY);
return;
}
}
_tpMountedTeacherId = teacher.id;
_tContainer.innerHTML = `
        <div id="tpStudioShell" class="tp-shell">
          <aside id="tpRailNav" class="tp-rail" aria-label="منوی پنل معلم">
            ${buildTeacherRailHtml(teacher, myStudents)}
          </aside>
          <section class="tp-canvas">
            <div id="tpWorkspaceBody">${_nextInner}</div>
          </section>
        </div>
      `;
_lastMainRenderedHtml = _nextInner;
syncTeacherNavActiveAndBadges(teacher, myStudents);
restoreTabScrolls();
if (opts && opts.preserveScroll) window.scrollTo(0, _prevScrollY);
}
function renderTeacherOverview(teacher, myStudents) {
const totalXp = myStudents.reduce((sum, s) => sum + (s.xp || 0), 0);
const avgXp = myStudents.length ? Math.round(totalXp / myStudents.length) : 0;
const openChaptersCount = Object.values(teacher.chapterLocks || {}).flat().filter(Boolean).length;
const activeRoomsCnt = (teacher.examRooms || []).filter(r => r.active).length;
const activeAsgsCnt = (teacher.assignments || []).filter(a => !isAssignmentExpired(a)).length;
const onlineNowCount = myStudents.filter(isStudentOnlineNow).length;
const top3 = [...myStudents].sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 3);
const visibleAppeals = getGradeAppealsOnly(teacher).filter(a => !a.closedByTeacher);
const pendAppeals = visibleAppeals.filter(a => a.status === 'pending').length;
return `
        <!-- Cheerful Class Welcome Hero -->
        <div class="tp-hero">
          <div class="tp-hero-info">
            <h2>سلام ${escapeHtml(teacher.name)} 👋</h2>
            <div class="tp-hero-meta">
              <span class="tp-hero-pill">${escapeHtml(teacher.school)}</span>
              <span class="tp-hero-pill">پایه ${escapeHtml(teacher.grade)} — کلاس ${escapeHtml(teacher.className)}</span>
              ${teacher.isAdmin ? '<span class="tp-hero-pill" style="color:#fef08a;">👑 مدیر سامانه</span>' : ''}
            </div>
          </div>

          <div class="tp-hero-right">
            <div class="tp-cred-chip">
              <div class="tp-cred-lines">
                <div class="tp-cred-user">@${escapeHtml(getUserUsername(teacher))}</div>
                <div class="tp-cred-pass">${teacherDashCodeVisible ? escapeHtml(getUserPassword(teacher)) : '•'.repeat(Math.max(4, getUserPassword(teacher).length))}</div>
              </div>
              <button type="button" class="tp-rail-cred-btn" style="padding:5px 7px;" onclick="toggleTeacherDashCode()" title="نمایش / مخفی کردن رمز">${uiIcon(teacherDashCodeVisible ? 'eyeOff' : 'eye', 'xs')}</button>
              <button type="button" class="tp-rail-cred-btn" style="padding:5px 9px;" onclick="openEditTeacherCodeModal()" title="ویرایش نام کاربری و رمز">${uiIcon('edit', 'xs')}</button>
            </div>
            <button type="button" class="tp-live-pill-btn" onclick="setTeacherTab('online')" title="ورود به رصد زنده دانش‌آموزان">
              <span id="tpHeroOnlineDot" class="live-dot"></span>
              <span><strong id="tpHeroOnlineCount">${toFaNum(onlineNowCount)}</strong> نفر آنلاین</span>
            </button>
          </div>
        </div>

        <!-- Cheerful Differentiated 4-Color KPI Strip -->
        <div class="tp-kpi-grid" data-tour="t-overview-stats">
          <div class="tp-kpi-card kpi-sky clickable" onclick="setTeacherTab('students')">
            <div class="tp-kpi-top"><span>دانش‌آموزان کلاس</span>${uiIcon('students', 'sm')}</div>
            <div class="tp-kpi-val">${toFaNum(myStudents.length)} نفر</div>
            <div class="tp-kpi-foot">لیست و تشویق ←</div>
          </div>
          <div class="tp-kpi-card kpi-green clickable" onclick="setTeacherTab('chapters')">
            <div class="tp-kpi-top"><span>فصل‌های باز کتاب‌ها</span>${uiIcon('unlock', 'sm')}</div>
            <div class="tp-kpi-val">${toFaNum(openChaptersCount)} فصل</div>
            <div class="tp-kpi-foot">باز / قفل فصل‌ها ←</div>
          </div>
          <div class="tp-kpi-card kpi-indigo clickable" onclick="setTeacherTab('exams')">
            <div class="tp-kpi-top"><span>آزمون و تکلیف فعال</span>${uiIcon('exam', 'sm')}</div>
            <div class="tp-kpi-val">${toFaNum(activeRoomsCnt + activeAsgsCnt)} مورد</div>
            <div class="tp-kpi-foot">${toFaNum(activeRoomsCnt)} آزمون • ${toFaNum(activeAsgsCnt)} تکلیف</div>
          </div>
          <div class="tp-kpi-card kpi-amber clickable" onclick="setTeacherTab('leaderboard')">
            <div class="tp-kpi-top"><span>میانگین تجربه کلاس</span>${uiIcon('trophy', 'sm')}</div>
            <div class="tp-kpi-val">${toFaNum(avgXp)} XP</div>
            <div class="tp-kpi-foot">جدول امتیازات ←</div>
          </div>
        </div>

        <!-- Cheerful 4-Color 1-Click Command Shortcuts -->
        <div class="tp-quick-grid">
          <button type="button" class="tp-quick-btn q-sky" onclick="setTeacherTab('exam_builder')">
            <span class="tp-quick-ico">${uiIcon('printer', 'md')}</span>
            <div><strong>آزمون‌ساز PDF</strong><span>ساخت برگه در ۵ مرحله</span></div>
          </button>
          <button type="button" class="tp-quick-btn q-indigo" onclick="teacherExamsSubTab='rooms'; setTeacherTab('exams');">
            <span class="tp-quick-ico">${uiIcon('exam', 'md')}</span>
            <div><strong>اتاق آزمون زنده</strong><span>آزمون ضدتقلب کلاسی</span></div>
          </button>
          <button type="button" class="tp-quick-btn q-amber" onclick="teacherExamsSubTab='assignments'; setTeacherTab('exams');">
            <span class="tp-quick-ico">${uiIcon('practice', 'md')}</span>
            <div><strong>تعریف تکلیف جدید</strong><span>با تایمر و پاداش خودکار</span></div>
          </button>
          <button type="button" class="tp-quick-btn q-green" onclick="setTeacherTab('reports')">
            <span class="tp-quick-ico">${uiIcon('report', 'md')}</span>
            <div><strong>کارنامه و نمودار</strong><span>گزارش PDF پیشرفت</span></div>
          </button>
        </div>

        <!-- Main 2-Column Studio Bento Workspace -->
        <div class="tp-bento-2">
          <div>
            <div class="card" data-tour="t-bulletin">
              <div class="card-header">
                <div>
                  <div class="card-title">${uiIcon('megaphone', 'md')} تابلو اعلانات کلاس ${escapeHtml(teacher.className)}</div>
                  <div class="section-sub">پیام شما فوراً بالای صفحه خانه همه دانش‌آموزان نمایش داده می‌شود.</div>
                </div>
                ${(teacher.announcement && teacher.announcement.text)
? `<span class="badge-tag badge-open">🟢 فعال روی خانه</span>`
: `<span class="badge-tag badge-lock">خالی</span>`}
              </div>
              <form onsubmit="handleSaveClassAnnouncement(event)">
                <textarea id="classAnnouncementInput" class="input-field" rows="2" placeholder="مثلاً: فردا امتحان علوم فصل ۴ داریم؛ لطفاً درس‌نامه جیبی و فلش‌کارت‌ها را مرور کنید!">${escapeHtml((teacher.announcement && teacher.announcement.text) || '')}</textarea>
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;">
                  <button type="submit" class="btn-primary btn-teacher" style="width:auto; flex:1;">${uiIcon('megaphone', 'sm')} انتشار اطلاعیه کلاس</button>
                  ${(teacher.announcement && teacher.announcement.text)
? `<button type="button" class="btn-outline" style="color:var(--danger); border-color:rgba(239,68,68,0.4);" onclick="clearClassAnnouncement()">${uiIcon('trash', 'sm')} حذف</button>`
: ''}
                </div>
                ${(teacher.announcement && teacher.announcement.updatedAt)
? `<div class="section-sub" style="margin-top:7px;">🕒 آخرین انتشار: <strong>${escapeHtml(teacher.announcement.updatedAt)}</strong></div>`
: ''}
              </form>
            </div>

            <div class="card" data-tour="t-grade-appeals">
              <div class="card-header">
                <div>
                  <div class="card-title">${uiIcon('flag', 'md')} اعتراضات نمره و کارنامه</div>
                  <div class="section-sub">پاسخ دهید، اعتراض را رد کنید یا نمره کارنامه را اصلاح نمایید.</div>
                </div>
                <span class="badge-tag ${pendAppeals > 0 ? 'grade-a' : 'badge-open'}">${toFaNum(pendAppeals)} در انتظار بررسی</span>
              </div>

              ${!visibleAppeals.length
? '<div style="text-align:center; padding:18px 10px; color:var(--text-muted); font-size:0.84rem; font-weight:700;">فعلاً هیچ اعتراض نمره یا کارنامه‌ای در کلاس ثبت نشده است ✨</div>'
: visibleAppeals.map(ap => {
const stBadge = ap.status === 'replied'
? '<span class="badge-tag badge-open">✅ پاسخ داده شد</span>'
: (ap.status === 'rejected'
? '<span class="badge-tag grade-n">❌ رد شده</span>'
: '<span class="badge-tag grade-a">⏳ جدید</span>');
return `
                      <div class="appeal-card ${ap.status}">
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                          <div>
                            <strong style="font-size:0.92rem;">${escapeHtml(ap.studentName)}</strong>
                            <span class="section-sub"> • ${escapeHtml(ap.reportTitle)} (${toFaNum(ap.reportPercent)}٪)</span>
                          </div>
                          <div style="display:flex; align-items:center; gap:6px;">
                            ${stBadge}
                            <button class="tbl-act-btn del" title="بستن و حذف این اعتراض" onclick="teacherCloseAppeal('${ap.id}')">${uiIcon('trash', 'sm')}</button>
                          </div>
                        </div>
                        <div class="section-sub" style="margin-bottom:4px;">موضوع: <strong>${escapeHtml(ap.topic)}</strong> • ${escapeHtml(ap.createdAt || '')}</div>
                        <div style="font-size:0.85rem; font-weight:700; margin-bottom:10px;">💬 ${escapeHtml(ap.message)}</div>
                        ${ap.teacherReply ? `<div class="appeal-reply-box" style="margin-bottom:10px;">پاسخ شما: ${escapeHtml(ap.teacherReply)}</div>` : ''}
                        <div style="display:flex; gap:7px; flex-wrap:wrap; align-items:center;">
                          <input type="text" id="replyInp_${ap.id}" class="input-field" style="flex:1; min-width:170px; padding:8px 11px; font-size:0.83rem;" placeholder="پاسخ معلم به دانش‌آموز..." value="${escapeHtml(ap.teacherReply || '')}" />
                          <button class="mini-btn green" style="padding:8px 11px;" onclick="teacherReplyAppeal('${ap.id}', this)">ارسال پاسخ</button>
                          <button class="mini-btn" style="padding:8px 11px;" onclick="teacherOpenAppealReport('${ap.studentId}', '${escapeHtml(ap.reportId)}', '${escapeHtml(ap.reportTitle)}')">اصلاح نمره</button>
                          ${ap.status !== 'rejected' ? `<button class="mini-btn" style="padding:8px 10px; background:var(--danger-soft); color:var(--danger);" onclick="teacherRejectAppeal('${ap.id}')">رد</button>` : ''}
                        </div>
                      </div>
                    `;
}).join('')}
            </div>
          </div>

          <div>
            <div class="card">
              <div class="card-header">
                <div class="card-title">${uiIcon('trophy', 'md')} برترین‌های کلاس</div>
                <button type="button" class="mini-btn" onclick="setTeacherTab('leaderboard')">جدول امتیازات ←</button>
              </div>
              ${top3.length ? top3.map((st, idx) => `
                <div class="tp-top3-row" onclick="openProfileModal('${st.id}')" title="باز کردن پروفایل و تشویق/تنبیه">
                  <div class="tp-top3-left">
                    <span class="lb-pos ${idx === 0 ? 'top1' : (idx === 1 ? 'top2' : 'top3')}">${toFaNum(idx + 1)}</span>
                    ${renderAvatar(st.avatarConfig, 'online-av')}
                    <div style="min-width:0; flex:1;">
                      <div style="font-size:0.88rem; font-weight:900; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(st.name)}</div>
                      <div class="section-sub" style="font-size:0.72rem;">${toFaNum(st.xp || 0)} XP • ${toFaNum(st.coins || 0)} سکه</div>
                    </div>
                  </div>
                  ${renderRankShield(st.xp, 'sm')}
                </div>
              `).join('') : '<p class="section-sub">هنوز دانش‌آموزی در این کلاس ثبت نشده است.</p>'}
            </div>

            <div class="card">
              <div class="card-header">
                <div class="card-title">${uiIcon('settings', 'md')} ابزارهای مدیریت کلاس</div>
              </div>
              <div style="display:flex; flex-direction:column; gap:9px;">
                <button type="button" class="btn-outline" style="width:100%; justify-content:space-between;" onclick="openEditTeacherCodeModal()">
                  <span style="display:flex; align-items:center; gap:8px;">${uiIcon('key', 'sm')}<span>تغییر نام کاربری و رمز معلم</span></span>
                  <span>‹</span>
                </button>
                <button type="button" class="btn-primary btn-danger" style="width:100%; margin-top:4px;" onclick="openResetDataModal()">
                  ${uiIcon('broom', 'sm')} صفر کردن انتخابی اطلاعات کلاس
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
}
function simulateDemoScores() {
SoundFX.unlock();
const teacher = getCurrentTeacher();
const myStudents = DB.students.filter(s => s.classId === teacher.id);
const sampleXps = [21800, 14600, 8900, 5100, 2450, 1020, 350];
const pick = (arr, i) => arr[i % arr.length].id;
const sampleBgs = ['gold', 'galaxy', 'fire', 'thunder', 'ice', 'aurora', 'default'];
const sampleFts = ['gold', 'fire', 'glow', 'ice', 'normal'];
const sampleBios = [
'هدفم رسیدن به سپر سفید طلایی و قبولی تیزهوشان! 🚀👑',
'عاشق بی‌ام‌و، پرسپولیس و ریاضی ششم 🚗⚽',
'زنجیره تمرین روزانه‌ام رو هیچ‌وقت نمی‌شکنم 🔥',
'طرفدار بنز و نیسان GT-R 🏎️⚡',
'سپرم گدازه‌ای شد! 🔥🖤',
'برنامه پله پله عالیه! 🌟',
'عاشق استقلال و علوم تجربی 💙🔬'
];
myStudents.forEach((st, idx) => {
const xp = idx < sampleXps.length ? sampleXps[idx] : Math.floor(Math.random() * 14000);
const bg = sampleBgs[idx % sampleBgs.length];
const ft = sampleFts[idx % sampleFts.length];
st.xp = xp;
st.coins = Math.floor(xp * 0.4) + 950;
st.streak = Math.floor(Math.random() * 19) + 1;
if (idx >= myStudents.length - 2) {
st.avatarConfig = createBlankAvatarConfig();
st.ownedParts = [...DEFAULT_FREE_PARTS];
} else {
const cfg = {
blank: false,
bg: pick(AVATAR_PARTS.bg, idx),
skin: pick(AVATAR_PARTS.skin, idx),
eyes: pick(AVATAR_PARTS.eyes, idx),
nose: pick(AVATAR_PARTS.nose, idx),
mouth: pick(AVATAR_PARTS.mouth, idx),
hair: pick(AVATAR_PARTS.hair, idx + 1),
glasses: pick(AVATAR_PARTS.glasses, idx),
outfit: pick(AVATAR_PARTS.outfit, idx)
};
st.avatarConfig = cfg;
st.ownedParts = Array.from(new Set([...DEFAULT_FREE_PARTS, cfg.bg, cfg.skin, cfg.eyes, cfg.nose, cfg.mouth, cfg.hair, cfg.glasses, cfg.outfit]));
}
st.bannerTheme = bg;
st.ownedBanners = Array.from(new Set(['default', bg]));
st.nameStyle = ft;
st.ownedFonts = Array.from(new Set(['normal', ft]));
st.bio = sampleBios[idx % sampleBios.length];
st.subjectXp = { math: Math.round(xp*0.3), farsi: Math.round(xp*0.2), science: Math.round(xp*0.25), hedyeh: Math.round(xp*0.15), social: Math.round(xp*0.1) };
const bScore = Math.min(95, Math.max(45, Math.round(58 + (idx % 5) * 7 + Math.random() * 14)));
const mkDet = (sid, okCount) => {
const qs = (LEARNING_BANK[sid] && LEARNING_BANK[sid][0] && LEARNING_BANK[sid][0].questions) || [];
return qs.slice(0, 3).map((q, qi) => {
const isOk = qi < okCount;
const pickOpt = q.type === 'mcq' ? (isOk ? q.ans : (q.ans + 1) % q.options.length) : null;
return {
type: q.type,
stem: q.stem,
options: q.options || null,
ans: q.ans,
selectedOpt: pickOpt,
userAnsText: isOk ? (q.type === 'mcq' ? q.options[q.ans] : q.accepted[0]) : (q.type === 'mcq' ? q.options[pickOpt] : 'پاسخ نادرست'),
correctAnsText: q.type === 'mcq' ? q.options[q.ans] : q.accepted[0],
ok: isOk,
qid: q.id,
typoForgiven: false,
exp: q.exp,
detailedExp: q.detailedExp || ''
};
});
};
st.streakIce = 1;
st.streakFrozen = idx === 1;
st.lastActiveDate = idx === 0 ? getTodayKey() : getYesterdayKey();
st.reports = [
{ id: 'd1_' + idx, title: 'شبیه‌ساز ریاضی (سطح متوسط)', subjectId: 'math', percent: Math.min(100, bScore + 8), correct: 3, total: 3, month: 'دی', date: '۲ دی ۱۴۰۵', details: mkDet('math', 3) },
{ id: 'd2_' + idx, title: 'شبیه‌ساز علوم تجربی (سطح متوسط)', subjectId: 'science', percent: Math.min(100, bScore + 2), correct: 2, total: 3, month: 'آذر', date: '۱۸ آذر ۱۴۰۵', details: mkDet('science', 2) },
{ id: 'd3_' + idx, title: 'شبیه‌ساز ریاضی (سطح آسان)', subjectId: 'math', percent: Math.max(35, bScore - 6), correct: 2, total: 3, month: 'آبان', date: '۲۰ آبان ۱۴۰۵', details: mkDet('math', 2) },
{ id: 'd4_' + idx, title: 'شبیه‌ساز فارسی (سطح متوسط)', subjectId: 'farsi', percent: Math.max(38, bScore - 10), correct: 2, total: 3, month: 'مهر', date: '۲۵ مهر ۱۴۰۵', details: mkDet('farsi', 2) }
];
});
DataService.save(DB);
renderTeacherView();
showToast('تمام ۷ سپر، فونت‌ها و پس‌زمینه‌های انیمیشنی برای تست آماده شدند! 🎉');
}
function resetClassScores() {
SoundFX.click();
const teacher = getCurrentTeacher();
DB.students.filter(s => s.classId === teacher.id).forEach((st, i) => {
st.xp = 0; st.coins = 50; st.streak = 1;
st.avatarConfig = createBlankAvatarConfig();
st.ownedParts = [...DEFAULT_FREE_PARTS];
st.bannerTheme = 'default'; st.ownedBanners = ['default'];
st.nameStyle = 'normal'; st.ownedFonts = ['normal'];
st.bio = '';
st.subjectXp = { math: 0, farsi: 0, science: 0, hedyeh: 0, social: 0 };
st.reports = [];
});
DataService.save(DB);
renderTeacherView();
showToast('امتیازهای کلاس به صفر بازنشانی شد 🔄');
}
function renderTeacherStudents(teacher, myStudents) {
const q = normalizePersian(teacherStudentsSearch);
let list = myStudents.filter(st => {
if (!q) return true;
return normalizePersian(st.name).includes(q) || normalizeUsername(getUserUsername(st)).includes(normalizeUsername(teacherStudentsSearch));
});
list = [...list].sort((a, b) => {
if (teacherStudentsSort === 'xp') return (b.xp || 0) - (a.xp || 0);
if (teacherStudentsSort === 'coins') return (b.coins || 0) - (a.coins || 0);
if (teacherStudentsSort === 'streak') return (b.streak || 0) - (a.streak || 0);
return comparePersianNames(a.name, b.name);
});
return `
        ${teacherAddStudentOpen ? `
          <div class="card" style="border-color:var(--teacher-accent);">
            <div class="card-header">
              <div class="card-title">${uiIcon('plus', 'md')} افزودن دانش‌آموز جدید به کلاس ${escapeHtml(teacher.className)}</div>
              <span class="section-sub">تولید خودکار نام کاربری و رمز ۴ رقمی یکتا</span>
            </div>
            <form onsubmit="handleAddStudent(event)" style="display:flex; gap:9px; flex-wrap:wrap;">
              <input type="text" id="newStudentName" class="input-field" style="flex:1; min-width:190px;" placeholder="نام و نام خانوادگی دانش‌آموز..." required />
              <button type="submit" class="btn-primary btn-teacher" style="width:auto;">${uiIcon('plus', 'xs')} ثبت در کلاس</button>
            </form>
          </div>
        ` : ''}

        <div class="card" data-tour="t-students-card">
          <div class="tp-stu-toolbar">
            <input type="text" class="input-field" style="flex:1; min-width:195px; padding:10px 13px;" placeholder="🔍 جستجوی نام یا نام کاربری دانش‌آموز..." value="${escapeHtml(teacherStudentsSearch)}" oninput="teacherStudentsSearch=this.value; renderTeacherView({preserveScroll:true});" />
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <button type="button" class="pill-tab ${teacherStudentsSort === 'name' ? 'active' : ''}" style="padding:6px 11px; font-size:0.76rem;" onclick="SoundFX.click(); teacherStudentsSort='name'; renderTeacherView({preserveScroll:true});">الفبا</button>
              <button type="button" class="pill-tab ${teacherStudentsSort === 'xp' ? 'active' : ''}" style="padding:6px 11px; font-size:0.76rem;" onclick="SoundFX.click(); teacherStudentsSort='xp'; renderTeacherView({preserveScroll:true});">بیشترین XP</button>
              <button type="button" class="pill-tab ${teacherStudentsSort === 'coins' ? 'active' : ''}" style="padding:6px 11px; font-size:0.76rem;" onclick="SoundFX.click(); teacherStudentsSort='coins'; renderTeacherView({preserveScroll:true});">سکه</button>
              <button type="button" class="pill-tab ${teacherStudentsSort === 'streak' ? 'active' : ''}" style="padding:6px 11px; font-size:0.76rem;" onclick="SoundFX.click(); teacherStudentsSort='streak'; renderTeacherView({preserveScroll:true});">زنجیره</button>
            </div>
          </div>

          ${list.length ? `
            <div class="tp-stu-grid">
              ${list.map(st => {
const online = isStudentOnlineNow(st);
return `
                  <div class="tp-stu-card">
                    <div class="tp-stu-card-top" onclick="openProfileModal('${st.id}')">
                      ${renderAvatar(st.avatarConfig, 'lb-avatar')}
                      <div class="tp-stu-card-meta">
                        <div class="tp-stu-card-name">
                          <span class="${getFontClass(st.nameStyle)}">${escapeHtml(st.name)}</span>
                          ${online ? '<span class="live-dot" title="آنلاین" style="width:8px; height:8px; margin-right:5px;"></span>' : ''}
                        </div>
                        <div class="tp-stu-card-stats" style="margin-top:4px;">
                          <span class="tp-stu-chip" style="direction:ltr;">@${escapeHtml(getUserUsername(st))}</span>
                          <span class="tp-stu-chip">⭐ ${toFaNum(st.xp || 0)}</span>
                          <span class="tp-stu-chip">🪙 ${toFaNum(st.coins || 0)}</span>
                          <span class="tp-stu-chip">🔥 ${toFaNum(st.streak || 0)}</span>
                        </div>
                      </div>
                      ${renderRankShield(st.xp, 'sm')}
                    </div>
                    <div class="tp-stu-card-foot">
                      <button type="button" class="mini-btn green" style="flex:1; padding:7px 10px;" onclick="openProfileModal('${st.id}')">پروفایل و تشویق / تنبیه</button>
                      <button type="button" class="tbl-act-btn" title="ویرایش نام کاربری و رمز" onclick="openEditStudentModal('${st.id}')">${uiIcon('edit', 'xs')}</button>
                      <button type="button" class="tbl-act-btn del" title="حذف از کلاس" onclick="openDeleteStudentModal('${st.id}')">${uiIcon('trash', 'xs')}</button>
                    </div>
                  </div>
                `;
}).join('')}
            </div>
          ` : '<div style="text-align:center; padding:22px; color:var(--text-muted); font-weight:800;">دانش‌آموزی با این مشخصات پیدا نشد.</div>'}
        </div>
      `;
}
function handleAddStudent(e) {
e.preventDefault();
if (isGuestMode()) { openGuestLockedModal('افزودن دانش‌آموز جدید'); return; }
const teacher = getCurrentTeacher();
const name = document.getElementById('newStudentName').value.trim();
if (!name) return;
const code = DataService.generateUniqueStudentCode(DB);
const newStId = 's_' + Date.now();
DB.students.push(createStudentRecord(newStId, teacher.id, name, code, DB.students.length));
AuditLog.record({
category: 'teacher',
severity: 'info',
actorRole: teacher.isAdmin ? 'admin' : 'teacher',
actorId: teacher.id,
actorName: teacher.name,
classId: teacher.id,
actionTitle: '➕ افزودن دانش‌آموز جدید',
details: `${teacher.name} دانش‌آموز «${name}» را با کد ورود ${code} به کلاس اضافه کرد.`
});
DataService.save(DB);
SoundFX.unlock();
renderTeacherView();
showToast(`«${name}» با کد یکتای ${code} اضافه شد ✅`);
}
function openEditStudentModal(studentId) {
if (isGuestMode()) { openGuestLockedModal('ویرایش اطلاعات و رمز دانش‌آموز'); return; }
SoundFX.click();
const st = DB.students.find(s => s.id === studentId);
if (!st) return;
document.getElementById('actionModalContent').innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
          <h3 style="font-size:1.05rem; font-weight:900; display:flex; align-items:center; gap:6px;">${uiIcon('edit', 'sm')} ویرایش اطلاعات ورود و نام دانش‌آموز</h3>
          <button class="icon-btn" style="width:32px; height:32px;" onclick="closeActionModal()">✕</button>
        </div>
        <form autocomplete="off" onsubmit="handleSaveEditStudent(event, '${st.id}')">
          <div class="form-group">
            <label class="form-label" for="editStudentName">نام و نام خانوادگی</label>
            <input type="text" id="editStudentName" class="input-field" value="${escapeHtml(st.name)}" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="editStudentUsername">نام کاربری (۳ تا ۲۴ کاراکتر یکتا بدون فاصله)</label>
            <input type="text" minlength="3" maxlength="24" id="editStudentUsername" class="input-field auth-user-input" value="${escapeHtml(getUserUsername(st))}" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="editStudentPassword">رمز عبور (۴ تا ۲۴ کاراکتر)</label>
            <div class="pass-field-wrap">
              <input type="text" minlength="4" maxlength="24" id="editStudentPassword" class="pass-masked input-field teacher-pass-input" value="${escapeHtml(getUserPassword(st))}" required  autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-form-type="other" />
              <button type="button" id="editStuPassEye" class="pass-eye-btn" onclick="togglePassVisibility('editStudentPassword', 'editStuPassEye')" title="نمایش / مخفی کردن رمز">${uiIcon('eye', 'sm')}</button>
            </div>
          </div>
          <div style="display:flex; gap:8px; margin-top:16px;">
            <button type="button" class="btn-outline" style="flex:1;" onclick="closeActionModal()">انصراف</button>
            <button type="submit" id="saveEditStuBtn" class="btn-primary btn-teacher" style="flex:1.4;">${uiIcon('save', 'sm')} ذخیره تغییرات</button>
          </div>
        </form>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
async function handleSaveEditStudent(e, studentId) {
e.preventDefault();
const st = DB.students.find(s => s.id === studentId);
if (!st) return;
const btn = document.getElementById('saveEditStuBtn');
const newName = (document.getElementById('editStudentName')?.value || '').trim();
const rawUser = document.getElementById('editStudentUsername')?.value || '';
const rawPass = document.getElementById('editStudentPassword')?.value || '';
if (!newName) { SoundFX.error(); showToast('⚠️ نام دانش‌آموز نمی‌تواند خالی باشد.'); return; }
const uCheck = validateUsernameFormat(rawUser);
if (!uCheck.ok) { SoundFX.error(); showToast('⚠️ ' + uCheck.msg); return; }
const pCheck = validatePasswordFormat(rawPass);
if (!pCheck.ok) { SoundFX.error(); showToast('⚠️ ' + pCheck.msg); return; }
const prevStName = st.name;
const prevUser = getUserUsername(st);
const prevPass = getUserPassword(st);
setBtnLoading(btn, true, 'در حال بررسی و ذخیره...');
try {
if (normalizeUsername(uCheck.value) !== normalizeUsername(prevUser)) {
const duplicate = await isUsernameTakenAnywhere(uCheck.value, 'student', studentId);
if (duplicate) { SoundFX.error(); showToast('⚠️ این نام کاربری قبلاً برای کاربر دیگری ثبت شده است!'); return; }
}
const editorT = getCurrentTeacher();
st.name = newName;
st.username = uCheck.value;
st.password = pCheck.value;
st.code = uCheck.value;
const credChanged = prevUser !== uCheck.value || prevPass !== pCheck.value;
AuditLog.record({
category: 'security',
severity: credChanged ? 'warn' : 'info',
actorRole: editorT?.isAdmin ? 'admin' : 'teacher',
actorId: editorT?.id || st.classId,
actorName: editorT?.name || 'معلم',
classId: st.classId,
actionTitle: credChanged ? '🔑 تغییر نام کاربری/رمز دانش‌آموز' : '✏️ ویرایش نام دانش‌آموز',
details: `${editorT?.name || 'معلم'} اطلاعات «${prevStName}» (@${prevUser}) را به «${newName}» (@${uCheck.value}) تغییر داد.`
});
DataService.save(DB);
SoundFX.unlock();
closeActionModal(false);
renderTeacherView();
showToast(`اطلاعات «${newName}» با موفقیت ویرایش شد ✅`);
} finally {
setBtnLoading(btn, false);
}
}
function openDeleteStudentModal(studentId) {
if (isGuestMode()) { openGuestLockedModal('حذف دانش‌آموز'); return; }
SoundFX.click();
const st = DB.students.find(s => s.id === studentId);
if (!st) return;
const repCnt = (st.reports || []).length;
document.getElementById('actionModalContent').innerHTML = `
        <div style="text-align:center;">
          <div style="font-size:44px; margin-bottom:8px;">🚨</div>
          <h3 style="font-size:1.1rem; font-weight:900; margin-bottom:8px; color:var(--danger);">تأیید نهایی حذف دانش‌آموز</h3>
          <div style="background:var(--danger-soft); border:2px solid rgba(239,68,68,0.4); border-radius:16px; padding:12px 13px; margin-bottom:14px; text-align:right; font-size:0.84rem; font-weight:700; line-height:1.75;">
            آیا کاملاً مطمئن هستید که می‌خواهید <strong>«${escapeHtml(st.name)}»</strong> (کد ورود: <span class="code-pill">${escapeHtml(st.code)}</span>) را از کلاس حذف کنید؟
            <div class="section-sub" style="margin-top:6px; color:var(--danger); font-weight:800;">
              ⚠️ با حذف، ${toFaNum(st.xp || 0)} تجربه، ${toFaNum(st.coins || 0)} سکه و ${toFaNum(repCnt)} کارنامه برای همیشه پاک می‌شود و قابل بازگشت نیست!
            </div>
          </div>
          <label class="reset-check-row" style="text-align:right; margin-bottom:15px;">
            <input type="checkbox" id="confirmDeleteStuCheck" onchange="const b=document.getElementById('confirmDeleteStuBtn'); if(b) b.disabled=!this.checked;" />
            <span>بله، مطمئن هستم که می‌خواهم «${escapeHtml(st.name)}» حذف شود</span>
          </label>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn-outline" style="flex:1.1;" onclick="closeActionModal()">❌ انصراف (پاک نشود)</button>
            <button type="button" id="confirmDeleteStuBtn" class="btn-primary btn-danger" style="flex:1.1;" disabled onclick="confirmDeleteStudent('${st.id}', true)">🗑️ تأیید و حذف دائمی</button>
          </div>
        </div>
      `;
document.getElementById('actionModal').classList.remove('hidden');
}
function confirmDeleteStudent(studentId, confirmed = false) {
if (!confirmed) { openDeleteStudentModal(studentId); return; }
const chk = document.getElementById('confirmDeleteStuCheck');
if (chk && !chk.checked) {
SoundFX.error();
showToast('ابتدا تیک تأیید حذف را بزنید.');
return;
}
const idx = DB.students.findIndex(s => s.id === studentId);
if (idx === -1) return;
const removed = DB.students.splice(idx, 1)[0];
const delT = getCurrentTeacher();
AuditLog.record({
category: 'security',
severity: 'warn',
actorRole: delT?.isAdmin ? 'admin' : 'teacher',
actorId: delT?.id || removed.classId,
actorName: delT?.name || 'معلم',
classId: removed.classId,
actionTitle: '🗑️ حذف دانش‌آموز از کلاس',
details: `${delT?.name || 'معلم'} دانش‌آموز «${removed.name}» (کد ${removed.code} | ${toFaNum(removed.coins || 0)} سکه) را از کلاس حذف کرد.`
});
DataService.save(DB);
SoundFX.whoosh();
closeActionModal(false);
renderTeacherView();
showToast(`دانش‌آموز «${removed.name}» از کلاس حذف شد 🗑️`);
}
function setAllChaptersLock(subjectId, isOpen) {
const teacher = getCurrentTeacher();
const subj = SUBJECTS.find(s => s.id === subjectId);
if (!teacher || !subj) return;
if (!teacher.chapterLocks) teacher.chapterLocks = buildDefaultLocks(teacher.grade);
teacher.chapterLocks[subjectId] = subj.chapters.map(() => !!isOpen);
DataService.save(DB);
SoundFX.click();
renderTeacherView({ preserveScroll: true });
showToast(isOpen ? `تمام فصل‌های «${subj.name}» باز شدند 🔓` : `تمام فصل‌های «${subj.name}» قفل شدند 🔒`);
}
function renderTeacherChapters(teacher) {
const subj = SUBJECTS.find(s => s.id === selectedSubject) || SUBJECTS[0];
if (!teacher.chapterLocks) teacher.chapterLocks = buildDefaultLocks(teacher.grade);
const locks = teacher.chapterLocks[subj.id] || [];
const openCnt = locks.filter(Boolean).length;
return `
        <div class="card" data-tour="t-chapters-card">
          <div class="card-header">
            <div>
              <div class="card-title">${uiIcon('books', 'md')} انتخاب کتاب و کنترل قفل فصل‌ها</div>
              <div class="section-sub">${toFaNum(openCnt)} از ${toFaNum(subj.chapters.length)} فصل کتاب «${subj.name}» برای کلاس باز است.</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="mini-btn green" onclick="setAllChaptersLock('${subj.id}', true)">باز کردن همه</button>
              <button type="button" class="btn-outline" style="padding:6px 11px; font-size:0.75rem;" onclick="setAllChaptersLock('${subj.id}', false)">قفل همه</button>
            </div>
          </div>

          <div class="subject-pills" data-scroll-id="teacher-chapters-subjects">
            ${SUBJECTS.map(s => `<button class="pill-tab ${s.id === selectedSubject ? 'active' : ''}" onclick="SoundFX.click(); selectedSubject='${s.id}'; renderTeacherView({preserveScroll:true});">${s.icon} ${s.name}</button>`).join('')}
          </div>

          <div class="tp-chapters-grid">
            ${subj.chapters.map((ch, idx) => {
const isOpen = locks[idx] === true;
return `
                <div class="chapter-card ${isOpen ? '' : 'locked'}">
                  <div class="chapter-info">
                    <h4>${escapeHtml(ch)}</h4>
                    <span class="badge-tag ${isOpen ? 'badge-open' : 'badge-lock'}" style="margin-top:4px;">${isOpen ? '🔓 باز برای کلاس' : '🔒 قفل‌شده'}</span>
                  </div>
                  <label class="switch">
                    <input type="checkbox" ${isOpen ? 'checked' : ''} onchange="toggleChapterLock('${subj.id}', ${idx}, this.checked)" />
                    <span class="slider"></span>
                  </label>
                </div>
              `;
}).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">${uiIcon('games', 'md')} قوانین دسترسی به «زنگ تفریح و بازی‌ها»</div>
              <div class="section-sub">کنترل کنید دانش‌آموزان کلاس ${escapeHtml(teacher.className)} چه زمانی اجازه ورود به بخش بازی‌ها را داشته باشند</div>
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <h4>فعال بودن زنگ تفریح و بازی‌های آموزشی</h4>
              <p>در صورت خاموش کردن، بخش بازی‌ها به‌طور موقت برای کل کلاس بسته می‌شود</p>
            </div>
            <label class="switch">
              <input type="checkbox" ${teacher.gameSettings?.enabled !== false ? 'checked' : ''} onchange="toggleTeacherGameSetting('enabled', this.checked)" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="setting-row" style="margin-bottom:0;">
            <div class="setting-info">
              <h4>الزام تحویل تکالیف فعال قبل از بازی</h4>
              <p>اگر روشن باشد، تا زمانی که دانش‌آموز تکلیف باز را تحویل ندهد، بازی‌ها برایش قفل می‌ماند</p>
            </div>
            <label class="switch">
              <input type="checkbox" ${teacher.gameSettings?.requireAssignment === true ? 'checked' : ''} onchange="toggleTeacherGameSetting('requireAssignment', this.checked)" />
              <span class="slider"></span>
            </label>
          </div>
        </div>
      `;
}
function toggleTeacherGameSetting(key, val) {
if (isGuestMode()) { renderTeacherView({ preserveScroll: true }); openGuestLockedModal('تنظیمات دسترسی زنگ تفریح'); return; }
const teacher = getCurrentTeacher();
if (!teacher) return;
if (!teacher.gameSettings || typeof teacher.gameSettings !== 'object') teacher.gameSettings = { enabled: true, requireAssignment: false };
teacher.gameSettings[key] = !!val;
DataService.save(DB);
SoundFX.click();
renderTeacherView({ preserveScroll: true });
showToast(key === 'enabled' ? (val ? '🎮 بخش بازی‌ها برای کلاس فعال شد' : '🔒 بخش بازی‌ها برای کلاس غیرفعال شد') : (val ? '📌 شرط انجام تکلیف قبل از بازی روشن شد' : 'شرط انجام تکلیف قبل از بازی خاموش شد'));
}
function toggleChapterLock(subjectId, chapterIdx, isOpen) {
if (isGuestMode()) { renderTeacherView({ preserveScroll: true }); openGuestLockedModal('تغییر قفل فصل‌های کتاب'); return; }
const teacher = getCurrentTeacher();
if (!teacher.chapterLocks[subjectId]) teacher.chapterLocks[subjectId] = [];
teacher.chapterLocks[subjectId][chapterIdx] = isOpen;
DataService.save(DB);
SoundFX.click();
renderTeacherView({ preserveScroll: true });
showToast(isOpen ? 'فصل باز شد 🔓' : 'فصل قفل شد 🔒');
}
function buildChapterCheckboxesHtml(prefix, subjectId, precheckedIdxs = [0]) {
const subj = SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0];
const set = new Set((precheckedIdxs || []).map(Number));
return subj.chapters.map((ch, idx) => {
const isFree = ch.includes('درس آزاد');
const checked = !isFree && set.has(idx);
return `
          <label class="ch-check-item ${checked ? 'checked' : ''}" style="${isFree ? 'opacity:0.5;' : ''}">
            <input type="checkbox" name="${prefix}Chapters" value="${idx}" ${checked ? 'checked' : ''} ${isFree ? 'disabled' : ''} onchange="this.closest('.ch-check-item').classList.toggle('checked', this.checked)" />
            <span>${escapeHtml(ch)}</span>
          </label>
        `;
}).join('');
}
function updateRoomChaptersBox(subjectId) {
const box = document.getElementById('roomChaptersGrid');
if (box) box.innerHTML = buildChapterCheckboxesHtml('room', subjectId, [0]);
}
function updateAsgChaptersBox(subjectId) {
const box = document.getElementById('asgChaptersGrid');
if (box) box.innerHTML = buildChapterCheckboxesHtml('asg', subjectId, [0]);
}
function toggleAllCheckboxesInBox(gridId, checkAll) {
SoundFX.click();
document.querySelectorAll(`#${gridId} input[type="checkbox"]:not(:disabled)`).forEach(cb => {
cb.checked = !!checkAll;
cb.closest('.ch-check-item')?.classList.toggle('checked', !!checkAll);
});
}
function getCheckedChapterIdxs(gridId) {
return Array.from(document.querySelectorAll(`#${gridId} input[type="checkbox"]:checked`)).map(cb => Number(cb.value));
}
function buildAssignmentPdfAndOpen(teacher, asgMeta) {
if (!teacher || !asgMeta) return;
const subj = SUBJECTS.find(s => s.id === (asgMeta.subject || 'math')) || SUBJECTS[0];
const chIdxs = Array.isArray(asgMeta.chapterIdxs) && asgMeta.chapterIdxs.length ? asgMeta.chapterIdxs : [Number(asgMeta.chapterIdx || 0)];
const chNums = chIdxs.map(i => i + 1);
const qCnt = Math.min(50, Math.max(1, Number(asgMeta.qCount || 10)));
const diff = asgMeta.diff || 'all';
const bank = getCurrentInfiniteBank(teacher.grade);
const poolSize = Math.max(qCnt * 3, 30);
const rawQs = bank
? bank.generateForChapters(subj.id, chNums, poolSize, diff, '')
: getPracticeFilteredQuestions(subj.id, chIdxs, diff, poolSize);
const curated = curateStandardExamQuestions(applyOverridesToList(rawQs, teacher), subj.id, qCnt);
const qs = curated.items;
if (!curated.stats.total) { SoundFX.error(); showToast('سوالی برای این تکلیف پیدا نشد!'); return; }
const diffLabels = { all: 'همه سطوح', easy: 'آسان', medium: 'متوسط', hard: 'چالشی' };
const chSummary = formatChaptersSummary(subj, chIdxs);
const mixTxt = `${toFaNum(curated.stats.total)} سوال استاندارد (${toFaNum(curated.stats.open + curated.stats.tf)} تشریحی/صحیح‌غلط • ${toFaNum(curated.stats.mcq)} تستی)`;
const headerHtml = `
        <div class="bismillah">باسمه تعالی</div>
        <div class="pdf-header">
          <div>
            <h1>برگه آزمون / تکلیف: ${escapeHtml(asgMeta.title || 'پیش‌نمایش تکلیف')}</h1>
            <p>${escapeHtml(teacher.school)} • پایه ${escapeHtml(teacher.grade)} (کلاس ${escapeHtml(teacher.className)}) • ${subj.name} (${escapeHtml(chSummary)})</p>
          </div>
          <div style="text-align:left;">
            <p>آموزگار: <strong>${escapeHtml(teacher.name)}</strong></p>
            <p>مهلت تحویل: ${escapeHtml(asgMeta.due || '—')}</p>
          </div>
        </div>
        <div class="meta-grid">
          <div class="meta-box"><span>نام و نام خانوادگی دانش‌آموز</span><strong>..............................</strong></div>
          <div class="meta-box"><span>ساختار آزمون (${diffLabels[diff] || 'همه سطوح'})</span><strong>${mixTxt}</strong></div>
          <div class="meta-box"><span>ارزیابی معلم</span><strong>..............................</strong></div>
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
`تکلیف ${asgMeta.title || 'کلاسی'} — ${subj.name}`,
`پلتفرم آموزشی پله پله • ${teacher.school}`,
signHtml
);
openPrintablePdfWindow(`تکلیف ${asgMeta.title || 'پیش‌نمایش'} - ${subj.name}`, pagesHtml, true);
}
function printAssignmentPdf(asgIdx) {
const teacher = getCurrentTeacher();
const asg = (teacher?.assignments || [])[asgIdx];
if (!teacher || !asg) return;
SoundFX.click();
buildAssignmentPdfAndOpen(teacher, asg);
}
function printDraftAssignmentPdf() {
const teacher = getCurrentTeacher();
if (!teacher) return;
const title = (document.getElementById('asgTitleInput')?.value || '').trim() || 'پیش‌نمایش کاربرگ تکلیف';
const subject = document.getElementById('asgSubjectInput')?.value || SUBJECTS[0].id;
const chapterIdxs = getCheckedChapterIdxs('asgChaptersGrid');
if (!chapterIdxs.length) {
SoundFX.error();
showToast('⚠️ لطفاً حداقل یک فصل یا درس را برای خروجی PDF تیک بزنید.');
return;
}
const diff = document.getElementById('asgDiffInput')?.value || 'all';
const qCount = Math.max(1, Math.min(50, Number(toEnDigits(document.getElementById('asgCountInput')?.value)) || 10));
const jy = Number(document.getElementById('asgDueYear')?.value || getDefaultTomorrowJalali().jy);
const jm = Number(document.getElementById('asgDueMonth')?.value || getDefaultTomorrowJalali().jm);
const jdRaw = Number(document.getElementById('asgDueDay')?.value || getDefaultTomorrowJalali().jd);
const maxD = jm <= 6 ? 31 : (jm <= 11 ? 30 : 29);
const jd = Math.min(jdRaw, maxD);
const timeStr = (document.getElementById('asgDueTime')?.value || '20:00').split(':');
const due = formatJalaliDeadline(jy, jm, jd, Number(timeStr[0]) || 0, Number(timeStr[1]) || 0);
SoundFX.click();
buildAssignmentPdfAndOpen(teacher, { title, subject, chapterIdxs, diff, qCount, due });
}
function toggleRoomModeRadio(isSame) {
SoundFX.click();
document.getElementById('roomModeOptRandom')?.classList.toggle('selected', !isSame);
document.getElementById('roomModeOptSame')?.classList.toggle('selected', !!isSame);
}
function renderTeacherExams(teacher) {
const rooms = teacher.examRooms || [];
const asgs = teacher.assignments || [];
const myStudentsCount = DB.students.filter(s => s.classId === teacher.id).length;
const defDate = getDefaultTomorrowJalali();
const segTabs = `
        <div class="tp-seg-tabs">
          <button type="button" class="tp-seg-btn seg-rooms ${teacherExamsSubTab === 'rooms' ? 'active' : ''}" onclick="SoundFX.click(); teacherExamsSubTab='rooms'; renderTeacherView();">
            <span class="tp-seg-btn-main">
              <span class="tp-seg-ico-box">${uiIcon('exam', 'lg')}</span>
              <span>
                <strong>اتاق آزمون اصلی زنده</strong>
                <small>کد ۳ رقمی و قفل ضدتقلب</small>
              </span>
            </span>
            <span class="tp-seg-count">${toFaNum(rooms.length)}</span>
          </button>
          <button type="button" class="tp-seg-btn seg-asgs ${teacherExamsSubTab === 'assignments' ? 'active' : ''}" onclick="SoundFX.click(); teacherExamsSubTab='assignments'; renderTeacherView();">
            <span class="tp-seg-btn-main">
              <span class="tp-seg-ico-box">${uiIcon('practice', 'lg')}</span>
              <span>
                <strong>تکالیف کلاس</strong>
                <small>تایمر شمارش معکوس و پاداش</small>
              </span>
            </span>
            <span class="tp-seg-count">${toFaNum(asgs.length)}</span>
          </button>
        </div>
      `;
if (teacherExamsSubTab === 'assignments') {
return segTabs + `
          <div class="card tp-asg-form-card" data-tour="t-asg-form">
          <div class="card-header">
            <div>
              <div class="card-title">${uiIcon('practice', 'md')} تعریف تکلیف جدید برای کلاس ${escapeHtml(teacher.className)}</div>
              <div class="section-sub">کتاب، چند درس/فصل دلخواه، سطح دشواری، ترکیب انواع سوالات و تاریخ دقیق مهلت تحویل را انتخاب کنید</div>
            </div>
          </div>
          <form onsubmit="handleAddAssignment(event)">
            <div class="grid-2" style="margin-bottom:10px;">
              <div>
                <label class="form-label" for="asgTitleInput">📝 عنوان تکلیف:</label>
                <input type="text" id="asgTitleInput" class="input-field" placeholder="مثلاً: تمرین کسرها و الگوها" required />
              </div>
              <div>
                <label class="form-label" for="asgSubjectInput">📚 انتخاب کتاب درسی:</label>
                <select id="asgSubjectInput" class="input-field book-select-highlight" onchange="updateAsgChaptersBox(this.value)">
                  ${SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="ch-picker-box">
              <div class="ch-picker-head">
                <span class="form-label" style="margin-bottom:0;">📚 انتخاب درس‌ها / فصل‌های تکلیف (چندانتخابی):</span>
                <div style="display:flex; gap:5px;">
                  <button type="button" class="mini-btn" onclick="toggleAllCheckboxesInBox('asgChaptersGrid', true)">انتخاب همه</button>
                  <button type="button" class="mini-btn" style="background:var(--bg-surface-2); color:var(--text-muted);" onclick="toggleAllCheckboxesInBox('asgChaptersGrid', false)">هیچ‌کدام</button>
                </div>
              </div>
              <div id="asgChaptersGrid" class="ch-picker-grid">
                ${buildChapterCheckboxesHtml('asg', SUBJECTS[0].id, [0])}
              </div>
            </div>

            <div class="grid-2" style="margin-bottom:10px;">
              <div>
                <label class="form-label">⚡ سطح دشواری سوالات:</label>
                <select id="asgDiffInput" class="input-field">
                  <option value="all">🌟 همه سطوح</option>
                  <option value="easy">🌱 آسان</option>
                  <option value="medium">⚡ متوسط</option>
                  <option value="hard">🔥 چالشی</option>
                </select>
              </div>
              <div>
                <label class="form-label">🔢 تعداد کل پیش‌فرض (۱ تا ۵۰):</label>
                <input type="number" min="1" max="50" id="asgCountInput" class="input-field" placeholder="مثلاً ۱۰" />
              </div>
            </div>

            <div class="qtype-mix-box">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="form-label" style="margin-bottom:0;">🎛️ انتخاب تعداد هر نوع سوال تکلیف (اختیاری):</span>
                <span id="asgTypeTotalBadge" class="badge-tag badge-lock">حالت خودکار (بر اساس تعداد کل)</span>
              </div>
              ${renderTypeCountsGridHtml('asg')}
            </div>

            <div class="ch-picker-box" style="margin-bottom:12px;">
              <div class="form-label" style="margin-bottom:8px;">📅 تاریخ و ساعت دقیق مهلت تحویل تکلیف (شمسی):</div>
              <div class="grid-4">
                <div>
                  <label class="section-sub">روز</label>
                  <select id="asgDueDay" class="input-field" style="padding:8px 10px;">
                    ${Array.from({ length: 31 }, (_, i) => i + 1).map(d => `<option value="${d}" ${d === defDate.jd ? 'selected' : ''}>${toFaNum(d)}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="section-sub">ماه</label>
                  <select id="asgDueMonth" class="input-field" style="padding:8px 10px;">
                    ${JALALI_MONTH_NAMES.map((mn, i) => `<option value="${i + 1}" ${(i + 1) === defDate.jm ? 'selected' : ''}>${mn}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="section-sub">سال</label>
                  <select id="asgDueYear" class="input-field" style="padding:8px 10px;">
                    ${[defDate.jy, defDate.jy + 1].map(y => `<option value="${y}">${toFaNum(y)}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="section-sub">ساعت تحویل</label>
                  <input type="time" id="asgDueTime" class="input-field" style="padding:8px 10px; direction:ltr;" required />
                </div>
              </div>
            </div>

            <button type="submit" class="btn-primary btn-teacher">➕ ارسال تکلیف به کلاس</button>
          </form>
        </div>

        <div class="card tp-asg-list-card">
          <div class="card-header"><div class="card-title">${uiIcon('clipboard', 'md')} تکالیف فعال کلاس (${toFaNum(asgs.length)})</div></div>
          ${asgs.length ? asgs.map((a, i) => {
const subObj = SUBJECTS.find(s => s.id === a.subject) || SUBJECTS[0];
const chSummary = formatChaptersSummary(subObj, a.chapterIdxs, typeof a.chapterIdx === 'number' ? a.chapterIdx : 0);
const diffLbl = a.diff === 'hard' ? 'چالشی' : a.diff === 'medium' ? 'متوسط' : a.diff === 'easy' ? 'آسان' : 'همه سطوح';
const cntLbl = a.qCount && a.qCount > 0 ? `${toFaNum(a.qCount)} سوال` : '۱۰ سوال';
const mixStr = formatTypeCountsSummary(a.typeCounts);
const expired = isAssignmentExpired(a);
return `
              <div class="chapter-card" style="margin-bottom:8px;">
                <div class="chapter-info">
                  <h4>${subObj.icon} ${escapeHtml(a.title)} ${expired ? '<span class="badge-tag grade-n" style="margin-right:4px;">⏰ مهلت گذشته</span>' : ''}</h4>
                  <span>${subObj.name} (${escapeHtml(chSummary)}) • سطح: ${diffLbl} • ${cntLbl} • مهلت: ${escapeHtml(a.due)}${mixStr ? ` • 🎛️ ${escapeHtml(mixStr)}` : ''}</span>
                  ${(() => { const cd = !expired ? formatAssignmentCountdown(a) : null; return cd ? `<div><span class="asg-timer-badge ${cd.cls}">${cd.text}</span></div>` : ''; })()}
                </div>
                <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
                  <button class="tbl-act-btn del" title="حذف تکلیف" onclick="deleteAssignment(${i})">🗑️</button>
                </div>
              </div>
            `;
}).join('') : '<p class="section-sub">تکلیفی ثبت نشده است.</p>'}
        </div>
        `;
}
return segTabs + `
        
        <div class="card tp-exam-form-card">
          <div class="card-header">
            <div>
              <div class="card-title">${uiIcon('exam', 'md')} ساخت اتاق آزمون اصلی زنده (کد ۳ رقمی اختصاصی کلاس)</div>
              <div class="section-sub">کتاب، فصل‌ها، نحوه توزیع سوالات (یکسان یا تصادفی) و ترکیب انواع سوالات را انتخاب کنید؛ دانش‌آموزان فقط ۱ بار و در حالت قفل ضدخروج شرکت می‌کنند.</div>
            </div>
          </div>
          <form onsubmit="handleCreateExamRoom(event)">
            <div class="grid-2" style="margin-bottom:11px;">
              <div>
                <label class="form-label" for="roomTitleInput">📝 عنوان آزمون اصلی:</label>
                <input type="text" id="roomTitleInput" class="input-field" placeholder="مثلاً: آزمون میان‌ترم علوم" required />
              </div>
              <div>
                <label class="form-label" for="roomSubjectInput">📚 انتخاب کتاب درسی:</label>
                <select id="roomSubjectInput" class="input-field book-select-highlight" onchange="updateRoomChaptersBox(this.value)">
                  ${SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="ch-picker-box">
              <div class="ch-picker-head">
                <span class="form-label" style="margin-bottom:0;">📖 انتخاب فصل‌ها / درس‌های آزمون (چندانتخابی):</span>
                <div style="display:flex; gap:5px;">
                  <button type="button" class="mini-btn" onclick="toggleAllCheckboxesInBox('roomChaptersGrid', true)">انتخاب همه</button>
                  <button type="button" class="mini-btn" style="background:var(--bg-surface-2); color:var(--text-muted);" onclick="toggleAllCheckboxesInBox('roomChaptersGrid', false)">هیچ‌کدام</button>
                </div>
              </div>
              <div id="roomChaptersGrid" class="ch-picker-grid">
                ${buildChapterCheckboxesHtml('room', SUBJECTS[0].id, [0])}
              </div>
            </div>

            <div class="form-label">🔀 نحوه توزیع سوالات بین دانش‌آموزان:</div>
            <div class="room-mode-grid">
              <label id="roomModeOptRandom" class="room-mode-opt selected">
                <input type="radio" name="roomSameQuestions" value="random" checked onchange="toggleRoomModeRadio(false)" />
                <div>
                  <strong style="font-size:0.85rem; display:block;">🎲 سوالات تصادفی (متفاوت برای هر نفر)</strong>
                  <span class="section-sub" style="font-size:0.73rem;">هر دانش‌آموز مجموعه سوالات تصادفی جداگانه می‌گیرد (ضدتقلب)</span>
                </div>
              </label>
              <label id="roomModeOptSame" class="room-mode-opt">
                <input type="radio" name="roomSameQuestions" value="same" onchange="toggleRoomModeRadio(true)" />
                <div>
                  <strong style="font-size:0.85rem; display:block;">📋 سوالات یکسان (ثابت برای همه)</strong>
                  <span class="section-sub" style="font-size:0.73rem;">یک مجموعه سوال ثابت هنگام ساخت اتاق قفل می‌شود و همه دقیقاً همان را می‌بینند</span>
                </div>
              </label>
            </div>

            <div class="grid-3" style="margin-bottom:11px;">
              <div>
                <label class="form-label" for="roomCodeInput">🔑 کد ورود ۳ رقمی:</label>
                <input type="text" inputmode="numeric" maxlength="3" id="roomCodeInput" class="input-field" placeholder="مثلاً ۵۲۴" required />
              </div>
              <div>
                <label class="form-label" for="roomDurationInput">⏱️ زمان امتحان (دقیقه):</label>
                <input type="number" min="1" max="120" id="roomDurationInput" class="input-field" placeholder="مثلاً ۱۵" required />
              </div>
              <div>
                <label class="form-label" for="roomQCountInput">🔢 تعداد کل پیش‌فرض (۱ تا ۵۰):</label>
                <input type="number" min="1" max="50" id="roomQCountInput" class="input-field" placeholder="مثلاً ۱۵" />
              </div>
            </div>

            <div class="qtype-mix-box">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="form-label" style="margin-bottom:0;">🎛️ انتخاب تعداد هر نوع سوال (اختیاری — اگر همه ۰ باشند خودکار از تعداد کل می‌سازد):</span>
                <span id="roomTypeTotalBadge" class="badge-tag badge-lock">حالت خودکار (بر اساس تعداد کل)</span>
              </div>
              ${renderTypeCountsGridHtml('room')}
            </div>

            <button type="submit" class="btn-primary btn-teacher">➕ ایجاد اتاق زنده آزمون اصلی</button>
          </form>
        </div>

        <div class="card tp-exam-list-card">
          <div class="card-header"><div class="card-title">${uiIcon('clipboard', 'md')} اتاق‌های آزمون کلاس ${escapeHtml(teacher.className)} (${toFaNum(rooms.length)})</div></div>
          ${rooms.length ? rooms.map((r, idx) => {
const subj = SUBJECTS.find(s => s.id === r.subject) || SUBJECTS[0];
const subCount = Object.keys(r.submissions || {}).length;
const customCnt = (r.customQuestions || []).length;
const chInfo = Array.isArray(r.chapterIdxs) && r.chapterIdxs.length ? ` • ${escapeHtml(formatChaptersSummary(subj, r.chapterIdxs))}` : '';
const mixStr = formatTypeCountsSummary(r.typeCounts);
return `
              <div class="room-card ${r.active ? 'active-room' : ''}">
                <div class="room-card-top">
                  <div>
                    <h4 style="font-size:0.94rem; font-weight:900; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <span>${subj.icon} ${escapeHtml(r.title)}</span>
                      <span class="badge-tag ${r.sameQuestions ? 'badge-phase' : 'badge-open'}" style="font-size:0.68rem;">${r.sameQuestions ? '📋 سوالات یکسان' : '🎲 سوالات تصادفی'}</span>
                    </h4>
                    <div class="section-sub">
                      ${r.active ? '🟢 فعال' : '🔴 بسته'} • مدت: ${toFaNum(r.durationMin || 10)} دقیقه • ${toFaNum(r.questionCount || 10)} سوال${chInfo} • شرکت‌کنندگان: <strong>${toFaNum(subCount)} از ${toFaNum(myStudentsCount)}</strong>
                      ${customCnt > 0 ? `• ${toFaNum(customCnt)} سوال اختصاصی` : ''}
                      ${mixStr ? `<br/>🎛️ ترکیب سوالات: <strong>${escapeHtml(mixStr)}</strong>` : ''}
                    </div>
                  </div>
                  <span class="code-pill">${escapeHtml(r.code)}</span>
                </div>
                <div class="room-card-actions">
                  <button class="mini-btn green" onclick="openRoomSubmissionsModal('${r.id}')">${uiIcon('report', 'xs')} نتایج و بازبینی (${toFaNum(subCount)})</button>
                  <button class="mini-btn" onclick="openAddCustomQuestionModal('${r.id}')">${uiIcon('plus', 'xs')} افزودن سوال اختصاصی</button>
                  <button class="btn-outline" style="padding:5px 11px; font-size:0.76rem;" onclick="toggleExamRoom(${idx})">${r.active ? 'بستن اتاق' : 'باز کردن'}</button>
                  <button class="tbl-act-btn del" title="حذف اتاق" onclick="deleteExamRoom(${idx})">${uiIcon('trash', 'sm')}</button>
                </div>
              </div>
            `;
}).join('') : '<p class="section-sub">هنوز اتاق آزمونی ساخته نشده است.</p>'}
        </div>
      `;
}
function handleCreateExamRoom(e) {
e.preventDefault();
if (isGuestMode()) { openGuestLockedModal('ساخت اتاق آزمون زنده'); return; }
const teacher = getCurrentTeacher();
const title = document.getElementById('roomTitleInput').value.trim();
const subject = document.getElementById('roomSubjectInput').value;
const code = toEnDigits(document.getElementById('roomCodeInput').value);
const rawDur = toEnDigits(document.getElementById('roomDurationInput').value);
const durationMin = Math.max(1, Math.min(120, Number(rawDur) || 0));
const rawCountStr = toEnDigits(document.getElementById('roomQCountInput')?.value || '').trim();
const rawCount = Math.max(0, Math.min(50, Number(rawCountStr) || 0));
const chapterIdxs = getCheckedChapterIdxs('roomChaptersGrid');
const sameQuestions = document.querySelector('input[name="roomSameQuestions"]:checked')?.value === 'same';
const typeCounts = readTypeCountsFromDom('room');
const tcSum = sumTypeCounts(typeCounts);
const questionCount = tcSum > 0 ? Math.min(50, tcSum) : rawCount;
if (!rawDur || durationMin < 1) { SoundFX.error(); showToast('⚠️ لطفاً مدت زمان آزمون را وارد کنید.'); return; }
if (questionCount < 1) { SoundFX.error(); showToast('⚠️ لطفاً تعداد سوالات آزمون را وارد کنید.'); return; }
if (!chapterIdxs.length) { SoundFX.error(); showToast('⚠️ حداقل یک فصل یا درس را برای آزمون تیک بزنید.'); return; }
if (!/^\d{3}$/.test(code)) { SoundFX.error(); showToast('⚠️ کد اتاق باید ۳ رقم عددی باشد.'); return; }
if ((teacher.examRooms || []).some(r => r.code === code && r.active)) { SoundFX.error(); showToast('⚠️ این کد در کلاس شما فعال است.'); return; }
let fixedQuestions = null;
if (sameQuestions) {
fixedQuestions = generateTypedQuestionsForSelection(
teacher, subject, chapterIdxs, 'all',
tcSum > 0 ? typeCounts : null,
questionCount,
'fixed_' + Date.now()
);
}
teacher.examRooms.unshift({
id: 'room_' + Date.now(),
code,
title,
subject,
chapterIdxs,
questionCount: fixedQuestions ? fixedQuestions.length : questionCount,
typeCounts: tcSum > 0 ? typeCounts : null,
sameQuestions,
fixedQuestions,
durationMin,
active: true,
createdAt: getCurrentJalaliDateStr(),
customQuestions: [],
submissions: {}
});
DataService.save(DB); SoundFX.unlock(); renderTeacherView();
showToast(`اتاق آزمون زنده با کد ${code} (${sameQuestions ? 'سوالات یکسان برای همه' : 'سوالات تصادفی'}) ساخته شد 🎯`);
}
function toggleExamRoom(idx) {
const teacher = getCurrentTeacher();
teacher.examRooms[idx].active = !teacher.examRooms[idx].active;
DataService.save(DB); SoundFX.click(); renderTeacherView();
}
function handleAddAssignment(e) {
e.preventDefault();
if (isGuestMode()) { openGuestLockedModal('تعریف تکلیف جدید'); return; }
const teacher = getCurrentTeacher();
const title = document.getElementById('asgTitleInput').value.trim();
const subject = document.getElementById('asgSubjectInput').value;
const chapterIdxs = getCheckedChapterIdxs('asgChaptersGrid');
const diff = document.getElementById('asgDiffInput')?.value || 'all';
const rawCountStr = toEnDigits(document.getElementById('asgCountInput')?.value || '').trim();
const rawCount = Math.max(0, Math.min(50, Number(rawCountStr) || 0));
const typeCounts = readTypeCountsFromDom('asg');
const tcSum = sumTypeCounts(typeCounts);
const qCount = tcSum > 0 ? Math.min(50, tcSum) : rawCount;
if (!chapterIdxs.length) { SoundFX.error(); showToast('⚠️ لطفاً حداقل یک فصل یا درس را برای تکلیف انتخاب کنید.'); return; }
if (qCount < 1) { SoundFX.error(); showToast('⚠️ لطفاً تعداد سوالات تکلیف را وارد کنید.'); return; }
const jy = Number(document.getElementById('asgDueYear')?.value || getDefaultTomorrowJalali().jy);
const jm = Number(document.getElementById('asgDueMonth')?.value || getDefaultTomorrowJalali().jm);
const jdRaw = Number(document.getElementById('asgDueDay')?.value || getDefaultTomorrowJalali().jd);
const maxD = jm <= 6 ? 31 : (jm <= 11 ? 30 : 29);
const jd = Math.min(jdRaw, maxD);
const rawTimeVal = (document.getElementById('asgDueTime')?.value || '').trim();
if (!rawTimeVal) { SoundFX.error(); showToast('⚠️ لطفاً ساعت مهلت تحویل تکلیف را انتخاب کنید.'); return; }
const timeStr = rawTimeVal.split(':');
const hh = Number(timeStr[0]) || 0;
const mm = Number(timeStr[1]) || 0;
const g = jalaliToGregorian(jy, jm, jd);
const dueDateObj = new Date(g.gy, g.gm - 1, g.gd, hh, mm, 0);
const dueTimestamp = dueDateObj.getTime();
const due = formatJalaliDeadline(jy, jm, jd, hh, mm);
teacher.assignments.unshift({
id: 'asg_' + Date.now(),
title, subject,
chapterIdx: chapterIdxs[0],
chapterIdxs,
diff,
qCount,
typeCounts: tcSum > 0 ? typeCounts : null,
due, dueTimestamp
});
DataService.save(DB); SoundFX.unlock(); renderTeacherView();
showToast('تکلیف با ترکیب سوالات و تاریخ تحویل دقیق ثبت شد ✅');
}
function deleteAssignment(idx) {
const teacher = getCurrentTeacher();
teacher.assignments.splice(idx, 1);
DataService.save(DB); SoundFX.click(); renderTeacherView();
showToast('تکلیف حذف شد 🗑️');
}
function renderTeacherReports(teacher, myStudents) {
myStudents = [...myStudents].sort((a, b) => comparePersianNames(a.name, b.name));
if (!teacherChartStudentId && myStudents.length) teacherChartStudentId = myStudents[0].id;
const selectedStudentObj = myStudents.find(s => s.id === teacherChartStudentId) || myStudents[0];
const monthOptions = `
        <option value="all" ${teacherReportMonth === 'all' ? 'selected' : ''}>📅 کل سال (از اول تا الان)</option>
        ${JALALI_MONTHS.map(m => `<option value="${m}" ${teacherReportMonth === m ? 'selected' : ''}>ماه ${m}</option>`).join('')}
      `;
const subTabs = `
        <div class="sub-tabs-3" style="grid-template-columns:1fr 1fr;">
          <button class="pill-tab ${teacherReportSubTab === 'list' ? 'active' : ''}" style="justify-content:center;" onclick="SoundFX.whoosh(); teacherReportSubTab='list'; renderTeacherView();">${uiIcon('report', 'sm')} کارنامه‌ها و چاپ PDF</button>
          <button class="pill-tab ${teacherReportSubTab === 'charts' ? 'active' : ''}" style="justify-content:center;" onclick="SoundFX.whoosh(); teacherReportSubTab='charts'; renderTeacherView();">${uiIcon('chartUp', 'sm')} پیشرفت تحصیلی (نمودار)</button>
        </div>
      `;
if (teacherReportSubTab === 'charts') {
const classPts = buildClassProgressPoints(myStudents, teacherChartSubject, teacherReportMonth);
const stPts = selectedStudentObj ? buildStudentProgressPoints(selectedStudentObj, teacherChartSubject, teacherReportMonth) : [];
return subTabs + `
          <div class="card" data-tour="t-reports-card">
            <div class="card-header">
              <div>
                <div class="card-title">📈 نمودار پیشرفت کل کلاس ${escapeHtml(teacher.className)}</div>
                <div class="section-sub">فیلتر بر اساس درس و ماه + خروجی PDF رسمی</div>
              </div>
              <button class="btn-primary btn-teacher" style="width:auto; padding:9px 14px; font-size:0.82rem;" onclick="printChartPdf('class')">${uiIcon('printer', 'sm')} خروجی PDF نمودار کلاس</button>
            </div>

            <div class="filter-toolbar">
              <select class="input-field" onchange="SoundFX.click(); teacherReportMonth=this.value; renderTeacherView();">${monthOptions}</select>
            </div>
            <div class="subject-pills" data-scroll-id="teacher-chart-subjects">
              <button class="pill-tab ${teacherChartSubject === 'all' ? 'active' : ''}" onclick="SoundFX.click(); teacherChartSubject='all'; renderTeacherView();">🌟 همه دروس</button>
              ${SUBJECTS.map(s => `<button class="pill-tab ${teacherChartSubject === s.id ? 'active' : ''}" onclick="SoundFX.click(); teacherChartSubject='${s.id}'; renderTeacherView();">${s.icon} ${s.name}</button>`).join('')}
            </div>

            <div class="chart-shell">${buildProgressChartSvg(classPts, 'نمودار کلاس')}</div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">👤 نمودار پیشرفت تکی دانش‌آموز</div>
                <div class="section-sub">انتخاب دانش‌آموز و فیلتر درس برای رصد روند پیشرفت فردی</div>
              </div>
              <button class="btn-primary btn-teacher" style="width:auto; padding:9px 14px; font-size:0.82rem;" onclick="printChartPdf('student')">🖨️ خروجی PDF نمودار دانش‌آموز</button>
            </div>

            <div class="filter-toolbar">
              <select class="input-field" style="flex:1; min-width:200px;" onchange="SoundFX.click(); teacherChartStudentId=this.value; renderTeacherView();">
                ${myStudents.map(st => `<option value="${st.id}" ${st.id === teacherChartStudentId ? 'selected' : ''}>${escapeHtml(st.name)} (کد ${st.code})</option>`).join('')}
              </select>
            </div>

            <div class="chart-shell">${buildProgressChartSvg(stPts, 'نمودار دانش‌آموز')}</div>
          </div>
        `;
}
const printSubjectId = teacherReportSubject;
const printSubjName = teacherReportSubject === 'all' ? 'همه کتاب‌ها' : (SUBJECTS.find(s => s.id === teacherReportSubject) || SUBJECTS[0]).name;
return subTabs + `
        <div class="card" data-tour="t-reports-card">
          <div class="card-header">
            <div>
              <div class="card-title">🖨️ چاپ کارنامه‌های رسمی (PDF) و فیلتر کتاب</div>
              <div class="section-sub">فیلتر بر اساس کتاب و ماه (یا کل سال) + مشاهده جزئیات هر امتحان دانش‌آموز</div>
            </div>
          </div>

          <div class="filter-toolbar">
            <select class="input-field" onchange="SoundFX.click(); teacherReportMonth=this.value; renderTeacherView();">${monthOptions}</select>
            <button class="btn-primary btn-teacher" style="width:auto; padding:9px 14px; font-size:0.82rem;" onclick="printClassSubjectPdf('${printSubjectId}', '${teacherReportMonth}')">
              🖨️ چاپ PDF کل کلاس (${printSubjName})
            </button>
          </div>

          <div class="subject-pills" data-scroll-id="teacher-report-subjects">
            <button class="pill-tab ${teacherReportSubject === 'all' ? 'active' : ''}" onclick="SoundFX.click(); teacherReportSubject='all'; renderTeacherView();">🌟 همه کتاب‌ها</button>
            ${SUBJECTS.map(s => `<button class="pill-tab ${teacherReportSubject === s.id ? 'active' : ''}" onclick="SoundFX.click(); teacherReportSubject='${s.id}'; renderTeacherView();">${s.icon} ${s.name}</button>`).join('')}
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>دانش‌آموز</th>
                  <th>آزمون‌ها</th>
                  <th>میانگین</th>
                  <th>ارزیابی توصیفی</th>
                  <th>جزئیات امتحانات</th>
                  <th>کارنامه کل (PDF)</th>
                </tr>
              </thead>
              <tbody>
                ${myStudents.map(st => {
const reps = filterReportsByPeriodAndSubject(st.reports, teacherReportSubject, teacherReportMonth);
const cnt = reps.length;
const avg = cnt ? Math.round(reps.reduce((a, b) => a + b.percent, 0) / cnt) : null;
const g = avg !== null ? getDescriptiveGrade(avg) : null;
const latest = reps[0];
const latestIdx = latest ? (st.reports || []).indexOf(latest) : -1;
return `
                    <tr>
                      <td class="${getFontClass(st.nameStyle)}">${escapeHtml(st.name)}</td>
                      <td>${toFaNum(cnt)}</td>
                      <td>${avg !== null ? toFaNum(avg) + '٪' : '—'}</td>
                      <td>${g ? `<span class="badge-tag ${g.cls}">${g.label}</span>` : '<span class="section-sub">بدون آزمون</span>'}</td>
                      <td>
                        ${cnt > 0
? (cnt === 1
? `<button class="mini-btn" onclick="openReportDetailModal('${st.id}', ${latestIdx})">🔍 مشاهده جزئیات</button>`
: `<button class="mini-btn" onclick="openStudentExamsListModal('${st.id}')">🔍 دیدن ${toFaNum(cnt)} امتحان</button>`)
: '<span class="section-sub">—</span>'}
                      </td>
                      <td>
                        <button class="mini-btn green" onclick="printStudentFullPdf('${st.id}', '${teacherReportMonth}')">🖨️ PDF کل دروس</button>
                      </td>
                    </tr>
                  `;
}).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
}
