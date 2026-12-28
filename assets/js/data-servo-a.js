/* =========================================================
   Miftah — shared lesson strings + Servo SG90 (part 1)
   ========================================================= */
Object.assign(UI, {
  'lesson.crumb': T('الدروس', 'Leçons', 'Lessons'),
  'lesson.tabProblem': T('المشكلة', 'Problème', 'Problem'),
  'lesson.tabConcepts': T('المفاهيم', 'Notions', 'Concepts'),
  'lesson.tabWiring': T('التركيب', 'Câblage', 'Wiring'),
  'lesson.tabCode': T('البرمجة', 'Programme', 'Code'),
  'lesson.tabSim': T('المحاكي', 'Simulateur', 'Simulator'),
  'lesson.tabExamples': T('تطبيقات', 'Applications', 'Projects'),
  'lesson.tabSummary': T('الخلاصة', 'Synthèse', 'Takeaways'),
  'lesson.tabQuiz': T('الاختبار', 'Quiz', 'Quiz'),
  'lesson.heroSim': T('جرّب المحاكي', 'Essayer le simulateur', 'Try the simulator'),
  'lesson.heroQuiz': T('اختبر نفسك', 'Teste-toi', 'Test yourself'),
  'lesson.completed': T('تم إكمال الدرس', 'Leçon terminée', 'Lesson completed'),
  'lesson.completeTitle': T('وصلت إلى نهاية الدرس', 'Tu es arrivé au bout de la leçon', 'You’ve reached the end of the lesson'),
  'lesson.completeText': T(
    'إذا كنت تستطيع شرح الفكرة وإنجاز الاختبار، فقد أتقنت هذا الدرس. علّم عليه لتتابع تقدّمك.',
    'Si tu peux expliquer l’idée et réussir le quiz, la leçon est acquise. Marque-la pour suivre ta progression.',
    'If you can explain the idea and pass the quiz, you have mastered this lesson. Mark it to track your progress.'
  ),
  'lesson.completeBtn': T('أكملت هذا الدرس', 'J’ai terminé cette leçon', 'I’ve completed this lesson'),
  'lesson.completeDone': T('درس مكتمل ✓', 'Leçon terminée ✓', 'Lesson complete ✓'),
  'lesson.nextLesson': T('الدرس التالي: محرّكات DC و L298N', 'Leçon suivante : moteurs DC & L298N', 'Next lesson: DC motors & L298N'),
  'lesson.backHome': T('العودة إلى المسار', 'Retour au parcours', 'Back to the path'),

  'code.explainTitle': T('ماذا يفعل هذا الكود؟', 'Que fait ce code ?', 'What does this code do?'),
  'code.tipTitle': T('تذكير مهم', 'À retenir', 'Good to know'),
  'code.copy': T('نسخ الكود', 'Copier le code', 'Copy code'),
  'code.copied': T('تم النسخ!', 'Copié !', 'Copied!'),

  'wiring.hint': T('اضغط على سلك أو على صف في الجدول لتتعرف على دوره.', 'Clique sur un fil ou sur une ligne du tableau pour découvrir son rôle.', 'Click a wire or a table row to learn what it does.'),
  'wiring.tableSignal': T('الإشارة', 'Signal', 'Signal'),
  'wiring.tableArduino': T('منفذ الأردوينو', 'Broche Arduino', 'Arduino pin'),
  'wiring.tableModule': T('طرف اللوحة', 'Borne du module', 'Board terminal'),
  'wiring.tableRole': T('الدور', 'Rôle', 'Purpose'),
  'wiring.diagramTitle': T('مخطط التوصيل', 'Schéma de câblage', 'Wiring diagram'),
  'wiring.partsTitle': T('المكوّنات اللازمة', 'Matériel nécessaire', 'What you need'),
  'wiring.tipTitle': T('قاعدة الأمان', 'Règle de sécurité', 'Safety rule'),

  'sim.manualMode': T('تحكّم يدوي', 'Contrôle manuel', 'Manual control'),
  'sim.codeMode': T('تشغيل الكود', 'Exécuter le code', 'Run the code'),
  'sim.targetAngle': T('زاوية السيرفو', 'Angle du servo', 'Servo angle'),
  'sim.pulseWidth': T('عرض النبضة', 'Largeur d’impulsion', 'Pulse width'),
  'sim.sliderLabel': T('اسحب لتغيير الزاوية', 'Glisse pour changer l’angle', 'Drag to change the angle'),
  'sim.presetsLabel': T('زوايا جاهزة', 'Angles rapides', 'Quick angles'),
  'sim.runCode': T('شغّل الكود', 'Lancer le code', 'Run code'),
  'sim.stopCode': T('أوقف التشغيل', 'Arrêter', 'Stop'),
  'sim.manualHint': T('اسحب المؤشّر أو اختر زاوية جاهزة وشاهد الحاجز يتحرّك.', 'Bouge le curseur ou choisis un angle et regarde la barrière bouger.', 'Move the slider or pick an angle and watch the barrier move.'),
  'sim.pressRun': T('اضغط «شغّل الكود» لتشاهد تسلسل الحاجز كما في البرنامج.', 'Appuie sur « Lancer le code » pour voir la séquence de la barrière.', 'Press “Run code” to watch the barrier follow the program.'),
  'sim.runningNow': T('الكود يعمل الآن…', 'Le code tourne…', 'Code is running…'),
  'sim.gateClosed': T('الحاجز مغلق', 'Barrière fermée', 'Barrier closed'),
  'sim.gateOpen': T('الحاجز مفتوح', 'Barrière ouverte', 'Barrier open'),
  'sim.gateMid': T('في وضعية وسطية', 'Position intermédiaire', 'Intermediate position'),
  'sim.scopeTitle': T('نبضة التحكّم PWM', 'Impulsion de commande PWM', 'PWM control pulse'),
  'sim.scopeHigh': T('مرتفع', 'Haut', 'High'),
  'sim.scopeLow': T('منخفض', 'Bas', 'Low'),
  'sim.scopePeriod': T('الدورة الكاملة: 20ms (50Hz)', 'Période complète : 20 ms (50 Hz)', 'Full period: 20 ms (50 Hz)'),
  'sim.formulaTitle': T('كيف تُحسب الزاوية؟', 'Comment l’angle est-il calculé ?', 'How is the angle calculated?'),
  'sim.formula': T('عرض النبضة = \u20661ms + (الزاوية ÷ 180) × 1ms\u2069', 'Impulsion = 1 ms + (angle ÷ 180) × 1 ms', 'Pulse = 1 ms + (angle ÷ 180) × 1 ms'),
  'sim.speedNote': T('مدد الانتظار هنا أقصر من الكود الحقيقي حتى تكون التجربة أسرع.', 'Les attentes sont raccourcies ici pour une expérience plus rapide.', 'Wait times are shortened here so the demo feels snappier.'),
  'sim.stepClosed': T('أغلق الحاجز', 'Fermer la barrière', 'Close the barrier'),
  'sim.stepOpen': T('افتح الحاجز', 'Ouvrir la barrière', 'Open the barrier'),
  'sim.stepWaitOpen': T('انتظر 3 ثوانٍ', 'Attendre 3 s', 'Wait 3 s'),
  'sim.stepWaitClosed': T('انتظر ثانيتين', 'Attendre 2 s', 'Wait 2 s'),
  'sim.stageAria': T('محاكي حاجز المواقف بالسيرفو', 'Simulateur de barrière de parking à servo', 'Servo parking barrier simulator'),
  'sim.servoLibBadge': T('مكتبة Servo.h', 'Bibliothèque Servo.h', 'Servo.h library')
});

const SERVO = {
  id: 'servo',
  num: '07',
  accent: 'orange',
  minutes: 45,
  level: T('مبتدئ', 'Débutant', 'Beginner'),
  title: T('السيرفو SG90: حركة دقيقة', 'Servo SG90 : le mouvement précis', 'SG90 Servo: precise motion'),
  subtitle: T(
    'تعلّم كيف تجعل الحاجز يفتح ويتوقّف عند زاوية محدّدة بدقة، باستعمال إشارة PWM ومكتبة Servo.',
    'Apprends à lever une barrière et à l’arrêter exactement à l’angle voulu, grâce au PWM et à la bibliothèque Servo.',
    'Learn how to raise a barrier and stop it at an exact angle using PWM and the Servo library.'
  ),
  tags: [
    T('محرّك موضعي', 'Actionneur de position', 'Position actuator'),
    T('PWM', 'PWM', 'PWM'),
    T('0° ← 180°', '0° → 180°', '0° → 180°')
  ],
  heroKicker: T('الوضعية: حاجز مواقف أوتوماتيكي', 'Situation : une barrière de parking automatique', 'Scenario: an automatic parking barrier'),
  sim: {
    aria: T('محاكي السيرفو SG90', 'Simulateur du servo SG90', 'SG90 servo simulator'),
    stepClose: T('write(0) · إغلاق', 'write(0) · fermer', 'write(0) · close'),
    stepOpen: T('write(90) · فتح', 'write(90) · ouvrir', 'write(90) · open'),
    stepWait: T('delay · انتظار', 'delay · attendre', 'delay · wait')
  },
  steps: [
    { id: 'problem', icon: 'target', label: T('المشكلة', 'Problème', 'Problem') },
    { id: 'concepts', icon: 'lightbulb', label: T('المفاهيم', 'Notions', 'Concepts') },
    { id: 'wiring', icon: 'cpu', label: T('التركيب', 'Câblage', 'Wiring') },
    { id: 'code', icon: 'code', label: T('البرمجة', 'Programme', 'Code') },
    { id: 'sim', icon: 'sliders', label: T('المحاكي', 'Simulateur', 'Simulator') },
    { id: 'examples', icon: 'layers', label: T('تطبيقات', 'Applications', 'Projects') },
    { id: 'summary', icon: 'check', label: T('الخلاصة', 'Synthèse', 'Takeaways') },
    { id: 'quiz', icon: 'quiz', label: T('الاختبار', 'Quiz', 'Quiz') }
  ]
};

Object.assign(SERVO, {
  situation: {
    kicker: T('الوضعية المشكلة', 'Situation-problème', 'The problem'),
    title: T('حاجز يفتح ويتوقّف في الزاوية الصحيحة', 'Une barrière qui se lève et s’arrête au bon angle', 'A barrier that rises and stops at the right angle'),
    story: T(
      'في موقف سيارات، يجب أن يفتح الحاجز عند مرور السيارة، يبقى مرفوعًا قليلًا، ثم يُغلق بعدها. فتحه يدويًا متعب، وترك محرّك عادي يدور باستمرار خطر.',
      'Dans un parking, la barrière doit se lever au passage d’une voiture, rester ouverte un moment, puis se refermer. L’ouvrir à la main est fatigant, et un moteur qui tourne sans fin serait dangereux.',
      'In a car park, the barrier must rise as a car approaches, stay open for a moment, then close again. Lifting it by hand is tiring, and a motor that spins endlessly would be dangerous.'
    ),
    mission: T(
      'كيف نجعل الحاجز يفتح ويتوقّف بدقة عند زاوية محدّدة؟',
      'Comment lever la barrière et l’arrêter précisément à un angle choisi ?',
      'How can we raise the barrier and stop it precisely at a chosen angle?'
    ),
    constraints: [
      T('يفتح الحاجز حتى 90° ويبقى ثابتًا هناك.', 'La barrière se lève à 90° et reste stable.', 'The barrier rises to 90° and holds its position.'),
      T('يُغلق إلى 0° بعد انتهاء مدة الانتظار.', 'Elle redescend à 0° après l’attente.', 'It returns to 0° after the wait.'),
      T('نحتاج محرّكًا يتحكّم في الزاوية، لا في الدوران فقط.', 'Il faut un moteur qui contrôle l’angle, pas seulement la rotation.', 'We need a motor that controls an angle, not just spinning.')
    ],
    demo: {
      open: T('افتح الحاجز', 'Lever la barrière', 'Raise the barrier'),
      close: T('أغلق الحاجز', 'Baisser la barrière', 'Lower the barrier'),
      openState: T('الحاجز مفتوح عند 90°', 'Barrière ouverte à 90°', 'Barrier open at 90°'),
      closedState: T('الحاجز مغلق عند 0°', 'Barrière fermée à 0°', 'Barrier closed at 0°'),
      caption: T('جرّب الفكرة: اضغط الزر ولاحظ الفرق بين الفتح والإغلاق.', 'Teste l’idée : appuie sur le bouton et observe la différence.', 'Try the idea: press the button and watch the difference.')
    }
  },

  concepts: {
    kicker: T('أفهم', 'Je comprends', 'Understand'),
    title: T('السيرفو ليس محرّكًا عاديًا', 'Un servo n’est pas un moteur ordinaire', 'A servo is not an ordinary motor'),
    lead: T(
      'المحرّك العادي يدور باستمرار. أمّا السيرفو فيفهم «الزاوية المطلوبة» ويتحرّك إليها ثم يثبّت ذراعه فيها.',
      'Un moteur ordinaire tourne sans fin. Un servo, lui, comprend « l’angle demandé », s’y rend et y maintient son bras.',
      'An ordinary motor spins continuously. A servo understands a “target angle”, moves there, and holds its arm in place.'
    ),
    defTitle: T('محرّك موضعي (Actionneur de position)', 'Actionneur de position', 'A position actuator'),
    defText: T(
      'السيرفو SG90 محرّك صغير بداخله محرّك DC + علبة تروس + دارة تحكّم. تعطيه زاوية من 0° إلى 180°، فيذهب إليها ويحافظ عليها.',
      'Le SG90 est un petit moteur contenant un moteur DC, un réducteur et une électronique de commande. Tu lui donnes un angle entre 0° et 180° : il s’y place et le garde.',
      'The SG90 is a small motor with a DC motor, a gearbox and control electronics inside. Give it an angle from 0° to 180° and it moves there and holds it.'
    ),
    defChips: [
      T('المدى: 0° إلى 180°', 'Plage : 0° à 180°', 'Range: 0° to 180°'),
      T('3 أسلاك فقط', 'Seulement 3 fils', 'Only 3 wires'),
      T('تغذية 5V', 'Alimentation 5 V', '5 V supply')
    ],
    pwmTitle: T('إشارة PWM: لغة السيرفو', 'Le signal PWM : la langue du servo', 'PWM signal: the servo’s language'),
    pwmText: T(
      'كل 20ms ترسل بطاقة الأردوينو نبضة قصيرة. عرض النبضة هو الذي يحدّد الزاوية: كلّما طالت النبضة، كبرت الزاوية.',
      'Toutes les 20 ms, la carte Arduino envoie une brève impulsion. C’est sa largeur qui fixe l’angle : plus l’impulsion est large, plus l’angle est grand.',
      'Every 20 ms, the Arduino sends a short pulse. Its width sets the angle: the wider the pulse, the larger the angle.'
    ),
    pwmRows: [
      { angle: '0°', pulse: '1,0 ms', pct: 25, label: T('مغلق', 'Fermé', 'Closed') },
      { angle: '90°', pulse: '1,5 ms', pct: 50, label: T('منتصف المدى', 'Milieu de plage', 'Mid-range') },
      { angle: '180°', pulse: '2,0 ms', pct: 75, label: T('أقصى زاوية', 'Angle maximal', 'Maximum angle') }
    ],
    pwmNote: T(
      'الفترة الكاملة ثابتة: 20ms، أي تردد 50Hz. مكتبة Servo.h تتكفّل بهذه الحسابات بدلًا عنك.',
      'La période reste fixe : 20 ms, soit 50 Hz. La bibliothèque Servo.h s’occupe de ces calculs à ta place.',
      'The period is fixed at 20 ms, i.e. 50 Hz. The Servo.h library handles these calculations for you.'
    ),
    wiresTitle: T('ثلاثة أسلاك، لكلّ واحد دور', 'Trois fils, trois rôles', 'Three wires, three roles'),
    wires: [
      { color: 'orange', name: T('البرتقالي / الأصفر', 'Orange / jaune', 'Orange / yellow'), role: T('الإشارة (PWM)', 'Signal (PWM)', 'Signal (PWM)'), pin: 'D9' },
      { color: 'red', name: T('الأحمر', 'Rouge', 'Red'), role: T('التغذية +5V', 'Alimentation +5 V', 'Power +5 V'), pin: '+5V' },
      { color: 'brown', name: T('البني / الأسود', 'Marron / noir', 'Brown / black'), role: T('الأرضي GND', 'Masse GND', 'Ground GND'), pin: 'GND' }
    ],
    careTitle: T('انتبه إلى التغذية!', 'Attention à l’alimentation !', 'Watch the power supply!'),
    careText: T(
      'السيرفو يستهلك تيارًا أكبر مما توفّره منافذ الأردوينو بأمان. استعمل مصدر 5V خارجيًا للطاقة، واربط أرضي المصدر بأرضي الأردوينو (GND مشترك).',
      'Le servo consomme plus de courant qu’une broche Arduino ne peut en fournir sans risque. Utilise une alimentation 5 V externe pour la puissance et relie sa masse à celle de l’Arduino (GND commun).',
      'A servo draws more current than an Arduino pin can safely supply. Use an external 5 V supply for power and connect its ground to the Arduino ground (common GND).'
    ),
    careBullets: [
      T('لا تغذِّ السيرفو من طرف 5V الخاص بالأردوينو.', 'N’alimente pas le servo depuis la broche 5 V de l’Arduino.', 'Do not power the servo from the Arduino’s 5 V pin.'),
      T('الإشارة وحدها تذهب إلى منفذ رقمي يدعم PWM مثل D9.', 'Seul le signal va vers une broche numérique PWM comme D9.', 'Only the signal goes to a PWM-capable digital pin such as D9.'),
      T('اربط جميع الأطراف الأرضية معًا.', 'Relie toutes les masses ensemble.', 'Connect all grounds together.')
    ]
  },

  parts: [
    { icon: 'cpu', name: 'Arduino UNO', note: T('المتحكّم', 'Le cerveau', 'The brain') },
    { icon: 'servo', name: 'SG90', note: T('محرّك موضعي 5V', 'Servo 5 V', '5 V micro servo') },
    { icon: 'bolt', name: T('مصدر 5V خارجي', 'Alimentation 5 V externe', 'External 5 V supply'), note: T('لتغذية السيرفو', 'Pour le servo', 'For the servo') },
    { icon: 'sliders', name: T('أسلاك توصيل', 'Fils de liaison', 'Jumper wires'), note: T('ذكر وأنثى', 'Mâle-femelle', 'Male-female') },
    { icon: 'layers', name: T('ذراع الحاجز', 'Bras de barrière', 'Barrier arm'), note: T('ورق مقوّى أو خشب خفيف', 'Carton ou bois léger', 'Cardboard or light wood') }
  ],

  wiring: {
    kicker: T('أركّب', 'Je réalise', 'Build it'),
    title: T('مخطط التوصيل خطوة بخطوة', 'Le câblage pas à pas', 'Wire it step by step'),
    lead: T(
      'ثلاث وصلات فقط تكفي: الإشارة إلى D9، الطاقة من مصدر 5V خارجي، والأرضي مشترك بين الجميع.',
      'Trois connexions suffisent : le signal vers D9, la puissance depuis une alimentation 5 V externe, et une masse commune à tous.',
      'Three connections are enough: signal to D9, power from an external 5 V supply, and one ground shared by everything.'
    ),
    tip: T(
      'أرضي مشترك يعني أن الأردوينو ومصدر 5V والسيرفو يجب أن تشترك كلها في نفس نقطة GND. بدونها لا تفهم الإشارة.',
      'Masse commune signifie qu’Arduino, alimentation 5 V et servo partagent le même point GND. Sans cela, le signal n’a pas de référence.',
      'Common ground means Arduino, 5 V supply and servo all share the same GND point. Without it, the signal has no reference.'
    ),
    wires: [
      { id: 'signal', tabPin: 'D9', tabModule: 'Signal', color: 'orange', name: T('سلك الإشارة', 'Fil de signal', 'Signal wire'), pin: 'D9 (PWM)', role: T('ينقل أمر الزاوية من الأردوينو إلى السيرفو. اختر منفذًا يدعم PWM مثل D9.', 'Transmet l’ordre d’angle de l’Arduino au servo. Choisis une broche PWM comme D9.', 'Carries the angle command from Arduino to the servo. Pick a PWM pin such as D9.') },
      { id: 'power', tabPin: '—', tabModule: '+5V', color: 'red', name: T('سلك الطاقة الأحمر', 'Fil rouge d’alimentation', 'Red power wire'), pin: T('مصدر 5V خارجي', 'Alimentation 5 V externe', 'External 5 V supply'), role: T('يوصل +5V إلى السلك الأحمر للسيرفو. المصدر الخارجي يمنع سحب تيار كبير من لوحة الأردوينو.', 'Relie le +5 V au fil rouge du servo. L’alimentation externe évite de tirer trop de courant de l’Arduino.', 'Connects +5 V to the servo’s red wire. The external supply prevents drawing too much current from the Arduino.') },
      { id: 'ground', tabPin: 'GND', tabModule: 'GND', color: 'dark', name: T('سلك الأرضي', 'Fil de masse', 'Ground wire'), pin: 'GND', role: T('يربط أرضي الأردوينو بأرضي مصدر 5V وبالسلك البني للسيرفو: إنه المرجع المشترك لكل الإشارات.', 'Relie la masse de l’Arduino à celle de l’alimentation 5 V et au fil marron du servo : c’est la référence commune.', 'Connects Arduino ground, 5 V supply ground and the servo’s brown wire: the shared reference for every signal.') }
    ]
  }
});
