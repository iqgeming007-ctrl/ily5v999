/* ILY@5v999 landing page — light i18n (ar · ma · fr · en), theme toggle, reveal on scroll. */
(function () {
  'use strict';

  var I18N = {
    ar: {
      'title': 'ILY@5v999 — تطبيق تعلّم الروبوتيك مع Arduino UNO | SG90 و L298N',
      'desc': 'ILY@5v999 تطبيق تفاعلي لتعلّم الروبوتيك مع Arduino UNO: درس السيرفو SG90، محرّكات DC وجسر L298N، محاكيات حيّة، اختبارات ومشاريع عملية. متوفّر مجانًا لويندوز.',
      'brand.tag': 'مختبر الروبوتيك',
      'skip': 'تجاوز إلى اللقطات',
      'ig.aria': 'حساب إنستغرام ilyasv999',
      'repo.aria': 'الكود المصدري على GitHub',
      'lang.aria': 'اختر اللغة',
      'theme.aria': 'تبديل الوضع الليلي',
      'hero.kicker': 'تطبيق سطح المكتب · Windows 10/11 · مجاني',
      'hero.h1': 'من فكرة… إلى روبوت يتحرّك.',
      'hero.lead': 'تطبيق تفاعلي لتعلّم الروبوتيك مع Arduino UNO: السيرفو SG90، محرّكات DC وجسر L298N — دروس مبسّطة، محاكيات تعمل مباشرة، اختبارات ومشاريع عملية.',
      'cta.label': 'تحميل التطبيق لويندوز',
      'cta.note': 'الإصدار 1.5.0 · 64 بت · ≈ 214 ميغابايت',
      'cta.aria': 'تحميل تطبيق ILY@5v999 لويندوز (ملف exe)',
      'chip1': '4 لغات: العربية · الدارجة · الفرنسية · الإنجليزية',
      'chip2': 'محاكيات حيّة واختبارات تفاعلية',
      'chip3': 'يعمل دون إنترنت بعد التثبيت',
      'show.kicker': 'لقطات من التطبيق',
      'show.title': 'ثلاث لقطات حيّة… نفس ما ستجده داخل التطبيق',
      'show.lead': 'الصور التالية متحرّكة (GIF) ومأخوذة مباشرة من التطبيق: الصفحة الرئيسية، درس السيرفو SG90، ودرس محرّكات DC وجسر L298N.',
      'c1.title': 'الصفحة الرئيسية — نظرة عامة',
      'c1.sub': 'مسار التعلّم',
      'c1.desc': 'واجهة التطبيق كما تفتحها أول مرة: شعار التطبيق، مسار التعلّم، والانتقال السريع إلى الدرس الأول أو تحميل التطبيق.',
      'c1.alt': 'لقطة متحركة للصفحة الرئيسية لتطبيق ILY@5v999: شعار التطبيق، مسار التعلّم، وبطاقات درس السيرفو SG90 ومحرّكات DC وجسر L298N',
      'c2.title': 'الدرس 07 — السيرفو SG90: حركة دقيقة',
      'c2.sub': 'محاكي تفاعلي',
      'c2.desc': 'اسحب المنزلق لتغيير زاوية السيرفو من 0° إلى 180°، وشاهد ذراع الحاجز يتحرّك، وعرض النبضة PWM، وقراءة إشارة التحكّم تتغيّر مباشرة.',
      'c2.alt': 'لقطة متحركة لدرس السيرفو SG90 داخل ILY@5v999: تحريك المنزلق من 0° إلى 180° وتغيّر زاوية السيرفو وإشارة PWM',
      'c3.title': 'الدرس 08 — محرّكات DC وجسر L298N: الروبوت المتحرّك',
      'c3.sub': 'برنامج تلقائي',
      'c3.desc': 'شغّل البرنامج التلقائي وشاهد الروبوت يتقدّم ويتحرّك للخلف ويلتفّ يمينًا ويسارًا، بينما تتحدّث حالة المنافذ وقراءة الجسر L298N في الوقت الحقيقي.',
      'c3.alt': 'لقطة متحركة لدرس محرّكات DC وجسر L298N داخل ILY@5v999: تشغيل البرنامج التلقائي وحركة الروبوت للأمام والخلف والالتفاف',
      'band.title': 'جاهز تبدأ رحلتك؟',
      'band.text': 'حمّل التطبيق على حاسوبك وابدأ من الدرس الأول: السيرفو SG90 ثم محرّكات DC وجسر L298N.',
      'footer.copy': '© 2026 ILY@5v999 — جميع الحقوق محفوظة.',
      'footer.shots': 'اللقطات'
    },

    ma: {
      'title': 'ILY@5v999 — تطبيق باش تتعلم الروبوتيك مع Arduino UNO | SG90 و L298N',
      'desc': 'ILY@5v999 تطبيق تفاعلي باش تتعلم الروبوتيك مع Arduino UNO: درس السيرفو SG90، محركات DC وجسر L298N، محاكيات حية، اختبارات ومشاريع عملية. متوفر فابور لويندوز.',
      'brand.tag': 'مختبر الروبوتيك',
      'skip': 'دوز نيشان للقطات',
      'ig.aria': 'حساب إنستغرام ilyasv999',
      'repo.aria': 'الكود المصدري على GitHub',
      'lang.aria': 'ختار اللغة',
      'theme.aria': 'بدّل الوضع الليلي',
      'hero.kicker': 'تطبيق ديال الحاسوب · Windows 10/11 · فابور',
      'hero.h1': 'من فكرة… لروبوت كيتحرّك.',
      'hero.lead': 'تطبيق تفاعلي باش تتعلم الروبوتيك مع Arduino UNO: السيرفو SG90، محركات DC وجسر L298N — دروس بالسهل، محاكيات خدامين ديريكت، اختبارات ومشاريع عملية.',
      'cta.label': 'حمّل التطبيق لويندوز',
      'cta.note': 'الإصدار 1.5.0 · 64 بت · ≈ 214 ميغابايت',
      'cta.aria': 'حمّل تطبيق ILY@5v999 لويندوز (ملف exe)',
      'chip1': '4 لغات: العربية · الدارجة · الفرنسية · الإنجليزية',
      'chip2': 'محاكيات حية واختبارات تفاعلية',
      'chip3': 'كيخدم بلا إنترنت من بعد التثبيت',
      'show.kicker': 'لقطات من التطبيق',
      'show.title': 'ثلاثة ديال اللقطات… بحال اللي غادي تلقى وسط التطبيق',
      'show.lead': 'الصور الجايين متحركين (GIF) وماخودين نيشان من التطبيق: الصفحة الرئيسية، درس السيرفو SG90، ودرس محركات DC وجسر L298N.',
      'c1.title': 'الصفحة الرئيسية — نظرة عامة',
      'c1.sub': 'مسار التعلم',
      'c1.desc': 'واجهة التطبيق كيما كتحلها أول مرة: الشعار، مسار التعلم، وبزربة تمشي للدرس الأول ولا تحمّل التطبيق.',
      'c1.alt': 'لقطة متحركة للصفحة الرئيسية ديال تطبيق ILY@5v999: الشعار، مسار التعلم، وبطاقات درس السيرفو SG90 ومحركات DC وجسر L298N',
      'c2.title': 'الدرس 07 — السيرفو SG90: حركة دقيقة',
      'c2.sub': 'محاكي تفاعلي',
      'c2.desc': 'دُز المنزلق باش تبدّل الزاوية ديال السيرفو من 0° حتى 180°، وشوف ذراع الحاجز كيتحرك، وعرض النبضة PWM، وقراءة إشارة التحكم كتبدل ديريكت.',
      'c2.alt': 'لقطة متحركة لدرس السيرفو SG90 داخل ILY@5v999: تحريك المنزلق من 0° حتى 180° وتبدّل الزاوية والإشارة PWM',
      'c3.title': 'الدرس 08 — محركات DC وجسر L298N: الروبوت المتحرك',
      'c3.sub': 'برنامج أوتوماتيكي',
      'c3.desc': 'شغّل البرنامج الأوتوماتيكي وشوف الروبوت كيتقدم وكيرجع للور وكيلف يمين ويسار، وباب المنافذ وقراءة الجسر L298N كيتبدلو في الوقت الحقيقي.',
      'c3.alt': 'لقطة متحركة لدرس محركات DC وجسر L298N داخل ILY@5v999: تشغيل البرنامج الأوتوماتيكي وحركة الروبوت قدام ولور والالتفاف',
      'band.title': 'واجد تبدا؟',
      'band.text': 'حمّل التطبيق على الحاسوب ديالك وبدا من الدرس الأول: السيرفو SG90 ومن بعد محركات DC وجسر L298N.',
      'footer.copy': '© 2026 ILY@5v999 — جميع الحقوق محفوظة.',
      'footer.shots': 'اللقطات'
    },

    fr: {
      'title': 'ILY@5v999 — Apprenez la robotique avec Arduino UNO | SG90 et L298N',
      'desc': 'ILY@5v999 : application interactive pour apprendre la robotique avec Arduino UNO — servo SG90, moteurs DC et pont L298N, simulateurs en direct, quiz et projets pratiques. Gratuite sur Windows.',
      'brand.tag': 'Labo robotique',
      'skip': 'Aller aux aperçus',
      'ig.aria': 'Compte Instagram ilyasv999',
      'repo.aria': 'Code source sur GitHub',
      'lang.aria': 'Choisir la langue',
      'theme.aria': 'Basculer le thème sombre',
      'hero.kicker': 'Application bureau · Windows 10/11 · Gratuite',
      'hero.h1': 'D’une idée… à un robot en mouvement.',
      'hero.lead': 'Une application interactive pour apprendre la robotique avec Arduino UNO : servo SG90, moteurs DC et pont L298N — leçons simplifiées, simulateurs en direct, quiz et projets pratiques.',
      'cta.label': 'Télécharger pour Windows',
      'cta.note': 'Version 1.5.0 · 64 bits · ≈ 214 Mo',
      'cta.aria': 'Télécharger l’application ILY@5v999 pour Windows (fichier exe)',
      'chip1': '4 langues : arabe, darija, français, anglais',
      'chip2': 'Simulateurs en direct et quiz interactifs',
      'chip3': 'Fonctionne hors ligne après installation',
      'show.kicker': 'Aperçu de l’application',
      'show.title': 'Trois aperçus animés… exactement ce que vous trouverez dans l’application',
      'show.lead': 'Les images ci-dessous sont animées (GIF) et prises directement dans l’application : accueil, leçon servo SG90 et leçon moteurs DC & L298N.',
      'c1.title': 'Accueil — vue d’ensemble',
      'c1.sub': 'Parcours d’apprentissage',
      'c1.desc': 'L’interface de l’application à l’ouverture : identité, parcours d’apprentissage et accès rapide à la première leçon ou au téléchargement.',
      'c1.alt': 'Aperçu animé de la page d’accueil d’ILY@5v999 : logo, parcours d’apprentissage et cartes des leçons servo SG90 et moteurs DC · L298N',
      'c2.title': 'Leçon 07 — Servo SG90 : un mouvement précis',
      'c2.sub': 'Simulateur interactif',
      'c2.desc': 'Faites glisser le curseur pour changer l’angle du servo de 0° à 180°, et observez la barrière tourner, la largeur d’impulsion PWM et la consigne se mettre à jour en direct.',
      'c2.alt': 'Aperçu animé de la leçon Servo SG90 dans ILY@5v999 : le curseur passe de 0° à 180°, l’angle du servo et le signal PWM évoluent',
      'c3.title': 'Leçon 08 — Moteurs DC et pont L298N : le robot en mouvement',
      'c3.sub': 'Programme automatique',
      'c3.desc': 'Lancez le programme automatique : le robot avance, recule et tourne à gauche et à droite pendant que l’état des broches et la lecture du pont L298N se mettent à jour en temps réel.',
      'c3.alt': 'Aperçu animé de la leçon Moteurs DC et pont L298N dans ILY@5v999 : lancement du programme automatique et déplacements du robot',
      'band.title': 'Prêt à commencer ?',
      'band.text': 'Téléchargez l’application sur votre PC et commencez par la première leçon : servo SG90, puis moteurs DC et pont L298N.',
      'footer.copy': '© 2026 ILY@5v999 — Tous droits réservés.',
      'footer.shots': 'Aperçus'
    },

    en: {
      'title': 'ILY@5v999 — Learn Robotics with Arduino UNO | SG90 & L298N',
      'desc': 'ILY@5v999 is an interactive app for learning robotics with Arduino UNO: SG90 servo, DC motors and L298N bridge, live simulators, quizzes and hands-on projects. Free on Windows.',
      'brand.tag': 'Robotics lab',
      'skip': 'Skip to previews',
      'ig.aria': 'Instagram account ilyasv999',
      'repo.aria': 'Source code on GitHub',
      'lang.aria': 'Choose language',
      'theme.aria': 'Toggle dark mode',
      'hero.kicker': 'Desktop app · Windows 10/11 · Free',
      'hero.h1': 'From an idea… to a moving robot.',
      'hero.lead': 'An interactive app for learning robotics with Arduino UNO: SG90 servo, DC motors and L298N bridge — simplified lessons, live simulators, quizzes and hands-on projects.',
      'cta.label': 'Download for Windows',
      'cta.note': 'Version 1.5.0 · 64-bit · ≈ 214 MB',
      'cta.aria': 'Download the ILY@5v999 app for Windows (exe file)',
      'chip1': '4 languages: Arabic, Darija, French, English',
      'chip2': 'Live simulators and interactive quizzes',
      'chip3': 'Works offline after installation',
      'show.kicker': 'App preview',
      'show.title': 'Three live previews… exactly what you’ll find inside the app',
      'show.lead': 'The images below are animated (GIF) and captured straight from the app: home, SG90 servo lesson, and DC motors & L298N lesson.',
      'c1.title': 'Home — overview',
      'c1.sub': 'Learning path',
      'c1.desc': 'The app’s interface on first open: branding, learning path, and quick access to the first lesson or the download.',
      'c1.alt': 'Animated preview of the ILY@5v999 home page: logo, learning path and lesson cards for the SG90 servo and DC motors · L298N',
      'c2.title': 'Lesson 07 — SG90 servo: precise motion',
      'c2.sub': 'Interactive simulator',
      'c2.desc': 'Drag the slider to change the servo angle from 0° to 180°, and watch the barrier arm turn, the PWM pulse width change and the control signal update live.',
      'c2.alt': 'Animated preview of the SG90 servo lesson in ILY@5v999: dragging the slider from 0° to 180°, rotating the servo and updating the PWM signal',
      'c3.title': 'Lesson 08 — DC motors & L298N bridge: the moving robot',
      'c3.sub': 'Automatic program',
      'c3.desc': 'Run the automatic program and watch the robot drive forward, backward, left and right while pin states and the L298N bridge readout update in real time.',
      'c3.alt': 'Animated preview of the DC motors & L298N lesson in ILY@5v999: running the automatic program and watching the robot move',
      'band.title': 'Ready to start?',
      'band.text': 'Download the app on your PC and start with lesson one: the SG90 servo, then DC motors and the L298N bridge.',
      'footer.copy': '© 2026 ILY@5v999 — All rights reserved.',
      'footer.shots': 'Previews'
    }
  };

  var LOCALES = { ar: 'ar_MA', ma: 'ar_MA', fr: 'fr_FR', en: 'en_US' };
  var LTR = { fr: true, en: true };
  var root = document.documentElement;
  root.classList.add('js');

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  function meta(sel) { return document.querySelector(sel); }
  function setMeta(sel, value) { var el = meta(sel); if (el) el.setAttribute('content', value); }

  /* ------------------------------ i18n ------------------------------ */
  var langSelect = document.getElementById('langSelect');

  function applyLang(lang) {
    if (!I18N[lang]) lang = 'ar';
    var d = I18N[lang];
    var dir = LTR[lang] ? 'ltr' : 'rtl';

    root.setAttribute('lang', lang);
    root.setAttribute('dir', dir);
    document.title = d['title'];

    // keep the text of the <html lang="ar"> h1 brand badge readable in LTR layouts
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n-alt')];
      if (v != null) el.setAttribute('alt', v);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });

    setMeta('meta[name="description"]', d['desc']);
    setMeta('meta[property="og:title"]', d['title']);
    setMeta('meta[property="og:description"]', d['desc']);
    setMeta('meta[property="og:locale"]', LOCALES[lang] || 'ar_MA');
    setMeta('meta[name="twitter:title"]', d['title']);
    setMeta('meta[name="twitter:description"]', d['desc']);

    if (langSelect) langSelect.value = lang;
    store.set('ily.landing.lang', lang);
  }

  if (langSelect) {
    langSelect.addEventListener('change', function () { applyLang(langSelect.value); });
  }
  var savedLang = store.get('ily.landing.lang');
  applyLang(I18N[savedLang] ? savedLang : 'ar');

  /* ------------------------------ theme ------------------------------ */
  var themeBtn = document.getElementById('themeBtn');

  function applyTheme(theme) {
    var dark = theme === 'dark';
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (themeBtn) themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    store.set('ily.landing.theme', dark ? 'dark' : 'light');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  /* ------------------------------ reveal on scroll ------------------------------ */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
      reveals.forEach(function (el) { io.observe(el); });
      // safety net: if an element already on screen was somehow missed, reveal it
      window.setTimeout(function () {
        reveals.forEach(function (el) {
          if (el.classList.contains('in')) return;
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) { el.classList.add('in'); io.unobserve(el); }
        });
      }, 1200);
    }
  }
})();
