/* =========================================================
   Miftah — home page content
   ========================================================= */
Object.assign(UI, {
  'home.eyebrow': T('مسار تفاعلي · Arduino UNO', 'Parcours interactif · Arduino UNO', 'Interactive path · Arduino UNO'),
  'home.titleA': T('من فكرة… إلى', 'D’une idée… à un', 'From an idea… to a'),
  'home.titleHl': T('روبوت يتحرّك.', 'robot qui bouge.', 'robot in motion.'),
  'home.lead': T(
    'تعلّم أساسيات التحكّم في الحركة عبر درسَين مبسّطين: السيرفو SG90 للحركة الدقيقة، وجسر L298N لتحريك الروبوت. اقرأ، جرّب المحاكي، ثم اختبر نفسك.',
    'Maîtrise le contrôle du mouvement en deux leçons claires : le servo SG90 pour le mouvement précis, et le pont L298N pour faire rouler ton robot. Lis, expérimente dans le simulateur, puis teste-toi.',
    'Learn the basics of motion control in two clear lessons: the SG90 servo for precise movement, and the L298N bridge to drive your robot. Read, experiment in the simulator, then test yourself.'
  ),
  'home.cta1': T('ابدأ الدرس الأول', 'Commencer la 1ʳᵉ leçon', 'Start lesson 1'),
  'home.cta2': T('استكشف المشاريع', 'Voir les projets', 'Explore projects'),
  'home.statLessons': T('درسان تفاعليان', 'leçons interactives', 'interactive lessons'),
  'home.statSims': T('محاكيان حيّان', 'simulateurs en direct', 'live simulators'),
  'home.statProjects': T('مشاريع تطبيقية', 'projets pratiques', 'hands-on projects'),
  'home.artAria': T('روبوت صغير بعجلتين مع بطاقتَي السيرفو والمحرّك', 'Petit robot à deux roues avec des cartes servo et moteur', 'A small two-wheeled robot with servo and motor cards'),
  'home.heroBadge1': T('السيرفو SG90', 'Servo SG90', 'SG90 servo'),
  'home.heroBadge2': T('جسر L298N', 'Pont L298N', 'L298N bridge'),
  'home.heroChip': T('إشارة PWM · 50 Hz', 'Signal PWM · 50 Hz', 'PWM signal · 50 Hz'),

  'home.pathEyebrow': T('مسارك التعليمي', 'Ton parcours', 'Your learning path'),
  'home.pathTitle': T('درسَان، رحلة واحدة من الفكرة إلى الحركة.', 'Deux leçons, un seul élan : de l’idée au mouvement.', 'Two lessons, one journey from idea to motion.'),
  'home.pathLead': T(
    'كل درس مبني على أربع محطات: تفهم المشكلة، تجرّب الفكرة، تقرأ الكود، ثم تختبر نفسك.',
    'Chaque leçon suit quatre étapes : comprendre le problème, expérimenter, lire le code, puis se tester.',
    'Each lesson follows four stops: understand the problem, experiment, read the code, then test yourself.'
  ),
  'home.lessonDone': T('درس مكتمل', 'Leçon terminée', 'Lesson complete'),
  'home.lessonNotStarted': T('لم يبدأ بعد', 'Pas encore commencé', 'Not started yet'),
  'home.quizPassed': T('أفضل نتيجة: {score}/{total}', 'Meilleur score : {score}/{total}', 'Best score: {score}/{total}'),
  'home.cardMeta1': T('درس تفاعلي', 'Leçon interactive', 'Interactive lesson'),
  'home.cardMeta2': T('محاكي + كود', 'Simulateur + code', 'Simulator + code'),

  'home.skillsEyebrow': T('مخرجات التعلّم', 'Ce que tu sauras faire', 'What you will be able to do'),
  'home.skillsTitle': T('ماذا ستتقن في النهاية؟', 'Que sauras-tu faire à la fin ?', 'What will you master by the end?'),
  'home.skillsLead': T(
    'ستنتقل من فهم المكوّن إلى برمجة حركة كاملة، خطوة بخطوة ودون حفظ.',
    'Tu passeras de la compréhension d’un composant à la programmation d’un mouvement complet, pas à pas et sans par cœur.',
    'You will move from understanding a component to programming a full movement, step by step and without memorising.'
  ),
  'home.skills': [
    T('تشرح ما هو السيرفو ومتى تختاره', 'Expliquer ce qu’est un servo et quand le choisir', 'Explain what a servo is and when to choose one'),
    T('تضبط زاوية من 0° إلى 180° بدقة', 'Régler précisément un angle de 0° à 180°', 'Set an angle precisely from 0° to 180°'),
    T('توصّل السيرفو بمصدر 5V آمن', 'Brancher le servo sur une alimentation 5 V sûre', 'Wire a servo to a safe 5 V supply'),
    T('تتحكّم في اتجاه محرّك DC وسرعته', 'Contrôler le sens et la vitesse d’un moteur DC', 'Control a DC motor’s direction and speed'),
    T('تربط L298N وتقرأ جدول الحقيقة', 'Câbler le L298N et lire sa table de vérité', 'Wire the L298N and read its truth table'),
    T('تبرمج حركات روبوت كاملة وتختبرها', 'Programmer et tester les mouvements complets d’un robot', 'Program and test complete robot movements')
  ],

  'home.stepsEyebrow': T('طريقة التعلّم', 'La méthode', 'How it works'),
  'home.stepsTitle': T('تتعلّم بالتجربة، لا بالحفظ.', 'On apprend en essayant, pas en récitant.', 'You learn by doing, not by memorising.'),
  'home.steps': [
    { n: '01', icon: 'target', t: T('افهم المشكلة', 'Comprendre le problème', 'Understand the problem'), d: T('نبدأ بسؤال واقعي: كيف يفتح الحاجز وحده؟ وكيف يتحرّك الروبوت؟', 'On part d’une vraie question : comment ouvrir la barrière seule ? Comment faire avancer le robot ?', 'We start with a real question: how does a barrier open by itself? How does a robot move?') },
    { n: '02', icon: 'sliders', t: T('جرّب المحاكي', 'Expérimente le simulateur', 'Experiment in the simulator'), d: T('حرّك الزاوية أو السرعة وشاهد النتيجة مباشرة قبل لمس أي سلك.', 'Bouge l’angle ou la vitesse et observe le résultat avant de toucher un fil.', 'Change an angle or a speed and watch the result before touching a wire.') },
    { n: '03', icon: 'code', t: T('اقرأ الكود', 'Lis le code', 'Read the code'), d: T('كل سطر مشروح بلغة بسيطة، مع أثر كل دالة على المكوّن.', 'Chaque ligne est expliquée simplement, avec l’effet de chaque fonction sur le composant.', 'Every line is explained simply, with the effect of each function on the component.') },
    { n: '04', icon: 'trophy', t: T('اختبر نفسك', 'Teste-toi', 'Test yourself'), d: T('أسئلة قصيرة مع تصحيح فوري وتفسير، ثم مشاريع تطبيقية لتوسيع الفكرة.', 'Des questions courtes avec correction immédiate et explication, puis des projets pour aller plus loin.', 'Short questions with instant feedback and explanations, then projects to go further.') }
  ],

  'home.ctaTitle': T('جاهز لترسم حركة الروبوت القادم؟', 'Prêt à dessiner le mouvement de ton prochain robot ?', 'Ready to choreograph your next robot?'),
  'home.ctaText': T(
    'ابدأ بالسيرفو، ثم انتقل إلى محرّكات DC. وفي النهاية، جرّب الاختبار الشامل لتجمع كل ما تعلّمته.',
    'Commence par le servo, puis passe aux moteurs DC. Enfin, tente l’examen final pour réunir tout ce que tu as appris.',
    'Start with the servo, then move on to DC motors. Finally, take the final exam to bring everything together.'
  ),
  'home.ctaButton': T('اذهب إلى الاختبار الشامل', 'Aller à l’examen final', 'Go to the final exam'),
  'home.ctaGhost': T('تصفّح قاموس المصطلحات', 'Parcourir le glossaire', 'Browse the glossary')
});

const HOME = {
  stats: [
    { value: '2', key: 'home.statLessons' },
    { value: '2', key: 'home.statSims' },
    { value: '6', key: 'home.statProjects' }
  ],
  skills: UI['home.skills'],
  steps: UI['home.steps']
};
