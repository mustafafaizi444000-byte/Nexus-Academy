
const I18N = {
  en: {
    nav_dashboard:"Dashboard", nav_classes:"My Classes", nav_exams:"Exams", nav_rankings:"Rankings",
    dash_sub:"Track your progress and keep the streak alive.",
    stat_xp:"Total XP", stat_xp_sub:"Experience Points",
    stat_streak:"Day Streak", stat_streak_sub:"Consecutive Days",
    stat_level:"Level", stat_level_sub:"Current Level",
    progress_title:"Course Progress", progress_span:"This week",
    course_math:"Mathematics", course_eng:"Advanced English",
    activity_title:"Weekly Activity", activity_sub:"Each square = one day. Green = completed a lesson.",
    classes_title:"My Classes", classes_sub:"Choose a subject to explore lessons and exercises.",
    math_desc:"Comprehensive Kankor prep covering algebra, geometry, trigonometry, and statistics.",
    eng_desc:"Grammar mastery, academic writing, vocabulary expansion, and reading comprehension.",
    js_desc:"Modern JavaScript from fundamentals to advanced concepts like async/await and APIs.",
    badge_kankor:"Kankor Prep", badge_advanced:"Advanced", badge_coding:"Coding",
    back:"Back",
    exams_title:"Kankor Exams", exams_sub:"Simulate real Kankor evaluations and get instant results.",
    rank_title:"Global Rankings", rank_sub:"Top learners on Nexus Academy worldwide.",
    progress_title:"Course Progress", reg_subtitle:"Enter your name to begin your learning journey",
    submit_exam:"Submit Exam", retake:"Retake Exam",
    your_rank:"Your Position",
  },
  fa: {
    nav_dashboard:"داشبورد", nav_classes:"دروس من", nav_exams:"امتحانات", nav_rankings:"رتبه‌بندی",
    dash_sub:"پیشرفت خود را دنبال کنید و سری روزانه را حفظ نمایید.",
    stat_xp:"مجموع XP", stat_xp_sub:"امتیاز تجربه",
    stat_streak:"روزهای متوالی", stat_streak_sub:"روز پیاپی",
    stat_level:"سطح", stat_level_sub:"سطح فعلی",
    progress_title:"پیشرفت دروس", progress_span:"این هفته",
    course_math:"ریاضیات", course_eng:"انگلیسی پیشرفته",
    activity_title:"فعالیت هفتگی", activity_sub:"هر مربع = یک روز. سبز = درس کامل شده.",
    classes_title:"دروس من", classes_sub:"یک موضوع را برای کاوش درس‌ها انتخاب کنید.",
    math_desc:"آمادگی کامل برای کانکور شامل جبر، هندسه، مثلثات و آمار.",
    eng_desc:"تسلط بر گرامر، نگارش علمی، گسترش واژگان و درک مطلب.",
    js_desc:"جاوااسکریپت مدرن از مبانی تا مفاهیم پیشرفته مانند async/await و API.",
    badge_kankor:"آمادگی کانکور", badge_advanced:"پیشرفته", badge_coding:"کدنویسی",
    back:"بازگشت",
    exams_title:"امتحانات کانکور", exams_sub:"شبیه‌سازی امتحانات واقعی کانکور و دریافت نتایج فوری.",
    rank_title:"رتبه‌بندی جهانی", rank_sub:"برترین یادگیرندگان آکادمی نکسوس در جهان.",
    reg_subtitle:"نام خود را وارد کنید تا سفر یادگیری خود را آغاز کنید",
    submit_exam:"ارسال امتحان", retake:"امتحان مجدد",
    your_rank:"موقعیت شما",
  },
  tr: {
    nav_dashboard:"Panel", nav_classes:"Derslerim", nav_exams:"Sınavlar", nav_rankings:"Sıralamalar",
    dash_sub:"İlerlemenizi takip edin ve günlük serinizi canlı tutun.",
    stat_xp:"Toplam XP", stat_xp_sub:"Deneyim Puanı",
    stat_streak:"Gün Serisi", stat_streak_sub:"Arka Arkaya Gün",
    stat_level:"Seviye", stat_level_sub:"Mevcut Seviye",
    progress_title:"Ders İlerlemesi", progress_span:"Bu hafta",
    course_math:"Matematik", course_eng:"İleri İngilizce",
    activity_title:"Haftalık Aktivite", activity_sub:"Her kare = bir gün. Yeşil = ders tamamlandı.",
    classes_title:"Derslerim", classes_sub:"Dersleri ve egzersizleri keşfetmek için bir konu seçin.",
    math_desc:"Cebir, geometri, trigonometri ve istatistiği kapsayan kapsamlı Kankor hazırlığı.",
    eng_desc:"Dilbilgisi ustalığı, akademik yazı, kelime genişletme ve okuduğunu anlama.",
    js_desc:"Temelden async/await ve API gibi gelişmiş kavramlara kadar modern JavaScript.",
    badge_kankor:"Kankor Hazırlık", badge_advanced:"İleri Seviye", badge_coding:"Kodlama",
    back:"Geri",
    exams_title:"Kankor Sınavları", exams_sub:"Gerçek Kankor simülasyonu yapın ve anında sonuç alın.",
    rank_title:"Küresel Sıralamalar", rank_sub:"Nexus Academy'deki en iyi öğrenciler.",
    reg_subtitle:"Öğrenme yolculuğunuza başlamak için adınızı girin",
    submit_exam:"Sınavı Gönder", retake:"Tekrar Al",
    your_rank:"Sıralamanız",
  }
};

/* ── STATE ─────────────────────────────────────────────────── */
let state = {
  username: '', xp: 0, streak: 1, level: 1,
  lang: 'en', theme: 'dark',
  progress: { math: 0, english: 0, js: 0 },
  completedModules: {},
  lastLogin: new Date().toDateString()
};

function loadState() {
  const saved = localStorage.getItem('nexus_state');
  if (saved) {
    const s = JSON.parse(saved);
    state = { ...state, ...s };
    const today = new Date().toDateString();
    if (state.lastLogin !== today) {
      state.streak += 1;
      state.lastLogin = today;
    }
  }
}
function saveState() { localStorage.setItem('nexus_state', JSON.stringify(state)); }

/* ── REGISTRATION ──────────────────────────────────────────── */
function register() {
  const name = document.getElementById('reg-input').value.trim();
  if (!name) { document.getElementById('reg-input').style.borderColor='var(--accent2)'; return; }
  state.username = name;
  state.lastLogin = new Date().toDateString();
  saveState();
  document.getElementById('reg-overlay').style.display = 'none';
  updateUI();
  showToast('🎉 Welcome, ' + name + '! Ready to learn?');
}

/* ── NAVIGATION ────────────────────────────────────────────── */
function navigate(btn) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const sec = btn.dataset.section;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('section-' + sec).classList.add('active');
  if (sec === 'classes') closeLesson();
}

/* ── THEME ─────────────────────────────────────────────────── */
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  saveState();
}

/* ── LANGUAGE ──────────────────────────────────────────────── */
function setLang(lang) {
  state.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  applyTranslations();
  renderLessonModules();
  // Re-render non-submitted exams in new language
  Object.keys(EXAMS).forEach(year => { if (!examSubmitted[year]) { const p = document.getElementById('exam-'+year); if (p) p.innerHTML = ''; } });
  renderExams();
  saveState();
}

function t(key) { return I18N[state.lang]?.[key] || I18N.en[key] || key; }

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.getElementById('reg-subtitle').textContent = t('reg_subtitle');
  document.getElementById('reg-input').placeholder = state.lang === 'fa' ? 'نام کامل شما' : state.lang === 'tr' ? 'Adınız' : 'Your full name';
  updateGreeting();
  updateProgressLabels();
}

function updateGreeting() {
  const greets = { en: 'Welcome back', fa: 'خوش آمدید', tr: 'Tekrar hoş geldiniz' };
  const g = greets[state.lang] || 'Welcome back';
  document.getElementById('dash-greeting').textContent = state.username ? `${g}, ${state.username}!` : `${g}!`;
}

/* ── UI UPDATE ─────────────────────────────────────────────── */
function updateUI() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document.documentElement.setAttribute('data-lang', state.lang);
  document.querySelector('.lang-select').value = state.lang;

  document.getElementById('header-xp').textContent = state.xp;
  document.getElementById('header-streak').textContent = state.streak;
  document.getElementById('dash-xp').textContent = state.xp;
  document.getElementById('dash-streak').textContent = state.streak;
  document.getElementById('dash-level').textContent = state.level;

  updateProgressBars();
  updateProgressLabels();
  renderActivityGrid();
  renderRankings();
  renderExams();
  applyTranslations();
}

function addXP(amt) {
  state.xp += amt;
  state.level = Math.floor(state.xp / 200) + 1;
  saveState();
  updateUI();
  showToast(`⚡ +${amt} XP earned!`);
}

/* ── PROGRESS ──────────────────────────────────────────────── */
function updateProgressBars() {
  const keys = ['math','eng','js'];
  const pKeys = ['math','english','js'];
  keys.forEach((k, i) => {
    const pct = Math.round((state.progress[pKeys[i]] || 0) / 4 * 100);
    document.getElementById('pb-' + k).style.width = pct + '%';
    document.getElementById('pt-' + k).textContent = pct + '%';
  });
}
function updateProgressLabels() {
  document.getElementById('math-progress-label').textContent = `${state.progress.math || 0} / 4 ${state.lang==='fa'?'ماژول':state.lang==='tr'?'modül':'modules'}`;
  document.getElementById('eng-progress-label').textContent  = `${state.progress.english || 0} / 4 ${state.lang==='fa'?'ماژول':state.lang==='tr'?'modül':'modules'}`;
  document.getElementById('js-progress-label').textContent   = `${state.progress.js || 0} / 4 ${state.lang==='fa'?'ماژول':state.lang==='tr'?'modül':'modules'}`;
}

/* ── ACTIVITY GRID ─────────────────────────────────────────── */
function renderActivityGrid() {
  const grid = document.getElementById('activity-grid');
  grid.innerHTML = '';
  const days = state.streak || 1;
  for (let i = 0; i < 28; i++) {
    const d = document.createElement('div');
    d.className = 'activity-dot' + (i >= 28-days && i<27 ? ' mid' : (i===27 ? ' done' : ''));
    grid.appendChild(d);
  }
}

/* ── LESSON SYSTEM ─────────────────────────────────────────── */
const LESSONS = {
  math: {
    titleKey: 'course_math',
    tags: [{ text: 'Kankor Prep', color: '#6c63ff' }, { text: '4 Modules', color: '#43e97b' }],
    modules: [
      /* ════════════════════════════════════════════
         MODULE 1 — FUNCTIONS (توابع)
         ════════════════════════════════════════════ */
      {
        nameEn: 'Functions (توابع)', nameFA: 'توابع — تعریف و انواع', nameTR: 'Fonksiyonlar (توابع)',
        descEn: 'Definition, domain, range, types of functions', descFA: 'تعریف تابع، دامنه، برد، انواع توابع', descTR: 'Tanım, etki alanı, değer kümesi, fonksiyon türleri',
        xp: 70,
        content: `
<h4>📌 تابع چیست؟ — What is a Function?</h4>
<p>یک <strong>تابع (تابع)</strong> رابطه‌ای است که هر عنصر از مجموعه‌ی اول (<em>دامنه</em>) را دقیقاً به یک عنصر از مجموعه‌ی دوم (<em>برد</em>) نسبت می‌دهد.</p>
<p>A <strong>function f</strong> maps every input x in the <em>domain</em> to exactly one output y in the <em>range</em>.</p>
<pre><code>نمایش / Notation:   y = f(x)
مثال / Example:     f(x) = 2x + 3
                    f(4) = 2(4) + 3 = 11</code></pre>

<h4>📐 دامنه و برد — Domain & Range</h4>
<p><strong>دامنه (Domain):</strong> مجموعه همه مقادیر مجاز x — all valid input values of x.</p>
<p><strong>برد (Range):</strong> مجموعه همه مقادیر خروجی y — all resulting output values.</p>
<pre><code>f(x) = √(x − 3)
دامنه: x ≥ 3   → [3, +∞)
برد:   y ≥ 0   → [0, +∞)

g(x) = 1 / (x − 2)
دامنه: x ≠ 2   → (−∞,2) ∪ (2,+∞)
برد:   y ≠ 0   → (−∞,0) ∪ (0,+∞)</code></pre>

<h4>📊 انواع توابع — Types of Functions</h4>
<pre><code>نوع / Type          | فرمول / Formula       | مثال
─────────────────────┼───────────────────────┼──────────────
خطی  Linear         | f(x) = mx + b         | f(x) = 3x − 1
درجه دوم Quadratic  | f(x) = ax² + bx + c   | f(x) = x² − 4
نمایی Exponential   | f(x) = aˣ             | f(x) = 2ˣ
لگاریتمی Logarithm  | f(x) = logₐ(x)        | f(x) = log₂(x)
مطلق Absolute       | f(x) = |x|            | f(−3) = 3</code></pre>

<h4>🔁 ترکیب توابع — Composition of Functions</h4>
<p>ترکیب دو تابع f و g به صورت <code>(f∘g)(x) = f(g(x))</code> تعریف می‌شود.</p>
<pre><code>مثال / Example:
f(x) = x² ,  g(x) = x + 1
(f∘g)(x) = f(g(x)) = f(x+1) = (x+1)² = x² + 2x + 1
(g∘f)(x) = g(f(x)) = g(x²) = x² + 1    ← توجه: f∘g ≠ g∘f</code></pre>

<h4>🔄 تابع معکوس — Inverse Function</h4>
<p>اگر <code>y = f(x)</code> باشد، معکوس آن <code>x = f⁻¹(y)</code> است. برای پیدا کردن معکوس: x و y را جابجا کنید سپس برای y حل کنید.</p>
<pre><code>f(x) = 3x − 6
مرحله ۱: y = 3x − 6
مرحله ۲: x = 3y − 6   (جابجایی / swap x and y)
مرحله ۳: 3y = x + 6
مرحله ۴: y = (x + 6)/3
پس f⁻¹(x) = (x + 6) / 3   ✓</code></pre>

<h4>💡 مسائل نمونه کانکور — Kankor Practice</h4>
<pre><code>۱) اگر f(x) = x² − 2x + 1 باشد، f(3) = ?
   f(3) = 9 − 6 + 1 = 4  ✓

۲) دامنه f(x) = 1/√(x−5) کدام است؟
   x − 5 > 0  →  x > 5  →  دامنه: (5, +∞)  ✓

۳) اگر f(x)=2x+1 و g(x)=x−3، (f∘g)(2) = ?
   g(2) = −1  →  f(−1) = −2+1 = −1  ✓</code></pre>`
      },

      /* ════════════════════════════════════════════
         MODULE 2 — TRIGONOMETRY (مثلثات)
         ════════════════════════════════════════════ */
      {
        nameEn: 'Trigonometry (مثلثات)', nameFA: 'مثلثات — نسبت‌ها و هویت‌ها', nameTR: 'Trigonometri (مثلثات)',
        descEn: 'Ratios, unit circle, identities, equations', descFA: 'نسبت‌های مثلثاتی، دایره واحد، هویت‌ها', descTR: 'Oranlar, birim çember, özdeşlikler',
        xp: 80,
        content: `
<h4>📌 نسبت‌های مثلثاتی — Trigonometric Ratios</h4>
<p>در یک مثلث قائم‌الزاویه با زاویه‌ی θ:</p>
<pre><code>sin(θ) = وتر مقابل / وتر   =  Opposite / Hypotenuse
cos(θ) = وتر مجاور / وتر   =  Adjacent / Hypotenuse
tan(θ) = وتر مقابل / وتر مجاور  =  Opposite / Adjacent

csc(θ) = 1/sin(θ)    sec(θ) = 1/cos(θ)    cot(θ) = 1/tan(θ)</code></pre>

<h4>📊 جدول زوایای استاندارد — Standard Angle Table</h4>
<pre><code>زاویه | sin        | cos        | tan
──────┼────────────┼────────────┼───────────
 0°   | 0          | 1          | 0
30°   | 1/2        | √3/2       | 1/√3 = √3/3
45°   | √2/2       | √2/2       | 1
60°   | √3/2       | 1/2        | √3
90°   | 1          | 0          | تعریف نشده (undefined)
120°  | √3/2       | −1/2       | −√3
150°  | 1/2        | −√3/2      | −1/√3
180°  | 0          | −1         | 0</code></pre>

<h4>🔵 دایره واحد — Unit Circle</h4>
<p>روی دایره واحد (شعاع = ۱)، هر نقطه‌ی <code>(cos θ, sin θ)</code> است:</p>
<pre><code>• ربع اول   (0°–90°):    sin > 0,  cos > 0,  tan > 0
• ربع دوم  (90°–180°):  sin > 0,  cos < 0,  tan < 0
• ربع سوم  (180°–270°): sin < 0,  cos < 0,  tan > 0
• ربع چهارم(270°–360°): sin < 0,  cos > 0,  tan < 0

قاعده‌ی حافظه: All Students Take Calculus (ASTC)</code></pre>

<h4>🔗 هویت‌های مثلثاتی — Trigonometric Identities</h4>
<pre><code>هویت فیثاغورثی:
  sin²(θ) + cos²(θ) = 1         ← مهم‌ترین!
  1 + tan²(θ) = sec²(θ)
  1 + cot²(θ) = csc²(θ)

هویت‌های جمع زوایا:
  sin(A ± B) = sin A·cos B ± cos A·sin B
  cos(A ± B) = cos A·cos B ∓ sin A·sin B
  tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A·tan B)

هویت‌های زاویه مضاعف:
  sin(2θ) = 2·sin θ·cos θ
  cos(2θ) = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ</code></pre>

<h4>📐 قانون سینوس‌ها و کسینوس‌ها — Sine & Cosine Rules</h4>
<pre><code>قانون سینوس‌ها (Law of Sines):
  a/sin A = b/sin B = c/sin C

قانون کسینوس‌ها (Law of Cosines):
  a² = b² + c² − 2bc·cos A
  b² = a² + c² − 2ac·cos B
  c² = a² + b² − 2ab·cos C</code></pre>

<h4>💡 مسائل نمونه کانکور — Kankor Practice</h4>
<pre><code>۱) اگر sin(θ) = 3/5 و θ در ربع اول باشد، cos(θ) = ?
   cos²θ = 1 − sin²θ = 1 − 9/25 = 16/25
   cos(θ) = 4/5  ✓

۲) مقدار sin(75°) = ?
   sin(45° + 30°) = sin45·cos30 + cos45·sin30
   = (√2/2)(√3/2) + (√2/2)(1/2)
   = √6/4 + √2/4 = (√6 + √2)/4  ✓

۳) اگر tan(θ) = 1، و θ در ربع اول، sin(2θ) = ?
   tan=1 → θ=45° → sin(90°) = 1  ✓</code></pre>`
      },

      /* ════════════════════════════════════════════
         MODULE 3 — LIMITS (لیمیت)
         ════════════════════════════════════════════ */
      {
        nameEn: 'Limits (لیمیت)', nameFA: 'لیمیت — مفهوم و محاسبه', nameTR: 'Limitler (لیمیت)',
        descEn: 'Concept, rules, indeterminate forms, continuity', descFA: 'مفهوم لیمیت، قوانین، اشکال نامعین، پیوستگی', descTR: 'Limit kavramı, kurallar, belirsizlik, süreklilik',
        xp: 85,
        content: `
<h4>📌 مفهوم لیمیت — What is a Limit?</h4>
<p>لیمیت یک تابع وقتی x به مقدار a نزدیک می‌شود، مقداری است که f(x) به آن نزدیک می‌شود — حتی اگر f(a) تعریف نشده باشد.</p>
<pre><code>نماد / Notation:   lim(x→a) f(x) = L

مثال:  lim(x→2) (x² − 4)/(x − 2)
       = lim(x→2) (x+2)(x−2)/(x−2)
       = lim(x→2) (x+2)  = 4  ✓</code></pre>

<h4>📏 قوانین لیمیت — Limit Rules</h4>
<pre><code>اگر lim f(x) = L و lim g(x) = M باشد:

• lim [f + g] = L + M       (جمع)
• lim [f · g] = L · M       (ضرب)
• lim [f / g] = L / M       (M ≠ 0) (تقسیم)
• lim [c · f] = c · L       (ثابت)
• lim [f(x)]ⁿ = Lⁿ          (توان)</code></pre>

<h4>⚠️ اشکال نامعین — Indeterminate Forms</h4>
<pre><code>شکل ۰/۰  →  تجزیه و ساده‌سازی کنید
مثال: lim(x→3) (x²−9)/(x−3) = lim(x→3)(x+3) = 6

شکل ∞/∞  →  بزرگترین توان را تقسیم کنید
مثال: lim(x→∞) (3x²+1)/(x²−2)
= lim(x→∞) (3 + 1/x²)/(1 − 2/x²) = 3/1 = 3

لیمیت مشهور:  lim(x→0) sin(x)/x = 1  ← حفظ کنید!</code></pre>

<h4>🔗 پیوستگی — Continuity</h4>
<p>تابع f در نقطه‌ی x=a پیوسته است اگر:</p>
<pre><code>۱. f(a) تعریف شده باشد
۲. lim(x→a) f(x) وجود داشته باشد
۳. lim(x→a) f(x) = f(a)

اگر هر یک از این شرط‌ها برقرار نباشد، تابع در آن نقطه ناپیوسته است.</code></pre>

<h4>💡 مسائل نمونه کانکور</h4>
<pre><code>۱) lim(x→1) (x³−1)/(x−1) = ?
   = lim(x→1)(x²+x+1) = 1+1+1 = 3  ✓

۲) lim(x→0) (sin 3x)/x = ?
   = 3 · lim(x→0) sin(3x)/(3x) = 3 · 1 = 3  ✓

۳) lim(x→∞) (5x³−2x)/(2x³+1) = ?
   = 5/2  (ضرایب توان بالا)  ✓</code></pre>`
      },

      /* ════════════════════════════════════════════
         MODULE 4 — STATISTICS & PROBABILITY (آمار)
         ════════════════════════════════════════════ */
      {
        nameEn: 'Statistics & Probability (آمار)', nameFA: 'آمار و احتمال', nameTR: 'İstatistik ve Olasılık',
        descEn: 'Mean, median, variance, probability rules', descFA: 'میانگین، میانه، واریانس، قوانین احتمال', descTR: 'Ortalama, medyan, varyans, olasılık kuralları',
        xp: 65,
        content: `
<h4>📊 شاخص‌های مرکزی — Measures of Central Tendency</h4>
<pre><code>میانگین (Mean):   x̄ = (Σxᵢ) / n
میانه (Median):   مقدار وسط داده‌های مرتب شده
نما (Mode):       پرتکرارترین مقدار

مثال: داده‌ها → 3, 7, 7, 9, 11, 14
میانگین = (3+7+7+9+11+14)/6 = 51/6 = 8.5
میانه   = (7+9)/2 = 8         (دو مقدار وسط)
نما     = 7                   (دو بار تکرار)</code></pre>

<h4>📐 پراکندگی — Measures of Spread</h4>
<pre><code>دامنه (Range):    max − min
واریانس (Variance): σ² = Σ(xᵢ − x̄)² / n
انحراف معیار (Std Dev): σ = √(σ²)

مثال: داده‌ها → 2, 4, 6  ,  x̄ = 4
σ² = [(2−4)² + (4−4)² + (6−4)²] / 3
   = [4 + 0 + 4] / 3 = 8/3 ≈ 2.67
σ  = √(8/3) ≈ 1.63</code></pre>

<h4>🎲 احتمال — Probability</h4>
<pre><code>P(A) = تعداد نتایج مطلوب / کل نتایج ممکن
       0 ≤ P(A) ≤ 1

P(A') = 1 − P(A)          (متمم / Complement)
P(A∪B) = P(A)+P(B)−P(A∩B) (اجتماع / Union)
P(A∩B) = P(A)·P(B)         (اگر مستقل / Independent)
P(A|B) = P(A∩B)/P(B)       (شرطی / Conditional)</code></pre>

<h4>💡 مسائل نمونه کانکور</h4>
<pre><code>۱) یک تاس انداخته می‌شود. احتمال عدد زوج؟
   P = 3/6 = 1/2  ✓

۲) از ۵ کارت شامل ۲ قرمز و ۳ آبی، یکی انتخاب می‌شود.
   P(قرمز) = 2/5  ✓

۳) اگر P(A) = 0.4 و P(B) = 0.3 و مستقل باشند:
   P(A∩B) = 0.4 × 0.3 = 0.12  ✓
   P(A∪B) = 0.4 + 0.3 − 0.12 = 0.58  ✓</code></pre>`
      }
    ]
  },
  english: {
    titleKey: 'course_eng',
    tags: [{ text: 'Advanced', color: '#43e97b' }, { text: '4 Modules', color: '#6c63ff' }],
    modules: [
      {
        nameEn: 'Grammar Mastery', nameFA: 'تسلط بر گرامر', nameTR: 'Dilbilgisi Ustalığı',
        descEn: 'Tenses, conditionals, passive voice', descFA: 'زمان‌ها، شرطی، مجهول', descTR: 'Zamanlar, şartlılar, edilgen çatı',
        xp: 50,
        content: `<h4>English Tense System</h4>
<p>English has 12 main tenses. The most critical for advanced learners:</p>
<h4>Perfect Tenses</h4>
<pre><code>Present Perfect:  has/have + past participle
                  "She has studied for 3 hours."
Past Perfect:     had + past participle
                  "By noon, he had finished the report."
Future Perfect:   will have + past participle
                  "They will have arrived by 8 pm."</code></pre>
<h4>Conditional Sentences</h4>
<pre><code>Zero:   If water reaches 100°C, it boils. (fact)
First:  If it rains, I will stay home. (possible)
Second: If I were rich, I would travel. (hypothetical)
Third:  If I had studied, I would have passed. (past regret)</code></pre>
<h4>Passive Voice</h4>
<p>Structure: <code>be + past participle</code></p>
<p>Active: "She wrote the letter." → Passive: "The letter <strong>was written</strong> by her."</p>`
      },
      {
        nameEn: 'Academic Vocabulary', nameFA: 'واژگان علمی', nameTR: 'Akademik Kelime Bilgisi',
        descEn: 'High-frequency academic words', descFA: 'کلمات علمی پرکاربرد', descTR: 'Yüksek frekanslı akademik kelimeler',
        xp: 55,
        content: `<h4>Academic Word List (AWL) — Top 20</h4>
<p>These words appear frequently in academic texts and exams:</p>
<pre><code>analyze    — to examine in detail
concept    — an abstract idea or principle
constitute — to make up or form
context    — circumstances surrounding an event
derive     — to obtain from a source
establish  — to set up or create firmly
evaluate   — to judge or assess
indicate   — to point out or show
involve    — to include as a necessary part
obtain     — to come to possess or acquire
perceive   — to become aware through senses
principle  — a fundamental truth or belief
significant — important or meaningful
structure  — the arrangement of parts
theory     — a system of ideas to explain something</code></pre>
<h4>Usage Tip</h4>
<p>Learn words in context, not in isolation. Read one academic sentence per word and write your own sentence using it.</p>`
      },
      {
        nameEn: 'Reading Comprehension', nameFA: 'درک مطلب', nameTR: 'Okuduğunu Anlama',
        descEn: 'Skimming, scanning, inference skills', descFA: 'مرور سریع، جستجو، استنتاج', descTR: 'Hızlı okuma, tarama, çıkarım',
        xp: 60,
        content: `<h4>Reading Strategies</h4>
<p><strong>Skimming:</strong> Read quickly to grasp the main idea. Focus on headings, first sentences of paragraphs, and the conclusion.</p>
<p><strong>Scanning:</strong> Look for specific information (dates, names, numbers) without reading every word.</p>
<p><strong>Inferencing:</strong> Deduce meaning from context clues when you encounter unknown words.</p>
<h4>Question Types</h4>
<pre><code>Main Idea      → "What is the passage mainly about?"
Detail         → "According to the passage, what...?"
Inference      → "It can be inferred that..."
Vocabulary     → "The word X in paragraph 2 means..."
Attitude/Tone  → "The author's tone is best described as..."</code></pre>
<h4>Approach</h4>
<p>1. Read questions first → 2. Skim passage → 3. Scan for answers → 4. Verify with context</p>`
      },
      {
        nameEn: 'Academic Writing', nameFA: 'نگارش علمی', nameTR: 'Akademik Yazı',
        descEn: 'Essay structure, argumentation, cohesion', descFA: 'ساختار مقاله، استدلال، انسجام', descTR: 'Makale yapısı, argümantasyon, uyum',
        xp: 65,
        content: `<h4>Essay Structure</h4>
<pre><code>1. Introduction
   • Hook sentence
   • Background context  
   • Thesis statement (your main argument)

2. Body Paragraphs (×3 ideally)
   • Topic sentence
   • Evidence / Example
   • Analysis
   • Concluding sentence

3. Conclusion
   • Restate thesis (differently)
   • Summarize key points
   • Final thought / call to action</code></pre>
<h4>Cohesion Devices</h4>
<p><strong>Addition:</strong> furthermore, moreover, in addition</p>
<p><strong>Contrast:</strong> however, nevertheless, on the other hand</p>
<p><strong>Cause/Effect:</strong> therefore, consequently, as a result</p>
<p><strong>Example:</strong> for instance, to illustrate, specifically</p>`
      }
    ]
  },
  js: {
    titleKey: 'JavaScript',
    tags: [{ text: 'Coding', color: '#ffd700' }, { text: '4 Modules', color: '#ff6584' }],
    modules: [
      {
        nameEn: 'JS Fundamentals', nameFA: 'مبانی جاوا اسکریپت', nameTR: 'JS Temelleri',
        descEn: 'Variables, types, functions, scope', descFA: 'متغیرها، انواع، توابع، حوزه', descTR: 'Değişkenler, türler, fonksiyonlar',
        xp: 55,
        content: `<h4>Variables & Types</h4>
<pre><code>// Modern JS — always use let/const, avoid var
const name = "Nexus";   // string, immutable
let score = 42;          // number, can change
let isActive = true;     // boolean
let data = null;         // intentional empty
let unknown;             // undefined</code></pre>
<h4>Functions — Three Ways</h4>
<pre><code>// 1. Declaration (hoisted)
function greet(name) {
  return \`Hello, \${name}!\`;
}

// 2. Expression
const greet = function(name) { return \`Hi, \${name}\`; };

// 3. Arrow (concise, no own 'this')
const greet = (name) => \`Hey, \${name}!\`;</code></pre>
<h4>Scope</h4>
<p><code>const</code> and <code>let</code> are <strong>block-scoped</strong> — they only exist within the <code>{ }</code> they're declared in. This prevents bugs caused by variable leaking.</p>`
      },
      {
        nameEn: 'Arrays & Objects', nameFA: 'آرایه‌ها و اشیاء', nameTR: 'Diziler ve Nesneler',
        descEn: 'Data structures and manipulation', descFA: 'ساختار داده و دستکاری', descTR: 'Veri yapıları ve manipülasyon',
        xp: 65,
        content: `<h4>Arrays</h4>
<pre><code>const fruits = ['apple', 'mango', 'grape'];
fruits.push('banana');      // add to end
fruits.pop();               // remove from end
fruits.length;              // 3
fruits[0];                  // 'apple'

// Modern iteration
fruits.forEach(f => console.log(f));
const upper = fruits.map(f => f.toUpperCase());
const long  = fruits.filter(f => f.length > 5);</code></pre>
<h4>Objects</h4>
<pre><code>const student = {
  name: 'Ali',
  xp: 350,
  level: 2,
  greet() {
    return \`I am \${this.name}, Level \${this.level}\`;
  }
};

// Destructuring
const { name, xp } = student;

// Spread
const updated = { ...student, xp: 400 };</code></pre>`
      },
      {
        nameEn: 'Async JavaScript', nameFA: 'جاوا اسکریپت ناهمزمان', nameTR: 'Asenkron JavaScript',
        descEn: 'Promises, async/await, fetch API', descFA: 'وعده‌ها، async/await، fetch', descTR: 'Promise\'lar, async/await, fetch API',
        xp: 80,
        content: `<h4>Why Async?</h4>
<p>JavaScript is single-threaded. Async patterns let the program continue running while waiting for slow operations (network, disk) to complete.</p>
<h4>Promises</h4>
<pre><code>const fetchData = new Promise((resolve, reject) => {
  setTimeout(() => resolve('Data loaded!'), 1000);
});
fetchData.then(data => console.log(data));</code></pre>
<h4>Async / Await (Preferred)</h4>
<pre><code>async function getUser(id) {
  try {
    const response = await fetch(\`/api/users/\${id}\`);
    const user = await response.json();
    return user;
  } catch (error) {
    console.error('Failed:', error);
  }
}</code></pre>
<h4>fetch API</h4>
<pre><code>const res = await fetch('https://api.example.com/data');
const json = await res.json();
console.log(json);</code></pre>`
      },
      {
        nameEn: 'DOM & Events', nameFA: 'DOM و رویدادها', nameTR: 'DOM ve Olaylar',
        descEn: 'Selecting, manipulating, listening', descFA: 'انتخاب، دستکاری، گوش‌دادن', descTR: 'Seçme, manipülasyon, dinleme',
        xp: 70,
        content: `<h4>Selecting Elements</h4>
<pre><code>const title = document.querySelector('h1');
const btns  = document.querySelectorAll('.btn');
const form  = document.getElementById('my-form');</code></pre>
<h4>Manipulating the DOM</h4>
<pre><code>title.textContent = 'New Title';
title.classList.add('highlighted');
title.style.color = 'var(--accent)';

// Create & append
const el = document.createElement('div');
el.className = 'card';
el.innerHTML = '<p>Hello!</p>';
document.body.appendChild(el);</code></pre>
<h4>Event Listeners</h4>
<pre><code>btn.addEventListener('click', (e) => {
  e.preventDefault();
  console.log('Clicked!', e.target);
});

// Event delegation (efficient)
document.addEventListener('click', (e) => {
  if (e.target.matches('.nav-btn')) {
    navigate(e.target);
  }
});</code></pre>`
      }
    ]
  }
};

let currentLesson = null;
let currentLessonKey = null;

function openLesson(key) {
  currentLessonKey = key;
  currentLesson = LESSONS[key];
  document.getElementById('classes-list-view').style.display = 'none';
  document.getElementById('lesson-view').style.display = 'block';
  renderLessonModules();
}

function closeLesson() {
  currentLesson = null;
  currentLessonKey = null;
  document.getElementById('classes-list-view').style.display = 'block';
  document.getElementById('lesson-view').style.display = 'none';
}

function renderLessonModules() {
  if (!currentLesson) return;
  const L = currentLesson;
  const key = currentLessonKey;
  const lang = state.lang;

  // Title
  const titleEl = document.getElementById('lesson-title-h');
  if (key === 'js') titleEl.textContent = 'JavaScript';
  else titleEl.textContent = lang === 'fa' ? (key === 'math' ? 'ریاضیات' : 'انگلیسی پیشرفته') : lang === 'tr' ? (key === 'math' ? 'Matematik' : 'İleri İngilizce') : (key === 'math' ? 'Mathematics' : 'Advanced English');

  // Tags
  const tagsEl = document.getElementById('lesson-meta-row');
  tagsEl.innerHTML = L.tags.map(tag =>
    `<span class="lesson-tag" style="border-color:${tag.color};color:${tag.color}">${tag.text}</span>`
  ).join('');

  // Modules
  const con = document.getElementById('lesson-modules-container');
  con.innerHTML = '';
  const progKey = key === 'english' ? 'english' : key;
  const done = state.progress[progKey] || 0;

  L.modules.forEach((mod, i) => {
    const modKey = key + '_mod_' + i;
    const isCompleted = !!(state.completedModules[modKey]);
    const isUnlocked = i <= done;
    const isActive = i === done;

    const name = lang === 'fa' ? mod.nameFA : lang === 'tr' ? mod.nameTR : mod.nameEn;
    const desc = lang === 'fa' ? mod.descFA : lang === 'tr' ? mod.descTR : mod.descEn;

    const card = document.createElement('div');
    card.className = 'module-card ' + (isCompleted ? 'completed' : isUnlocked ? 'unlocked' : 'locked');
    card.innerHTML = `
      <div class="module-header" onclick="${isUnlocked ? `toggleModule('mod-${i}')` : ''}">
        <div class="module-num ${isCompleted ? 'done' : isActive ? 'active-num' : 'locked-num'}">
          ${isCompleted ? '✓' : i + 1}
        </div>
        <div class="module-info">
          <div class="module-name">${name}</div>
          <div class="module-desc">${desc}</div>
        </div>
        <div class="module-xp">+${mod.xp} XP</div>
      </div>
      <div class="module-content" id="mod-${i}">
        ${mod.content}
        ${!isCompleted ? `<button class="module-complete-btn" onclick="completeModule('${key}','${progKey}',${i},'${modKey}',${mod.xp})">${lang==='fa'?'تکمیل درس ✓':lang==='tr'?'Dersi Tamamla ✓':'Complete Lesson ✓'}</button>` : `<p style="color:var(--accent3);font-weight:600;margin-top:16px">✓ ${lang==='fa'?'تکمیل شد':lang==='tr'?'Tamamlandı':'Completed'}</p>`}
      </div>`;
    con.appendChild(card);
  });
}

function toggleModule(id) {
  const el = document.getElementById(id);
  el.classList.toggle('open');
}

function completeModule(lessonKey, progKey, idx, modKey, xp) {
  if (state.completedModules[modKey]) return;
  state.completedModules[modKey] = true;
  state.progress[progKey] = Math.max(state.progress[progKey] || 0, idx + 1);
  saveState();
  addXP(xp);
  renderLessonModules();
  updateProgressLabels();
  updateProgressBars();
}

/* ── EXAMS ─────────────────────────────────────────────────── */
// Each question has: q (EN), qFA (Dari), options[], optionsFA[], answer index, subject tag
const EXAMS = {
  '1402': {
    titleEN: 'Kankor 1402 — Mathematics, Physics & Chemistry',
    titleFA: 'کانکور ۱۴۰۲ — ریاضیات، فیزیک و کیمیا',
    descEN: 'Official Kankor 1402 simulation. Covers functions, trigonometry (مثلثات), kinematics, and atomic structure.',
    descFA: 'شبیه‌سازی رسمی کانکور ۱۴۰۲. شامل توابع، مثلثات، حرکت‌شناسی، و ساختار اتوم.',
    questions: [
      {
        subject: '📐 ریاضی',
        q:   'If f(x) = 2x² − 3x + 1, what is f(2)?',
        qFA: 'اگر f(x) = 2x² − 3x + 1 باشد، f(2) = ؟',
        options:   ['2','3','4','5'], optionsFA: ['۲','۳','۴','۵'], answer: 1
      },
      {
        subject: '📐 مثلثات',
        q:   'What is the value of sin²(45°) + cos²(45°)?',
        qFA: 'مقدار sin²(45°) + cos²(45°) برابر است با:',
        options:   ['0','0.5','1','2'], optionsFA: ['۰','۰.۵','۱','۲'], answer: 2
      },
      {
        subject: '📐 مثلثات',
        q:   'If sin(θ) = 4/5 and θ is in the first quadrant, what is tan(θ)?',
        qFA: 'اگر sin(θ) = 4/5 و θ در ربع اول باشد، tan(θ) = ؟',
        options:   ['3/5','4/3','3/4','5/4'], optionsFA: ['۳/۵','۴/۳','۳/۴','۵/۴'], answer: 1
      },
      {
        subject: '📐 توابع',
        q:   'What is the domain of f(x) = √(x − 4)?',
        qFA: 'دامنه تابع f(x) = √(x − 4) کدام است؟',
        options:   ['x > 4','x ≥ 4','x < 4','x ≤ 4'], optionsFA: ['x > ۴','x ≥ ۴','x < ۴','x ≤ ۴'], answer: 1
      },
      {
        subject: '⚗️ کیمیا',
        q:   'What is the atomic number of Carbon (C)?',
        qFA: 'عدد اتومی کاربن (C) چند است؟',
        options:   ['4','6','8','12'], optionsFA: ['۴','۶','۸','۱۲'], answer: 1
      },
      {
        subject: '⚗️ کیمیا',
        q:   'Which of the following is a noble gas?',
        qFA: 'کدام یک از عناصر زیر گاز نجیب است؟',
        options:   ['Oxygen (O)','Nitrogen (N)','Argon (Ar)','Chlorine (Cl)'],
        optionsFA: ['اکسیجن (O)','نایتروجن (N)','آرگون (Ar)','کلورین (Cl)'], answer: 2
      },
      {
        subject: '🔭 فیزیک',
        q:   'Newton\'s First Law states that an object at rest stays at rest unless acted upon by a:',
        qFA: 'قانون اول نیوتن بیان می‌کند که جسم ساکن ساکن می‌ماند مگر اینکه یک _____ خارجی بر آن وارد شود:',
        options:   ['Mass','Velocity','Net external force','Acceleration'],
        optionsFA: ['کتله','سرعت','قوه خالص خارجی','شتاب'], answer: 2
      },
      {
        subject: '🔭 فیزیک',
        q:   'A body falls from rest. After 3 seconds (g = 10 m/s²), what is its velocity?',
        qFA: 'جسمی از سکون می‌افتد. بعد از ۳ ثانیه (g = 10 m/s²) سرعتش چقدر است؟',
        options:   ['10 m/s','20 m/s','30 m/s','40 m/s'],
        optionsFA: ['۱۰ m/s','۲۰ m/s','۳۰ m/s','۴۰ m/s'], answer: 2
      },
      {
        subject: '📐 ریاضی',
        q:   'What is the solution of 3x − 9 = 0?',
        qFA: 'جواب معادله 3x − 9 = 0 چیست؟',
        options:   ['1','2','3','9'], optionsFA: ['۱','۲','۳','۹'], answer: 2
      },
      {
        subject: '🔭 فیزیک',
        q:   'The unit of electric resistance is:',
        qFA: 'واحد مقاومت برقی عبارت است از:',
        options:   ['Volt','Ampere','Ohm (Ω)','Watt'],
        optionsFA: ['ولت','امپیر','اوم (Ω)','وات'], answer: 2
      },
    ]
  },

  '1403': {
    titleEN: 'Kankor 1403 — Sciences & Mathematics',
    titleFA: 'کانکور ۱۴۰۳ — علوم طبیعی و ریاضیات',
    descEN: 'Kankor 1403 full simulation: trigonometric identities, Newton\'s laws, atomic structure, chemical bonding, and limits.',
    descFA: 'شبیه‌سازی کانکور ۱۴۰۳: هویت‌های مثلثاتی، قوانین نیوتن، ساختار اتوم، پیوند شیمیایی و لیمیت.',
    questions: [
      {
        subject: '📐 مثلثات',
        q:   'What is the value of cos(2θ) if sin(θ) = 1/2?',
        qFA: 'اگر sin(θ) = 1/2 باشد، cos(2θ) = ؟',
        options:   ['1/2','√3/2','1/4','1/2'], optionsFA: ['۱/۲','√۳/۲','۱/۴','۱/۲'],
        answer: 0 // cos(2θ)=1−2sin²θ = 1−2(1/4) = 1/2
      },
      {
        subject: '📐 توابع / لیمیت',
        q:   'What is lim(x→2) (x² − 4)/(x − 2)?',
        qFA: 'مقدار lim(x→2) (x² − 4)/(x − 2) = ؟',
        options:   ['0','2','4','does not exist'],
        optionsFA: ['۰','۲','۴','وجود ندارد'], answer: 2
      },
      {
        subject: '🔭 فیزیک',
        q:   'According to Newton\'s Second Law, if F = 20 N and m = 4 kg, acceleration is:',
        qFA: 'طبق قانون دوم نیوتن، اگر F = 20 N و m = 4 kg باشد، شتاب برابر است با:',
        options:   ['2 m/s²','4 m/s²','5 m/s²','80 m/s²'],
        optionsFA: ['۲ m/s²','۴ m/s²','۵ m/s²','۸۰ m/s²'], answer: 2
      },
      {
        subject: '🔭 فیزیک',
        q:   'The law of conservation of energy states that energy can be:',
        qFA: 'قانون بقای انرژی بیان می‌کند که انرژی می‌تواند:',
        options:   ['Created from nothing','Destroyed completely','Converted from one form to another','None of the above'],
        optionsFA: ['از هیچ خلق شود','کاملاً از بین برود','از یک شکل به شکل دیگر تبدیل شود','هیچکدام'], answer: 2
      },
      {
        subject: '⚗️ کیمیا',
        q:   'How many electrons does a neutral Sodium (Na) atom have? (Atomic number = 11)',
        qFA: 'اتوم خنثی سودیم (Na) چند الکترون دارد؟ (عدد اتومی = ۱۱)',
        options:   ['8','10','11','12'], optionsFA: ['۸','۱۰','۱۱','۱۲'], answer: 2
      },
      {
        subject: '⚗️ کیمیا',
        q:   'An ionic bond forms between:',
        qFA: 'پیوند یونی بین _____ تشکیل می‌شود:',
        options:   ['Two non-metals','A metal and a non-metal','Two metals','A metal and hydrogen'],
        optionsFA: ['دو غیر فلز','یک فلز و یک غیر فلز','دو فلز','یک فلز و هایدروجن'], answer: 1
      },
      {
        subject: '📐 ریاضی',
        q:   'What is the sum of interior angles of a pentagon?',
        qFA: 'مجموع زوایای داخلی یک پنج‌ضلعی برابر است با:',
        options:   ['360°','450°','540°','720°'], optionsFA: ['۳۶۰°','۴۵۰°','۵۴۰°','۷۲۰°'], answer: 2
      },
      {
        subject: '🔭 فیزیک',
        q:   'What is the SI unit of work (energy)?',
        qFA: 'واحد SI کار (انرژی) چیست؟',
        options:   ['Newton','Watt','Joule','Pascal'],
        optionsFA: ['نیوتن','وات','ژول','پاسکال'], answer: 2
      },
      {
        subject: '📐 مثلثات',
        q:   'In a right triangle, if one angle is 30°, the ratio of the opposite side to the hypotenuse is:',
        qFA: 'در مثلث قائم‌الزاویه، اگر یک زاویه ۳۰° باشد، نسبت وتر مقابل به وتر اصلی:',
        options:   ['√3/2','1/√2','1/2','1'], optionsFA: ['√۳/۲','۱/√۲','۱/۲','۱'], answer: 2
      },
      {
        subject: '⚗️ کیمیا',
        q:   'The pH of a strong acid like HCl (hydrochloric acid) is:',
        qFA: 'pH یک اسید قوی مانند HCl (اسید هایدروکلوریک) است:',
        options:   ['Greater than 7','Equal to 7','Less than 7','Equal to 14'],
        optionsFA: ['بیشتر از ۷','مساوی ۷','کمتر از ۷','مساوی ۱۴'], answer: 2
      },
    ]
  },

  '1404': {
    titleEN: 'Kankor 1404 — Advanced Sciences',
    titleFA: 'کانکور ۱۴۰۴ — علوم پیشرفته',
    descEN: 'Hardest Kankor level: advanced trigonometry, calculus concepts, thermodynamics, organic chemistry, and electromagnetism.',
    descFA: 'سطح پیشرفته کانکور: مثلثات پیشرفته، مفاهیم حساب دیفرانسیل، ترمودینامیک، شیمی آلی و الکترومغناطیس.',
    questions: [
      {
        subject: '📐 توابع',
        q:   'If f(x) = x² and g(x) = x + 3, what is (f ∘ g)(2)?',
        qFA: 'اگر f(x) = x² و g(x) = x + 3 باشد، (f ∘ g)(2) = ؟',
        options:   ['7','25','10','13'], optionsFA: ['۷','۲۵','۱۰','۱۳'], answer: 1
        // g(2)=5, f(5)=25
      },
      {
        subject: '📐 مثلثات',
        q:   'What is sin(A + B) if sin A = 3/5, cos A = 4/5, sin B = 5/13, cos B = 12/13?',
        qFA: 'اگر sin A = 3/5، cos A = 4/5، sin B = 5/13، cos B = 12/13 باشد، sin(A+B) = ؟',
        options:   ['33/65','56/65','63/65','48/65'], optionsFA: ['۳۳/۶۵','۵۶/۶۵','۶۳/۶۵','۴۸/۶۵'], answer: 1
        // sinAcosB + cosAsinB = (3/5)(12/13)+(4/5)(5/13) = 36/65+20/65 = 56/65
      },
      {
        subject: '📐 لیمیت',
        q:   'What is lim(x→0) sin(5x) / x?',
        qFA: 'مقدار lim(x→0) sin(5x) / x = ؟',
        options:   ['0','1','5','undefined'], optionsFA: ['۰','۱','۵','تعریف نشده'], answer: 2
      },
      {
        subject: '🔭 فیزیک',
        q:   'According to Newton\'s Third Law, every action has an equal and:',
        qFA: 'طبق قانون سوم نیوتن، هر عمل یک عکس‌العمل مساوی و _____ دارد:',
        options:   ['Greater reaction','Smaller reaction','Opposite reaction','Same direction reaction'],
        optionsFA: ['عکس‌العمل بزرگتر','عکس‌العمل کوچکتر','عکس‌العمل متضاد','عکس‌العمل هم‌جهت'], answer: 2
      },
      {
        subject: '🔭 فیزیک — ترمودینامیک',
        q:   'The First Law of Thermodynamics states: ΔU = Q − W. What does Q represent?',
        qFA: 'قانون اول ترمودینامیک: ΔU = Q − W. Q نماینده چیست؟',
        options:   ['Work done by system','Change in internal energy','Heat added to system','Temperature'],
        optionsFA: ['کار انجام شده توسط سیستم','تغییر انرژی داخلی','گرمای افزوده شده به سیستم','دما'], answer: 2
      },
      {
        subject: '⚗️ کیمیا — آلی',
        q:   'The general formula for alkanes is:',
        qFA: 'فرمول عمومی آلکان‌ها عبارت است از:',
        options:   ['CₙH₂ₙ','CₙH₂ₙ₊₂','CₙH₂ₙ₋₂','CₙHₙ'],
        optionsFA: ['CₙH₂ₙ','CₙH₂ₙ₊₂','CₙH₂ₙ₋₂','CₙHₙ'], answer: 1
      },
      {
        subject: '⚗️ کیمیا',
        q:   'Avogadro\'s number (one mole of any substance) contains approximately:',
        qFA: 'عدد آووگادرو (یک مول از هر ماده) تقریباً چند ذره دارد؟',
        options:   ['6.02×10²¹','6.02×10²³','3.14×10²³','9.8×10²²'],
        optionsFA: ['6.02×10²¹','6.02×10²³','3.14×10²³','9.8×10²²'], answer: 1
      },
      {
        subject: '🔭 الکترومغناطیس',
        q:   'Ohm\'s Law states: V = IR. If V = 12 V and R = 4 Ω, what is the current I?',
        qFA: 'قانون اوم: V = IR. اگر V = 12 V و R = 4 Ω باشد، جریان I = ؟',
        options:   ['2 A','3 A','4 A','48 A'],
        optionsFA: ['۲ A','۳ A','۴ A','۴۸ A'], answer: 1
      },
      {
        subject: '📐 ریاضی',
        q:   'What is the derivative of f(x) = sin(x) with respect to x?',
        qFA: 'مشتق f(x) = sin(x) نسبت به x کدام است؟',
        options:   ['sin(x)','-cos(x)','cos(x)','-sin(x)'],
        optionsFA: ['sin(x)','-cos(x)','cos(x)','-sin(x)'], answer: 2
      },
      {
        subject: '⚗️ کیمیا',
        q:   'In the reaction 2H₂ + O₂ → 2H₂O, how many moles of water are produced from 4 moles of H₂?',
        qFA: 'در واکنش 2H₂ + O₂ → 2H₂O، از ۴ مول H₂ چند مول آب تولید می‌شود؟',
        options:   ['2','4','6','8'],
        optionsFA: ['۲','۴','۶','۸'], answer: 1
      },
    ]
  }
};

// Helper: get the right question text & options based on current language
function getQ(q) {
  return state.lang === 'fa' && q.qFA ? q.qFA : q.q;
}
function getOpts(q) {
  return state.lang === 'fa' && q.optionsFA ? q.optionsFA : q.options;
}
function getExamTitle(exam) {
  return state.lang === 'fa' ? exam.titleFA : exam.titleEN;
}
function getExamDesc(exam) {
  return state.lang === 'fa' ? exam.descFA : exam.descEN;
}

const examAnswers = {};
const examSubmitted = {};

function renderExams() {
  Object.keys(EXAMS).forEach(year => {
    const exam = EXAMS[year];
    const panel = document.getElementById('exam-' + year);
    if (examSubmitted[year]) return;

    const qLabel  = state.lang === 'fa' ? 'سوال' : state.lang === 'tr' ? 'Soru' : 'Q';
    const minLabel = state.lang === 'fa' ? '۴۵ دقیقه' : state.lang === 'tr' ? '45 Dakika' : '45 Minutes';
    const mcLabel  = state.lang === 'fa' ? 'چند گزینه‌ای' : state.lang === 'tr' ? 'Çok Seçenekli' : 'Multiple Choice';

    let html = `<div class="exam-intro">
      <h3>${getExamTitle(exam)}</h3>
      <p>${getExamDesc(exam)}</p>
      <div class="exam-meta">
        <span class="exam-meta-item">📝 ${exam.questions.length} ${state.lang==='fa'?'سوال':state.lang==='tr'?'Soru':'Questions'}</span>
        <span class="exam-meta-item">⏱ ${minLabel}</span>
        <span class="exam-meta-item">⭐ ${mcLabel}</span>
      </div>
    </div>`;

    exam.questions.forEach((q, qi) => {
      const opts = getOpts(q);
      const qText = getQ(q);
      const dir = state.lang === 'fa' ? 'dir="rtl" style="text-align:right;font-family:sans-serif"' : '';
      html += `<div class="question-card">
        <div class="q-num" style="display:flex;align-items:center;gap:8px">
          <span style="background:var(--bg3);padding:2px 8px;border-radius:6px;font-size:.7rem">${q.subject}</span>
          <span>${qLabel}${qi+1} / ${exam.questions.length}</span>
        </div>
        <div class="q-text" ${dir}>${qText}</div>
        <div class="q-options">`;
      opts.forEach((opt, oi) => {
        const selected = (examAnswers[year] && examAnswers[year][qi] === oi) ? 'selected' : '';
        html += `<div class="q-option ${selected}" ${dir} onclick="selectAnswer('${year}',${qi},${oi})">
          <input type="radio" name="q${year}_${qi}" ${selected?'checked':''}> ${opt}
        </div>`;
      });
      html += `</div></div>`;
    });

    html += `<button class="exam-submit-btn" onclick="submitExam('${year}')">${t('submit_exam')}</button>
      <div class="score-card" id="score-${year}"></div>`;
    panel.innerHTML = html;
  });
}

function selectAnswer(year, qi, oi) {
  if (examSubmitted[year]) return;
  if (!examAnswers[year]) examAnswers[year] = {};
  examAnswers[year][qi] = oi;
  // Re-render options for this question only
  const panel = document.getElementById('exam-' + year);
  const opts = panel.querySelectorAll(`.question-card:nth-child(${qi+2}) .q-option`);
  opts.forEach((el, i) => {
    el.classList.toggle('selected', i === oi);
    el.querySelector('input').checked = (i === oi);
  });
}

function submitExam(year) {
  const exam = EXAMS[year];
  const answers = examAnswers[year] || {};
  let correct = 0;
  exam.questions.forEach((q, qi) => { if (answers[qi] === q.answer) correct++; });
  examSubmitted[year] = true;
  const pct = Math.round(correct / exam.questions.length * 100);
  const xpEarned = correct * 25;
  addXP(xpEarned);
  const panel = document.getElementById('exam-' + year);
  panel.querySelectorAll('.question-card').forEach((card, qi) => {
    const opts = card.querySelectorAll('.q-option');
    opts.forEach((opt, oi) => {
      if (oi === exam.questions[qi].answer) opt.classList.add('correct');
      else if (answers[qi] === oi) opt.classList.add('wrong');
    });
  });
  const gradeEN = pct>=90?'🏆 Excellent!':pct>=75?'⭐ Very Good':pct>=60?'👍 Good':pct>=50?'📚 Keep Studying':'💪 Try Again';
  const gradeFA = pct>=90?'🏆 عالی!':pct>=75?'⭐ بسیار خوب':pct>=60?'👍 خوب':pct>=50?'📚 به مطالعه ادامه دهید':'💪 دوباره تلاش کنید';
  const grade = state.lang === 'fa' ? gradeFA : gradeEN;
  const correctLabel = state.lang === 'fa' ? 'درست' : 'Correct';
  const scoreEl = document.getElementById('score-' + year);
  scoreEl.style.display = 'block';
  scoreEl.innerHTML = `
    <div class="score-big">${correct}/${exam.questions.length}</div>
    <div class="score-label">${pct}% ${correctLabel} · +${xpEarned} XP</div>
    <div class="score-grade">${grade}</div>
    <button class="exam-submit-btn" style="margin-top:20px" onclick="resetExam('${year}')">${t('retake')}</button>`;
}

function resetExam(year) {
  delete examAnswers[year];
  delete examSubmitted[year];
  renderExams();
}

function switchExam(btn, year) {
  document.querySelectorAll('.exam-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.exam-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('exam-' + year).classList.add('active');
}

/* ── RANKINGS ──────────────────────────────────────────────── */
const MOCK_LEADERS = [
  { name: 'Ahmad Karimi',  avatar: '🧑‍💻', xp: 4850, level: 25, badge: '🥇' },
  { name: 'Fatima Noori',  avatar: '👩‍🎓', xp: 4200, level: 22, badge: '🥈' },
  { name: 'Omar Ahmadi',   avatar: '🧑‍🔬', xp: 3970, level: 20, badge: '🥉' },
  { name: 'Zainab Sultani',avatar: '👩‍💻', xp: 3540, level: 18, badge: '' },
  { name: 'Khalid Wardak', avatar: '🧑‍🏫', xp: 3100, level: 16, badge: '' },
  { name: 'Mariam Haidari',avatar: '👩‍🔬', xp: 2800, level: 15, badge: '' },
  { name: 'Yusuf Barakzai',avatar: '🧑‍🎓', xp: 2450, level: 13, badge: '' },
  { name: 'Nadia Rahmani', avatar: '👩‍🏫', xp: 2100, level: 11, badge: '' },
  { name: 'Hassan Mohseni',avatar: '🧑‍💼', xp: 1800, level: 10, badge: '' },
  { name: 'Sara Qasemi',   avatar: '👩‍💼', xp: 1520, level: 8,  badge: '' },
];

function renderRankings() {
  const list = document.getElementById('ranking-list');
  const allUsers = [...MOCK_LEADERS];

  // Insert current user
  if (state.username && state.xp > 0) {
    const myEntry = { name: state.username + ' (You)', avatar: '⭐', xp: state.xp, level: state.level, isMe: true };
    allUsers.push(myEntry);
    allUsers.sort((a, b) => b.xp - a.xp);
  }

  list.innerHTML = allUsers.map((u, i) => {
    const topClass = i === 0 ? 'top-1' : i === 1 ? 'top-2' : i === 2 ? 'top-3' : '';
    const posIcon = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i+1}`;
    const highlight = u.isMe ? 'border-color:var(--accent2);background:linear-gradient(90deg,rgba(255,101,132,.07),var(--bg2));' : '';
    return `<div class="rank-card ${topClass}" style="${highlight}">
      <div class="rank-pos">${posIcon}</div>
      <div class="rank-avatar">${u.avatar}</div>
      <div class="rank-info">
        <div class="rank-name">${u.name}</div>
        <div class="rank-level">Level ${u.level}</div>
      </div>
      <div class="rank-xp">${u.xp.toLocaleString()} XP</div>
      ${u.badge ? `<div class="rank-badge">${u.badge}</div>` : ''}
    </div>`;
  }).join('');
}

/* ── TOAST ─────────────────────────────────────────────────── */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ── INIT ──────────────────────────────────────────────────── */
function init() {
  loadState();
  if (state.username) {
    document.getElementById('reg-overlay').style.display = 'none';
  } else {
    document.getElementById('reg-overlay').style.display = 'flex';
  }
  updateUI();
  renderExams();
  // Animate progress bars after short delay
  setTimeout(updateProgressBars, 300);
}

document.getElementById('reg-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') register();
});

init();