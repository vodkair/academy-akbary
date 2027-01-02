/* === PELEPELE ACADEMY LAZY GAME MODULE: js/games/farsi-game.js (v6.9 — واژه‌ساز و املای فارسی) === */
(function () {
  'use strict';

  const GAME_ID = 'farsi_game';
  const MAX_LIVES = 3;
  const MAX_HINTS = 3;

  function ensureStyle() {
    if (document.getElementById('pele-fg-css')) return;
    const st = document.createElement('style');
    st.id = 'pele-fg-css';
    st.textContent = `
.fg-wrap{display:flex;flex-direction:column;gap:12px}
.fg-mode-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:8px 0 4px}
@media (max-width:560px){.fg-mode-grid{grid-template-columns:1fr}}
.fg-mode-card{border:2px solid var(--border-soft);border-bottom:5px solid var(--border-lip);background:var(--bg-card-inner);border-radius:20px;padding:14px 13px;text-align:right;cursor:pointer;display:flex;align-items:flex-start;gap:11px;color:var(--text-main);transition:transform 0.18s var(--spring),border-color 0.18s,background 0.18s}
.fg-mode-card:hover{transform:translateY(-3px);border-color:#db2777;background:rgba(219,39,119,0.08)}
.fg-mode-card.featured{border-color:rgba(219,39,119,0.45);border-bottom-color:#be185d;background:rgba(219,39,119,0.06)}
.fg-mode-ico{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:23px;flex-shrink:0;background:var(--bg-surface);border:1.5px solid var(--border-soft)}
.fg-mode-card h4{font-size:0.92rem;font-weight:900;margin-bottom:2px}
.fg-mode-card p{font-size:0.74rem;font-weight:700;color:var(--text-muted);line-height:1.6}
.fg-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 13px;border-radius:16px;background:var(--bg-card-inner);border:2px solid var(--border-soft);font-size:0.82rem;font-weight:900}
.fg-hud-grp{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.fg-pill{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;background:var(--bg-surface);border:1.5px solid var(--border-soft);font-size:0.75rem;font-weight:900}
.fg-pill.rose{background:rgba(219,39,119,0.13);border-color:rgba(219,39,119,0.38);color:#be185d}
[data-theme="dark"] .fg-pill.rose{color:#f472b6;background:rgba(236,72,153,0.18)}
.fg-pill.gold{background:var(--gold-soft);border-color:rgba(245,158,11,0.45);color:#b45309}
[data-theme="dark"] .fg-pill.gold{color:#fde047}
.fg-stage-box{border-radius:22px;padding:18px 15px;background:var(--bg-card-inner);border:2px solid var(--border-soft);text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}
.fg-type-badge{display:inline-flex;align-items:center;gap:5px;padding:4px 12px;border-radius:999px;font-size:0.74rem;font-weight:900}
.fg-type-badge.spell{background:rgba(219,39,119,0.14);color:#be185d;border:1.5px solid rgba(219,39,119,0.36)}
[data-theme="dark"] .fg-type-badge.spell{color:#f472b6}
.fg-type-badge.letter{background:rgba(124,58,237,0.14);color:#6d28d9;border:1.5px solid rgba(124,58,237,0.36)}
[data-theme="dark"] .fg-type-badge.letter{color:#c4b5fd}
.fg-type-badge.syn{background:var(--sky-soft);color:var(--sky);border:1.5px solid rgba(14,165,233,0.36)}
.fg-type-badge.ant{background:var(--flame-soft);color:var(--flame);border:1.5px solid rgba(249,115,22,0.38)}
.fg-type-badge.sent{background:var(--primary-soft);color:var(--primary);border:1.5px solid rgba(22,163,74,0.38)}
.fg-lesson-chip{font-size:0.72rem;font-weight:800;color:var(--text-muted);background:var(--bg-surface);border:1.5px solid var(--border-soft);padding:3px 10px;border-radius:999px}
.fg-q-title{font-size:1.03rem;font-weight:900;color:var(--text-main);line-height:1.85;max-width:560px}
.fg-word-showcase{display:inline-flex;align-items:center;justify-content:center;gap:2px;padding:12px 22px;border-radius:18px;background:var(--bg-surface);border:2.5px solid #db2777;border-bottom:5px solid #9d174d;font-size:1.55rem;font-weight:900;color:var(--text-main);letter-spacing:0.02em;margin:4px 0}
.fg-word-showcase.syn-box{border-color:var(--sky);border-bottom-color:var(--sky-lip)}
.fg-word-showcase.ant-box{border-color:var(--flame);border-bottom-color:#c2410c}
.fg-missing-slot{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:38px;padding:0 7px;margin:0 3px;border-radius:10px;background:rgba(219,39,119,0.16);border:2.5px dashed #db2777;color:#be185d;font-size:1.35rem;font-weight:900}
[data-theme="dark"] .fg-missing-slot{color:#f472b6}
.fg-missing-slot.ok{background:var(--primary-soft);border:2.5px solid var(--primary);color:var(--primary)}
.fg-missing-slot.bad{background:var(--danger-soft);border:2.5px solid var(--danger);color:var(--danger)}
.fg-opts-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:9px;width:100%;max-width:520px;margin:2px auto 0}
@media (max-width:440px){.fg-opts-grid{grid-template-columns:1fr}}
.fg-opts-letters{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:4px auto 0}
.fg-opt-btn{border:2px solid var(--border-soft);border-bottom:4.5px solid var(--border-lip);background:var(--bg-surface);color:var(--text-main);border-radius:16px;padding:13px 14px;font-size:1.02rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:transform 0.15s var(--spring),border-color 0.15s,background 0.15s}
.fg-opt-btn:hover:not(:disabled){transform:translateY(-2px);border-color:#db2777;background:rgba(219,39,119,0.08)}
.fg-opt-btn:active:not(:disabled){transform:translateY(2px);border-bottom-width:2px}
.fg-opt-btn.letter-key{min-width:66px;height:60px;font-size:1.45rem;border-radius:17px;border-color:#a855f7;border-bottom-color:#7e22ce}
.fg-opt-btn.ok{background:var(--primary-soft) !important;border-color:var(--primary) !important;border-bottom-color:var(--primary-lip) !important;color:var(--primary) !important}
.fg-opt-btn.bad{background:var(--danger-soft) !important;border-color:var(--danger) !important;border-bottom-color:var(--danger-lip) !important;color:var(--danger) !important}
.fg-opt-btn.eliminated{opacity:0.28;text-decoration:line-through;pointer-events:none}
/* Sentence Builder */
.fg-sent-dropzone{width:100%;max-width:560px;min-height:66px;padding:11px 12px;border-radius:18px;background:var(--bg-surface);border:2.5px dashed var(--sky);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:7px;transition:border-color 0.2s,background 0.2s}
.fg-sent-dropzone.ok{border-style:solid;border-color:var(--primary);background:var(--primary-soft)}
.fg-sent-dropzone.bad{border-style:solid;border-color:var(--danger);background:var(--danger-soft)}
.fg-sent-placeholder{font-size:0.8rem;font-weight:800;color:var(--text-muted)}
.fg-word-chip{border:2px solid var(--sky);border-bottom:4px solid var(--sky-lip);background:var(--sky-soft);color:var(--text-main);border-radius:13px;padding:7px 13px;font-size:0.95rem;font-weight:900;cursor:pointer;transition:transform 0.14s var(--spring),opacity 0.15s}
.fg-word-chip:hover:not(:disabled){transform:translateY(-2px)}
.fg-word-chip:active:not(:disabled){transform:translateY(2px);border-bottom-width:2px}
.fg-word-chip.placed{background:var(--primary-soft);border-color:var(--primary);border-bottom-color:var(--primary-lip)}
.fg-word-chip.used{opacity:0.28;pointer-events:none}
.fg-tray-words{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%;max-width:560px;margin-top:4px}
.fg-fb{padding:12px 14px;border-radius:16px;font-size:0.84rem;font-weight:800;line-height:1.75}
.fg-fb.ok{background:var(--primary-soft);border:2px solid rgba(22,163,74,0.42);color:var(--text-main)}
.fg-fb.bad{background:var(--danger-soft);border:2px solid rgba(239,68,68,0.42);color:var(--text-main)}
.fg-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
`;
    document.head.appendChild(st);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const BANKS = {
    'چهارم': {
      spellPick: [
        { lesson: 'درس ۱: آفریدگار زیبایی', sentence: 'خداوند جهان را با _____ و زیبایی آفرید.', ok: 'نظم', bad: ['نزم', 'نذم', 'نضم'], exp: 'واژه‌ی «نظم» (مرتب بودن) با «ظ» نوشته می‌شود.' },
        { lesson: 'درس ۲: کوچ پرستوها', sentence: 'پرستوها در فصل پاییز به مناطق گرم _____ می‌کنند.', ok: 'مهاجرت', bad: ['محاجرت', 'مهاجرط', 'محاجرط'], exp: '«مهاجرت» (کوچ کردن) با «هـ» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۳: راز نشانه‌ها', sentence: 'برای رسیدن به مقصد باید به _____‌های جاده دقت کنیم.', ok: 'علائم', bad: ['الائم', 'علاعم', 'الاعم'], exp: '«علائم» (نشانه‌ها) با «ع» آغاز می‌شود.' },
        { lesson: 'درس ۴: ارزش علم', sentence: 'دانش و _____ از هر ثروتی باارزش‌تر است.', ok: 'حکمت', bad: ['هکمت', 'حکمط', 'هکمط'], exp: '«حکمت» (دانایی و خرد) با «ح» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۵: رهایی از قفس', sentence: 'طوطی با زیرکی و _____ توانست از قفس آزاد شود.', ok: 'هوشیاری', bad: ['حوشیاری', 'هوشیاغی', 'حوشیاغی'], exp: '«هوشیاری» با «هـ» نوشته می‌شود.' },
        { lesson: 'درس ۶: آرش کمانگیر', sentence: 'آرش با تمام توان و _____ تیر را در کمان گذاشت.', ok: 'قدرت', bad: ['غدرت', 'قدرط', 'غدرط'], exp: '«قدرت» (توانایی) با «ق» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۱۱: فرمانده دل‌ها', sentence: 'شهیدان با _____ و فداکاری از میهن دفاع کردند.', ok: 'ایثار', bad: ['ایسار', 'ایصار', 'عیثار'], exp: '«ایثار» (فداکاری) با «ث» نوشته می‌شود.' },
        { lesson: 'درس ۱۴: ادب از که آموختی؟', sentence: 'رعایت _____ و احترام در مدرسه نشانه ادب است.', ok: 'انضباط', bad: ['انظباط', 'انزباط', 'انذباط'], exp: '«انضباط» با «ض» و «ط» نوشته می‌شود.' },
        { lesson: 'درس ۱۷: مدرسه‌ی هوشمند', sentence: 'دانش‌آموزان در کلاس درباره موضوع درس _____ کردند.', ok: 'تحقیق', bad: ['تهقیق', 'تحغیق', 'تهغیق'], exp: '«تحقیق» (پژوهش) با «ح» و «ق» نوشته می‌شود.' }
      ],
      missingLetter: [
        { lesson: 'درس ۳: راز نشانه‌ها', before: 'اِحـ', after: 'ـیاط', ans: 'ت', choices: ['ت', 'ط'], hint: 'مراقبت و پرهیز از خطر', full: 'احتیاط' },
        { lesson: 'درس ۱۰: باغچه‌ی اطفال', before: 'اَ', after: 'ـفال', ans: 'ط', choices: ['ت', 'ط'], hint: 'جمع طفل به معنای کودکان', full: 'اطفال' },
        { lesson: 'درس ۱۳: لطف حق', before: 'لُـ', after: 'ـف', ans: 'ط', choices: ['ت', 'ط'], hint: 'مهربانی و بخشش خداوند', full: 'لطف' },
        { lesson: 'درس ۴: ارزش علم', before: 'تَـ', after: 'ـصیل', ans: 'ح', choices: ['ح', 'ه'], hint: 'درس خواندن و آموختن علم', full: 'تحصیل' },
        { lesson: 'درس ۱۶: پرسشگری', before: 'تَو', after: 'ـیح', ans: 'ض', choices: ['ز', 'ذ', 'ض', 'ظ'], hint: 'روشن کردن و بیان جزئیات یک موضوع', full: 'توضیح' },
        { lesson: 'درس ۱۵: شیر و موش', before: 'مَـ', after: 'ـموم', ans: 'غ', choices: ['غ', 'ق'], hint: 'غمگین و اندوهگین', full: 'مغموم' },
        { lesson: 'درس ۱۲: اتفاق ساده', before: 'مَـخـ', after: 'ـوص', ans: 'ص', choices: ['س', 'ص', 'ث'], hint: 'ویژه و اختصاصی', full: 'مخصوص' }
      ],
      synAnt: [
        { lesson: 'درس ۱: آفریدگار زیبایی', kind: 'syn', word: 'آفریدگار', ok: 'خالق', bad: ['مخلوق', 'همسایه', 'میهمان'], exp: '«آفریدگار» هم‌معنی «خالق» و «آفریننده» است.' },
        { lesson: 'درس ۲: کوچ پرستوها', kind: 'syn', word: 'کوچ', ok: 'مهاجرت', bad: ['توقف', 'آرامش', 'نشستن'], exp: '«کوچ» به معنای «مهاجرت» و رفتن از جایی به جای دیگر است.' },
        { lesson: 'درس ۵: رهایی از قفس', kind: 'ant', word: 'رهایی', ok: 'اسارت', bad: ['آزادی', 'پرواز', 'شادی'], exp: 'متضاد «رهایی» (آزادی)، «اسارت» و گرفتاری است.' },
        { lesson: 'درس ۱۰: باغچه‌ی اطفال', kind: 'syn', word: 'اطفال', ok: 'کودکان', bad: ['بزرگسالان', 'درختان', 'پرندگان'], exp: '«اطفال» جمع طفل و هم‌معنی «کودکان» است.' },
        { lesson: 'درس ۱۳: لطف حق', kind: 'syn', word: 'لطف', ok: 'مهربانی', bad: ['خشم', 'سختی', 'دوری'], exp: '«لطف» به معنای مهربانی، نیکی و بخشش است.' },
        { lesson: 'درس ۱۵: شیر و موش', kind: 'ant', word: 'شجاع', ok: 'ترسو', bad: ['دلیر', 'نیرومند', 'باهوش'], exp: 'متضاد «شجاع» (دلیر)، «ترسو» است.' },
        { lesson: 'درس ۱۶: پرسشگری', kind: 'ant', word: 'پرسش', ok: 'پاسخ', bad: ['سوال', 'کنجکاوی', 'گفت‌وگو'], exp: 'متضاد «پرسش»، «پاسخ» است.' },
        { lesson: 'درس ۱۴: ادب از که آموختی؟', kind: 'ant', word: 'پسندیده', ok: 'ناپسند', bad: ['نیکو', 'زیبا', 'مؤدب'], exp: 'متضاد «پسندیده» (نیکو)، «ناپسند» است.' }
      ],
      sentences: [
        { lesson: 'درس ۴: ارزش علم', hint: 'سخنی زیبا درباره اهمیت علم و دانش', words: ['توانا', 'بود', 'هر', 'که', 'دانا', 'بود'] },
        { lesson: 'درس ۱۴: ادب از که آموختی؟', hint: 'پاسخ لقمان حکیم درباره آموختن ادب', words: ['ادب', 'را', 'از', 'بی‌ادبان', 'آموختم'] },
        { lesson: 'درس ۱۵: شیر و موش', hint: 'پند داستان معروف شیر و موش', words: ['هیچ‌کس', 'را', 'نباید', 'کوچک', 'و', 'ناتوان', 'شمرد'] },
        { lesson: 'درس ۶: آرش کمانگیر', hint: 'جمله‌ای درباره فداکاری پهلوان ایران', words: ['آرش', 'جانش', 'را', 'فدای', 'سرزمین', 'ایران', 'کرد'] },
        { lesson: 'درس ۱۶: پرسشگری', hint: 'اهمیت سوال کردن در یادگیری', words: ['پرسشگری', 'کلید', 'باز', 'شدن', 'درهای', 'دانش', 'است'] },
        { lesson: 'درس ۱: آفریدگار زیبایی', hint: 'جمله‌ای درباره شگفتی‌های طبیعت', words: ['تمام', 'زیبایی‌های', 'طبیعت', 'نشانه', 'قدرت', 'خداوند', 'است'] }
      ]
    },

    'پنجم': {
      spellPick: [
        { lesson: 'درس ۱: تماشاخانه', sentence: 'در تماشاخانه‌ی طبیعت باید با _____ و دقت نگاه کنیم.', ok: 'حوصله', bad: ['هوصله', 'حوسله', 'هوسله'], exp: '«حوصله» (شکیبایی) با «ح» و «ص» نوشته می‌شود.' },
        { lesson: 'درس ۳: رازی و ساخت بیمارستان', sentence: 'رازی برای ساخت بیمارستان جای سالم و خوش‌آب‌وهوا را _____ داد.', ok: 'تشخیص', bad: ['تشخیس', 'طشخیص', 'تشخیش'], exp: '«تشخیص» (شناختن دقیق) با «ت» و «ص» نوشته می‌شود.' },
        { lesson: 'درس ۴: بازرگان و پسران', sentence: 'بازرگان پیش از سفر برای فرزندانش _____ نوشت.', ok: 'وصیت', bad: ['وسیت', 'وصیط', 'وسایت'], exp: '«وصیت» با «ص» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۶: سرود ملی', sentence: 'سرود ملی نشانه همبستگی و _____ ملت ایران است.', ok: 'استقلال', bad: ['اصتقلال', 'استغلال', 'اسطقلال'], exp: '«استقلال» با «س»، «ت» و «ق» نوشته می‌شود.' },
        { lesson: 'درس ۸: دفاع از میهن', sentence: 'رزمندگان با _____ در برابر دشمن ایستادگی کردند.', ok: 'مقاومت', bad: ['مغاومت', 'مقاومط', 'مغاومط'], exp: '«مقاومت» (پایداری) با «ق» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۱۰: نام نیکو', sentence: 'استاد امامی به شاگردش گفت غرور _____ هنر است.', ok: 'آفت', bad: ['آفط', 'عافت', 'آفث'], exp: '«آفت» (آسیب و زیان) با «آ» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۱۱: نقش خردمندان', sentence: 'خواجه نصیرالدین طوسی در مراغه رصدخانه‌ی _____ ساخت.', ok: 'عظیمی', bad: ['ازیمی', 'اذیمی', 'اضیمی'], exp: '«عظیم» (بزرگ و باشکوه) با «ع» و «ظ» نوشته می‌شود.' },
        { lesson: 'درس ۱۶: وقتی بوعلی کودک بود', sentence: 'بوعلی سینا از کودکی به خواندن کتاب _____ زیادی داشت.', ok: 'اشتیاق', bad: ['اشتیاغ', 'اشطیاق', 'اصتیاق'], exp: '«اشتیاق» (علاقه فراوان) با «ت» و «ق» نوشته می‌شود.' },
        { lesson: 'درس ۱۷: کار و تلاش', sentence: 'چشمه با _____ و پشتکار از میان سنگ خارا گذشت.', ok: 'استقامت', bad: ['اصتقامت', 'استغامت', 'اسطقامت'], exp: '«استقامت» (پایداری) با «س»، «ت» و «ق» نوشته می‌شود.' }
      ],
      missingLetter: [
        { lesson: 'درس ۲: فضل خدا', before: 'فَـ', after: 'ـل', ans: 'ض', choices: ['ز', 'ذ', 'ض', 'ظ'], hint: 'بخشش و برتری خداوند', full: 'فضل' },
        { lesson: 'درس ۹: نام‌آوران', before: 'مُـ', after: 'ـالعه', ans: 'ط', choices: ['ت', 'ط'], hint: 'خواندن کتاب با دقت و یادگیری', full: 'مطالعه' },
        { lesson: 'درس ۵: چنار و کدوبن', before: 'مَـغـ', after: 'ـور', ans: 'ر', choices: ['ر', 'ق', 'غ'], hint: 'خودپسند و دارای غرور (مغرور)', full: 'مغرور' },
        { lesson: 'درس ۱۱: نقش خردمندان', before: 'رَ', after: 'ـدخانه', ans: 'ص', choices: ['س', 'ص', 'ث'], hint: 'محل بررسی ستارگان و آسمان', full: 'رصدخانه' },
        { lesson: 'درس ۱۴: شجاعت', before: 'شَـجـا', after: 'ـت', ans: 'ع', choices: ['ع', 'ا', 'ء'], hint: 'دلیری و نترسیدن', full: 'شجاعت' },
        { lesson: 'درس ۱۷: کار و تلاش', before: 'قَـنـا', after: 'ـت', ans: 'ع', choices: ['ع', 'ا', 'غ'], hint: 'خشنود بودن به اندازه نیاز', full: 'قناعت' },
        { lesson: 'درس ۱۶: وقتی بوعلی کودک بود', before: 'حـا', after: 'ـظه', ans: 'ف', choices: ['ف', 'ق', 'غ'], hint: 'نیروی به یاد سپردن مطالب', full: 'حافظه' }
      ],
      synAnt: [
        { lesson: 'درس ۱: تماشاخانه', kind: 'syn', word: 'تالاب', ok: 'آبگیر و برکه', bad: ['کویر خشک', 'قله کوه', 'جنگل انبوه'], exp: '«تالاب» به معنای آبگیر و برکه است.' },
        { lesson: 'درس ۱: تماشاخانه', kind: 'syn', word: 'درنگ', ok: 'توقف و مکث', bad: ['شتاب', 'دویدن', 'پرواز'], exp: '«درنگ» هم‌معنی توقف و مکث کردن است.' },
        { lesson: 'درس ۳: رازی و ساخت بیمارستان', kind: 'ant', word: 'برنا', ok: 'پیر', bad: ['جوان', 'شاداب', 'دانا'], exp: '«برنا» به معنای جوان است و متضاد آن «پیر» است.' },
        { lesson: 'درس ۶: سرود ملی', kind: 'syn', word: 'خاوران', ok: 'مشرق', bad: ['مغرب', 'شمال', 'جنوب'], exp: '«خاوران» در سرود ملی به معنای مشرق (سرزمین طلوع خورشید) است.' },
        { lesson: 'درس ۱۰: نام نیکو', kind: 'ant', word: 'غرور', ok: 'فروتنی', bad: ['تکبر', 'خودپسندی', 'هنر'], exp: 'متضاد «غرور» (خودبزرگ‌بینی)، «فروتنی» و تواضع است.' },
        { lesson: 'درس ۱۵: کاجستان', kind: 'syn', word: 'وفادار', ok: 'پایبند به عهد', bad: ['پیمان‌شکن', 'ناامید', 'خسته'], exp: '«وفادار» یعنی کسی که بر پیمان و دوستی خود پایدار می‌ماند.' },
        { lesson: 'درس ۱۷: کار و تلاش', kind: 'syn', word: 'کاوش', ok: 'جست‌وجو', bad: ['آرامش', 'فراموشی', 'توقف'], exp: '«کاوش» به معنای جست‌وجو و پژوهش است.' },
        { lesson: 'درس ۳: رازی', kind: 'ant', word: 'دانا', ok: 'نادان', bad: ['خردمند', 'هوشیار', 'توانا'], exp: 'متضاد «دانا»، «نادان» است.' }
      ],
      sentences: [
        { lesson: 'درس ۱۰: نام نیکو', hint: 'سخن ارزشمند استاد امامی به محمود فرشچیان', words: ['غرور', 'آفت', 'هنر', 'و', 'پیشرفت', 'است'] },
        { lesson: 'درس ۱۷: کار و تلاش', hint: 'سخن معروف ابوریحان بیرونی درباره دانش', words: ['همه', 'چیز', 'را', 'همگان', 'دانند'] },
        { lesson: 'درس ۳: رازی و ساخت بیمارستان', hint: 'بیت دوم شعر معروف فردوسی درباره دانش', words: ['ز', 'دانش', 'دل', 'پیر', 'برنا', 'بود'] },
        { lesson: 'درس ۱۵: کاجستان', hint: 'پیام زیبای شعر دو کاج', words: ['دوستی', 'و', 'همدلی', 'باعث', 'آبادانی', 'ده', 'شد'] },
        { lesson: 'درس ۱۶: چشمه و سنگ', hint: 'نتیجه پشتکار چشمه کوچک در شعر بهار', words: ['چشمه', 'با', 'کوشش', 'از', 'سنگ', 'خارا', 'گذشت'] },
        { lesson: 'درس ۱۱: نقش خردمندان', hint: 'نتیجه خردمندی خواجه نصیرالدین طوسی', words: ['خردمندان', 'در', 'سختی‌ها', 'راه‌حل', 'درست', 'پیدا', 'می‌کنند'] }
      ]
    },

    'ششم': {
      spellPick: [
        { lesson: 'درس ۱: معرفت آفریدگار', sentence: 'تفکر در آفرینش باعث افزایش _____ ما به خداوند می‌شود.', ok: 'معرفت', bad: ['معرفط', 'مئرفت', 'معرپت'], exp: '«معرفت» (شناخت عمیق) با «ع» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۳: هوشیاری', sentence: 'انسان آگاه با _____ فریب سخن‌های نادرست را نمی‌خورد.', ok: 'بصیرت', bad: ['بسیرت', 'بصیرط', 'بثیرت'], exp: '«بصیرت» (بینایی دل و آگاهی) با «ص» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۸: دریاقلی', sentence: 'دریاقلی با _____ کامل خبر حمله دشمن را به رزمندگان رساند.', ok: 'اضطراب', bad: ['ازطراب', 'اظطراب', 'اضتراب'], exp: '«اضطراب» (نگرانی) با «ض» و «ط» نوشته می‌شود.' },
        { lesson: 'درس ۱۰: عطار و جلال‌الدین محمد', sentence: 'عطار به پدر مولوی گفت این کودک به _____ بزرگ خواهد رسید.', ok: 'عظمت', bad: ['ازمت', 'اضمت', 'عظمط'], exp: '«عظمت» (بزرگی و شکوه) با «ع»، «ظ» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۱۲: دوستی و مشاوره', sentence: 'پیش از کارهای مهم باید با افراد دانا _____ کنیم.', ok: 'مشورت', bad: ['مشورط', 'مصورت', 'مشورث'], exp: '«مشورت» (هم‌فکری) با «ش» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۱۴: راز زندگی', sentence: 'همه ما در برابر پیشرفت میهن _____ داریم.', ok: 'مسئولیت', bad: ['مصئولیت', 'مسئولیط', 'مسولیت'], exp: 'املای استاندارد «مسئولیت» با «س»، «ئ» و «ت» است.' },
        { lesson: 'درس ۱۵: میوه‌ی هنر', sentence: 'انسان با کوشش و _____ می‌تواند به مهارت بالایی برسد.', ok: 'ممارست', bad: ['ممارصت', 'ممارسط', 'ممارثت'], exp: '«ممارست» (تمرین پیوسته) با «س» و «ت» نوشته می‌شود.' },
        { lesson: 'درس ۱۶: آداب مطالعه', sentence: 'انتخاب کتاب مناسب یکی از _____ مهم مطالعه است.', ok: 'اصول', bad: ['اسول', 'اثول', 'عصول'], exp: '«اصول» (پایه‌ها و قواعد) با «ص» نوشته می‌شود.' },
        { lesson: 'درس ۱۷: ستاره‌ی روشن', sentence: 'امام خمینی (ره) با _____ در برابر ظلم ایستاد.', ok: 'صلابت', bad: ['سلابت', 'صلابط', 'ثلابت'], exp: '«صلابت» (استواری و محکمی) با «ص» و «ت» نوشته می‌شود.' }
      ],
      missingLetter: [
        { lesson: 'درس ۱: معرفت آفریدگار', before: 'تَـفَـکُّـ', after: '', ans: 'ر', choices: ['ر', 'غ', 'ق'], hint: 'اندیشیدن عمیق در نشانه‌های آفرینش', full: 'تفکر' },
        { lesson: 'درس ۱۲: دوستی و مشاوره', before: 'تَـ', after: 'ـمیم', ans: 'ص', choices: ['س', 'ص', 'ث'], hint: 'اراده کردن برای انجام یک کار', full: 'تصمیم' },
        { lesson: 'درس ۱۱: شهدا خورشیدند', before: 'مَـ', after: 'ـلوم', ans: 'ظ', choices: ['ز', 'ذ', 'ض', 'ظ'], hint: 'کسی که به او ستم شده است', full: 'مظلوم' },
        { lesson: 'درس ۱۶: آداب مطالعه', before: 'مُـ', after: 'ـتوا', ans: 'ح', choices: ['ح', 'ه'], hint: 'درون‌مایه و مطالب یک کتاب', full: 'محتوا' },
        { lesson: 'درس ۶: ای وطن', before: 'و', after: 'ـن', ans: 'ط', choices: ['ت', 'ط'], hint: 'میهن و سرزمین مادری', full: 'وطن' },
        { lesson: 'درس ۲: پنجره‌های شناخت', before: 'تَـغـ', after: 'ـیر', ans: 'ی', choices: ['ی', 'ع', 'ئ'], hint: 'دگرگون شدن (در درس تغییر و تحول)', full: 'تغییر' },
        { lesson: 'درس ۹: رنج‌هایی کشیده‌ام', before: 'تَـحَـمُّـ', after: '', ans: 'ل', choices: ['ل', 'ر', 'ن'], hint: 'بردباری و صبر در برابر سختی‌ها', full: 'تحمل' }
      ],
      synAnt: [
        { lesson: 'درس ۱: معرفت آفریدگار', kind: 'syn', word: 'معرفت', ok: 'شناخت و آگاهی', bad: ['فراموشی', 'بی‌خبری', 'سستی'], exp: '«معرفت» به معنای شناخت عمیق و آگاهی است.' },
        { lesson: 'درس ۳: هوشیاری', kind: 'ant', word: 'هوشیاری', ok: 'غفلت', bad: ['بیداری', 'زیرکی', 'آگاهی'], exp: 'متضاد «هوشیاری» (آگاهی و بیداری)، «غفلت» (بی‌خبری) است.' },
        { lesson: 'درس ۵: هفت خان رستم', kind: 'syn', word: 'پهلوان', ok: 'دلاور و قهرمان', bad: ['ناتوان', 'بدخواه', 'دشمن'], exp: '«پهلوان» هم‌معنی دلاور، شجاع و قهرمان است.' },
        { lesson: 'درس ۱۲: دوستی و مشاوره', kind: 'syn', word: 'مشاوره', ok: 'هم‌فکری', bad: ['لجاجت', 'تنهایی', 'عجله'], exp: '«مشاوره» به معنای هم‌فکری و نظرخواهی از دیگران است.' },
        { lesson: 'درس ۱۴: راز زندگی', kind: 'ant', word: 'تلاش', ok: 'تنبلی', bad: ['کوشش', 'پشتکار', 'همت'], exp: 'متضاد «تلاش» (کوشش)، «تنبلی» و سستی است.' },
        { lesson: 'درس ۱۵: میوه‌ی هنر', kind: 'syn', word: 'هنر', ok: 'مهارت و کمال', bad: ['نادانی', 'بی‌نظمی', 'غفلت'], exp: '«هنر» در ادبیات فارسی به معنای مهارت، فضیلت و کمال است.' },
        { lesson: 'درس ۱۷: ستاره‌ی روشن', kind: 'ant', word: 'تابناک', ok: 'تیره و تار', bad: ['درخشان', 'روشن', 'نورانی'], exp: 'متضاد «تابناک» (درخشان)، «تیره و تار» است.' },
        { lesson: 'درس ۱۱: شهدا خورشیدند', kind: 'syn', word: 'ایثار', ok: 'فداکاری', bad: ['خودخواهی', 'ترس', 'سستی'], exp: '«ایثار» یعنی مقدم داشتن نیاز دیگران بر خود و فداکاری.' }
      ],
      sentences: [
        { lesson: 'درس ۱۶: آداب مطالعه', hint: 'جمله‌ای کلیدی درباره فایده کتاب‌خوانی', words: ['کتاب', 'بهترین', 'دوست', 'و', 'همراه', 'انسان', 'است'] },
        { lesson: 'درس ۱۲: دوستی و مشاوره', hint: 'ضرب‌المثلی معروف درباره هم‌فکری و مشورت', words: ['کار', 'نیکو', 'کردن', 'از', 'پر', 'کردن', 'است'] },
        { lesson: 'درس ۱۴: راز زندگی', hint: 'پیام اصلی درس راز زندگی', words: ['راز', 'موفقیت', 'در', 'تلاش', 'و', 'امیدواری', 'است'] },
        { lesson: 'درس ۸: دریاقلی', hint: 'یادآوری قهرمانی دریاقلی سورانی در آبادان', words: ['دریاقلی', 'با', 'فداکاری', 'جان', 'مردم', 'آبادان', 'را', 'نجات', 'داد'] },
        { lesson: 'درس ۳: هوشیاری', hint: 'پند داستان‌های درس هوشیاری', words: ['با', 'هوشیاری', 'می‌توان', 'از', 'دام', 'فریب', 'دور', 'ماند'] },
        { lesson: 'درس ۱۵: میوه‌ی هنر', hint: 'جمله‌ای درباره ارزش یادگیری مهارت و هنر', words: ['هنر', 'چشمه‌ی', 'زاینده', 'و', 'دولت', 'پاینده', 'است'] }
      ]
    }
  };

  function buildRounds(gradeKey, mode) {
    const bank = BANKS[gradeKey] || BANKS['ششم'];
    const makeSpell = (x) => {
      const opts = shuffle([x.ok, ...x.bad]);
      return { type: 'spell_pick', lesson: x.lesson, sentence: x.sentence, opts, ansIdx: opts.indexOf(x.ok), exp: x.exp };
    };
    const makeLetter = (x) => {
      const opts = shuffle(x.choices.slice());
      return { type: 'missing_letter', lesson: x.lesson, before: x.before, after: x.after, hint: x.hint, full: x.full, opts, ansIdx: opts.indexOf(x.ans), exp: `املای صحیح واژه «${x.full}» است (${x.hint}).` };
    };
    const makeSynAnt = (x) => {
      const opts = shuffle([x.ok, ...x.bad]);
      return { type: 'syn_ant', lesson: x.lesson, kind: x.kind, word: x.word, opts, ansIdx: opts.indexOf(x.ok), exp: x.exp };
    };
    const makeSent = (x) => {
      let scrambled = x.words.map((w, i) => ({ id: i, text: w }));
      let tries = 0;
      do {
        scrambled = shuffle(scrambled);
        tries++;
      } while (tries < 6 && scrambled.every((it, idx) => it.text === x.words[idx]));
      return { type: 'sentence_build', lesson: x.lesson, hint: x.hint, targetWords: x.words.slice(), pool: scrambled, exp: `جمله‌ی درست: «${x.words.join(' ')}»` };
    };

    if (mode === 'spelling') {
      const s1 = shuffle(bank.spellPick).slice(0, 4).map(makeSpell);
      const s2 = shuffle(bank.missingLetter).slice(0, 4).map(makeLetter);
      const out = [];
      for (let i = 0; i < 4; i++) {
        if (s1[i]) out.push(s1[i]);
        if (s2[i]) out.push(s2[i]);
      }
      return out;
    }
    if (mode === 'vocab') {
      return shuffle(bank.synAnt).slice(0, 8).map(makeSynAnt);
    }
    if (mode === 'sentences') {
      return shuffle(bank.sentences).slice(0, 6).map(makeSent);
    }

    // mixed (10 rounds: 3 spell_pick, 2 missing_letter, 3 syn_ant, 2 sentence_build)
    const a = shuffle(bank.spellPick).slice(0, 3).map(makeSpell);
    const b = shuffle(bank.missingLetter).slice(0, 2).map(makeLetter);
    const c = shuffle(bank.synAnt).slice(0, 3).map(makeSynAnt);
    const d = shuffle(bank.sentences).slice(0, 2).map(makeSent);
    return [a[0], c[0], b[0], d[0], a[1], c[1], b[1], a[2], c[2], d[1]].filter(Boolean);
  }

  function finishFarsiGame(st) {
    const coins = Math.min(75, Math.max(5, st.correct * 6 + Math.floor(st.score / 22)));
    const xp = Math.min(110, Math.max(10, st.correct * 9 + Math.floor(st.score / 16)));
    const rew = PeleGameSDK.award({
      gameId: GAME_ID,
      subjectId: 'farsi',
      coins,
      xp,
      score: st.score,
      isWin: st.correct >= Math.ceil(st.rounds.length * 0.6)
    });
    PeleGameSDK.finish({
      score: st.score,
      metricLabel: 'امتیاز فارسی',
      coins: rew.finalCoins,
      xp: rew.finalXp,
      newRecord: rew.newRecord,
      capReached: rew.capReached,
      headline: st.correct >= st.rounds.length - 1 ? 'استاد واژه و املای فارسی! ✍️🏆' : (st.correct >= Math.ceil(st.rounds.length * 0.6) ? 'عالی بود! تسلطت روی فارسی بیشتر شد 🌟' : 'تمرین خوبی بود! یک دور دیگر بزن 💪'),
      subline: `${toFaNum(st.correct)} پاسخ درست از ${toFaNum(st.rounds.length)} مرحله (کتاب فارسی پایه ${st.gradeKey})`
    });
  }

  window.__peleFG = {
    selectMode(mode) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st) return;
      st.mode = mode;
      st.rounds = buildRounds(st.gradeKey, mode);
      st.idx = 0;
      st.score = 0;
      st.correct = 0;
      st.combo = 0;
      st.lives = MAX_LIVES;
      st.hintsLeft = MAX_HINTS;
      st.answered = false;
      st.lastOk = false;
      st.pickedIdx = -1;
      st.eliminated = [];
      st.builtIds = [];
      st.feedback = '';
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
    },

    pickOption(optIdx) {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.answered) return;
      const r = st.rounds[st.idx];
      if (!r || r.type === 'sentence_build') return;
      st.answered = true;
      st.pickedIdx = optIdx;
      const isOk = optIdx === r.ansIdx;
      st.lastOk = isOk;
      if (isOk) {
        st.correct += 1;
        st.combo += 1;
        const pts = 14 + Math.min(18, (st.combo - 1) * 4);
        st.score += pts;
        st.feedback = `✅ آفرین! کاملاً درست (+${toFaNum(pts)} امتیاز). ${r.exp}`;
        PeleGameSDK.playSfx('correct');
      } else {
        st.combo = 0;
        st.lives -= 1;
        st.feedback = `❌ اشتباه شد! ${r.exp}`;
        PeleGameSDK.playSfx('wrong');
      }
      PeleGameSDK.rerender();
    },

    addWord(poolId) {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.answered) return;
      if (st.builtIds.includes(poolId)) return;
      st.builtIds.push(poolId);
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    removeWord(posIdx) {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.answered) return;
      st.builtIds.splice(posIdx, 1);
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    clearSentence() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.answered || !st.builtIds.length) return;
      st.builtIds = [];
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    checkSentence() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.answered) return;
      const r = st.rounds[st.idx];
      if (!r || r.type !== 'sentence_build') return;
      if (st.builtIds.length < r.targetWords.length) {
        PeleGameSDK.playSfx('error');
        showToast('همه‌ی کلمات را داخل کادر بچین تا جمله کامل شود!');
        return;
      }
      const userStr = st.builtIds.map(id => {
        const it = r.pool.find(p => p.id === id);
        return it ? it.text : '';
      }).join(' ');
      const targetStr = r.targetWords.join(' ');
      const isOk = userStr === targetStr;
      st.answered = true;
      st.lastOk = isOk;
      if (isOk) {
        st.correct += 1;
        st.combo += 1;
        const pts = 20 + Math.min(20, (st.combo - 1) * 5);
        st.score += pts;
        st.feedback = `🌟 عالی! جمله را کاملاً درست ساختی (+${toFaNum(pts)} امتیاز)!`;
        PeleGameSDK.playSfx('correct');
      } else {
        st.combo = 0;
        st.lives -= 1;
        st.feedback = `❌ ترتیب کلمات اشتباه بود. ${r.exp}`;
        PeleGameSDK.playSfx('wrong');
      }
      PeleGameSDK.rerender();
    },

    useHint() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.answered) return;
      if (st.hintsLeft <= 0) {
        PeleGameSDK.playSfx('error');
        showToast('💡 هر ۳ راهنمای این دور را استفاده کردی!');
        return;
      }
      const r = st.rounds[st.idx];
      if (!r) return;

      if (r.type === 'sentence_build') {
        // Auto-place the next correct word in order
        let matchedPrefix = 0;
        while (matchedPrefix < st.builtIds.length) {
          const it = r.pool.find(p => p.id === st.builtIds[matchedPrefix]);
          if (it && it.text === r.targetWords[matchedPrefix]) matchedPrefix++;
          else break;
        }
        if (matchedPrefix >= r.targetWords.length) return;
        st.builtIds = st.builtIds.slice(0, matchedPrefix);
        const neededWord = r.targetWords[matchedPrefix];
        const cand = r.pool.find(p => p.text === neededWord && !st.builtIds.includes(p.id));
        if (!cand) return;
        st.hintsLeft -= 1;
        st.builtIds.push(cand.id);
        PeleGameSDK.playSfx('unlock');
        showToast(`💡 کلمه‌ی بعدی («${neededWord}») سر جایش گذاشته شد!`);
        PeleGameSDK.rerender();
        return;
      }

      // Eliminate wrong options for MCQ/letter rounds
      const wrongIdxs = r.opts.map((_, i) => i).filter(i => i !== r.ansIdx && !st.eliminated.includes(i));
      if (!wrongIdxs.length) return;
      const toRemove = wrongIdxs.length >= 2 ? shuffle(wrongIdxs).slice(0, 2) : [wrongIdxs[0]];
      st.hintsLeft -= 1;
      st.eliminated = st.eliminated.concat(toRemove);
      PeleGameSDK.playSfx('unlock');
      showToast(`💡 ${toFaNum(toRemove.length)} گزینه‌ی نادرست خط خورد!`);
      PeleGameSDK.rerender();
    },

    nextRound() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      if (st.lives <= 0 || st.idx + 1 >= st.rounds.length) {
        finishFarsiGame(st);
        return;
      }
      st.idx += 1;
      st.answered = false;
      st.lastOk = false;
      st.pickedIdx = -1;
      st.eliminated = [];
      st.builtIds = [];
      st.feedback = '';
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
    },

    quitEarly() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      if (st.correct === 0 && st.score === 0) {
        PeleGameSDK.exitToHub();
        return;
      }
      finishFarsiGame(st);
    }
  };

  PeleGameSDK.register(GAME_ID, {
    init(ctx) {
      ensureStyle();
      ctx.stage.state = {
        gradeKey: ctx.gradeKey,
        mode: null,
        rounds: [],
        idx: 0,
        score: 0,
        correct: 0,
        combo: 0,
        lives: MAX_LIVES,
        hintsLeft: MAX_HINTS,
        answered: false,
        lastOk: false,
        pickedIdx: -1,
        eliminated: [],
        builtIds: [],
        feedback: ''
      };
    },

    render(ctx) {
      ensureStyle();
      const st = ctx.state;

      if (!st.mode) {
        return `
          <div class="gh-stage-card fg-wrap">
            <div style="text-align:center;">
              <span class="badge-tag" style="background:rgba(219,39,119,0.14); color:#db2777;">✍️ واژه‌ساز و املای فارسی • کتاب پایه ${escapeHtml(st.gradeKey)}</span>
              <h2 style="font-size:1.18rem; font-weight:900; margin:8px 0 4px;">کدام چالش فارسی را بازی می‌کنی؟</h2>
              <p class="section-sub">تمامی کلمات، هم‌معنی‌ها و جملات دقیقاً از کتاب فارسی پایه ${escapeHtml(st.gradeKey)} انتخاب شده‌اند!</p>
            </div>

            <div class="fg-mode-grid">
              <button type="button" class="fg-mode-card featured" onclick="window.__peleFG.selectMode('mixed')">
                <span class="fg-mode-ico">🌟</span>
                <div>
                  <h4>چالش جامع فارسی (پیشنهادی)</h4>
                  <p>۱۰ مرحله ترکیبی: شکار املا، حرف گمشده، هم‌معنی/متضاد و جمله‌سازی درسی • بیشترین امتیاز!</p>
                </div>
              </button>
              <button type="button" class="fg-mode-card" onclick="window.__peleFG.selectMode('spelling')">
                <span class="fg-mode-ico">✍️</span>
                <div>
                  <h4>شکار املا و حرف گمشده</h4>
                  <p>۸ مرحله تخصصی روی حروف هم‌صدا (ت/ط، س/ص/ث، ز/ذ/ض/ظ، ح/ه، غ/ق) برای نمره بیست املا.</p>
                </div>
              </button>
              <button type="button" class="fg-mode-card" onclick="window.__peleFG.selectMode('vocab')">
                <span class="fg-mode-ico">🔄</span>
                <div>
                  <h4>هم‌معنی و متضاد درسی</h4>
                  <p>۸ مرحله واژه‌آموزی سریع از واژه‌نامه‌ی کتاب فارسی پایه ${escapeHtml(st.gradeKey)}.</p>
                </div>
              </button>
              <button type="button" class="fg-mode-card" onclick="window.__peleFG.selectMode('sentences')">
                <span class="fg-mode-ico">🧩</span>
                <div>
                  <h4>جمله‌سازی و ضرب‌المثل</h4>
                  <p>۶ مرحله مرتب‌سازی کلمات به‌هم‌ریخته برای ساخت جملات و شعرهای مهم کتاب.</p>
                </div>
              </button>
            </div>
          </div>
        `;
      }

      const r = st.rounds[st.idx];
      if (!r) return '';
      const progPct = Math.round(((st.idx + (st.answered ? 1 : 0)) / Math.max(1, st.rounds.length)) * 100);
      const hearts = '❤️'.repeat(Math.max(0, st.lives)) + '🤍'.repeat(Math.max(0, MAX_LIVES - st.lives));

      let stageInner = '';

      if (r.type === 'spell_pick') {
        stageInner = `
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap; justify-content:center;">
            <span class="fg-type-badge spell">✍️ شکار املای صحیح</span>
            <span class="fg-lesson-chip">📖 ${escapeHtml(r.lesson)}</span>
          </div>
          <div class="fg-q-title">${escapeHtml(r.sentence)}</div>
          <p class="section-sub">کدام گزینه از نظر املایی کاملاً درست است؟</p>
          <div class="fg-opts-grid">
            ${r.opts.map((opt, oi) => {
              let cls = '';
              if (st.answered) {
                if (oi === r.ansIdx) cls = 'ok';
                else if (oi === st.pickedIdx && !st.lastOk) cls = 'bad';
              } else if (st.eliminated.includes(oi)) {
                cls = 'eliminated';
              }
              return `<button type="button" class="fg-opt-btn ${cls}" ${st.answered ? 'disabled' : ''} onclick="window.__peleFG.pickOption(${oi})">${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
        `;
      } else if (r.type === 'missing_letter') {
        const slotText = st.answered ? r.opts[r.ansIdx] : '؟';
        const slotCls = st.answered ? (st.lastOk ? 'ok' : 'bad') : '';
        stageInner = `
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap; justify-content:center;">
            <span class="fg-type-badge letter">🔤 حرف گمشده‌ی املا</span>
            <span class="fg-lesson-chip">📖 ${escapeHtml(r.lesson)}</span>
          </div>
          <div class="fg-word-showcase">
            <span>${escapeHtml(r.before)}</span><span class="fg-missing-slot ${slotCls}">${escapeHtml(slotText)}</span><span>${escapeHtml(r.after)}</span>
          </div>
          <div class="section-sub" style="font-size:0.84rem;">معنی واژه: <strong>«${escapeHtml(r.hint)}»</strong> — کدام حرف در جای خالی قرار می‌گیرد؟</div>
          <div class="fg-opts-letters">
            ${r.opts.map((ch, oi) => {
              let cls = 'letter-key';
              if (st.answered) {
                if (oi === r.ansIdx) cls += ' ok';
                else if (oi === st.pickedIdx && !st.lastOk) cls += ' bad';
              } else if (st.eliminated.includes(oi)) {
                cls += ' eliminated';
              }
              return `<button type="button" class="fg-opt-btn ${cls}" ${st.answered ? 'disabled' : ''} onclick="window.__peleFG.pickOption(${oi})">${escapeHtml(ch)}</button>`;
            }).join('')}
          </div>
        `;
      } else if (r.type === 'syn_ant') {
        const isSyn = r.kind === 'syn';
        stageInner = `
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap; justify-content:center;">
            <span class="fg-type-badge ${isSyn ? 'syn' : 'ant'}">${isSyn ? '🔵 هم‌معنی (=)' : '🟠 متضاد / مخالف (≠)'}</span>
            <span class="fg-lesson-chip">📖 ${escapeHtml(r.lesson)}</span>
          </div>
          <div class="fg-q-title"><strong>${isSyn ? 'هم‌معنی' : 'متضاد (مخالف)'}</strong> واژه‌ی زیر کدام گزینه است؟</div>
          <div class="fg-word-showcase ${isSyn ? 'syn-box' : 'ant-box'}">${escapeHtml(r.word)}</div>
          <div class="fg-opts-grid">
            ${r.opts.map((opt, oi) => {
              let cls = '';
              if (st.answered) {
                if (oi === r.ansIdx) cls = 'ok';
                else if (oi === st.pickedIdx && !st.lastOk) cls = 'bad';
              } else if (st.eliminated.includes(oi)) {
                cls = 'eliminated';
              }
              return `<button type="button" class="fg-opt-btn ${cls}" ${st.answered ? 'disabled' : ''} onclick="window.__peleFG.pickOption(${oi})">${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
        `;
      } else {
        const dzCls = st.answered ? (st.lastOk ? 'ok' : 'bad') : '';
        stageInner = `
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap; justify-content:center;">
            <span class="fg-type-badge sent">🧩 جمله‌سازی درسی</span>
            <span class="fg-lesson-chip">📖 ${escapeHtml(r.lesson)}</span>
          </div>
          <div class="fg-q-title">کلمات زیر را به ترتیب درست بچین: <span style="color:var(--sky);">(${escapeHtml(r.hint)})</span></div>

          <div class="fg-sent-dropzone ${dzCls}">
            ${st.builtIds.length ? st.builtIds.map((pid, pos) => {
              const item = r.pool.find(p => p.id === pid);
              return `<button type="button" class="fg-word-chip placed" ${st.answered ? 'disabled' : ''} onclick="window.__peleFG.removeWord(${pos})" title="برای برداشتن بزن">${escapeHtml(item ? item.text : '')}</button>`;
            }).join('') : `<span class="fg-sent-placeholder">روی کلمات پایین به ترتیب ضربه بزن تا جمله ساخته شود 👇</span>`}
          </div>

          <div class="fg-tray-words">
            ${r.pool.map(p => {
              const used = st.builtIds.includes(p.id);
              return `<button type="button" class="fg-word-chip ${used ? 'used' : ''}" ${st.answered || used ? 'disabled' : ''} onclick="window.__peleFG.addWord(${p.id})">${escapeHtml(p.text)}</button>`;
            }).join('')}
          </div>

          ${!st.answered && st.builtIds.length ? `
            <button type="button" class="mini-btn" onclick="window.__peleFG.clearSentence()">پاک کردن جمله ↺</button>
          ` : ''}
        `;
      }

      return `
        <div class="gh-stage-card fg-wrap">
          <div class="fg-hud">
            <div class="fg-hud-grp">
              <span class="fg-pill rose">✍️ مرحله ${toFaNum(st.idx + 1)} از ${toFaNum(st.rounds.length)}</span>
              <span class="fg-pill gold">⭐ ${toFaNum(st.score)} امتیاز</span>
              ${st.combo >= 2 ? `<span class="fg-pill">🔥 کومبو ×${toFaNum(st.combo)}</span>` : ''}
            </div>
            <div class="fg-hud-grp">
              <span>${hearts}</span>
              <button type="button" class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="window.__peleFG.quitEarly()">پایان</button>
            </div>
          </div>

          <div class="gh-time-bar" style="margin-bottom:0;"><div class="gh-time-fill" style="width:${progPct}%"></div></div>

          <div class="fg-stage-box">
            ${stageInner}
          </div>

          ${st.feedback ? `<div class="fg-fb ${st.lastOk ? 'ok' : 'bad'}">${escapeHtml(st.feedback)}</div>` : ''}

          <div class="fg-actions">
            ${!st.answered ? `
              ${r.type === 'sentence_build' ? `<button type="button" class="btn-primary" style="flex:1.4; background:#db2777; border-bottom-color:#9d174d;" onclick="window.__peleFG.checkSentence()">✅ بررسی جمله</button>` : ''}
              <button type="button" class="btn-outline" style="flex:1;" ${st.hintsLeft <= 0 ? 'disabled' : ''} onclick="window.__peleFG.useHint()">
                💡 راهنما (${toFaNum(st.hintsLeft)})
              </button>
            ` : `
              <button type="button" class="btn-primary" style="flex:1;" onclick="window.__peleFG.nextRound()">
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
