/* === PELEPELE ACADEMY LAZY GAME MODULE: js/games/amirza.js (v7.0 — آمیرزای پله‌پله) === */
(function () {
  'use strict';

  const GAME_ID = 'amirza';
  const WHEEL_SIZE = 264;
  const WHEEL_CENTER = 132;
  const WHEEL_RADIUS = 91;
  const HIT_RADIUS = 34;

  const STAGES_BY_GRADE = {"چهارم":[{"id":"g4_s1","title":"بهار و باغچه","theme":"طبیعت و فصل‌ها","letters":["ب","ه","ا","ر","غ"],"targets":[{"w":"باغ","h":"محل پر از درخت و گل"},{"w":"ابر","h":"بخار آب در آسمان"},{"w":"راه","h":"مسیر و جاده"},{"w":"غار","h":"حفره‌ی بزرگ در دل کوه"},{"w":"بهار","h":"فصل شکوفه‌ها و سرسبزی"}],"bonus":["بر","هر","بهر","راغ","بار","رب"]},{"id":"g4_s2","title":"کوچ پرستوها","theme":"فارسی چهارم • درس ۲","letters":["پ","ر","س","ت","و","ا"],"targets":[{"w":"سار","h":"پرنده‌ای کوچک و خوش‌صدا"},{"w":"سوت","h":"صدای تیز و کشیده"},{"w":"پارو","h":"وسیله‌ی حرکت دادن قایق"},{"w":"پوست","h":"پوشش بیرونی میوه یا بدن"},{"w":"راست","h":"درست و مستقیم"},{"w":"روستا","h":"دهکده‌ی باصفا و سرسبز"},{"w":"پرستو","h":"پرنده‌ی مهاجر بهاری"}],"bonus":["سر","تار","تور","پسر","تاس","پرتو","است","پتو","سوپ","پارس","سرا","ترس","پست","سپر"]},{"id":"g4_s3","title":"آرش کمانگیر","theme":"فارسی چهارم • درس ۶","letters":["ک","م","ا","ن","گ","ر"],"targets":[{"w":"نام","h":"اسم و شهرت"},{"w":"نرم","h":"لطیف و متضاد سفت"},{"w":"رنگ","h":"زیبایی نقاشی و گل‌ها"},{"w":"کار","h":"تلاش و پیشه"},{"w":"کمان","h":"ابزار تیراندازی آرش"},{"w":"کنار","h":"پهلو و نزدیکی"},{"w":"گرما","h":"حرارت تابش خورشید"}],"bonus":["مکان","کام","مار","گرم","مگر","نار","کرم","کمر","رام","نگار","گام","کران","رگ","من"]},{"id":"g4_s4","title":"مهمان شهر ما","theme":"فارسی چهارم • درس ۷","letters":["م","ه","م","ا","ن","ر"],"targets":[{"w":"ماه","h":"قمر درخشان آسمان شب"},{"w":"مهر","h":"مهربانی و محبت"},{"w":"مهم","h":"باارزش و ضروری"},{"w":"نهر","h":"جوی آب روان"},{"w":"نامه","h":"نوشته‌ای برای دوست یا خانواده"},{"w":"مهمان","h":"کسی که به خانه‌ی ما می‌آید"}],"bonus":["نرم","نام","مار","نار","راه","رام","مان","هام","هم","من","نهم","اهرم"]},{"id":"g4_s5","title":"شیر و موش","theme":"فارسی چهارم • درس ۱۵","letters":["ش","ی","ر","م","و","ه"],"targets":[{"w":"شیر","h":"حیوان نیرومند جنگل"},{"w":"موش","h":"حیوان کوچک و زرنگ داستان"},{"w":"هوش","h":"زیرکی و تیزفهمی"},{"w":"شهر","h":"مکان زندگی پرجمعیت"},{"w":"شور","h":"هیجان و اشتیاق"},{"w":"رویش","h":"سبز شدن و جوانه زدن گیاه"}],"bonus":["مهر","شوم","مور","روی","ریش","شوی","میر","شیره","شوره","موی","هور","هم","شر"]},{"id":"g4_s6","title":"ارزش علم و ادب","theme":"فارسی چهارم • درس ۴ و ۱۴","letters":["ا","د","ب","ع","ل","م"],"targets":[{"w":"دل","h":"قلب و درون انسان"},{"w":"ادب","h":"احترام و رفتار نیکو"},{"w":"علم","h":"دانش و آگاهی"},{"w":"باد","h":"جریان هوا در طبیعت"},{"w":"عالم","h":"فرد دانا و دانشمند"},{"w":"مدال","h":"نشان افتخار و قهرمانی"}],"bonus":["لب","عمل","عمد","بدل","بلد","دام","مال","لام","مد","بام","بال","عابد","مبل","دما"]},{"id":"g4_s7","title":"فرمانده دل‌ها","theme":"فارسی چهارم • درس ۱۱","letters":["ف","ر","م","ا","ن","د"],"targets":[{"w":"مرد","h":"انسان دلیر و بزرگسال"},{"w":"دام","h":"تله و کمین"},{"w":"مادر","h":"مهربان‌ترین عضو خانواده"},{"w":"فردا","h":"روز بعد از امروز"},{"w":"فرمان","h":"دستور و حکم"},{"w":"درمان","h":"بهبودی و شفا"}],"bonus":["نام","نرم","دامن","فرم","نفر","مار","نار","دار","رام","مدار","مراد","دفن","رد","در"]},{"id":"g4_s8","title":"مدرسه‌ی هوشمند","theme":"فارسی چهارم • درس ۱۷","letters":["م","د","ر","س","ه","ن"],"targets":[{"w":"درس","h":"مطلبی که در کلاس می‌آموزیم"},{"w":"سرد","h":"متضاد گرم"},{"w":"سهم","h":"بهره و نصیب"},{"w":"رسم","h":"آیین و سنت"},{"w":"سمند","h":"اسب تندرو و زیبا"},{"w":"مدرسه","h":"خانه‌ی یادگیری و دوستی"}],"bonus":["مرد","نرم","نهر","نمد","سند","مهر","در","سر","سده","مهد","دهم","رسن","مرده"]},{"id":"g4_s9","title":"ستاره و ترانه","theme":"واژه‌های دوست‌داشتنی","letters":["س","ت","ا","ر","ه","ن"],"targets":[{"w":"سار","h":"پرنده‌ی خوش‌آواز"},{"w":"تار","h":"رشته یا ساز سنتی ایرانی"},{"w":"نهر","h":"جویبار آب روان"},{"w":"راست","h":"درست و متضاد دروغ"},{"w":"ستاره","h":"جرم درخشان آسمان شب"},{"w":"ترانه","h":"آواز و سرود شاد"}],"bonus":["سر","راه","است","سرت","نار","تنه","سنت","رسا","تاس","هست","تن","ترس","سرا"]},{"id":"g4_s10","title":"گلستان کتاب","theme":"چالش پایانی پایه چهارم","letters":["گ","ل","س","ت","ا","ن"],"targets":[{"w":"گل","h":"شکوفه‌ی خوشبو و رنگارنگ"},{"w":"سنگ","h":"تکه‌ی سخت کوه و زمین"},{"w":"سال","h":"دوازده ماه تقویم"},{"w":"تنگ","h":"باریک و کم‌عرض"},{"w":"سالن","h":"تالار بزرگ نمایش یا ورزش"},{"w":"گلستان","h":"باغ پر از گل و کتاب معروف سعدی"}],"bonus":["گسل","تال","تاس","است","سنت","نسل","لات","سگ","تن","لنگ","سالت"]}],"پنجم":[{"id":"g5_s1","title":"تماشاخانه طبیعت","theme":"فارسی پنجم • درس ۱","letters":["ت","ا","ل","ا","ب","ر"],"targets":[{"w":"تار","h":"رشته‌ای که عنکبوت می‌تند"},{"w":"بال","h":"وسیله‌ی پرواز پروانه و پرنده"},{"w":"تبر","h":"ابزار چوب‌بری"},{"w":"بالا","h":"متضاد پایین"},{"w":"تالاب","h":"آبگیر و برکه‌ی طبیعی"}],"bonus":["لب","رب","بار","تاب","بارت","لات","تال","تالا","ابار","بر"]},{"id":"g5_s2","title":"خرد و دانش رازی","theme":"فارسی پنجم • درس ۳","letters":["د","ا","ن","ش","خ","ر"],"targets":[{"w":"رخ","h":"چهره و صورت"},{"w":"خرد","h":"عقل و هوشیاری"},{"w":"شاد","h":"خوشحال و خرسند"},{"w":"نار","h":"آتش یا میوه‌ی انار"},{"w":"دانش","h":"علم و آگاهی"},{"w":"درخش","h":"تابش و روشنایی"}],"bonus":["دار","شان","رد","شن","در","خشن","رند","نرخ","شاخ","خار","خاش","خردا"]},{"id":"g5_s3","title":"چنار و کدوبن","theme":"فارسی پنجم • درس ۵","letters":["چ","ن","ا","ر","ب","د"],"targets":[{"w":"باد","h":"جریان هوا در پاییز و بهار"},{"w":"بار","h":"میوه و محصول درخت"},{"w":"بند","h":"رشته یا سد کوچک"},{"w":"چرا","h":"واژه‌ی پرسشی"},{"w":"چنار","h":"درخت کهنسال و ریشه‌دار"},{"w":"نبرد","h":"جنگ و پیکار"}],"bonus":["نار","چرب","برد","دار","رند","در","بنا","دچار","چند","بدن","رب","بر"]},{"id":"g5_s4","title":"دفاع از میهن","theme":"فارسی پنجم • درس ۶ و ۸","letters":["ا","ا","ی","ر","ن","پ","ک"],"targets":[{"w":"پاک","h":"تمیز و بی‌آلایش"},{"w":"نیک","h":"خوب و پسندیده"},{"w":"کار","h":"تلاش و کوشش"},{"w":"یار","h":"دوست و همدم"},{"w":"ایران","h":"سرزمین و میهن عزیز ما"},{"w":"پیکار","h":"نبرد دلیرانه برای دفاع"}],"bonus":["پیر","ران","رای","نار","کیان","پار","کین","پیک","کران","ری","انار","ایرا"]},{"id":"g5_s5","title":"نام‌آوران و هنر","theme":"فارسی پنجم • درس ۹ و ۱۰","letters":["ف","ر","ه","ن","گ","و"],"targets":[{"w":"فر","h":"شکوه و جلال در سرود ملی"},{"w":"نور","h":"روشنایی و تابش"},{"w":"رنگ","h":"محمود ساختن آن را از استاد آموخت"},{"w":"هنر","h":"مهارت و فضیلت زیبا"},{"w":"نهر","h":"جویبار روان"},{"w":"فرهنگ","h":"نام صاحب مهربان کتاب‌فروشی"}],"bonus":["فرو","نفر","گره","گور","رهن","هر","نو","گهر","ور","فون"]},{"id":"g5_s6","title":"سیمرغ و خردمندان","theme":"فارسی پنجم • درس ۱۱","letters":["س","ی","م","ر","غ","ا"],"targets":[{"w":"سام","h":"پدر زال در شاهنامه"},{"w":"یار","h":"همدم و دوست"},{"w":"مرغ","h":"پرنده‌ی خانگی در حکایت دهخدا"},{"w":"رسم","h":"آیین و روش"},{"w":"سیر","h":"گردش و تماشا"},{"w":"سیمرغ","h":"پرنده‌ی افسانه‌ای مهربان"}],"bonus":["سیم","سرم","رام","مار","سار","سر","می","غار","سرا","اسیر","مغار","راغ"]},{"id":"g5_s7","title":"باران و کاجستان","theme":"فارسی پنجم • درس ۱۳ تا ۱۵","letters":["ب","ا","ر","ا","ن","ک","ج"],"targets":[{"w":"کاج","h":"درخت همیشه سبز و وفادار"},{"w":"جان","h":"روح و زندگی"},{"w":"کار","h":"پیشه و تلاش"},{"w":"کنار","h":"پهلو و نزدیکی"},{"w":"انار","h":"میوه‌ی بهشتی پاییزی"},{"w":"باران","h":"نعمت آسمانی که ده را آباد کرد"}],"bonus":["بانک","کجا","برج","بار","ناب","بان","رنج","باج","کارا","کرب","بنا","نار"]},{"id":"g5_s8","title":"کار و کوشش","theme":"فارسی پنجم • درس ۱۶ و ۱۷","letters":["ک","و","ش","ش","ا","ر"],"targets":[{"w":"کار","h":"تلاش و فعالیت روزانه"},{"w":"شکر","h":"سپاسگزاری از نعمت‌های خدا"},{"w":"کاوش","h":"جست‌وجو و پژوهش علمی"},{"w":"شکار","h":"صید حیوانات"},{"w":"کشور","h":"سرزمین و میهن"},{"w":"کوشش","h":"تلاش پیوسته‌ی چشمه"}],"bonus":["شور","کور","روکش","شک","کش","کر","شار","کاش","راش","شورا","واش"]},{"id":"g5_s9","title":"خورشید پشت ابر","theme":"هدیه‌ها و فارسی پنجم","letters":["خ","و","ر","ش","ی","د"],"targets":[{"w":"در","h":"ورودی خانه"},{"w":"خوش","h":"شاد و دل‌پذیر"},{"w":"دوش","h":"شانه یا شب گذشته"},{"w":"شور","h":"شوق و هیجان"},{"w":"شیر","h":"سلطان دلیر جنگل"},{"w":"خورشید","h":"ستاره‌ی درخشان منظومه شمسی"}],"bonus":["خود","خرد","دور","رود","روی","ریش","دیر","شید","خور","روش","درش"]},{"id":"g5_s10","title":"قهرمان دانایی","theme":"چالش پایانی پایه پنجم","letters":["ق","ه","ر","م","ا","ن"],"targets":[{"w":"ماه","h":"چراغ نقره‌ای آسمان شب"},{"w":"مهر","h":"دوستی و محبت"},{"w":"قهر","h":"خشم یا رنجش"},{"w":"نامه","h":"پیام نوشتاری"},{"w":"رقم","h":"عدد و شماره"},{"w":"قهرمان","h":"پهلوان و برگزیده‌ی میدان"}],"bonus":["نام","نرم","نهر","راه","مار","نار","رام","قمر","قرن","رمق","اهرم","هم"]}],"ششم":[{"id":"g6_s1","title":"معرفت آفریدگار","theme":"فارسی ششم • درس ۱","letters":["م","ع","ر","ف","ت","ن"],"targets":[{"w":"تن","h":"بدن و پیکر"},{"w":"عمر","h":"مدت زندگی انسان"},{"w":"نرم","h":"متضاد زبر و سفت"},{"w":"متر","h":"واحد اندازه‌گیری طول"},{"w":"نعمت","h":"بخشش و داده‌ی خداوند"},{"w":"معرفت","h":"شناخت و آگاهی عمیق"}],"bonus":["نفر","فرم","عفت","مفت","نعم","فن","من","نم","تر","عرف"]},{"id":"g6_s2","title":"هوشیاری و زیرکی","theme":"فارسی ششم • درس ۳","letters":["ه","و","ش","ی","ا","ر"],"targets":[{"w":"یار","h":"دوست و یاور"},{"w":"هوش","h":"ذکاوت و تیزفهمی"},{"w":"شیر","h":"حیوان شجاع جنگل"},{"w":"شهر","h":"مکان زندگی پرجمعیت"},{"w":"شورا","h":"انجمن هم‌فکری و مشورت"},{"w":"هوشیار","h":"بیدار، آگاه و زیرک"}],"bonus":["شور","هوا","ریش","روی","راه","شار","شوی","شیوه","شیره","راش","هور"]},{"id":"g6_s3","title":"هفت خان رستم","theme":"فارسی ششم • درس ۵","letters":["ر","س","ت","م","ه","ن"],"targets":[{"w":"سر","h":"بالای بدن"},{"w":"هنر","h":"استعداد و مهارت زیبا"},{"w":"سهم","h":"بهره و نصیب"},{"w":"نهر","h":"جوی آب روان"},{"w":"مهر","h":"محبت و دوستی"},{"w":"رستم","h":"پهلوان بزرگ شاهنامه"}],"bonus":["تنه","سنت","رسم","سمت","نرم","متر","ترس","ستر","نست","هست","تهم","رسن","مستر"]},{"id":"g6_s4","title":"دریاقلی و میهن","theme":"فارسی ششم • درس ۶ و ۸","letters":["د","ر","ی","ا","و","ن"],"targets":[{"w":"یار","h":"دوست و همراه"},{"w":"نور","h":"روشنایی و تابش"},{"w":"یاد","h":"خاطره و ذهن"},{"w":"دریا","h":"آغاز نام قهرمان آبادان"},{"w":"دوران","h":"روزگار و زمانه"},{"w":"دیوار","h":"حائل و پناهگاه خانه"}],"bonus":["دور","رود","دار","راد","دین","وان","نار","روی","دیر","راوی","دیو","داور","دینا"]},{"id":"g6_s5","title":"شهدا خورشیدند","theme":"فارسی ششم • درس ۱۱","letters":["خ","و","ر","ش","ی","د"],"targets":[{"w":"در","h":"ورودی خانه"},{"w":"خوش","h":"شاد و دل‌پذیر"},{"w":"دوش","h":"شانه؛ شب گذشته"},{"w":"شور","h":"شوق و هیجان"},{"w":"شیر","h":"سلطان جنگل"},{"w":"خورشید","h":"ستاره‌ی درخشان روز"}],"bonus":["خود","خرد","دور","رود","روی","ریش","دیر","شید","خور","روش"]},{"id":"g6_s6","title":"دوستی و مشاوره","theme":"فارسی ششم • درس ۱۲","letters":["د","و","س","ت","ی","م"],"targets":[{"w":"سود","h":"فایده و بهره"},{"w":"تیم","h":"گروه همکار"},{"w":"سمت","h":"سو و جهت"},{"w":"دست","h":"عضوی برای کار و کمک"},{"w":"دوست","h":"یار و همراه نیکو"},{"w":"دوستی","h":"رفاقت و مهربانی"}],"bonus":["سوت","توس","مست","دیو","سیم","دوم","سی","ستم","موی","سید","میت"]},{"id":"g6_s7","title":"آداب مطالعه","theme":"فارسی ششم • درس ۱۴ تا ۱۶","letters":["د","ا","ن","ش","م","ر"],"targets":[{"w":"نام","h":"اسم و شهرت"},{"w":"شاد","h":"خوشحال و خرسند"},{"w":"مادر","h":"مهربان‌ترین عضو خانواده"},{"w":"دانش","h":"علم و آگاهی"},{"w":"دامن","h":"کناره و بخش پایینی کوه"},{"w":"دشمن","h":"متضاد دوست و یاور"}],"bonus":["مرد","دار","نار","شام","شرم","نرم","مار","رام","مان","نمد","رشد","شار","مرشد","مدار","مراد"]},{"id":"g6_s8","title":"ستاره‌ی روشن","theme":"فارسی ششم • درس ۱۷","letters":["س","ت","ا","ر","ه","ن"],"targets":[{"w":"سار","h":"پرنده‌ای خوش‌صدا"},{"w":"تار","h":"رشته یا ساز ایرانی"},{"w":"تاس","h":"کاسه یا مکعب شماره‌دار"},{"w":"راست","h":"درست و متضاد دروغ"},{"w":"ترانه","h":"آواز و سرود شاد"},{"w":"ستاره","h":"جرم درخشان آسمان شب"}],"bonus":["است","سرت","نار","تنه","سنت","نهر","راه","رسا","سر","هست","ستار","تن"]},{"id":"g6_s9","title":"سفر به اصفهان","theme":"مطالعات و فارسی ششم","letters":["ا","ص","ف","ه","ا","ن"],"targets":[{"w":"صف","h":"ردیف منظم دانش‌آموزان"},{"w":"صفا","h":"پاکی، صمیمیت و زیبایی"},{"w":"صاف","h":"هموار و بدون خمیدگی"},{"w":"نصف","h":"نیمه و یک‌دوم (نصف جهان)"},{"w":"فنا","h":"نابودی و از میان رفتن"},{"w":"اصفهان","h":"شهر تاریخی و زیبای نصف جهان"}],"bonus":["هان","ناف","فان","نها","صنف","صفه"]},{"id":"g6_s10","title":"آکادمی فرهنگان","theme":"چالش نهایی پایه ششم","letters":["ف","ر","ه","ن","گ","ا","ن"],"targets":[{"w":"رنگ","h":"زیبایی نقاشی"},{"w":"هنر","h":"مهارت و ذوق"},{"w":"نهر","h":"جویبار روان"},{"w":"نگار","h":"نقش و تصویر زیبا"},{"w":"فرهنگ","h":"ادب، دانش و تمدن"},{"w":"فرهنگان","h":"جایگاه خرد و دانش"}],"bonus":["نفر","نار","راه","گهر","گره","رهن","نهنگ","نگاه","هنگ","فرا","گران","ران","نان"]}]};

  let _drag = { active: false, moved: false, path: [], pointer: null };
  let _kbdHandler = null;

  function ensureStyle() {
    if (document.getElementById('pele-am-css')) return;
    const st = document.createElement('style');
    st.id = 'pele-am-css';
    st.textContent = `
.am-wrap{display:flex;flex-direction:column;gap:12px}
.am-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 13px;border-radius:16px;background:var(--bg-card-inner);border:2px solid var(--border-soft);font-size:0.82rem;font-weight:900}
.am-hud-grp{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.am-pill{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;background:var(--bg-surface);border:1.5px solid var(--border-soft);font-size:0.75rem;font-weight:900;color:var(--text-main)}
.am-pill.violet{background:rgba(124,58,237,0.14);border-color:rgba(124,58,237,0.38);color:#6d28d9}
[data-theme="dark"] .am-pill.violet{color:#c4b5fd;background:rgba(139,92,246,0.22)}
.am-pill.gold{background:var(--gold-soft);border-color:rgba(245,158,11,0.45);color:#b45309;cursor:pointer}
[data-theme="dark"] .am-pill.gold{color:#fde047}
.am-stage-strip{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 7px;scrollbar-width:thin}
.am-stage-chip{border:2px solid var(--border-soft);border-bottom-width:3.5px;background:var(--bg-card-inner);color:var(--text-main);padding:5px 11px;border-radius:999px;font-size:0.74rem;font-weight:900;cursor:pointer;white-space:nowrap;transition:transform 0.14s var(--spring),border-color 0.14s,background 0.14s}
.am-stage-chip:hover{border-color:#7c3aed;transform:translateY(-1px)}
.am-stage-chip.active{background:linear-gradient(135deg,#7c3aed,#ec4899);border-color:#6d28d9;border-bottom-color:#4c1d95;color:#ffffff !important}
.am-stage-chip.done{background:var(--primary-soft);border-color:rgba(22,163,74,0.48);color:var(--primary)}
.am-board{position:relative;border-radius:26px;padding:15px 12px 16px;background:radial-gradient(circle at 20% 18%,rgba(236,72,153,0.32) 0%,transparent 48%),radial-gradient(circle at 82% 84%,rgba(56,189,248,0.22) 0%,transparent 48%),linear-gradient(160deg,#2e1065 0%,#4c1d95 52%,#6d28d9 100%);border:3px solid #fbbf24;border-bottom:6px solid #b45309;box-shadow:0 14px 32px rgba(76,29,149,0.28),inset 0 0 28px rgba(255,255,255,0.10);color-scheme:only light}
[data-theme="dark"] .am-board{background:radial-gradient(circle at 20% 18%,rgba(236,72,153,0.24) 0%,transparent 48%),linear-gradient(160deg,#1b0a3d 0%,#311068 55%,#4c1d95 100%);border-color:#d97706;border-bottom-color:#78350f}
.am-board-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.am-board-title{font-size:0.86rem;font-weight:900;color:#fef08a}
.am-board-theme{font-size:0.71rem;font-weight:800;color:#e9d5ff;background:rgba(15,23,42,0.34);padding:3px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.2)}
.am-slots-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:9px 11px}
.am-word-card{background:rgba(15,23,42,0.28);border:2px solid rgba(255,255,255,0.24);border-radius:16px;padding:7px 9px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;transition:transform 0.16s var(--spring),border-color 0.16s,background 0.16s}
.am-word-card:hover{transform:translateY(-2px);border-color:#fde047}
.am-word-card.solved{background:rgba(34,197,94,0.25);border-color:#86efac;cursor:default}
.am-word-card.just-solved{animation:amWordPop 0.45s var(--spring)}
@keyframes amWordPop{0%{transform:scale(0.86)}55%{transform:scale(1.08)}100%{transform:scale(1)}}
.am-letters-row{display:flex;gap:4px;direction:rtl}
.am-cell{width:31px;height:35px;border-radius:10px;background:rgba(255,255,255,0.16);border:2px solid rgba(255,255,255,0.34);color:#ffffff;display:grid;place-items:center;font-size:1.02rem;font-weight:900;transition:transform 0.2s var(--spring),background 0.2s}
@media (max-width:400px){.am-cell{width:27px;height:31px;font-size:0.92rem;border-radius:8px}}
.am-cell.hinted{background:#fef08a;border-color:#f59e0b;color:#78350f;box-shadow:0 3px 0 #b45309}
.am-word-card.solved .am-cell{background:#22c55e;border-color:#ffffff;color:#ffffff;box-shadow:0 3px 0 #15803d}
.am-clue-mini{font-size:0.67rem;font-weight:800;color:#e9d5ff;max-width:168px;text-align:center;line-height:1.4}
.am-word-card.solved .am-clue-mini{color:#dcfce7}
.am-fb-strip{text-align:center;min-height:24px;font-size:0.84rem;font-weight:900;padding:6px 12px;border-radius:13px}
.am-fb-strip.ok{background:var(--primary-soft);color:var(--primary);border:1.5px solid rgba(22,163,74,0.35)}
.am-fb-strip.bonus{background:var(--gold-soft);color:#b45309;border:1.5px solid rgba(245,158,11,0.4)}
[data-theme="dark"] .am-fb-strip.bonus{color:#fde047}
.am-fb-strip.bad{background:var(--danger-soft);color:var(--danger);border:1.5px solid rgba(239,68,68,0.35)}
.am-fb-strip.info{background:var(--sky-soft);color:var(--sky);border:1.5px solid rgba(14,165,233,0.35)}
.am-preview-row{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;flex-wrap:wrap}
.am-preview-pill{min-width:152px;min-height:44px;padding:6px 20px;border-radius:999px;background:linear-gradient(135deg,#fef3c7,#fde68a);border:2.5px solid #f59e0b;border-bottom:4px solid #d97706;color:#78350f;font-size:1.28rem;font-weight:900;letter-spacing:0.04em;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(245,158,11,0.24);transition:transform 0.16s var(--spring)}
.am-preview-pill.empty{background:var(--bg-card-inner);border:2px dashed var(--border-lip);border-bottom-width:2px;color:var(--text-muted);font-size:0.8rem;font-weight:800;box-shadow:none}
.am-preview-pill.shake{animation:amShake 0.36s ease}
@keyframes amShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
.am-wheel-stage{display:flex;flex-direction:column;align-items:center;gap:10px}
.am-wheel{position:relative;width:264px;height:264px;max-width:86vw;aspect-ratio:1/1;border-radius:50%;background:radial-gradient(circle at 46% 36%,#fffbeb 0%,#fde68a 58%,#f59e0b 100%);border:5px solid #d97706;box-shadow:0 16px 34px rgba(124,58,237,0.22),inset 0 6px 14px rgba(255,255,255,0.82),inset 0 -8px 16px rgba(180,83,9,0.24);touch-action:none;user-select:none;-webkit-user-select:none;color-scheme:only light}
[data-theme="dark"] .am-wheel{box-shadow:0 16px 38px rgba(0,0,0,0.52),0 0 26px rgba(124,58,237,0.25),inset 0 6px 14px rgba(255,255,255,0.78)}
.am-wheel-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
.am-center-btn{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:50px;height:50px;border-radius:50%;border:2.5px solid #d97706;border-bottom:4px solid #92400e;background:#ffffff;color:#7c3aed;font-size:1.25rem;display:grid;place-items:center;cursor:pointer;z-index:4;box-shadow:0 6px 14px rgba(124,58,237,0.24);transition:transform 0.25s var(--spring)}
.am-center-btn:hover{transform:translate(-50%,-50%) scale(1.08) rotate(90deg)}
.am-center-btn:active{transform:translate(-50%,-50%) scale(0.94)}
.am-node{position:absolute;width:58px;height:58px;margin-left:-29px;margin-top:-29px;border-radius:50%;background:linear-gradient(180deg,#ffffff 0%,#f5f3ff 100%);border:3px solid #7c3aed;border-bottom:5px solid #4c1d95;color:#3b0764;font-size:1.45rem;font-weight:900;display:grid;place-items:center;cursor:pointer;z-index:3;box-shadow:0 7px 16px rgba(76,29,149,0.24);transition:transform 0.14s var(--spring),background 0.14s,color 0.14s,border-color 0.14s;touch-action:none}
.am-node.selected{background:linear-gradient(135deg,#ec4899 0%,#db2777 100%);border-color:#ffffff;border-bottom-color:#831843;color:#ffffff;transform:scale(1.18);box-shadow:0 0 20px rgba(236,72,153,0.68)}
.am-tools{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}
.am-bonus-drawer{padding:10px 13px;border-radius:16px;background:var(--gold-soft);border:1.5px solid rgba(245,158,11,0.45);display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:0.78rem;font-weight:800}
.am-bonus-tag{padding:3px 10px;border-radius:999px;background:var(--bg-surface);border:1.5px solid rgba(245,158,11,0.4);color:var(--text-main);font-weight:900}
.am-cleared-box{text-align:center;padding:16px 14px;border-radius:22px;background:var(--primary-soft);border:2.5px solid rgba(22,163,74,0.48)}
`;
    document.head.appendChild(st);
  }

  function normFa(ch) {
    const s = String(ch || '').trim();
    if (s === 'آ' || s === 'أ' || s === 'إ') return 'ا';
    if (s === 'ي' || s === 'ئ') return 'ی';
    if (s === 'ك') return 'ک';
    if (s === 'ة') return 'ه';
    return s;
  }

  function getCoords(count) {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const ang = (-Math.PI / 2) + (i * 2 * Math.PI / count);
      pts.push({
        x: WHEEL_CENTER + WHEEL_RADIUS * Math.cos(ang),
        y: WHEEL_CENTER + WHEEL_RADIUS * Math.sin(ang)
      });
    }
    return pts;
  }

  function buildStageState(gradeKey, stageIdx, carry = {}) {
    const stages = STAGES_BY_GRADE[gradeKey] || STAGES_BY_GRADE['ششم'];
    const safeIdx = ((stageIdx % stages.length) + stages.length) % stages.length;
    const stg = stages[safeIdx];
    const letters = stg.letters.slice();
    for (let i = letters.length - 1; i > 0; i--) {
      const j = (i * 3 + 1) % (i + 1);
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    return {
      gradeKey,
      stageIdx: safeIdx,
      stage: stg,
      wheelLetters: letters,
      foundWords: [],
      bonusFound: [],
      revealedHints: {},
      selectedIdxs: [],
      freeHintsLeft: 3,
      score: carry.score || 0,
      completedIds: Array.isArray(carry.completedIds) ? carry.completedIds.slice() : [],
      stagesClearedThisRun: carry.stagesClearedThisRun || 0,
      stageCleared: false,
      justSolvedWord: '',
      shakePreview: false,
      showBonusDrawer: false,
      feedback: '',
      feedbackType: 'info'
    };
  }

  function updateWheelDom(path, pointerPos = null) {
    const ctx = PeleGameSDK.getContext();
    const st = ctx.state;
    const wheel = document.getElementById('amWheelEl');
    const svg = document.getElementById('amWheelSvg');
    const preview = document.getElementById('amPreviewPill');
    const tapBtns = document.getElementById('amTapBtns');
    if (!wheel || !svg || !st) return;
    const letters = st.wheelLetters || [];
    const coords = getCoords(letters.length);

    wheel.querySelectorAll('.am-node').forEach(el => {
      const idx = Number(el.dataset.idx);
      el.classList.toggle('selected', path.includes(idx));
    });

    if (path.length > 0) {
      const pts = path.map(i => `${coords[i].x.toFixed(1)},${coords[i].y.toFixed(1)}`);
      if (pointerPos) pts.push(`${pointerPos.x.toFixed(1)},${pointerPos.y.toFixed(1)}`);
      const pStr = pts.join(' ');
      svg.innerHTML = `<polyline points="${pStr}" fill="none" stroke="#ec4899" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
                       <polyline points="${pStr}" fill="none" stroke="#fef08a" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else {
      svg.innerHTML = '';
    }

    if (preview) {
      const word = path.map(i => letters[i]).join('');
      preview.textContent = word || 'انگشتت را روی حروف بکش یا لمس کن ✨';
      preview.classList.toggle('empty', !word);
      preview.classList.remove('shake');
    }
    if (tapBtns) {
      tapBtns.classList.toggle('hidden', _drag.active || path.length === 0);
    }
  }

  function saveStageProgress(st) {
    const student = getCurrentStudent();
    if (!student) return;
    if (!student.gameProgress || typeof student.gameProgress !== 'object') student.gameProgress = {};
    const prev = student.gameProgress[GAME_ID] || {};
    const mergedIds = Array.from(new Set([...(prev.completedIds || []), ...(st.completedIds || [])]));
    const stages = STAGES_BY_GRADE[st.gradeKey] || STAGES_BY_GRADE['ششم'];
    student.gameProgress[GAME_ID] = {
      completedIds: mergedIds,
      lastStageIdx: st.stageCleared ? ((st.stageIdx + 1) % stages.length) : st.stageIdx
    };
    DataService.save(DB);
  }

  function checkStageCleared(st) {
    if (st.foundWords.length >= st.stage.targets.length && !st.stageCleared) {
      st.stageCleared = true;
      st.stagesClearedThisRun += 1;
      const bonusPts = 60 + st.freeHintsLeft * 10;
      st.score += bonusPts;
      if (!st.completedIds.includes(st.stage.id)) st.completedIds.push(st.stage.id);
      saveStageProgress(st);
      st.feedbackType = 'ok';
      st.feedback = `🏆 فوق‌العاده! تمام کلمات مرحله «${st.stage.title}» را پیدا کردی (+${toFaNum(bonusPts)} امتیاز پاداش مرحله)!`;
      PeleGameSDK.playSfx('win');
    }
  }

  function submitByIndices(idxs) {
    const ctx = PeleGameSDK.getContext();
    const st = ctx.state;
    if (!st || st.stageCleared) return;
    const word = idxs.map(i => st.wheelLetters[i]).join('');
    st.selectedIdxs = [];
    st.justSolvedWord = '';
    st.shakePreview = false;

    const target = (st.stage.targets || []).find(t => t.w === word);
    const bonusList = st.stage.bonus || [];

    if (target) {
      if (st.foundWords.includes(word)) {
        st.feedbackType = 'info';
        st.feedback = `کلمه‌ی «${word}» را قبلاً پیدا کرده‌ای!`;
        st.shakePreview = true;
        PeleGameSDK.playSfx('click');
      } else {
        st.foundWords.push(word);
        st.justSolvedWord = word;
        const pts = word.length * 14;
        st.score += pts;
        st.feedbackType = 'ok';
        st.feedback = `✨ آفرین! واژه‌ی «${word}» پیدا شد (+${toFaNum(pts)} امتیاز)`;
        PeleGameSDK.playSfx('correct');
        checkStageCleared(st);
      }
    } else if (bonusList.includes(word)) {
      if (st.bonusFound.includes(word)) {
        st.feedbackType = 'info';
        st.feedback = `کلمه‌ی اضافه‌ی «${word}» قبلاً ثبت شده است!`;
        st.shakePreview = true;
        PeleGameSDK.playSfx('click');
      } else {
        st.bonusFound.push(word);
        st.score += 18;
        st.feedbackType = 'bonus';
        st.feedback = `🌟 ایول! کلمه‌ی اضافه‌ی «${word}» را کشف کردی (+۱۸ امتیاز جایزه)!`;
        PeleGameSDK.playSfx('win');
      }
    } else {
      st.feedbackType = 'bad';
      st.feedback = `«${word}» در کلمات این مرحله نیست — دوباره امتحان کن!`;
      st.shakePreview = true;
      PeleGameSDK.playSfx('wrong');
    }
    PeleGameSDK.rerender();
  }

  function finishAmirza(st) {
    const finalScore = Math.max(0, st.score || 0);
    if (finalScore === 0 && st.foundWords.length === 0) {
      PeleGameSDK.exitToHub();
      return;
    }
    const coins = Math.min(85, Math.max(6, Math.floor(finalScore / 5)));
    const xp = Math.min(120, Math.max(10, Math.floor(finalScore / 3.8)));
    const stages = STAGES_BY_GRADE[st.gradeKey] || STAGES_BY_GRADE['ششم'];
    const rew = PeleGameSDK.award({
      gameId: GAME_ID,
      subjectId: 'farsi',
      coins,
      xp,
      score: finalScore,
      isWin: st.stagesClearedThisRun > 0,
      progressUpdate: {
        completedIds: st.completedIds,
        lastStageIdx: st.stageCleared ? ((st.stageIdx + 1) % stages.length) : st.stageIdx
      }
    });
    PeleGameSDK.finish({
      score: finalScore,
      metricLabel: 'امتیاز آمیرزا',
      coins: rew.finalCoins,
      xp: rew.finalXp,
      newRecord: rew.newRecord,
      capReached: rew.capReached,
      headline: st.stagesClearedThisRun >= 2 ? 'استاد جادویی کلمات! 🔮🏆' : (st.stagesClearedThisRun >= 1 ? 'آفرین! مرحله را عالی فتح کردی 🌟' : 'امتیازت ثبت شد! دفعه بعد کل مرحله را فتح کن 💪'),
      subline: `${toFaNum(st.stagesClearedThisRun)} مرحله کامل‌شده • ${toFaNum(st.bonusFound.length)} کلمه اضافه (پایه ${st.gradeKey})`
    });
  }

  function bindWheel() {
    const wheel = document.getElementById('amWheelEl');
    if (!wheel || wheel.dataset.bound === '1') return;
    wheel.dataset.bound = '1';

    const ctx = PeleGameSDK.getContext();
    if (ctx.state && ctx.state.selectedIdxs && ctx.state.selectedIdxs.length) {
      updateWheelDom(ctx.state.selectedIdxs, null);
    }

    const getLocalPt = (ev) => {
      const rect = wheel.getBoundingClientRect();
      return {
        x: (ev.clientX - rect.left) * (WHEEL_SIZE / Math.max(1, rect.width)),
        y: (ev.clientY - rect.top) * (WHEEL_SIZE / Math.max(1, rect.height))
      };
    };

    const hitNode = (pt) => {
      const st = PeleGameSDK.getContext().state;
      if (!st) return -1;
      const coords = getCoords((st.wheelLetters || []).length);
      for (let i = 0; i < coords.length; i++) {
        const dx = pt.x - coords[i].x;
        const dy = pt.y - coords[i].y;
        if (dx * dx + dy * dy <= HIT_RADIUS * HIT_RADIUS) return i;
      }
      return -1;
    };

    wheel.addEventListener('pointerdown', (ev) => {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.stageCleared) return;
      if (ev.target && ev.target.closest && ev.target.closest('.am-center-btn')) return;
      const pt = getLocalPt(ev);
      const idx = hitNode(pt);
      if (idx === -1) return;
      ev.preventDefault();
      try { wheel.setPointerCapture(ev.pointerId); } catch (e) {}
      _drag = { active: true, moved: false, path: [idx], pointer: pt };
      PeleGameSDK.playSfx('click');
      updateWheelDom([idx], pt);
    });

    wheel.addEventListener('pointermove', (ev) => {
      if (!_drag.active) return;
      ev.preventDefault();
      const pt = getLocalPt(ev);
      _drag.pointer = pt;
      const idx = hitNode(pt);
      const p = _drag.path;
      if (idx !== -1) {
        if (p.length >= 2 && p[p.length - 2] === idx) {
          p.pop();
          _drag.moved = true;
          PeleGameSDK.playSfx('click');
        } else if (!p.includes(idx)) {
          p.push(idx);
          _drag.moved = true;
          PeleGameSDK.playSfx('click');
        }
      }
      updateWheelDom(p, pt);
    });

    const finishPtr = () => {
      if (!_drag.active) return;
      const snap = { moved: _drag.moved, path: _drag.path.slice() };
      _drag = { active: false, moved: false, path: [], pointer: null };
      const st = PeleGameSDK.getContext().state;
      if (!st) return;

      if (snap.moved && snap.path.length >= 2) {
        submitByIndices(snap.path);
      } else if (snap.path.length === 1) {
        const tapped = snap.path[0];
        const cur = st.selectedIdxs || [];
        if (cur.length && cur[cur.length - 1] === tapped) {
          cur.pop();
        } else if (!cur.includes(tapped)) {
          cur.push(tapped);
        }
        st.selectedIdxs = cur;
        updateWheelDom(cur, null);
      } else {
        updateWheelDom(st.selectedIdxs || [], null);
      }
    };

    wheel.addEventListener('pointerup', finishPtr);
    wheel.addEventListener('pointercancel', finishPtr);
  }

  window.__peleAM = {
    switchStage(newIdx) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st) return;
      _drag = { active: false, moved: false, path: [], pointer: null };
      ctx.stage.state = buildStageState(st.gradeKey, newIdx, {
        score: st.score,
        completedIds: st.completedIds,
        stagesClearedThisRun: st.stagesClearedThisRun
      });
      saveStageProgress(ctx.stage.state);
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
    },

    shuffle() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.stageCleared) return;
      const arr = st.wheelLetters.slice();
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      st.wheelLetters = arr;
      st.selectedIdxs = [];
      st.shakePreview = false;
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
    },

    submitTap() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.stageCleared) return;
      const idxs = (st.selectedIdxs || []).slice();
      if (idxs.length < 2) {
        st.feedbackType = 'info';
        st.feedback = 'حداقل ۲ حرف را انتخاب کن یا انگشتت را روی حروف بکش!';
        st.shakePreview = true;
        PeleGameSDK.playSfx('error');
        PeleGameSDK.rerender();
        return;
      }
      submitByIndices(idxs);
    },

    clearTap() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      st.selectedIdxs = [];
      PeleGameSDK.playSfx('click');
      updateWheelDom([], null);
    },

    useHint(targetIdxOverride) {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.stageCleared) return;
      const targets = st.stage.targets || [];
      let tIdx = -1;
      if (typeof targetIdxOverride === 'number' && targets[targetIdxOverride] && !st.foundWords.includes(targets[targetIdxOverride].w)) {
        tIdx = targetIdxOverride;
      } else {
        tIdx = targets.findIndex(t => !st.foundWords.includes(t.w));
      }
      if (tIdx === -1) return;
      const word = targets[tIdx].w;
      const rev = st.revealedHints[tIdx] || [];
      let nextCharIdx = -1;
      for (let i = 0; i < word.length; i++) {
        if (!rev.includes(i)) { nextCharIdx = i; break; }
      }
      if (nextCharIdx === -1) return;

      if (st.freeHintsLeft > 0) {
        st.freeHintsLeft -= 1;
      } else if (st.score >= 15) {
        st.score -= 15;
      } else {
        PeleGameSDK.playSfx('error');
        showToast('💡 راهنمای رایگان این مرحله تمام شده (برای راهنمای بیشتر ۱۵ امتیاز لازم است).');
        return;
      }
      rev.push(nextCharIdx);
      st.revealedHints[tIdx] = rev;
      st.justSolvedWord = '';
      st.shakePreview = false;
      st.feedbackType = 'info';
      st.feedback = `💡 راهنما: حرف ${toFaNum(nextCharIdx + 1)} واژه‌ی «${targets[tIdx].h}» آشکار شد!`;
      PeleGameSDK.playSfx('correct');

      if (rev.length >= word.length) {
        st.foundWords.push(word);
        st.justSolvedWord = word;
        checkStageCleared(st);
      }
      PeleGameSDK.rerender();
    },

    toggleBonus() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      st.showBonusDrawer = !st.showBonusDrawer;
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    finishNow() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      finishAmirza(st);
    }
  };

  PeleGameSDK.register(GAME_ID, {
    init(ctx) {
      ensureStyle();
      const saved = (ctx.student && ctx.student.gameProgress && ctx.student.gameProgress[GAME_ID]) || {};
      const stages = STAGES_BY_GRADE[ctx.gradeKey] || STAGES_BY_GRADE['ششم'];
      const startIdx = typeof saved.lastStageIdx === 'number' ? saved.lastStageIdx % stages.length : 0;
      ctx.stage.state = buildStageState(ctx.gradeKey, startIdx, {
        score: 0,
        completedIds: Array.isArray(saved.completedIds) ? saved.completedIds : [],
        stagesClearedThisRun: 0
      });
    },

    render(ctx) {
      ensureStyle();
      const st = ctx.state;
      const stages = STAGES_BY_GRADE[st.gradeKey] || STAGES_BY_GRADE['ششم'];
      const targets = st.stage.targets || [];
      const coords = getCoords((st.wheelLetters || []).length);
      const sel = st.selectedIdxs || [];
      const previewWord = sel.map(i => st.wheelLetters[i]).join('');
      const progPct = Math.round((st.foundWords.length / Math.max(1, targets.length)) * 100);
      const nextStageIdx = (st.stageIdx + 1) % stages.length;

      return `
        <div class="gh-stage-card am-wrap">
          <div class="am-hud">
            <div class="am-hud-grp">
              <span class="am-pill violet">🔮 امتیاز: ${toFaNum(st.score)}</span>
              <span class="am-pill">📖 پایه ${escapeHtml(st.gradeKey)} (${toFaNum(st.foundWords.length)}/${toFaNum(targets.length)})</span>
              <button type="button" class="am-pill gold" onclick="window.__peleAM.toggleBonus()" title="مشاهده کلمات اضافه پیداشده">🌟 اضافه: ${toFaNum(st.bonusFound.length)}</button>
            </div>
            <button type="button" class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="window.__peleAM.finishNow()">ثبت و پایان</button>
          </div>

          <div class="gh-time-bar" style="margin-bottom:0;"><div class="gh-time-fill" style="width:${progPct}%"></div></div>

          <div class="am-stage-strip">
            ${stages.map((item, si) => {
              const isDone = st.completedIds.includes(item.id);
              const isAct = si === st.stageIdx;
              return `<button type="button" class="am-stage-chip ${isAct ? 'active' : (isDone ? 'done' : '')}" onclick="window.__peleAM.switchStage(${si})">${isDone ? '✓ ' : ''}مرحله ${toFaNum(si + 1)}</button>`;
            }).join('')}
          </div>

          ${st.showBonusDrawer ? `
            <div class="am-bonus-drawer">
              <span>🌟 کلمات اضافه‌ی پیداشده در این مرحله:</span>
              ${st.bonusFound.length
                ? st.bonusFound.map(w => `<span class="am-bonus-tag">${escapeHtml(w)}</span>`).join('')
                : `<span style="opacity:0.8;">هنوز کلمه‌ی اضافه‌ای پیدا نکردی! هر کلمه‌ی درست خارج از لیست = +۱۸ امتیاز ✨</span>`}
            </div>
          ` : ''}

          <div class="am-board">
            <div class="am-board-head">
              <span class="am-board-title">✨ مرحله ${toFaNum(st.stageIdx + 1)}: ${escapeHtml(st.stage.title)}</span>
              <span class="am-board-theme">${escapeHtml(st.stage.theme)}</span>
            </div>
            <div class="am-slots-grid">
              ${targets.map((t, ti) => {
                const isSolved = st.foundWords.includes(t.w);
                const rev = st.revealedHints[ti] || [];
                const justCls = st.justSolvedWord === t.w ? 'just-solved' : '';
                return `
                  <div class="am-word-card ${isSolved ? 'solved' : ''} ${justCls}" onclick="${isSolved ? '' : `window.__peleAM.useHint(${ti})`}" title="${isSolved ? 'پیدا شد!' : 'برای گرفتن راهنمای یک حرف از همین کلمه کلیک کن'}">
                    <div class="am-letters-row">
                      ${Array.from(t.w).map((ch, ci) => {
                        const showCh = isSolved || rev.includes(ci);
                        return `<span class="am-cell ${!isSolved && rev.includes(ci) ? 'hinted' : ''}">${showCh ? escapeHtml(ch) : ''}</span>`;
                      }).join('')}
                    </div>
                    <div class="am-clue-mini">${escapeHtml(t.h)}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          ${st.feedback ? `<div class="am-fb-strip ${st.feedbackType}">${escapeHtml(st.feedback)}</div>` : ''}

          ${st.stageCleared ? `
            <div class="am-cleared-box">
              <div style="font-size:40px; margin-bottom:4px;">🏆🔮✨</div>
              <h3 style="font-size:1.06rem; font-weight:900; color:var(--primary); margin-bottom:10px;">مرحله ${toFaNum(st.stageIdx + 1)} با موفقیت کامل شد!</h3>
              <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn-primary" style="width:auto; background:#7c3aed; border-bottom-color:#5b21b6;" onclick="window.__peleAM.switchStage(${nextStageIdx})">➡️ مرحله بعدی (رایگان در همین دور!)</button>
                <button type="button" class="btn-primary" style="width:auto;" onclick="window.__peleAM.finishNow()">🏁 پایان و دریافت جایزه</button>
              </div>
            </div>
          ` : `
            <div class="am-wheel-stage">
              <div class="am-preview-row">
                <div id="amPreviewPill" class="am-preview-pill ${previewWord ? '' : 'empty'} ${st.shakePreview ? 'shake' : ''}">${escapeHtml(previewWord || 'انگشتت را روی حروف بکش یا لمس کن ✨')}</div>
                <div id="amTapBtns" class="${sel.length ? '' : 'hidden'}" style="display:inline-flex; gap:6px;">
                  <button type="button" class="mini-btn green" onclick="window.__peleAM.submitTap()">✅ بررسی</button>
                  <button type="button" class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="window.__peleAM.clearTap()">⌫ پاک</button>
                </div>
              </div>

              <div id="amWheelEl" class="am-wheel">
                <svg id="amWheelSvg" class="am-wheel-svg" viewBox="0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}"></svg>
                <button type="button" class="am-center-btn" onclick="window.__peleAM.shuffle()" title="چرخاندن و به‌هم زدن حروف">🔀</button>
                ${st.wheelLetters.map((ch, idx) => `
                  <div class="am-node ${sel.includes(idx) ? 'selected' : ''}" data-idx="${idx}" style="left:${(coords[idx].x / WHEEL_SIZE * 100).toFixed(2)}%; top:${(coords[idx].y / WHEEL_SIZE * 100).toFixed(2)}%;">${escapeHtml(ch)}</div>
                `).join('')}
              </div>

              <div class="am-tools">
                <button type="button" class="mini-btn" style="background:var(--gold-soft); color:#b45309; border:1.5px solid rgba(245,158,11,0.45);" onclick="window.__peleAM.useHint()">💡 راهنما (${st.freeHintsLeft > 0 ? `${toFaNum(st.freeHintsLeft)} رایگان` : '۱۵ امتیاز'})</button>
                <button type="button" class="mini-btn" onclick="window.__peleAM.shuffle()">🔀 چرخش حروف</button>
              </div>
            </div>
          `}
        </div>
      `;
    },

    mount() {
      bindWheel();
      if (_kbdHandler) document.removeEventListener('keydown', _kbdHandler);
      _kbdHandler = (ev) => {
        const ctx = PeleGameSDK.getContext();
        if (!ctx.stage || ctx.stage.mode !== 'game_play' || ctx.stage.gameId !== GAME_ID) return;
        const st = ctx.state;
        if (!st || st.stageCleared) return;
        if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;
        if (ev.key === 'Backspace') {
          ev.preventDefault();
          if (st.selectedIdxs.length) {
            st.selectedIdxs.pop();
            PeleGameSDK.playSfx('click');
            updateWheelDom(st.selectedIdxs, null);
          }
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          if (st.selectedIdxs.length >= 2) window.__peleAM.submitTap();
        } else if (ev.key === ' ') {
          ev.preventDefault();
          window.__peleAM.shuffle();
        } else if (/^[\u0621-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]$/.test(ev.key)) {
          const targetCh = normFa(ev.key);
          const idx = st.wheelLetters.findIndex((c, i) => normFa(c) === targetCh && !st.selectedIdxs.includes(i));
          if (idx !== -1) {
            ev.preventDefault();
            st.selectedIdxs.push(idx);
            PeleGameSDK.playSfx('click');
            updateWheelDom(st.selectedIdxs, null);
          }
        }
      };
      document.addEventListener('keydown', _kbdHandler);
      PeleGameSDK.onCleanup(() => {
        _drag = { active: false, moved: false, path: [], pointer: null };
        if (_kbdHandler) {
          document.removeEventListener('keydown', _kbdHandler);
          _kbdHandler = null;
        }
      });
    },

    cleanup() {
      _drag = { active: false, moved: false, path: [], pointer: null };
      if (_kbdHandler) {
        document.removeEventListener('keydown', _kbdHandler);
        _kbdHandler = null;
      }
    }
  });
})();
