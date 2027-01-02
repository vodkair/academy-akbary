/* === PELEPELE ACADEMY LAZY GAME MODULE: js/games/crossword.js (v7.1 — جدول کلمات متقاطع) === */
(function () {
  'use strict';

  const GAME_ID = 'crossword';

  const CATEGORIES = [
    { id: 'all', label: '🌟 همه مراحل' },
    { id: 'farsi', label: '📖 کتاب فارسی' },
    { id: 'science', label: '🔬 علوم و طبیعت' },
    { id: 'iran', label: '🌍 ایران و تاریخ' }
  ];

  const PERSIAN_KBD = [
    ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج'],
    ['ش', 'س', 'ی', 'ب', 'ل', 'ا', 'آ', 'ت', 'ن', 'م', 'ک'],
    ['گ', 'ظ', 'ط', 'ز', 'ر', 'ذ', 'د', 'پ', 'و', 'چ', 'ژ']
  ];

  const PUZZLES_BY_GRADE = {"چهارم":[{"id":"g4_cw1","cat":"farsi","title":"زیبایی، پرستو و دانش","subtitle":"درس‌های ۱ تا ۴ فارسی چهارم","rows":6,"cols":9,"words":[{"r":0,"c":1,"dir":"across","word":"نشانه","clue":"اثر و علامت؛ راز ...‌ها (درس ۳)","tag":"درس ۳","num":1},{"r":0,"c":3,"dir":"down","word":"ارزش","clue":"بها و اهمیت (... علم، درس ۴)","tag":"درس ۴","num":2},{"r":2,"c":3,"dir":"across","word":"زیبایی","clue":"آفریدگار ... (عنوان درس ۱)","tag":"درس ۱","num":3},{"r":2,"c":5,"dir":"down","word":"بهار","clue":"فصل شکوفه و بازگشت پرستوها","tag":"درس ۲","num":4},{"r":3,"c":0,"dir":"across","word":"دانش","clue":"ارزش علم و ... در زندگی انسان","tag":"درس ۴","num":5},{"r":5,"c":4,"dir":"across","word":"پرستو","clue":"پرنده‌ی مهاجر بهاری (درس ۲)","tag":"درس ۲","num":6}]},{"id":"g4_cw2","cat":"farsi","title":"آرش، باغچه و مدرسه","subtitle":"درس‌های ۵ تا ۱۷ فارسی چهارم","rows":8,"cols":7,"words":[{"r":0,"c":0,"dir":"across","word":"کمانگیر","clue":"لقب پهلوان تیرانداز ایران، آرش ...","tag":"درس ۶","num":1},{"r":0,"c":1,"dir":"down","word":"مدرسه","clue":"خانه‌ی یادگیری علم و دوستی (درس ۱۷)","tag":"درس ۱۷","num":2},{"r":0,"c":6,"dir":"down","word":"رهایی","clue":"آزاد شدن طوطی از قفس (درس ۵)","tag":"درس ۵","num":3},{"r":3,"c":3,"dir":"down","word":"باغچه","clue":"...‌ی اطفال (عنوان درس ۱۰)","tag":"درس ۱۰","num":4},{"r":4,"c":0,"dir":"across","word":"مهمان","clue":"... شهر ما (عنوان درس ۷)","tag":"درس ۷","num":5},{"r":4,"c":0,"dir":"down","word":"موش","clue":"حیوان کوچک و زرنگ داستان درس ۱۵","tag":"درس ۱۵","num":5}]},{"id":"g4_cw3","cat":"science","title":"انرژی، گرما و ماده","subtitle":"علوم تجربی چهارم • فصل ۲ تا ۵","rows":9,"cols":6,"words":[{"r":0,"c":5,"dir":"down","word":"مخلوط","clue":"آمیختن دو یا چند ماده مثل آجیل یا شربت","tag":"فصل ۲","num":1},{"r":2,"c":1,"dir":"across","word":"محلول","clue":"مخلوط یکنواخت مانند آب و نمک","tag":"فصل ۲","num":2},{"r":2,"c":1,"dir":"down","word":"مدار","clue":"مسیر بسته‌ی حرکت جریان برق","tag":"فصل ۴","num":2},{"r":4,"c":3,"dir":"down","word":"باتری","clue":"منبع تامین برق در چراغ‌قوه","tag":"فصل ۴","num":3},{"r":5,"c":0,"dir":"across","word":"گرما","clue":"عاملی که باعث ذوب شدن یخ می‌شود","tag":"فصل ۵","num":4},{"r":7,"c":1,"dir":"across","word":"انرژی","clue":"توانایی انجام کار (نیاز هر روز ما)","tag":"فصل ۳","num":5}]},{"id":"g4_cw4","cat":"science","title":"سنگ، آهن‌ربا و زیستگاه","subtitle":"علوم تجربی چهارم • فصل ۶ تا ۱۳","rows":7,"cols":7,"words":[{"r":0,"c":4,"dir":"down","word":"سنگ","clue":"ماده‌ی سخت سازنده‌ی پوسته زمین (رسوبی و آذرین)","tag":"فصل ۶","num":1},{"r":1,"c":6,"dir":"down","word":"آهنربا","clue":"جسمی که اشیای آهنی را جذب می‌کند","tag":"فصل ۷","num":2},{"r":2,"c":0,"dir":"across","word":"زیستگاه","clue":"محل زندگی طبیعی جانوران و گیاهان","tag":"فصل ۱۳","num":3},{"r":2,"c":2,"dir":"down","word":"ستاره","clue":"جرم نورانی آسمان شب مثل خورشید","tag":"فصل ۸","num":4},{"r":4,"c":0,"dir":"across","word":"گیاه","clue":"موجود زنده‌ای که با نور خورشید غذا می‌سازد","tag":"فصل ۱۲","num":5},{"r":5,"c":4,"dir":"across","word":"قطب","clue":"دو سر قوی آهن‌ربا (شمال و جنوب)","tag":"فصل ۷","num":6}]},{"id":"g4_cw5","cat":"iran","title":"محله، نقشه و روستا","subtitle":"مطالعات اجتماعی چهارم • درس ۱ تا ۱۰","rows":8,"cols":7,"words":[{"r":0,"c":0,"dir":"across","word":"محله","clue":"بخشی از شهر که خانه و مدرسه‌ی ما در آن است","tag":"درس ۲","num":1},{"r":0,"c":3,"dir":"down","word":"همسایه","clue":"کسی که خانه‌اش کنار خانه‌ی ماست","tag":"درس ۱","num":2},{"r":1,"c":3,"dir":"across","word":"مورخ","clue":"کسی که گذشته‌ی انسان‌ها و تاریخ را بررسی می‌کند","tag":"درس ۱۰","num":3},{"r":1,"c":5,"dir":"down","word":"روستا","clue":"محل زندگی باصفا با کار کشاورزی و دامداری","tag":"درس ۵","num":4},{"r":2,"c":0,"dir":"down","word":"قطبنما","clue":"ابزار تشخیص چهار جهت اصلی جغرافیایی","tag":"درس ۶","num":5},{"r":5,"c":0,"dir":"across","word":"نقشه","clue":"تصویر کوچک‌شده‌ی زمین از بالا","tag":"درس ۴","num":6}]},{"id":"g4_cw6","cat":"iran","title":"ایران زیبا و تاریخ ما","subtitle":"مطالعات اجتماعی چهارم • درس ۱۱ تا ۲۲","rows":7,"cols":7,"words":[{"r":0,"c":4,"dir":"down","word":"همدان","clue":"شهر باستانی و پایتخت مادها (درس ۱۱)","tag":"درس ۱۱","num":1},{"r":2,"c":1,"dir":"down","word":"کویر","clue":"سرزمین گرم و خشک با بارش بسیار کم","tag":"درس ۱۷","num":2},{"r":2,"c":4,"dir":"across","word":"دشت","clue":"زمین هموار و وسیع مناسب کشاورزی","tag":"درس ۱۵","num":3},{"r":2,"c":6,"dir":"down","word":"تقویم","clue":"سال‌نمایی که ماه‌ها و روزها را نشان می‌دهد","tag":"درس ۲۱","num":4},{"r":4,"c":0,"dir":"across","word":"ایران","clue":"نام میهن سرافراز و تاریخی ما","tag":"درس ۲۰","num":5},{"r":6,"c":3,"dir":"across","word":"پرچم","clue":"نشانه‌ی ملی سه‌رنگ کشور عزیزمان ایران","tag":"درس ۲۰","num":6}]}],"پنجم":[{"id":"g5_cw1","cat":"farsi","title":"تماشاخانه، رازی و چنار","subtitle":"درس‌های ۱ تا ۶ فارسی پنجم","rows":6,"cols":8,"words":[{"r":0,"c":1,"dir":"down","word":"دانش","clue":"توانا بود هر که دانا بود، ز ... دل پیر برنا بود","tag":"درس ۳","num":1},{"r":1,"c":0,"dir":"across","word":"تالاب","clue":"آبگیر و برکه‌ی طبیعی در درس اول","tag":"درس ۱","num":2},{"r":1,"c":4,"dir":"down","word":"برنا","clue":"جوان؛ متضاد پیر در شعر فردوسی","tag":"درس ۳","num":3},{"r":1,"c":7,"dir":"down","word":"ایثار","clue":"فداکاری؛ ضامن پیشرفت میهن (درس ۶)","tag":"درس ۶","num":4},{"r":2,"c":4,"dir":"across","word":"رازی","clue":"پزشک و دانشمند سازنده‌ی بیمارستان","tag":"درس ۳","num":5},{"r":4,"c":2,"dir":"across","word":"چنار","clue":"درخت کهنسال دویست‌ساله در شعر ناصرخسرو","tag":"درس ۵","num":6}]},{"id":"g5_cw2","cat":"farsi","title":"سیمرغ، کاجستان و تلاش","subtitle":"درس‌های ۹ تا ۱۷ فارسی پنجم","rows":7,"cols":8,"words":[{"r":0,"c":3,"dir":"across","word":"کوشش","clue":"تلاش پیوسته؛ بسی کند و کاوید و ... نمود","tag":"درس ۱۶","num":1},{"r":0,"c":3,"dir":"down","word":"کاجستان","clue":"نامی که ده در پایان شعر دو کاج یافت","tag":"درس ۱۵","num":1},{"r":1,"c":0,"dir":"across","word":"خارا","clue":"سنگ بسیار سخت بر سر راه چشمه","tag":"درس ۱۶","num":2},{"r":2,"c":6,"dir":"down","word":"مراغه","clue":"شهری که خواجه نصیر رصدخانه‌اش را ساخت","tag":"درس ۱۱","num":3},{"r":3,"c":3,"dir":"across","word":"سیمرغ","clue":"پرنده‌ی افسانه‌ای مهربان که زال را پروراند","tag":"درس ۱۱","num":4},{"r":6,"c":0,"dir":"across","word":"فرهنگ","clue":"نام کتاب‌فروش مهربان در درس ۹","tag":"درس ۹","num":5}]},{"id":"g5_cw3","cat":"science","title":"ماده، نور و تاریخ زمین","subtitle":"علوم تجربی پنجم • درس ۲ تا ۵","rows":9,"cols":6,"words":[{"r":0,"c":5,"dir":"down","word":"مفصل","clue":"محل اتصال دو استخوان در بدن برای حرکت","tag":"درس ۵","num":1},{"r":2,"c":3,"dir":"down","word":"رسوبی","clue":"نوعی سنگ لایه‌لایه که فسیل در آن پیدا می‌شود","tag":"درس ۴","num":2},{"r":3,"c":2,"dir":"across","word":"فسیل","clue":"آثار و بقایای جانداران قدیمی در سنگ‌های رسوبی","tag":"درس ۴","num":3},{"r":6,"c":2,"dir":"across","word":"آینه","clue":"سطح صیقلی که نور را بازتاب می‌دهد","tag":"درس ۳","num":4},{"r":6,"c":4,"dir":"down","word":"نور","clue":"عاملی که به خط راست حرکت می‌کند و دیدن را ممکن می‌سازد","tag":"درس ۳","num":5},{"r":8,"c":0,"dir":"across","word":"منشور","clue":"شیشه‌ی سه‌گوش که نور سفید را به هفت رنگ تجزیه می‌کند","tag":"درس ۳","num":6}]},{"id":"g5_cw4","cat":"science","title":"ماشین‌ها، خاک و گیاه","subtitle":"علوم تجربی پنجم • درس ۸ تا ۱۲","rows":7,"cols":7,"words":[{"r":0,"c":1,"dir":"across","word":"آوند","clue":"لوله‌های ظریف انتقال آب و غذا در ساقه‌ی گیاه","tag":"درس ۱۲","num":1},{"r":0,"c":1,"dir":"down","word":"اهرم","clue":"ماشین ساده‌ای مثل الاکلنگ و انبردست","tag":"درس ۸","num":1},{"r":2,"c":0,"dir":"across","word":"قرقره","clue":"چرخ شیاردار با طناب برای بالا بردن بار","tag":"درس ۹","num":2},{"r":2,"c":3,"dir":"down","word":"ریشه","clue":"بخش زیرزمینی گیاه برای جذب آب و املاح","tag":"درس ۱۲","num":3},{"r":4,"c":5,"dir":"down","word":"خاک","clue":"لایه‌ی ارزشمند زمین که گیاهان در آن می‌رویند","tag":"درس ۱۰","num":4},{"r":5,"c":0,"dir":"across","word":"تکیهگاه","clue":"نقطه‌ی ثابت چرخش در اهرم","tag":"درس ۸","num":5}]},{"id":"g5_cw5","cat":"iran","title":"جمعیت، آب و حمل‌ونقل","subtitle":"مطالعات اجتماعی پنجم • درس ۵ تا ۱۲","rows":9,"cols":8,"words":[{"r":0,"c":6,"dir":"down","word":"جمعیت","clue":"تعداد افرادی که در یک شهر یا کشور زندگی می‌کنند","tag":"درس ۵","num":1},{"r":2,"c":1,"dir":"down","word":"رودخانه","clue":"منبع مهم آب شیرین مانند کارون و سفیدرود","tag":"درس ۶","num":2},{"r":2,"c":4,"dir":"across","word":"صنعت","clue":"تولید کالاها در کارخانه‌ها و نواحی صنعتی","tag":"درس ۷","num":3},{"r":4,"c":3,"dir":"across","word":"قنات","clue":"راه‌آب زیرزمینی ابتکار ایرانیان برای آبیاری","tag":"درس ۶","num":4},{"r":4,"c":3,"dir":"down","word":"قطار","clue":"وسیله‌ی حمل‌ونقل ایمن روی ریل آهن","tag":"درس ۸","num":4},{"r":7,"c":0,"dir":"across","word":"بندر","clue":"محل پهلو گرفتن کشتی‌ها در کنار دریا","tag":"درس ۹","num":5}]},{"id":"g5_cw6","cat":"iran","title":"تاریخ و شهرهای آباد","subtitle":"مطالعات اجتماعی پنجم • درس ۱۵ تا ۲۱","rows":7,"cols":8,"words":[{"r":0,"c":4,"dir":"across","word":"مغول","clue":"مهاجمان بی‌رحمی که شهرهای ایران را ویران کردند","tag":"درس ۲۰","num":1},{"r":0,"c":4,"dir":"down","word":"مدینه","clue":"شهر پیامبر (ص) و محل مسجد النبی","tag":"درس ۱۵","num":1},{"r":0,"c":6,"dir":"down","word":"وزیر","clue":"مشاور کاردان در اداره کشور و آبادانی شهرها","tag":"درس ۱۹","num":2},{"r":2,"c":2,"dir":"down","word":"کربلا","clue":"سرزمین حماسه و شهادت امام حسین (ع)","tag":"درس ۱۶","num":3},{"r":3,"c":0,"dir":"across","word":"ایران","clue":"میهن سرافراز ما با تاریخ کهن","tag":"درس ۱۸","num":4},{"r":6,"c":1,"dir":"across","word":"ساخت","clue":"بازسازی ویرانه‌ها با ... مدرسه و پل آغاز شد","tag":"درس ۲۱","num":5}]}],"ششم":[{"id":"g6_cw1","cat":"farsi","title":"معرفت، هوشیاری و حماسه","subtitle":"درس‌های ۱ تا ۸ فارسی ششم","rows":9,"cols":7,"words":[{"r":0,"c":4,"dir":"down","word":"شناخت","clue":"پنجره‌های ... (عنوان درس ۲)","tag":"درس ۲","num":1},{"r":1,"c":0,"dir":"down","word":"رستم","clue":"پهلوان نامدار هفت خان","tag":"درس ۵","num":2},{"r":2,"c":6,"dir":"down","word":"هوشیاری","clue":"بیداری و زیرکی در برابر فریب (درس ۳)","tag":"درس ۳","num":3},{"r":3,"c":2,"dir":"down","word":"فردوسی","clue":"شاعر بزرگ حماسه‌سرای شاهنامه (درس ۵)","tag":"درس ۵","num":4},{"r":4,"c":0,"dir":"across","word":"معرفت","clue":"آگاهی عمیق از آفریدگار (درس ۱)","tag":"درس ۱","num":5},{"r":8,"c":0,"dir":"across","word":"دریاقلی","clue":"قهرمان فداکار آبادان در دفاع مقدس (درس ۸)","tag":"درس ۸","num":6}]},{"id":"g6_cw2","cat":"farsi","title":"شاعران، هنر و مطالعه","subtitle":"درس‌های ۱۰ تا ۱۷ فارسی ششم","rows":9,"cols":6,"words":[{"r":0,"c":4,"dir":"down","word":"خورشید","clue":"شهدا ...ند (عنوان درس ۱۱)","tag":"درس ۱۱","num":1},{"r":2,"c":0,"dir":"across","word":"مشاوره","clue":"هم‌فکری با دیگران پیش از تصمیم‌گیری (درس ۱۲)","tag":"درس ۱۲","num":2},{"r":2,"c":0,"dir":"down","word":"مطالعه","clue":"خواندن کتاب با دقت و یادگیری (درس ۱۶)","tag":"درس ۱۶","num":2},{"r":4,"c":2,"dir":"down","word":"ستاره","clue":"...‌ی روشن (عنوان درس ۱۷)","tag":"درس ۱۷","num":3},{"r":6,"c":0,"dir":"across","word":"عطار","clue":"شاعر بزرگ نیشابوری در درس ۱۰","tag":"درس ۱۰","num":4},{"r":8,"c":2,"dir":"across","word":"هنر","clue":"میوه‌ی ... (عنوان درس ۱۵)","tag":"درس ۱۵","num":5}]},{"id":"g6_cw3","cat":"science","title":"زمین پویا و انرژی","subtitle":"علوم تجربی ششم • فصل ۴ تا ۹","rows":8,"cols":8,"words":[{"r":0,"c":2,"dir":"across","word":"اصطکاک","clue":"نیرویی که در خلاف جهت حرکت اجسام عمل می‌کند","tag":"فصل ۶","num":1},{"r":0,"c":2,"dir":"down","word":"انرژی","clue":"توانایی انجام کار؛ از شکلی به شکل دیگر تبدیل می‌شود","tag":"فصل ۹","num":1},{"r":0,"c":6,"dir":"down","word":"آتشفشان","clue":"فوران مواد مذاب از اعماق زمین به سطح آن","tag":"فصل ۵","num":2},{"r":3,"c":4,"dir":"down","word":"گوشته","clue":"ضخیم‌ترین لایه‌ی درونی زمین زیر پوسته","tag":"فصل ۴","num":3},{"r":4,"c":1,"dir":"across","word":"نیرو","clue":"کشش یا هل دادن که باعث حرکت یا تغییر شکل می‌شود","tag":"فصل ۶","num":4},{"r":7,"c":0,"dir":"across","word":"پوسته","clue":"نازک‌ترین و بیرونی‌ترین لایه‌ی کره زمین","tag":"فصل ۴","num":5}]},{"id":"g6_cw4","cat":"science","title":"جهان زنده، برگ و سلامت","subtitle":"علوم تجربی ششم • فصل ۱۰ تا ۱۳","rows":7,"cols":8,"words":[{"r":0,"c":5,"dir":"across","word":"برگ","clue":"کارخانه‌ی غذاسازی درختان با نور خورشید","tag":"فصل ۱۱","num":1},{"r":0,"c":7,"dir":"down","word":"گیاهان","clue":"تولیدکنندگان اصلی غذا و اکسیژن در جنگل","tag":"فصل ۱۲","num":2},{"r":1,"c":0,"dir":"down","word":"یاخته","clue":"کوچک‌ترین واحد سازنده‌ی بدن جانداران (سلول)","tag":"فصل ۱۰","num":3},{"r":1,"c":3,"dir":"down","word":"میکروب","clue":"موجود بسیار ریز که فقط با میکروسکوپ دیده می‌شود","tag":"فصل ۱۰","num":4},{"r":2,"c":0,"dir":"across","word":"اکسیژن","clue":"گاز حیاتی که برگ درختان هنگام غذاسازی تولید می‌کنند","tag":"فصل ۱۱","num":5},{"r":5,"c":3,"dir":"across","word":"واکسن","clue":"ماده‌ای برای ایجاد ایمنی بدن در برابر بیماری‌ها","tag":"فصل ۱۳","num":6}]},{"id":"g6_cw5","cat":"iran","title":"کشاورزی، انرژی و اصفهان","subtitle":"مطالعات اجتماعی ششم • فصل ۳ تا ۶","rows":7,"cols":9,"words":[{"r":0,"c":0,"dir":"across","word":"بازار","clue":"بخش تاریخی دادوستد در اطراف میدان نقش جهان","tag":"فصل ۶","num":1},{"r":0,"c":1,"dir":"down","word":"اصفهان","clue":"شهر زیبای نصف جهان با میدان نقش جهان","tag":"فصل ۶","num":2},{"r":0,"c":6,"dir":"down","word":"کشاورزی","clue":"تولید محصولات غذایی به روش آبی و دیمی","tag":"فصل ۳","num":3},{"r":2,"c":0,"dir":"across","word":"نفت","clue":"منبع انرژی تجدیدناپذیر و طلای سیاه","tag":"فصل ۴","num":4},{"r":4,"c":0,"dir":"across","word":"زایندهرود","clue":"بزرگ‌ترین رود مرکز ایران در شهر اصفهان","tag":"فصل ۶","num":5},{"r":6,"c":5,"dir":"across","word":"دیمی","clue":"نوعی کشاورزی که فقط به آب باران وابسته است","tag":"فصل ۳","num":6}]},{"id":"g6_cw6","cat":"iran","title":"دریاها و دفاع از میهن","subtitle":"مطالعات اجتماعی ششم • فصل ۹ تا ۱۲","rows":8,"cols":7,"words":[{"r":0,"c":2,"dir":"across","word":"خزر","clue":"بزرگ‌ترین دریاچه‌ی جهان در شمال ایران","tag":"فصل ۹","num":1},{"r":0,"c":2,"dir":"down","word":"خلیجفارس","clue":"آبراه مهم و تاریخی در جنوب ایران","tag":"فصل ۹","num":1},{"r":1,"c":0,"dir":"down","word":"اروند","clue":"رودخانه‌ی مرزی در کنار آبادان و خرمشهر","tag":"فصل ۱۲","num":2},{"r":2,"c":5,"dir":"down","word":"خرمشهر","clue":"شهر مقاوم خوزستان که در سوم خرداد آزاد شد","tag":"فصل ۱۲","num":3},{"r":3,"c":2,"dir":"across","word":"جزیره","clue":"خشکی احاطه‌شده با آب مانند قشم و کیش","tag":"فصل ۹","num":4},{"r":5,"c":0,"dir":"across","word":"دفاع","clue":"ایستادگی دلیرانه در برابر بیگانگان","tag":"فصل ۱۱","num":5}]}]};

  let _kbdHandler = null;

  function ensureStyle() {
    if (document.getElementById('pele-cw-css')) return;
    const st = document.createElement('style');
    st.id = 'pele-cw-css';
    st.textContent = `
.cw2-wrap{display:flex;flex-direction:column;gap:11px}
.cw2-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 13px;border-radius:16px;background:var(--bg-card-inner);border:2px solid var(--border-soft);font-size:0.82rem;font-weight:900}
.cw2-hud-grp{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.cw2-pill{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;background:var(--bg-surface);border:1.5px solid var(--border-soft);font-size:0.75rem;font-weight:900;color:var(--text-main)}
.cw2-pill.orange{background:var(--flame-soft);border-color:rgba(249,115,22,0.4);color:#c2410c}
[data-theme="dark"] .cw2-pill.orange{color:#fdba74}
.cw2-cat-bar{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 5px;scrollbar-width:thin}
.cw2-cat-btn{border:1.5px solid var(--border-soft);background:var(--bg-card-inner);color:var(--text-muted);padding:5px 11px;border-radius:999px;font-size:0.74rem;font-weight:900;cursor:pointer;white-space:nowrap;transition:all 0.15s}
.cw2-cat-btn.active{background:#ea580c;border-color:#c2410c;color:#ffffff !important}
.cw2-stage-strip{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:thin}
.cw2-stage-chip{border:2px solid var(--border-soft);border-bottom-width:3.5px;background:var(--bg-card-inner);color:var(--text-main);padding:5px 11px;border-radius:999px;font-size:0.74rem;font-weight:900;cursor:pointer;white-space:nowrap;transition:transform 0.14s var(--spring),border-color 0.14s}
.cw2-stage-chip:hover{border-color:#ea580c;transform:translateY(-1px)}
.cw2-stage-chip.active{background:linear-gradient(135deg,#ea580c,#f59e0b);border-color:#c2410c;border-bottom-color:#9a3412;color:#ffffff !important}
.cw2-stage-chip.done{background:var(--primary-soft);border-color:rgba(22,163,74,0.48);color:var(--primary)}
.cw2-puzzle-head{text-align:center;line-height:1.45}
.cw2-puzzle-head strong{font-size:0.95rem;font-weight:900;color:var(--text-main)}
.cw2-puzzle-head span{display:block;font-size:0.74rem;font-weight:700;color:var(--text-muted)}
.cw2-clue-bar{background:linear-gradient(135deg,#0284c7 0%,#4f46e5 100%);color:#ffffff;border:2px solid rgba(186,230,253,0.55);border-bottom:5px solid #312e81;border-radius:19px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px}
[data-theme="dark"] .cw2-clue-bar{background:linear-gradient(135deg,#0c4a6e 0%,#312e81 100%);border-color:rgba(125,211,252,0.35);border-bottom-color:#1e1b4b}
.cw2-clue-nav{width:34px;height:34px;border-radius:11px;border:1.5px solid rgba(255,255,255,0.35);background:rgba(15,23,42,0.28);color:#ffffff;font-size:0.95rem;font-weight:900;cursor:pointer;display:grid;place-items:center;flex-shrink:0;transition:background 0.14s}
.cw2-clue-nav:hover{background:rgba(255,255,255,0.24)}
.cw2-clue-center{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.cw2-clue-top{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.cw2-dir-pill{padding:2px 9px;border-radius:999px;background:rgba(255,255,255,0.22);font-size:0.71rem;font-weight:900}
.cw2-tag-pill{padding:2px 8px;border-radius:999px;background:rgba(15,23,42,0.32);font-size:0.69rem;font-weight:800;color:#fef08a}
.cw2-clue-text{font-size:0.88rem;font-weight:900;line-height:1.55}
.cw2-fb{text-align:center;font-size:0.82rem;font-weight:900;padding:7px 12px;border-radius:13px}
.cw2-fb.ok{background:var(--primary-soft);color:var(--primary);border:1.5px solid rgba(22,163,74,0.38)}
.cw2-fb.bad{background:var(--danger-soft);color:var(--danger);border:1.5px solid rgba(239,68,68,0.38)}
.cw2-fb.info{background:var(--sky-soft);color:var(--sky);border:1.5px solid rgba(14,165,233,0.38)}
.cw2-grid-wrap{display:flex;justify-content:center;overflow-x:auto;padding:4px 2px}
.cw2-grid{display:grid;direction:rtl;gap:4px;padding:9px;border-radius:20px;background:linear-gradient(155deg,#1e1b4b 0%,#312e81 55%,#4c1d95 100%);border:3px solid #818cf8;box-shadow:0 12px 26px rgba(49,46,129,0.24);color-scheme:only light}
[data-theme="dark"] .cw2-grid{background:linear-gradient(155deg,#0f172a 0%,#1e1b4b 100%);border-color:#4f46e5}
.cw2-cell{position:relative;width:38px;height:38px;border-radius:10px;background:#ffffff;border:2px solid #cbd5e1;border-bottom:3.5px solid #94a3b8;color:#0f172a;font-size:1.08rem;font-weight:900;display:grid;place-items:center;cursor:pointer;user-select:none;transition:transform 0.12s ease,background 0.14s,border-color 0.14s}
@media (max-width:440px){.cw2-cell{width:33px;height:33px;font-size:0.95rem;border-radius:8px}.cw2-grid{gap:3px;padding:7px}}
@media (max-width:360px){.cw2-cell{width:29px;height:29px;font-size:0.86rem;border-radius:7px}}
.cw2-cell.blocked{background:rgba(15,23,42,0.34);border-color:transparent;border-bottom-color:transparent;cursor:default;pointer-events:none}
.cw2-cell.in-word{background:#fef9c3;border-color:#f59e0b;border-bottom-color:#d97706}
.cw2-cell.active-cell{background:#ec4899;border-color:#ffffff;border-bottom-color:#9d174d;color:#ffffff;transform:scale(1.09);z-index:3;box-shadow:0 0 15px rgba(236,72,153,0.6)}
.cw2-cell.solved-cell{background:#dcfce7;border-color:#22c55e;border-bottom-color:#15803d;color:#15803d}
.cw2-cell.solved-cell.active-cell{background:#16a34a;color:#ffffff;border-color:#fef08a}
.cw2-cell.wrong-cell{background:#fee2e2 !important;border-color:#ef4444 !important;border-bottom-color:#b91c1c !important;color:#b91c1c !important}
.cw2-cell-num{position:absolute;top:1px;right:3px;font-size:0.56rem;font-weight:900;line-height:1;color:#6d28d9;pointer-events:none}
.cw2-cell.active-cell .cw2-cell-num{color:#fef08a}
.cw2-kbd{background:var(--bg-card-inner);border:2px solid var(--border-soft);border-radius:20px;padding:8px 6px;margin:0 auto;width:100%;max-width:540px;display:flex;flex-direction:column;gap:5px}
.cw2-kbd-row{display:flex;justify-content:center;gap:4px;flex-wrap:nowrap}
.cw2-key{flex:1;min-width:0;max-width:42px;height:40px;border-radius:10px;border:1.5px solid var(--border-soft);border-bottom:3.5px solid var(--border-lip);background:var(--bg-surface);color:var(--text-main);font-size:0.96rem;font-weight:900;cursor:pointer;display:grid;place-items:center;padding:0;user-select:none;transition:transform 0.08s ease,background 0.12s,border-color 0.12s}
.cw2-key:hover{border-color:#ea580c}
.cw2-key:active{transform:translateY(2px);border-bottom-width:1.5px;background:var(--sky-soft)}
.cw2-key.act-hint{flex:1.5;max-width:96px;background:var(--gold-soft);border-color:rgba(245,158,11,0.45);border-bottom-color:#d97706;color:#b45309;font-size:0.75rem}
[data-theme="dark"] .cw2-key.act-hint{color:#fde047}
.cw2-key.act-check{flex:1.5;max-width:104px;background:var(--sky-soft);border-color:rgba(14,165,233,0.45);border-bottom-color:var(--sky-lip);color:var(--sky);font-size:0.75rem}
.cw2-key.act-dir{flex:1.25;max-width:84px;background:rgba(124,58,237,0.12);border-color:rgba(124,58,237,0.38);border-bottom-color:#6d28d9;color:#7c3aed;font-size:0.74rem}
[data-theme="dark"] .cw2-key.act-dir{color:#c4b5fd}
.cw2-key.act-del{flex:1.5;max-width:90px;background:var(--danger-soft);border-color:rgba(239,68,68,0.4);border-bottom-color:var(--danger-lip);color:var(--danger);font-size:0.76rem}
.cw2-clues-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media (max-width:580px){.cw2-clues-grid{grid-template-columns:1fr}}
.cw2-clues-col{background:var(--bg-card-inner);border:2px solid var(--border-soft);border-radius:18px;padding:11px}
.cw2-clues-col h4{font-size:0.83rem;font-weight:900;color:var(--sky);margin-bottom:8px;padding-bottom:6px;border-bottom:1.5px dashed var(--border-soft)}
.cw2-clue-item{width:100%;text-align:right;border:1.5px solid var(--border-soft);background:var(--bg-surface);color:var(--text-main);border-radius:12px;padding:7px 9px;margin-bottom:6px;font-size:0.78rem;font-weight:800;cursor:pointer;display:flex;align-items:flex-start;gap:6px;line-height:1.55;transition:border-color 0.14s,background 0.14s}
.cw2-clue-item:hover{border-color:var(--sky)}
.cw2-clue-item.active{background:var(--gold-soft);border-color:#f59e0b}
.cw2-clue-item.solved{background:var(--primary-soft);border-color:rgba(22,163,74,0.45);color:var(--primary);text-decoration:line-through}
.cw2-cleared{text-align:center;padding:16px 14px;border-radius:22px;background:var(--primary-soft);border:2.5px solid rgba(22,163,74,0.48)}
`;
    document.head.appendChild(st);
  }

  function normCh(ch) {
    const s = String(ch || '').trim();
    if (s === 'آ' || s === 'أ' || s === 'إ') return 'ا';
    if (s === 'ي' || s === 'ئ') return 'ی';
    if (s === 'ك') return 'ک';
    if (s === 'ة') return 'ه';
    return s;
  }

  function getWordCells(wd) {
    const dr = wd.dir === 'down' ? 1 : 0;
    const dc = wd.dir === 'across' ? 1 : 0;
    const cells = [];
    for (let i = 0; i < wd.word.length; i++) {
      cells.push({
        r: wd.r + dr * i,
        c: wd.c + dc * i,
        key: `${wd.r + dr * i}_${wd.c + dc * i}`,
        ans: wd.word[i]
      });
    }
    return cells;
  }

  function isWordSolved(st, wIdx) {
    const wd = st.puzzle.words[wIdx];
    if (!wd) return false;
    return getWordCells(wd).every(c => normCh(st.entries[c.key] || '') === normCh(c.ans));
  }

  function buildPuzzleState(gradeKey, puzzleIdx, carry = {}) {
    const list = PUZZLES_BY_GRADE[gradeKey] || PUZZLES_BY_GRADE['ششم'];
    const safeIdx = ((puzzleIdx % list.length) + list.length) % list.length;
    const pz = list[safeIdx];
    const cellMap = {};
    const startNums = {};
    pz.words.forEach((wd, wIdx) => {
      const dr = wd.dir === 'down' ? 1 : 0;
      const dc = wd.dir === 'across' ? 1 : 0;
      startNums[`${wd.r}_${wd.c}`] = wd.num;
      for (let i = 0; i < wd.word.length; i++) {
        const key = `${wd.r + dr * i}_${wd.c + dc * i}`;
        if (!cellMap[key]) cellMap[key] = { r: wd.r + dr * i, c: wd.c + dc * i, ans: wd.word[i], words: [] };
        cellMap[key].words.push(wIdx);
      }
    });
    const first = pz.words[0];
    return {
      gradeKey,
      catFilter: carry.catFilter || 'all',
      puzzleIdx: safeIdx,
      puzzle: pz,
      cellMap,
      startNums,
      entries: {},
      lockedCells: {},
      wrongCells: {},
      solvedWordsSet: [],
      activeWordIdx: 0,
      cursor: { r: first.r, c: first.c },
      freeHintsLeft: 4,
      score: carry.score || 0,
      completedIds: Array.isArray(carry.completedIds) ? carry.completedIds.slice() : [],
      clearedThisRun: carry.clearedThisRun || 0,
      puzzleCleared: false,
      feedback: '',
      feedbackType: 'info'
    };
  }

  function saveCwProgress(st) {
    const student = getCurrentStudent();
    if (!student) return;
    if (!student.gameProgress || typeof student.gameProgress !== 'object') student.gameProgress = {};
    const prev = student.gameProgress[GAME_ID] || {};
    const merged = Array.from(new Set([...(prev.completedIds || []), ...(st.completedIds || [])]));
    const list = PUZZLES_BY_GRADE[st.gradeKey] || PUZZLES_BY_GRADE['ششم'];
    student.gameProgress[GAME_ID] = {
      completedIds: merged,
      lastPuzzleIdx: st.puzzleCleared ? ((st.puzzleIdx + 1) % list.length) : st.puzzleIdx
    };
    DataService.save(DB);
  }

  function jumpToNextUnsolvedWord(st) {
    const total = st.puzzle.words.length;
    for (let offset = 1; offset <= total; offset++) {
      const idx = (st.activeWordIdx + offset) % total;
      if (!isWordSolved(st, idx)) {
        st.activeWordIdx = idx;
        const cells = getWordCells(st.puzzle.words[idx]);
        const target = cells.find(c => !st.entries[c.key] && !st.lockedCells[c.key]) || cells[0];
        st.cursor = { r: target.r, c: target.c };
        return true;
      }
    }
    return false;
  }

  function checkProgressAndCompletion(st) {
    if (st.puzzleCleared) return;
    // Detect newly solved individual words for immediate reward feedback
    let newlySolvedWord = null;
    st.puzzle.words.forEach((wd, wi) => {
      if (isWordSolved(st, wi) && !st.solvedWordsSet.includes(wi)) {
        st.solvedWordsSet.push(wi);
        st.score += 20;
        newlySolvedWord = wd.word;
        // Lock solved word cells so accidental backspace won't erase them
        getWordCells(wd).forEach(c => { st.lockedCells[c.key] = true; });
      }
    });

    const allKeys = Object.keys(st.cellMap);
    const allRight = allKeys.every(k => normCh(st.entries[k] || '') === normCh(st.cellMap[k].ans));
    if (allRight) {
      st.puzzleCleared = true;
      st.clearedThisRun += 1;
      const bonus = 80 + st.freeHintsLeft * 15;
      st.score += bonus;
      if (!st.completedIds.includes(st.puzzle.id)) st.completedIds.push(st.puzzle.id);
      saveCwProgress(st);
      st.feedbackType = 'ok';
      st.feedback = `🏆 تبریک! کل جدول «${st.puzzle.title}» را کامل حل کردی (+${toFaNum(bonus)} امتیاز پاداش)!`;
      PeleGameSDK.playSfx('win');
      return;
    }

    if (newlySolvedWord) {
      st.feedbackType = 'ok';
      st.feedback = `✨ عالی! کلمه‌ی «${newlySolvedWord}» کامل و قفل شد (+۲۰ امتیاز)!`;
      PeleGameSDK.playSfx('correct');
      if (isWordSolved(st, st.activeWordIdx)) {
        jumpToNextUnsolvedWord(st);
      }
    }
  }

  function finishCrossword(st) {
    const finalScore = Math.max(0, st.score || 0);
    if (finalScore === 0 && st.solvedWordsSet.length === 0) {
      PeleGameSDK.exitToHub();
      return;
    }
    const coins = Math.min(85, Math.max(6, Math.floor(finalScore / 4.2)));
    const xp = Math.min(125, Math.max(10, Math.floor(finalScore / 3.2)));
    const list = PUZZLES_BY_GRADE[st.gradeKey] || PUZZLES_BY_GRADE['ششم'];
    const rew = PeleGameSDK.award({
      gameId: GAME_ID,
      subjectId: 'farsi',
      coins,
      xp,
      score: finalScore,
      isWin: st.clearedThisRun > 0,
      progressUpdate: {
        completedIds: st.completedIds,
        lastPuzzleIdx: st.puzzleCleared ? ((st.puzzleIdx + 1) % list.length) : st.puzzleIdx
      }
    });
    PeleGameSDK.finish({
      score: finalScore,
      metricLabel: 'امتیاز جدول',
      coins: rew.finalCoins,
      xp: rew.finalXp,
      newRecord: rew.newRecord,
      capReached: rew.capReached,
      headline: st.clearedThisRun >= 2 ? 'قهرمان جدول‌های پله‌پله! 🧩🏆' : (st.clearedThisRun >= 1 ? 'آفرین! جدول را کامل حل کردی 🌟' : 'امتیازت ثبت شد! دفعه‌ی بعد جدول را تمام کن 💪'),
      subline: `${toFaNum(st.clearedThisRun)} جدول کامل‌شده (پایه ${st.gradeKey})`
    });
  }

  window.__peleCW = {
    setCat(catId) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st) return;
      st.catFilter = catId;
      const list = PUZZLES_BY_GRADE[st.gradeKey] || PUZZLES_BY_GRADE['ششم'];
      if (catId !== 'all' && st.puzzle.cat !== catId) {
        const firstMatch = list.findIndex(p => p.cat === catId);
        if (firstMatch !== -1) {
          ctx.stage.state = buildPuzzleState(st.gradeKey, firstMatch, {
            catFilter: catId,
            score: st.score,
            completedIds: st.completedIds,
            clearedThisRun: st.clearedThisRun
          });
        }
      }
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    switchPuzzle(newIdx) {
      const ctx = PeleGameSDK.getContext();
      const st = ctx.state;
      if (!st) return;
      ctx.stage.state = buildPuzzleState(st.gradeKey, newIdx, {
        catFilter: st.catFilter,
        score: st.score,
        completedIds: st.completedIds,
        clearedThisRun: st.clearedThisRun
      });
      saveCwProgress(ctx.stage.state);
      PeleGameSDK.playSfx('whoosh');
      PeleGameSDK.rerender();
    },

    selectCell(r, c) {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.puzzleCleared) return;
      const key = `${r}_${c}`;
      const meta = st.cellMap[key];
      if (!meta) return;
      const sameCell = st.cursor && st.cursor.r === r && st.cursor.c === c;
      if (meta.words.length > 1 && sameCell) {
        const other = meta.words.find(w => w !== st.activeWordIdx);
        if (other !== undefined) st.activeWordIdx = other;
      } else if (!meta.words.includes(st.activeWordIdx)) {
        st.activeWordIdx = meta.words[0];
      }
      st.cursor = { r, c };
      st.wrongCells = {};
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    selectWord(wIdx) {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.puzzleCleared) return;
      const wd = st.puzzle.words[wIdx];
      if (!wd) return;
      st.activeWordIdx = wIdx;
      const cells = getWordCells(wd);
      const target = cells.find(c => !st.entries[c.key] && !st.lockedCells[c.key])
        || cells.find(c => !st.lockedCells[c.key])
        || cells[0];
      st.cursor = { r: target.r, c: target.c };
      st.wrongCells = {};
      PeleGameSDK.playSfx('click');
      PeleGameSDK.rerender();
    },

    stepClue(delta) {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.puzzleCleared) return;
      const total = st.puzzle.words.length;
      const next = ((st.activeWordIdx + delta) % total + total) % total;
      this.selectWord(next);
    },

    toggleDirection() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.puzzleCleared || !st.cursor) return;
      const meta = st.cellMap[`${st.cursor.r}_${st.cursor.c}`];
      if (meta && meta.words.length > 1) {
        const other = meta.words.find(w => w !== st.activeWordIdx);
        if (other !== undefined) {
          st.activeWordIdx = other;
          PeleGameSDK.playSfx('click');
          PeleGameSDK.rerender();
          return;
        }
      }
      this.stepClue(1);
    },

    typeLetter(ch) {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.puzzleCleared || !st.cursor) return;
      const wd = st.puzzle.words[st.activeWordIdx];
      if (!wd) return;
      const key = `${st.cursor.r}_${st.cursor.c}`;
      if (!st.cellMap[key]) return;
      st.wrongCells = {};
      if (!st.lockedCells[key]) {
        const ansCh = st.cellMap[key].ans;
        st.entries[key] = (normCh(ch) === normCh(ansCh)) ? ansCh : ch;
      }
      PeleGameSDK.playSfx('click');

      // Smart cursor advance: skip locked/filled cells if possible
      const cells = getWordCells(wd);
      const curPos = cells.findIndex(c => c.key === key);
      let moved = false;
      for (let i = curPos + 1; i < cells.length; i++) {
        if (!st.lockedCells[cells[i].key] && !st.entries[cells[i].key]) {
          st.cursor = { r: cells[i].r, c: cells[i].c };
          moved = true;
          break;
        }
      }
      if (!moved) {
        for (let i = curPos + 1; i < cells.length; i++) {
          if (!st.lockedCells[cells[i].key]) {
            st.cursor = { r: cells[i].r, c: cells[i].c };
            moved = true;
            break;
          }
        }
      }
      checkProgressAndCompletion(st);
      PeleGameSDK.rerender();
    },

    backspace() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.puzzleCleared || !st.cursor) return;
      const wd = st.puzzle.words[st.activeWordIdx];
      if (!wd) return;
      const key = `${st.cursor.r}_${st.cursor.c}`;
      st.wrongCells = {};
      PeleGameSDK.playSfx('click');
      if (st.entries[key] && !st.lockedCells[key]) {
        delete st.entries[key];
      } else {
        const cells = getWordCells(wd);
        const curPos = cells.findIndex(c => c.key === key);
        for (let i = curPos - 1; i >= 0; i--) {
          st.cursor = { r: cells[i].r, c: cells[i].c };
          if (!st.lockedCells[cells[i].key]) {
            delete st.entries[cells[i].key];
            break;
          }
        }
      }
      PeleGameSDK.rerender();
    },

    useHint() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.puzzleCleared) return;
      const wd = st.puzzle.words[st.activeWordIdx];
      const cells = wd ? getWordCells(wd) : [];
      let target = cells.find(c => st.cursor && c.r === st.cursor.r && c.c === st.cursor.c && normCh(st.entries[c.key] || '') !== normCh(c.ans));
      if (!target) target = cells.find(c => normCh(st.entries[c.key] || '') !== normCh(c.ans));
      if (!target) {
        const anyK = Object.keys(st.cellMap).find(k => normCh(st.entries[k] || '') !== normCh(st.cellMap[k].ans));
        if (!anyK) return;
        target = { r: st.cellMap[anyK].r, c: st.cellMap[anyK].c, key: anyK, ans: st.cellMap[anyK].ans };
      }

      if (st.freeHintsLeft > 0) {
        st.freeHintsLeft -= 1;
      } else if (st.score >= 15) {
        st.score -= 15;
      } else {
        PeleGameSDK.playSfx('error');
        showToast('💡 راهنمای رایگان تمام شده (برای راهنمای بیشتر ۱۵ امتیاز لازم است).');
        return;
      }
      st.entries[target.key] = target.ans;
      st.lockedCells[target.key] = true;
      st.cursor = { r: target.r, c: target.c };
      st.wrongCells = {};
      st.feedbackType = 'info';
      st.feedback = `💡 حرف «${target.ans}» در خانه قرار گرفت و قفل شد!`;
      PeleGameSDK.playSfx('correct');
      checkProgressAndCompletion(st);
      PeleGameSDK.rerender();
    },

    checkErrors() {
      const st = PeleGameSDK.getContext().state;
      if (!st || st.puzzleCleared) return;
      const wrongs = {};
      let wrongCount = 0;
      let filledCount = 0;
      Object.keys(st.cellMap).forEach(k => {
        const val = st.entries[k] || '';
        if (val) {
          filledCount++;
          if (normCh(val) !== normCh(st.cellMap[k].ans)) {
            wrongs[k] = true;
            wrongCount++;
          }
        }
      });
      st.wrongCells = wrongs;
      if (filledCount === 0) {
        st.feedbackType = 'info';
        st.feedback = 'اول چند حرف داخل جدول بنویس تا بررسی کنم!';
        PeleGameSDK.playSfx('click');
      } else if (wrongCount === 0) {
        st.feedbackType = 'ok';
        st.feedback = '✅ عالیه! تمام حروفی که تا الان نوشتی کاملاً درست هستند!';
        PeleGameSDK.playSfx('correct');
      } else {
        st.feedbackType = 'bad';
        st.feedback = `⚠️ ${toFaNum(wrongCount)} خانه‌ی قرمز اشتباه است — اصلاحش کن!`;
        PeleGameSDK.playSfx('wrong');
      }
      PeleGameSDK.rerender();
    },

    finishNow() {
      const st = PeleGameSDK.getContext().state;
      if (!st) return;
      finishCrossword(st);
    }
  };

  PeleGameSDK.register(GAME_ID, {
    init(ctx) {
      ensureStyle();
      const saved = (ctx.student && ctx.student.gameProgress && ctx.student.gameProgress[GAME_ID]) || {};
      const list = PUZZLES_BY_GRADE[ctx.gradeKey] || PUZZLES_BY_GRADE['ششم'];
      const startIdx = typeof saved.lastPuzzleIdx === 'number' ? saved.lastPuzzleIdx % list.length : 0;
      ctx.stage.state = buildPuzzleState(ctx.gradeKey, startIdx, {
        catFilter: 'all',
        score: 0,
        completedIds: Array.isArray(saved.completedIds) ? saved.completedIds : [],
        clearedThisRun: 0
      });
    },

    render(ctx) {
      ensureStyle();
      const st = ctx.state;
      const allList = PUZZLES_BY_GRADE[st.gradeKey] || PUZZLES_BY_GRADE['ششم'];
      const visibleList = allList.map((p, idx) => ({ p, idx })).filter(x => st.catFilter === 'all' || x.p.cat === st.catFilter);
      const pz = st.puzzle;
      const activeWd = pz.words[st.activeWordIdx] || pz.words[0];
      const activeCellsSet = new Set(getWordCells(activeWd).map(c => c.key));
      const solvedFlags = pz.words.map((_, wi) => isWordSolved(st, wi));
      const solvedCnt = solvedFlags.filter(Boolean).length;
      const progPct = Math.round((solvedCnt / Math.max(1, pz.words.length)) * 100);
      const solvedCellSet = new Set();
      pz.words.forEach((wd, wi) => {
        if (solvedFlags[wi]) getWordCells(wd).forEach(c => solvedCellSet.add(c.key));
      });
      const nextIdx = (st.puzzleIdx + 1) % allList.length;

      const cellsHtml = [];
      for (let r = 0; r < pz.rows; r++) {
        for (let c = 0; c < pz.cols; c++) {
          const key = `${r}_${c}`;
          const meta = st.cellMap[key];
          if (!meta) {
            cellsHtml.push(`<div class="cw2-cell blocked"></div>`);
          } else {
            const isCur = st.cursor && st.cursor.r === r && st.cursor.c === c;
            const isInWd = activeCellsSet.has(key);
            const isSolvedC = solvedCellSet.has(key) || !!st.lockedCells[key];
            const isWrongC = !!st.wrongCells[key];
            const num = st.startNums[key];
            const val = st.entries[key] || '';
            cellsHtml.push(`
              <div class="cw2-cell ${isInWd ? 'in-word' : ''} ${isSolvedC ? 'solved-cell' : ''} ${isCur ? 'active-cell' : ''} ${isWrongC ? 'wrong-cell' : ''}" onclick="window.__peleCW.selectCell(${r}, ${c})">
                ${num ? `<span class="cw2-cell-num">${toFaNum(num)}</span>` : ''}
                <span>${escapeHtml(val)}</span>
              </div>
            `);
          }
        }
      }

      const acrossWords = pz.words.map((w, i) => ({ ...w, idx: i })).filter(w => w.dir === 'across');
      const downWords = pz.words.map((w, i) => ({ ...w, idx: i })).filter(w => w.dir === 'down');

      return `
        <div class="gh-stage-card cw2-wrap">
          <div class="cw2-hud">
            <div class="cw2-hud-grp">
              <span class="cw2-pill orange">🧩 امتیاز: ${toFaNum(st.score)}</span>
              <span class="cw2-pill">📖 پایه ${escapeHtml(st.gradeKey)} (${toFaNum(solvedCnt)}/${toFaNum(pz.words.length)} کلمه)</span>
            </div>
            <button type="button" class="mini-btn" style="background:var(--danger-soft); color:var(--danger);" onclick="window.__peleCW.finishNow()">ثبت و پایان</button>
          </div>

          <div class="gh-time-bar" style="margin-bottom:0;"><div class="gh-time-fill" style="width:${progPct}%"></div></div>

          <div class="cw2-cat-bar">
            ${CATEGORIES.map(c => `<button type="button" class="cw2-cat-btn ${st.catFilter === c.id ? 'active' : ''}" onclick="window.__peleCW.setCat('${c.id}')">${c.label}</button>`).join('')}
          </div>

          <div class="cw2-stage-strip">
            ${visibleList.map(({ p, idx }) => {
              const isDone = st.completedIds.includes(p.id);
              const isAct = idx === st.puzzleIdx;
              return `<button type="button" class="cw2-stage-chip ${isAct ? 'active' : (isDone ? 'done' : '')}" onclick="window.__peleCW.switchPuzzle(${idx})">${isDone ? '✓ ' : ''}جدول ${toFaNum(idx + 1)}: ${escapeHtml(p.title)}</button>`;
            }).join('')}
          </div>

          <div class="cw2-puzzle-head">
            <strong>${escapeHtml(pz.title)}</strong>
            <span>${escapeHtml(pz.subtitle)}</span>
          </div>

          <div class="cw2-clue-bar">
            <button type="button" class="cw2-clue-nav" onclick="window.__peleCW.stepClue(-1)" title="سرنخ قبلی">›</button>
            <div class="cw2-clue-center">
              <div class="cw2-clue-top">
                <span class="cw2-dir-pill">${activeWd.dir === 'across' ? '↔️ افقی' : '↕️ عمودی'} ${toFaNum(activeWd.num)}</span>
                <span class="cw2-tag-pill">${escapeHtml(activeWd.tag)} • ${toFaNum(activeWd.word.length)} حرفی</span>
              </div>
              <div class="cw2-clue-text">${escapeHtml(activeWd.clue)}</div>
            </div>
            <button type="button" class="cw2-clue-nav" onclick="window.__peleCW.stepClue(1)" title="سرنخ بعدی">‹</button>
          </div>

          ${st.feedback ? `<div class="cw2-fb ${st.feedbackType}">${escapeHtml(st.feedback)}</div>` : ''}

          <div class="cw2-grid-wrap">
            <div class="cw2-grid" style="grid-template-columns:repeat(${pz.cols}, auto);">
              ${cellsHtml.join('')}
            </div>
          </div>

          ${st.puzzleCleared ? `
            <div class="cw2-cleared">
              <div style="font-size:40px; margin-bottom:4px;">🏆🧩✨</div>
              <h3 style="font-size:1.06rem; font-weight:900; color:var(--primary); margin-bottom:10px;">آفرین! این جدول کاملاً حل شد!</h3>
              <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn-primary" style="width:auto; background:#ea580c; border-bottom-color:#c2410c;" onclick="window.__peleCW.switchPuzzle(${nextIdx})">➡️ جدول بعدی (رایگان در همین دور!)</button>
                <button type="button" class="btn-primary" style="width:auto;" onclick="window.__peleCW.finishNow()">🏁 پایان و دریافت جایزه</button>
              </div>
            </div>
          ` : `
            <div class="cw2-kbd">
              ${PERSIAN_KBD.map(row => `
                <div class="cw2-kbd-row">
                  ${row.map(ch => `<button type="button" class="cw2-key" onclick="window.__peleCW.typeLetter('${ch}')">${ch}</button>`).join('')}
                </div>
              `).join('')}
              <div class="cw2-kbd-row" style="margin-top:3px;">
                <button type="button" class="cw2-key act-hint" onclick="window.__peleCW.useHint()">💡 راهنما (${st.freeHintsLeft > 0 ? toFaNum(st.freeHintsLeft) : '۱۵'})</button>
                <button type="button" class="cw2-key act-check" onclick="window.__peleCW.checkErrors()">🔍 بررسی جدول</button>
                <button type="button" class="cw2-key act-dir" onclick="window.__peleCW.toggleDirection()">🔄 جهت</button>
                <button type="button" class="cw2-key act-del" onclick="window.__peleCW.backspace()">⌫ پاک</button>
              </div>
            </div>
          `}

          <div class="cw2-clues-grid">
            <div class="cw2-clues-col">
              <h4>↔️ سرنخ‌های افقی (راست به چپ)</h4>
              ${acrossWords.map(w => `
                <button type="button" class="cw2-clue-item ${st.activeWordIdx === w.idx ? 'active' : ''} ${solvedFlags[w.idx] ? 'solved' : ''}" onclick="window.__peleCW.selectWord(${w.idx})">
                  <strong>${toFaNum(w.num)}.</strong>
                  <span>${escapeHtml(w.clue)} <small style="opacity:0.75;">(${escapeHtml(w.tag)})</small></span>
                </button>
              `).join('')}
            </div>
            <div class="cw2-clues-col">
              <h4>↕️ سرنخ‌های عمودی (بالا به پایین)</h4>
              ${downWords.map(w => `
                <button type="button" class="cw2-clue-item ${st.activeWordIdx === w.idx ? 'active' : ''} ${solvedFlags[w.idx] ? 'solved' : ''}" onclick="window.__peleCW.selectWord(${w.idx})">
                  <strong>${toFaNum(w.num)}.</strong>
                  <span>${escapeHtml(w.clue)} <small style="opacity:0.75;">(${escapeHtml(w.tag)})</small></span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    },

    mount() {
      if (_kbdHandler) document.removeEventListener('keydown', _kbdHandler);
      _kbdHandler = (ev) => {
        const ctx = PeleGameSDK.getContext();
        if (!ctx.stage || ctx.stage.mode !== 'game_play' || ctx.stage.gameId !== GAME_ID) return;
        const st = ctx.state;
        if (!st || st.puzzleCleared) return;
        if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;
        if (ev.key === 'Backspace') {
          ev.preventDefault();
          window.__peleCW.backspace();
        } else if (ev.key === 'Tab') {
          ev.preventDefault();
          window.__peleCW.stepClue(ev.shiftKey ? -1 : 1);
        } else if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(ev.key)) {
          if (!st.cursor) return;
          const dr = ev.key === 'ArrowDown' ? 1 : (ev.key === 'ArrowUp' ? -1 : 0);
          const dc = ev.key === 'ArrowLeft' ? 1 : (ev.key === 'ArrowRight' ? -1 : 0);
          const nr = st.cursor.r + dr;
          const nc = st.cursor.c + dc;
          if (st.cellMap[`${nr}_${nc}`]) {
            ev.preventDefault();
            window.__peleCW.selectCell(nr, nc);
          }
        } else if (/^[\u0621-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]$/.test(ev.key)) {
          ev.preventDefault();
          window.__peleCW.typeLetter(ev.key);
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
