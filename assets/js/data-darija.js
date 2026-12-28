/* =========================================================
   ILY@5v999 — Moroccan Darija (الدارجة المغربية) translation pack
   Attaches `.ma` to UI strings, glossary, lessons & options.
   Anything without `.ma` gracefully falls back to `.ar` via L().
   ========================================================= */
(function applyDarija() {
  const setMa = (obj, txt) => { if (obj && typeof obj === 'object' && !Array.isArray(obj)) obj.ma = txt; };
  const mapUI = (dict) => {
    Object.keys(dict).forEach(k => {
      if (Array.isArray(dict[k]) && Array.isArray(UI[k])) {
        dict[k].forEach((txt, i) => setMa(UI[k][i], txt));
      } else {
        setMa(UI[k], dict[k]);
      }
    });
  };

  /* ---------- Shell · sidebar · topbar · common ---------- */
  mapUI({
    'brand.tag': 'مختبر الروبوتيك',
    'side.learn': 'طريق التعلّم',
    'side.practice': 'تدرّب وطبّق',
    'side.overview': 'نظرة عامة',
    'side.overviewSub': 'بدا من هنا',
    'side.lesson1': 'السيرفو SG90',
    'side.lesson1Sub': 'حركة مضبوطة',
    'side.lesson2': 'الموطورات DC و L298N',
    'side.lesson2Sub': 'روبوت كيتحرّك',
    'side.projects': 'الورشة التطبيقية',
    'side.quizzes': 'الاختبارات',
    'side.glossary': 'قاموس الكلمات',
    'side.progressTitle': 'فين وصلتي',
    'side.progressCount': '{done} من 2 دروس كمّلتيهم',
    'side.progressCountZero': 'مازال ما بديتي تا درس',
    'side.progressCountAll': 'كمّلتي الدروس بجوج! واجد للامتحان اللّخر',
    'side.reset': 'عاود بدا من الزيرو',
    'side.resetConfirm': 'واش بصح بغيتي تمسح التقدّم ونتائج الاختبارات اللي محفوظين؟ راه ما تقدرش ترجّعهم.',
    'side.footer': 'Arduino UNO · تعلّم بالتجربة',
    'side.closeMenu': 'سدّ القائمة',

    'topbar.menu': 'حلّ القائمة',
    'topbar.lang': 'بدّل اللغة',
    'topbar.themeToDark': 'دوز للوضع الليلي',
    'topbar.themeToLight': 'دوز للوضع النهاري',
    'topbar.homeEyebrow': 'مسار Arduino تفاعلي',
    'topbar.homeTitle': 'نظرة عامة',
    'topbar.learnEyebrow': 'طريق التعلّم',
    'topbar.practiceEyebrow': 'تدرّب وطبّق',
    'topbar.quizEyebrow': 'جرّب راسك',
    'topbar.quizTitle': 'الاختبارات',
    'topbar.examTitle': 'الامتحان الشامل',

    'common.minutes': '{n} دقيقة',
    'common.questions': '{n} أسئلة',
    'common.components': 'البياس اللي خاصك',
    'common.duration': 'الوقت التقريبي',
    'common.level': 'المستوى',
    'common.quizMeta': 'كويز خفيف',
    'common.startLesson': 'بدا الدرس',
    'common.continueLesson': 'كمّل الدرس',
    'common.reviewLesson': 'عاود راجع الدرس',
    'common.openProject': 'حلّ المشروع',
    'common.close': 'سدّ',
    'common.copy': 'نسخ الكود',
    'common.copied': 'تنسخ!',
    'common.backHome': 'رجع للبداية',
    'common.backQuizzes': 'كاع الاختبارات',
    'common.all': 'كولشي',
    'common.servoCat': 'السيرفو SG90',
    'common.motorsCat': 'الموطورات DC و L298N',
    'common.lessonOf': 'الدرس {n}',
    'common.inThisLesson': 'فهاد الدرس',
    'common.explore': 'شوف شنو كاين',
    'footer.note': 'ILY@5v999 · تجربة تعليمية ساهلة وتفاعلية على السيرفو SG90 و L298N مع Arduino UNO.',

    /* ---------- Home page ---------- */
    'home.eyebrow': 'مسار تفاعلي · Arduino UNO',
    'home.titleA': 'من فكرة… لـ',
    'home.titleHl': 'روبوت كيتحرّك.',
    'home.lead': 'تعلّم كيفاش تتحكّم فالحركة بجوج دروس ساهلين: السيرفو SG90 باش تتحكّم فالزاوية بالضبط، و L298N باش تحرّك الروبوت. قرا، جرّب فالمحاكي، ومن بعد اختبر راسك.',
    'home.cta1': 'بدا الدرس اللوّل',
    'home.cta2': 'شوف المشاريع',
    'home.statLessons': 'دروس تفاعلية',
    'home.statSims': 'محاكيات مباشرين',
    'home.statProjects': 'مشاريع تطبيقية',
    'home.heroBadge1': 'السيرفو SG90',
    'home.heroBadge2': 'كارط L298N',
    'home.heroChip': 'إشارة PWM · 50 Hz',
    'home.pathEyebrow': 'المسار ديالك',
    'home.pathTitle': 'جوج دروس، رحلة وحدة من الفكرة للحركة.',
    'home.pathLead': 'كل درس فيه ربعة ديال المحطات: تفهم المشكل، تجرّب الفكرة، تقرا الكود، وتختبر راسك.',
    'home.lessonDone': 'كمّلتي الدرس',
    'home.lessonNotStarted': 'مازال ما بديتيهش',
    'home.quizPassed': 'أحسن نقطة: {score}/{total}',
    'home.cardMeta1': 'درس تفاعلي',
    'home.cardMeta2': 'محاكي + كود',
    'home.skillsEyebrow': 'شنو غادي تعلّم',
    'home.skillsTitle': 'شنو غادي تعرف دير فلخّر؟',
    'home.skillsLead': 'غادي دوز من فهم البياسة حتى لبرمجة حركة كاملة، خطوة بخطوة بلا حفاظة.',
    'home.skills': [
      'تشرح شنو هو السيرفو وفوقاش تستعملو',
      'تضبط زاوية من 0° حتى لـ 180° بالضبط',
      'تربط السيرفو مع 5V آمنة بلا ما تحرق الأردوينو',
      'تتحكّم فالاتجاه والسرعة ديال موطور DC',
      'تربط L298N وتقرا جدول الحقيقة بسهولة',
      'تبرمج حركات روبوت كاملين وتجرّبهم'
    ],
    'home.stepsEyebrow': 'كيفاش كتقرى هنا',
    'home.stepsTitle': 'كتعلّم بالتجربة، ماشي بالحفاظة.',
    'home.ctaTitle': 'واجد تبرمج حركة الروبوت الجاي ديالك؟',
    'home.ctaText': 'بدا بالسيرفو، ومن بعد دوز للموطورات DC. وفلخّر جرّب الامتحان الشامل باش تجمع كولشي.',
    'home.ctaButton': 'دوز للامتحان الشامل',
    'home.ctaGhost': 'شوف قاموس الكلمات',

    /* ---------- Lessons · code · wiring ---------- */
    'lesson.crumb': 'الدروس',
    'lesson.tabProblem': 'المشكل',
    'lesson.tabConcepts': 'المفاهيم',
    'lesson.tabWiring': 'التركيب',
    'lesson.tabCode': 'الكود',
    'lesson.tabSim': 'المحاكي',
    'lesson.tabExamples': 'تطبيقات',
    'lesson.tabSummary': 'الخلاصة',
    'lesson.tabQuiz': 'الكويز',
    'lesson.heroSim': 'جرّب المحاكي',
    'lesson.heroQuiz': 'اختبر راسك',
    'lesson.completed': 'كمّلتي هاد الدرس',
    'lesson.completeTitle': 'وصلتي للّخر ديال الدرس!',
    'lesson.completeText': 'إلى كنتي قادر تشرح الفكرة ودوزتي الكويز، راه الدرس مفهوم مزيان. علّم عليه باش تبان ليك نسبة التقدّم.',
    'lesson.completeBtn': 'كمّلت هاد الدرس',
    'lesson.completeDone': 'درس مكتمل ✓',
    'lesson.nextLesson': 'الدرس الجاي: الموطورات DC و L298N',
    'lesson.backHome': 'رجع للمسار',
    'code.explainTitle': 'شنو كيدير هاد الكود؟',
    'code.tipTitle': 'تذكير مهم',
    'code.copy': 'نسخ الكود',
    'code.copied': 'تنسخ!',
    'wiring.hint': 'كليكي على أي خيط ولا سطر فالجدول باش تعرف الدور ديالو.',
    'wiring.tableSignal': 'الإشارة',
    'wiring.tableArduino': 'بروش الأردوينو',
    'wiring.tableModule': 'طرف الكارط',
    'wiring.tableRole': 'الدور',
    'wiring.diagramTitle': 'مخطط التوصيل',
    'wiring.partsTitle': 'شنو غادي تحتاج',
    'wiring.tipTitle': 'قاعدة ديال الأمان',
    'wiring.checklistTitle': 'خطوات التركيب فالواقع',

    /* ---------- Simple layer & FAQ ---------- */
    'simple.tag': 'بالمختصر المفيد',
    'faq.kicker': 'باش تفهم كثر',
    'faq.title': 'أسئلة كيسوّلها كل واحد',
    'faq.lead': 'أجوبة ساهلة على الأسئلة اللي كتبان ديما من بعد الدرس: «علاش؟» و«شنو يوقع إلى…؟».',

    /* ---------- Servo simulator ---------- */
    'sim.manualMode': 'تحكّم بيديك',
    'sim.codeMode': 'شغّل الكود',
    'sim.targetAngle': 'زاوية السيرفو',
    'sim.pulseWidth': 'طول النبضة',
    'sim.sliderLabel': 'جرّ باش تبدّل الزاوية',
    'sim.presetsLabel': 'زوايا واجدين',
    'sim.runCode': 'شغّل الكود',
    'sim.stopCode': 'وقّف التشغيل',
    'sim.manualHint': 'جرّ السلايدر ولا اختار زاوية وشوف الحاجز كيتحرّك.',
    'sim.pressRun': 'برك على «شغّل الكود» باش تشوف الحاجز خدام كيما فالبرنامج.',
    'sim.runningNow': 'الكود خدام دابا…',
    'sim.gateClosed': 'الحاجز مسدود',
    'sim.gateOpen': 'الحاجز محلول',
    'sim.gateMid': 'فالوسط',
    'sim.scopeTitle': 'نبضة التحكّم PWM',
    'sim.scopeHigh': 'طالع',
    'sim.scopeLow': 'هابط',
    'sim.scopePeriod': 'الدورة كاملة: 20ms (50Hz)',
    'sim.formulaTitle': 'كيفاش كتحسب الزاوية؟',
    'sim.speedNote': 'الانتظار هنا مقصّر شوية غير باش التجربة تكون سريعة.',
    'sim.stepClosed': 'سدّ الحاجز',
    'sim.stepOpen': 'حلّ الحاجز',
    'sim.stepWaitOpen': 'تسنا 3 ثواني',
    'sim.stepWaitClosed': 'تسنا جوج ثواني',

    /* ---------- Motor simulator ---------- */
    'sim.presetMode': 'أوامر واجدين',
    'sim.manualModeMotors': 'كل موطور بوحدو',
    'sim.speed': 'السرعة (PWM)',
    'sim.moveForward': 'للقدّام',
    'sim.moveBackward': 'للّور',
    'sim.turnLeft': 'دور لليسار',
    'sim.turnRight': 'دور لليمين',
    'sim.stopMove': 'وقّف',
    'sim.demoRun': 'شغّل البرنامج',
    'sim.demoStop': 'وقّف البرنامج',
    'sim.direction': 'الاتجاه',
    'sim.motorA': 'الموطور A',
    'sim.motorB': 'الموطور B',
    'sim.leftWheel': 'الروضة اليسرى',
    'sim.rightWheel': 'الروضة اليمنى',
    'sim.dirForward': 'للقدّام',
    'sim.dirStop': 'ستوب',
    'sim.dirBackward': 'للّور',
    'sim.pinsLive': 'قراءة المنافذ دابا',
    'sim.statusForward': 'الروبوت غادي للقدّام',
    'sim.statusBackward': 'الروبوت راجع للّور',
    'sim.statusLeft': 'الروبوت كيدور لليسار',
    'sim.statusRight': 'الروبوت كيدور لليمين',
    'sim.statusStop': 'الروبوت واقف',
    'sim.statusZero': 'السرعة 0 · الموطورات ما واصلهمش الضو',
    'sim.statusDemo': 'البرنامج خدام بوحدو…',
    'sim.speedZeroNote': 'ملي كتكون السرعة 0، الموطورات كيوقفو وخا الاتجاه يكون مفعّل.',
    'sim.manualIntro': 'كل موطور عندو اتجاه وسرعة بوحدو. بدّل A و B وشوف كيفاش كيتحرّك الروبوت.',
    'sim.presetIntro': 'اختار أمر ولا شغّل البرنامج، وشوف شنو طاري للمنافذ.',
    'sim.motorLeft': 'يسار',
    'sim.motorRight': 'يمين',
    'sim.stageMove': 'حركة الروبوت',
    'sim.pwmSpeed': 'السرعة',

    /* ---------- Projects ---------- */
    'projectsPage.eyebrow': 'الورشة التطبيقية',
    'projectsPage.title': 'ستة ديال المشاريع باش تطبّق داكشي فالواقع.',
    'projectsPage.lead': 'كل مشروع فيه الفكرة، البياس، الخطوات، الكود كامل، وتحدّي باش تزيد تطورو. بدا بالمشروع ديال درسك وجرّب الباقي.',
    'projectsPage.count': '{n} مشاريع',
    'projectsPage.empty': 'ما كاين حتى مشروع فهاد التصنيف.',
    'projectsPage.noteTitle': 'قبل ما تشغّل أي موطور…',
    'projectsPage.noteText': 'ديما تأكد من GND المشترك، ومن أن الموطورات ما كيتغدّاوش مباشرة من الأردوينو. بدا بالسرعة 150–180 ومن بعد زيد بشوية بشوية.',
    'project.lessonTag': 'الدرس {n}',
    'project.components': 'البياس اللي خاصك',
    'project.steps': 'خطوات الخدمة',
    'project.code': 'الكود كامل',
    'project.challengeTitle': 'زيد طوّر الفكرة',
    'project.close': 'سدّ المشروع',
    'project.estimated': 'الوقت التقريبي',
    'project.difficulty': 'الصعوبة',

    /* ---------- Quizzes & Hub ---------- */
    'quiz.questionOf': 'السؤال {i} من {n}',
    'quiz.score': 'النقط',
    'quiz.correct': 'برافو! جواب صحيح.',
    'quiz.wrong': 'ماشي هادا الجواب الصحيح.',
    'quiz.next': 'السؤال الجاي',
    'quiz.showResult': 'شوف النتيجة',
    'quiz.review': 'راجع الأجوبة',
    'quiz.retry': 'عاود جرّب',
    'quiz.resultExcellent': 'ممتاز تبارك الله! راك ضابط الدرس.',
    'quiz.resultGood': 'خدمة زوينة! قريب بزاف.',
    'quiz.resultRetry': 'ماشي مشكل، عاود راجع شوية وعاود جرّب.',
    'quiz.resultText': 'جاوبتي صحيح على {score} من {total} أسئلة. قرا الشرح لتحت وعاود جرّب إلى بغيتي.',
    'quiz.yourAnswer': 'جوابك: {answer}',
    'quiz.correctAnswer': 'الجواب الصحيح: {answer}',
    'quiz.shortCorrect': 'صحيح',
    'quiz.shortWrong': 'غلط',
    'quiz.best': 'أحسن نقطة: {score}/{total}',
    'quiz.bestShort': 'أحسن نقطة',
    'quiz.attempts': '{n} محاولة',
    'quiz.noBest': 'مازال ما جرّبتيش',
    'quiz.inProgress': 'خدام فيه',
    'quiz.start': 'بدا الكويز',
    'quiz.restart': 'عاود الكويز',
    'quiz.continue': 'كمّل الكويز',
    'quiz.backQuizzes': 'كاع الاختبارات',
    'quiz.relatedLesson': 'راجع الدرس اللي معاه',
    'quiz.correctIs': 'الصحيح: {answer}',
    'hub.eyebrow': 'جرّب راسك',
    'hub.title': 'أسئلة خفاف، وفهم صحيح.',
    'hub.lead': 'كل سؤال عندو تصحيح فالحين وشرح ساهل. عاود شحال ما بغيتي: كنحتافظو غير بأحسن نقطة.',
    'hub.examEyebrow': 'التحدّي اللّخر',
    'hub.examTitle': 'الامتحان الشامل',
    'hub.examText': '10 أسئلة كيجمعو ما بين السيرفو SG90 والموطورات DC و L298N. واش تقدر تفوت 80%؟',
    'hub.examBtn': 'بدا الامتحان الشامل',
    'hub.examRetake': 'عاود الامتحان الشامل',
    'hub.tipTitle': 'كيفاش تستافد مزيان؟',
    'hub.tipText': 'ما تشوفش غير فالنقطة: قرا علاش غلطتي، ومن بعد رجع لقسم المفاهيم ولا المحاكي. الفهم أهم من النقطة.',
    'hub.questionsCount': '{n} أسئلة',
    'hub.lesson07': 'كويز الدرس 07',
    'hub.lesson08': 'كويز الدرس 08',

    /* ---------- Glossary ---------- */
    'glossary.eyebrow': 'قاموس الكلمات',
    'glossary.title': 'كل مصطلح فجملة وحدة.',
    'glossary.lead': 'قلّب على أي كلمة لقيتيها فالدروس، ولا فلترهم على حساب الدرس. التعاريف قصار ومفهومين.',
    'glossary.searchPlaceholder': 'قلّب على شي كلمة… بحال PWM ولا جسر H',
    'glossary.all': 'كاع المصطلحات',
    'glossary.servo': 'مصطلحات السيرفو',
    'glossary.motors': 'مصطلحات الموطورات',
    'glossary.count': '{n} مصطلح',
    'glossary.empty': 'ما لقينا والو كيشبه لبحثك. جرّب كلمة أخرى ولا بالفرنسية/الإنجليزية.',
    'glossary.related': 'عندو علاقة بـ',
    'glossary.terms': 'مصطلحات',

    /* ---------- Options · Search · Notes ---------- */
    'top.search': 'بحث سريع',
    'top.notes': 'الملاحظات ديالي',
    'top.fullscreen': 'شاشة كاملة',
    'top.exitFullscreen': 'خرج من الشاشة الكاملة',
    'top.settings': 'الإعدادات والخيارات',
    'ig.follow': 'تابعني فـإنستغرام',
    'dl.btn': 'حمّل التطبيق لويندوز',
    'dl.short': 'تحميل التطبيق',
    'dl.aria': 'تحميل ILY@5v999.exe لويندوز (نسخة تخدم بلا إنترنت)',
    'opt.title': 'إعدادات التطبيق',
    'opt.sub': 'عدّل الشكل والراحة والبيانات كيما عجبك — كولشي كيتحفظ بوحدو.',
    'opt.secAppear': 'الشكل والقراءة',
    'opt.theme': 'الوضع',
    'opt.themeLight': 'نهاري',
    'opt.themeDark': 'ليلي',
    'opt.accent': 'اللون الأساسي',
    'opt.accentOrange': 'برتقالي',
    'opt.accentTeal': 'فيروزي',
    'opt.accentViolet': 'بنفسجي',
    'opt.accentOcean': 'أزرق',
    'opt.font': 'حجم الكتبة',
    'opt.fontSm': 'صغير',
    'opt.fontMd': 'عادي',
    'opt.fontLg': 'كبير',
    'opt.secExp': 'التجربة والتعلّم',
    'opt.sound': 'الأصوات',
    'opt.soundSub': 'أصوات احترافية ناعمة فكل ضغطة وتنقّل وكويز ونسخ كود',
    'opt.soundPack': 'نوع الأصوات',
    'opt.packStudio': 'ستوديو',
    'opt.packMarimba': 'ماريمبا',
    'opt.packMinimal': 'هادئ',
    'opt.testSound': 'جرّب',
    'opt.motion': 'نقص الحركة',
    'opt.motionSub': 'وقّف الأنيماسيون باش تريح عينيك وتصفح خفيف',
    'opt.simple': 'بيّن صناديق «بالمختصر»',
    'opt.simpleSub': 'ملخص ساهل كيبان تحت عنوان كل فقرة فالدرس',
    'opt.on': 'مفعّل',
    'opt.off': 'مطفي',
    'opt.secTools': 'الأدوات والبيانات',
    'opt.print': 'طباعة / PDF',
    'opt.export': 'صدّر التقدّم',
    'opt.import': 'رجّع نسخة محفوظة',
    'opt.resetPrefs': 'رجّع الإعدادات',
    'opt.resetAll': 'مسح التقدّم',
    'opt.importOk': 'ترجّعات البيانات ديالك بنجاح!',
    'opt.importErr': 'هاد الملف ما خدامش ولا فيه مشكل.',
    'opt.exportOk': 'تحفظات نسخة من التقدّم والملاحظات ديالك.',
    'opt.prefsResetOk': 'رجعنا الإعدادات كيفما كانو فالأوّل.',
    'opt.fsFallback': 'برك على F11 باش دير شاشة كاملة.',
    'opt.secKeys': 'اختصارات الكلافيي',
    'opt.keySearch': 'بحث سريع',
    'opt.keySettings': 'حلّ الإعدادات',
    'opt.keyNotes': 'حلّ الملاحظات',
    'opt.keyFull': 'شاشة كاملة',
    'opt.keyReload': 'عاود شارجي',
    'opt.keyClose': 'سدّ النافذة',
    'search.title': 'بحث سريع فالتطبيق',
    'search.placeholder': 'قلّب على درس، مشروع، مصطلح ولا كويز...',
    'search.empty': 'ما لقينا والو على «{q}».',
    'search.hint': 'كتب باش تقلّب · Enter باش تحل · Esc باش تسدّ',
    'search.catLesson': 'درس',
    'search.catProject': 'مشروع',
    'search.catQuiz': 'كويز',
    'search.catGlossary': 'مصطلح',
    'notes.title': 'الملاحظات ديالي',
    'notes.sub': 'قيّد الأفكار ديالك، أرقام البروشات ولا شي تذكير — كيتحفظ بوحدو هنا.',
    'notes.placeholder': 'مثال:\n- SG90: خيط الإشارة → D9\n- ما تنساش GND المشترك مع الباطري!',
    'notes.saved': 'محفوظ بوحدو',
    'notes.chars': '{n} حرف',
    'notes.copy': 'نسخ',
    'notes.download': 'تحميل .txt',
    'notes.clear': 'مسح',
    'notes.clearConfirm': 'واش بصح بغيتي تمسح كاع الملاحظات ديالك؟',
    'notes.copied': 'تنسخو الملاحظات!',
    'notes.downloaded': 'تحمل ملف الملاحظات.',
    'tts.short': 'قرا بصوت',
    'tts.heroListen': 'اسمع الدرس',
    'tts.btn': 'قرا الصفحة كاملة بصوت',
    'tts.btnTip': 'قرا كولشي اللي كاين فهاد الصفحة بصوت',
    'tts.playing': 'كيقرا دابا…',
    'tts.paused': 'موقّف مؤقتًا',
    'tts.pause': 'وقّف شوية',
    'tts.resume': 'كمّل القراءة',
    'tts.stop': 'سدّ',
    'tts.prev': 'اللّي قبلها',
    'tts.next': 'اللّي من بعدها',
    'tts.speed': 'سرعة القراءة',
    'tts.loading': 'كنجهّزو الصوت…',
    'tts.neural': 'صوت طبيعي مدمج',
    'tts.builtin': 'صوت مدمج',
    'tts.engineError': 'ما قدرناش نشغّلو الصوت المدمج. تشيك واش ملفات التطبيق كاملين.',
    'tts.empty': 'ما كاين والو باش يتقرا فهاد الصفحة.',
    'tts.unsupported': 'المتصفّح ما كيدعمش القراءة الصوتية.',
    'tts.noVoice': 'ما كاين حتى صوت مثبّت ديال «{lang}» فـ Windows، والصوت المدمج ما دارش الخدمة. زيدو من: الإعدادات ← الوقت واللغة ← الكلام (Speech).',
    'tts.langAr': 'العربية',
    'tts.langMa': 'الدارجة المغربية / العربية',
    'tts.langFr': 'الفرنسية',
    'tts.langEn': 'الإنجليزية'
  });

  /* ---------- Home steps ---------- */
  if (typeof HOME !== 'undefined' && Array.isArray(HOME.steps)) {
    const maSteps = [
      ['فهم المشكل', 'كنبداو بسؤال من الواقع: كيفاش كيتحلّ الحاجز بوحدو؟ وكيفاش كيتحرّك الروبوت؟'],
      ['جرّب فالمحاكي', 'بدّل الزاوية ولا السرعة وشوف النتيجة قبل ما تقيس حتى خيط.'],
      ['قرا الكود', 'كل سطر مشروح بالدارجة الساهلة، وشنو كيدير فكل بياسة.'],
      ['اختبر راسك', 'أسئلة قصار بتصحيح فالحين وشرح، ومن بعد مشاريع باش تطوّر الفكرة.']
    ];
    HOME.steps.forEach((s, i) => {
      if (maSteps[i]) { setMa(s.t, maSteps[i][0]); setMa(s.d, maSteps[i][1]); }
    });
  }

  /* ---------- Lesson hero & plain-words callouts ---------- */
  if (typeof SERVO !== 'undefined') {
    setMa(SERVO.level, 'مبتدئ');
    setMa(SERVO.title, 'السيرفو SG90: حركة مضبوطة');
    setMa(SERVO.subtitle, 'تعلّم كيفاش تطلّع الحاجز وتوقّفو فالزاوية اللي بغيتي بالضبط، غير بـ PWM ومكتبة Servo.');
    setMa(SERVO.heroKicker, 'الوضعية: حاجز ديال الباركينغ أوتوماتيكي');
    if (SERVO.simple) {
      setMa(SERVO.simple.problem, 'المشكل ساهل: موطور عادي كيدور بلا ما يوقف، حنا بغينا ذراع يوقف بالضبط فـ 90°. السيرفو كيدير هادشي: غير كتطلب منو الزاوية، كيمشي ليها ويبقى واقف فيها.');
      setMa(SERVO.simple.concepts, 'تخيّل السيرفو بحال ذراع كيعقل على البلاصة: كل زاوية عندها نبضة بطول مختلف. 0° نبضة قصيرة (1ms)، 90° فالوسط (1.5ms)، و180° طويلة (2ms). هاد النبضة كتعاود 50 مرة فالثانية.');
      setMa(SERVO.simple.wiring, 'ثلاثة ديال الخيوط فقط: الإشارة كتدّى لـ D9، الضو كيجي من 5V خارجية، و GND كيربط كولشي. القاعدة الذهبية: الأردوينو كيعطي الأوامر، ماشي هو اللي كيغذّي الموطور.');
      setMa(SERVO.simple.code, 'البرنامج بحال قصة ديال ربعة دالخطوات: سدّ (0°)، تسنا، حلّ (90°)، تسنا، وعاود سدّ. attach كتجهّز السيرفو على البروش 9، و write كتطلب الزاوية.');
      setMa(SERVO.simple.sim, 'جرّ السلايدر وشوف: كلما كبرت الزاوية كتطوال النبضة الصفراء (PWM) وكيطلع الذراع. جرّب حتى «شغّل الكود» باش تشوفو خدام بحال الواقع.');
      setMa(SERVO.simple.examples, 'نفس الفكرة (زاوية + PWM) كتخدم فالحاجز، الباب الذكي، والمتتبّع الشمسي. اللي كيتبدّل غير «فوقاش» نطلبو من السيرفو يتحرّك.');
      setMa(SERVO.simple.summary, 'إلى عقلت غير على حاجة وحدة هي هادي: الزاوية ← طول النبضة ← PWM على D9، مع 5V خارجية و GND مشترك.');
    }
  }
  if (typeof MOTORS !== 'undefined') {
    setMa(MOTORS.level, 'مبتدئ');
    setMa(MOTORS.title, 'الموطورات DC و L298N: الروبوت المتحرّك');
    setMa(MOTORS.subtitle, 'تعلّم كيفاش تدور جوج موطورات فجوج اتجاهات وتتحكّم فسرعتهم بأمان، ومن بعد دير حركات روبوت كاملين.');
    setMa(MOTORS.heroKicker, 'الوضعية: روبوت بجوج رويضات');
    if (MOTORS.situation) {
      setMa(MOTORS.situation.kicker, 'المشكل اللي بغينا نحلو');
      setMa(MOTORS.situation.title, 'روبوت خاصّو يمشي لقدّام، يرجع للّور، ويدور');
      setMa(MOTORS.situation.story, 'تخيّل روبوت صغير بجوج رويضات. بغيناه يتقدّم، يرجع، يدور يمين ويسار، ويوقف ملي نطلبو منو. المشكل هو البروشات ديال الأردوينو ضعاف بزاف باش يغذّيو الموطورات مباشرة.');
      setMa(MOTORS.situation.mission, 'كيفاش نتحكّمو فاتجاه وسرعة جوج موطورات DC بأمان باستعمال الأردوينو و L298N؟');
    }
    if (MOTORS.simple) {
      setMa(MOTORS.simple.problem, 'موطور DC عادي كيعرف غير «دور» ولا «وقّف». الكارط L298N هي الشيف ديالو: كتشغّل كل موطور فالاتجاه اللي بغينا وكتعطيه الضو ديالو باش الأردوينو ما يتعبش.');
      setMa(MOTORS.simple.concepts, 'الموطور ما كيفهمش «قدّام» ولا «لور»، كيفهم غير منين كيدخل الضو ومنين كيخرج. قلب الخيوط كيدور فالاتجاه الآخر! والسرعة كتتحكّم فيها بـ PWM على ENA و ENB.');
      setMa(MOTORS.simple.wiring, 'خيوط التحكّم من الأردوينو (ENA, IN1, IN2, IN3, IN4, ENB)، الموطورات على OUT1/OUT2 و OUT3/OUT4، باطري 6–9V على 12V و GND، و GND مشترك، مع نزع الكافاليي ديال ENA/ENB.');
      setMa(MOTORS.simple.code, 'analogWrite على ENA و ENB كيتحكّم فالسرعة (من 0 لـ 255)، و digitalWrite على IN1 و IN2 كيختار الاتجاه.');
      setMa(MOTORS.simple.sim, 'فالمحاكي اختار أوامر واجدين ولا تحكّم فكل موطور بوحدو، وراقب البروشات لتحت.');
      setMa(MOTORS.simple.examples, 'المشاريع كاملين كيستعملو نفس الوصفة: L298N + جوج موطورات + باطري، غير الكود هو اللي كيبدّل الطريقة.');
      setMa(MOTORS.simple.summary, 'الخلاصة فـ 3 سطور: الأردوينو كيفكّر و L298N كيغذّي، IN1/IN2 للاتجاه و ENA/ENB للسرعة، و ديما GND مشترك.');
    }
  }

  /* ---------- Glossary terms in Darija ---------- */
  if (typeof GLOSSARY !== 'undefined' && Array.isArray(GLOSSARY)) {
    const gMap = {
      servo: ['سيرفو (Servomoteur)', 'موطور كتطلب منو يمشي لزاوية معيّنة ويبقى شادّها، بحال الذراع ديال الحاجز.'],
      sg90: ['SG90', 'سيرفو صغير ومشهور بزاف، كيخدم بـ 5V وكيدور غير ما بين 0° و180°.'],
      pwm: ['PWM (عرض النبضة)', 'إشارة سريعة: طول النبضة كيتحكّم فزاوية السيرفو، ونسبتها كتتحكّم فسرعة موطور DC.'],
      pulse: ['طول النبضة', 'شحال كتبقى النبضة طالعة وسط الدورة: 1ms ≈ 0°، 1.5ms ≈ 90°، 2ms ≈ 180°.'],
      period: ['الدورة (20ms)', 'الوقت كامل باش كتعاود نبضة السيرفو، يعني 20ms أو 50Hz.'],
      signal: ['إشارة التحكّم', 'غير معلومة صغيرة كيصيفطها الأردوينو باش يحدّد الزاوية ولا الاتجاه. ما كتغذّيش الموطور.'],
      gnd: ['GND المشترك', 'تربط السالب (GND) ديال الأردوينو والباطري والكارط مجموعين باش يفهمو بعضياتهم.'],
      extpower: ['باطري / تغذية خارجية', 'مصدر ضو منفصل للموطورات (5V للسيرفو، 6–9V للموطورات DC) باش نحميو الأردوينو.'],
      dcmotor: ['موطور DC', 'موطور كيدور بلا توقّف بالتيار المستمر، وإلى قلبتي خيوطو كيتقلب اتجاه الدوران.'],
      hbridge: ['جسر H', 'دائرة فيها ربعة ديال المفاتيح دايرين بالموطور باش نقدر نقلب اتجاه الضو والدوران.'],
      l298n: ['L298N', 'كارط فيها جوج جسور H كتخدم جوج موطورات DC بوحدهم (من 5V لـ 35V وحتى لـ 2A).'],
      ena: ['ENA / ENB', 'بروشات السرعة ديال الموطور A و B. مع analogWrite كيتحكّمو فالسرعة من بعد ما تحيّد الكافاليي.'],
      in1: ['IN1–IN4', 'بروشات الاتجاه: (IN1, IN2) لـ A و (IN3, IN4) لـ B. مختلفين = كيدور، متشابهين = كيوقف.'],
      analogwrite: ['analogWrite()', 'أمر فـ Arduino كيخرج إشارة PWM من 0 (واقف) حتى لـ 255 (أقصى سرعة).'],
      coastbrake: ['توقّف حر / فران', 'بجوج LOW: الموطور كيوقف بشوية (حر). بجوج HIGH: كيفراني دغيا.']
    };
    GLOSSARY.forEach(item => {
      if (gMap[item.id]) {
        setMa(item.term, gMap[item.id][0]);
        setMa(item.def, gMap[item.id][1]);
      }
    });
  }
})();
