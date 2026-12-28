/* =========================================================
   Miftah — DC motors & L298N (part 1: strings, basics)
   ========================================================= */
Object.assign(UI, {
  'sim.presetMode': T('أوامر جاهزة', 'Commandes prêtes', 'Quick commands'),
  'sim.manualModeMotors': T('تحكّم مستقل', 'Contrôle indépendant', 'Independent control'),
  'sim.speed': T('السرعة (PWM)', 'Vitesse (PWM)', 'Speed (PWM)'),
  'sim.moveForward': T('للأمام', 'Avancer', 'Forward'),
  'sim.moveBackward': T('للخلف', 'Reculer', 'Backward'),
  'sim.turnLeft': T('استدر يسارًا', 'Tourner à gauche', 'Turn left'),
  'sim.turnRight': T('استدر يمينًا', 'Tourner à droite', 'Turn right'),
  'sim.stopMove': T('توقّف', 'Arrêter', 'Stop'),
  'sim.demoRun': T('شغّل البرنامج', 'Lancer le programme', 'Run program'),
  'sim.demoStop': T('أوقف البرنامج', 'Arrêter le programme', 'Stop program'),
  'sim.direction': T('الاتجاه', 'Sens', 'Direction'),
  'sim.motorA': T('المحرّك A', 'Moteur A', 'Motor A'),
  'sim.motorB': T('المحرّك B', 'Moteur B', 'Motor B'),
  'sim.leftWheel': T('العجلة اليسرى', 'Roue gauche', 'Left wheel'),
  'sim.rightWheel': T('العجلة اليمنى', 'Roue droite', 'Right wheel'),
  'sim.dirForward': T('أمامي', 'Avant', 'Forward'),
  'sim.dirStop': T('توقّف', 'Stop', 'Stop'),
  'sim.dirBackward': T('خلفي', 'Arrière', 'Reverse'),
  'sim.pinsLive': T('قراءة المنافذ مباشرة', 'Lecture des broches en direct', 'Live pin monitor'),
  'sim.statusForward': T('الروبوت يتقدّم', 'Le robot avance', 'Robot moving forward'),
  'sim.statusBackward': T('الروبوت يتراجع', 'Le robot recule', 'Robot moving backward'),
  'sim.statusLeft': T('الروبوت يستدير يسارًا', 'Le robot tourne à gauche', 'Robot turning left'),
  'sim.statusRight': T('الروبوت يستدير يمينًا', 'Le robot tourne à droite', 'Robot turning right'),
  'sim.statusStop': T('الروبوت متوقّف', 'Le robot est arrêté', 'Robot stopped'),
  'sim.statusZero': T('السرعة 0 · المحرّكات بلا طاقة', 'Vitesse 0 · moteurs sans énergie', 'Speed 0 · motors unpowered'),
  'sim.statusDemo': T('البرنامج يعمل تلقائيًا…', 'Le programme tourne tout seul…', 'Program running automatically…'),
  'sim.robotAria': T('روبوت بعجلتين يُظهر اتجاه الحركة', 'Robot à deux roues montrant la direction du mouvement', 'Two-wheeled robot showing its movement direction'),
  'sim.speedZeroNote': T('عند السرعة 0 تتوقّف المحرّكات حتى لو بقيت الإشارة في وضعية اتجاه.', 'À vitesse 0, les moteurs s’arrêtent même si les entrées de sens restent actives.', 'At speed 0 the motors stop even if the direction inputs stay active.'),
  'sim.manualIntro': T('كل محرّك له اتجاه وسرعة مستقلّان. غيّر A و B وشاهد كيف ينتج عن الدمج دوران أو استدارة.', 'Chaque moteur a son propre sens et sa propre vitesse. Change A et B et observe le mouvement obtenu.', 'Each motor has its own direction and speed. Change A and B and see which movement results.'),
  'sim.presetIntro': T('اختر أمرًا أو شغّل البرنامج، ثم راقب حالة المنافذ.', 'Choisis une commande ou lance le programme, puis observe l’état des broches.', 'Pick a command or run the program, then watch the pin states.'),
  'sim.motorLeft': T('يسار', 'gauche', 'left'),
  'sim.motorRight': T('يمين', 'droite', 'right'),
  'sim.stageMove': T('حركة الروبوت', 'Mouvement du robot', 'Robot motion'),
  'sim.pwmSpeed': T('السرعة', 'Vitesse', 'Speed'),
  'sim.analogNote': T('analogWrite(ENA, 0…255) ÷ 255 = نسبة PWM', 'analogWrite(ENA, 0…255) ÷ 255 = rapport PWM', 'analogWrite(ENA, 0…255) ÷ 255 = PWM duty'),
  'sim.demoLabel': T('تسلسل البرنامج', 'Séquence du programme', 'Program sequence')
});

const MOTORS = {
  id: 'motors',
  num: '08',
  accent: 'teal',
  minutes: 50,
  level: T('مبتدئ', 'Débutant', 'Beginner'),
  title: T('محرّكات DC وجسر L298N: الروبوت المتحرّك', 'Moteurs DC et pont L298N : le robot mobile', 'DC motors and the L298N bridge: the mobile robot'),
  subtitle: T(
    'تعلّم كيف تدير محرّكين في الاتجاهين وتتحكّم في سرعتهما بأمان، ثم تركّب حركات روبوت كاملة.',
    'Apprends à faire tourner deux moteurs dans les deux sens et à régler leur vitesse en toute sécurité, puis à composer les mouvements d’un robot.',
    'Learn to drive two motors in both directions and control their speed safely, then combine them into complete robot moves.'
  ),
  tags: [
    T('محرّك DC', 'Moteur DC', 'DC motor'),
    T('جسر H', 'Pont en H', 'H-bridge'),
    T('اتجاه + سرعة', 'Sens + vitesse', 'Direction + speed')
  ],
  heroKicker: T('الوضعية: روبوت بعجلتين', 'Situation : un robot à deux roues', 'Scenario: a two-wheeled robot'),
  steps: [
    { id: 'problem', icon: 'target', label: T('المشكلة', 'Problème', 'Problem') },
    { id: 'concepts', icon: 'lightbulb', label: T('المفاهيم', 'Notions', 'Concepts') },
    { id: 'wiring', icon: 'cpu', label: T('التركيب', 'Câblage', 'Wiring') },
    { id: 'code', icon: 'code', label: T('البرمجة', 'Programme', 'Code') },
    { id: 'sim', icon: 'sliders', label: T('المحاكي', 'Simulateur', 'Simulator') },
    { id: 'examples', icon: 'layers', label: T('تطبيقات', 'Applications', 'Projects') },
    { id: 'summary', icon: 'check', label: T('الخلاصة', 'Synthèse', 'Takeaways') },
    { id: 'quiz', icon: 'quiz', label: T('الاختبار', 'Quiz', 'Quiz') }
  ],
  sim: {}
};

Object.assign(MOTORS, {
  situation: {
    kicker: T('الوضعية المشكلة', 'Situation-problème', 'The problem'),
    title: T('روبوت يجب أن يتقدّم، يتراجع، ويستدير', 'Un robot qui doit avancer, reculer et tourner', 'A robot that must go forward, backward and turn'),
    story: T(
      'تخيّل روبوتًا صغيرًا بعجلتين. نريده أن يتقدّم، يتراجع، يستدير يمينًا ويسارًا، ويتوقّف عند الطلب. المشكلة أن منافذ الأردوينو ضعيفة جدًا لتغذية المحرّكات مباشرة.',
      'Imagine un petit robot à deux roues. On veut qu’il avance, recule, tourne à droite et à gauche, et s’arrête à la demande. Problème : les broches de l’Arduino sont bien trop faibles pour alimenter les moteurs directement.',
      'Picture a small two-wheeled robot. We want it to move forward, backward, turn right and left, and stop on demand. The catch: Arduino pins are far too weak to power motors directly.'
    ),
    mission: T(
      'كيف نتحكّم في اتجاه وسرعة محرّكين DC بأمان باستعمال الأردوينو ولوحة L298N؟',
      'Comment contrôler le sens et la vitesse de deux moteurs DC en toute sécurité avec l’Arduino et le module L298N ?',
      'How can we control the direction and speed of two DC motors safely using an Arduino and an L298N board?'
    ),
    constraints: [
      T('المحرّكان A و B مستقلّان في الاتجاه والسرعة.', 'Les moteurs A et B sont indépendants en sens et en vitesse.', 'Motors A and B are independent in direction and speed.'),
      T('لا نسحب تيار المحرّكات من منافذ الأردوينو.', 'On ne tire pas le courant des moteurs depuis les broches de l’Arduino.', 'We never draw motor current from Arduino pins.'),
      T('نستعمل PWM لضبط السرعة تدريجيًا من 0 إلى 255.', 'On utilise le PWM pour régler la vitesse de 0 à 255.', 'We use PWM to set speed gradually from 0 to 255.')
    ],
    demo: {
      open: T('شغّل المحرّك', 'Activer le moteur', 'Spin the motor'),
      close: T('أوقف المحرّك', 'Couper le moteur', 'Stop the motor'),
      openState: T('المحرّك يدور: العجلة تتحرّك', 'Le moteur tourne : la roue bouge', 'Motor spinning: the wheel turns'),
      closedState: T('المحرّك متوقّف', 'Le moteur est arrêté', 'Motor stopped'),
      caption: T('جرّب الفكرة: اضغط الزر ولاحظ العجلة.', 'Teste l’idée : appuie sur le bouton et observe la roue.', 'Try the idea: press the button and watch the wheel.')
    }
  },

  concepts: {
    kicker: T('أفهم', 'Je comprends', 'Understand'),
    title: T('من الكهرباء إلى الحركة… ثم إلى التحكّم', 'De l’électricité au mouvement… puis au contrôle', 'From electricity to motion… then to control'),
    lead: T(
      'محرّك DC يحوّل الطاقة الكهربائية إلى دوران. لوحة L298N هي الوسيط الذكي بين الأردوينو والمحرّكين: توفّر الطاقة وتتحكّم في الاتجاه والسرعة.',
      'Un moteur DC transforme l’énergie électrique en rotation. Le module L298N est l’intermédiaire intelligent entre l’Arduino et les moteurs : il fournit la puissance et gère sens et vitesse.',
      'A DC motor turns electrical energy into rotation. The L298N board is the smart middleman between the Arduino and the motors: it delivers power and manages direction and speed.'
    ),
    dcTitle: T('محرّك DC: دوران مستمر', 'Moteur DC : une rotation continue', 'DC motor: continuous rotation'),
    dcText: T(
      'عندما يصله جهد كافٍ، يدور محرّكه. كلّما زاد الجهد (أو متوسط الطاقة عبر PWM) زادت سرعته. وإذا عكسنا قطبيته (+ و −) انعكس اتجاه دورانه.',
      'Lorsqu’il reçoit une tension suffisante, son rotor tourne. Plus la tension (ou la puissance moyenne via PWM) augmente, plus il tourne vite. En inversant ses bornes (+ et −), on inverse son sens de rotation.',
      'When it receives enough voltage, its rotor spins. The higher the voltage (or average power via PWM), the faster it spins. Swap its terminals (+ and −) and the rotation reverses.'
    ),
    dcChips: [
      T('سلكان: + و −', 'Deux fils : + et −', 'Two wires: + and −'),
      T('يدور في الاتجاهين', 'Tourne dans les deux sens', 'Spins both ways'),
      T('السرعة ∝ الطاقة', 'Vitesse ∝ puissance', 'Speed ∝ power')
    ],
    directTitle: T('لماذا لا نوصل المحرّك مباشرة بالأردوينو؟', 'Pourquoi ne pas brancher le moteur directement sur l’Arduino ?', 'Why not connect the motor straight to the Arduino?'),
    directText: T(
      'منفذ الأردوينو يعطي إشارة ضعيفة التيار (بضع عشرات من الميلي أمبير)، بينما محرّك DC قد يسحب مئات الميلي أمبير، خاصة عند الانطلاق أو التوقّف. النتيجة: منفذ محترق أو حركة ضعيفة.',
      'Une broche Arduino délivre un courant faible (quelques dizaines de milliampères), alors qu’un moteur DC peut en tirer des centaines, surtout au démarrage ou à l’arrêt. Résultat : une broche grillée ou un moteur qui peine.',
      'An Arduino pin supplies only a tiny current (a few tens of milliamps), while a DC motor can draw hundreds, especially when starting or stalling. Result: a fried pin or a motor that barely moves.'
    ),
    compare: [
      { label: T('منفذ Arduino', 'Broche Arduino', 'Arduino pin'), value: '≈ 20–40 mA', pct: 12, tone: 'weak' },
      { label: T('محرّك DC صغير', 'Petit moteur DC', 'Small DC motor'), value: '≈ 250–800 mA', pct: 82, tone: 'strong' }
    ],
    compareNote: T('أرقام تقريبية للتوضيح فقط.', 'Ordres de grandeur donnés à titre indicatif.', 'Rough orders of magnitude, for illustration only.'),
    hbridgeTitle: T('جسر H: قلب الاتجاه', 'Le pont en H : le cœur du sens de rotation', 'The H-bridge: the heart of direction'),
    hbridgeText: T(
      'أربعة «مفاتيح» إلكترونية موضوعة حول المحرّك. عند إغلاق زوج معيّن يمرّ التيار من اليسار إلى اليمين، وعند إغلاق الزوج المقابل يمرّ في الاتجاه المعاكس.',
      'Quatre « interrupteurs » électroniques autour du moteur. Fermer une paire fait passer le courant de gauche à droite ; fermer la paire opposée l’envoie dans l’autre sens.',
      'Four electronic “switches” arranged around the motor. Closing one pair sends current left to right; closing the opposite pair sends it the other way.'
    ),
    hbridgeStates: [
      T('تيار من اليسار إلى اليمين: دوران أمامي', 'Courant de gauche à droite : marche avant', 'Current left to right: forward'),
      T('تيار من اليمين إلى اليسار: دوران خلفي', 'Courant de droite à gauche : marche arrière', 'Current right to left: reverse'),
      T('الزوجان من نفس الجهة: فرملة', 'Les deux paires du même côté : freinage', 'Both pairs on the same side: brake')
    ],
    l298Title: T('L298N: جسران H في لوحة واحدة', 'L298N : deux ponts H sur une seule carte', 'L298N: two H-bridges on one board'),
    l298Text: T(
      'لوحة L298N تشغّل محرّكين DC مستقلّين (A و B). تغذّي المحرّكات بجهد 5 إلى 35V وتيار يصل إلى 2A لكل قناة، بينما تستقبل أوامر صغيرة من الأردوينو.',
      'Le module L298N pilote deux moteurs DC indépendants (A et B). Il alimente les moteurs en 5 à 35 V avec jusqu’à 2 A par canal, tout en recevant de petits ordres de l’Arduino.',
      'The L298N board drives two independent DC motors (A and B). It powers motors from 5 to 35 V at up to 2 A per channel, while taking tiny commands from the Arduino.'
    ),
    l298Specs: [
      { label: T('المحرّكات', 'Moteurs', 'Motors'), value: '2 × DC' },
      { label: T('جهد المحرّكات', 'Tension moteurs', 'Motor voltage'), value: '5–35 V' },
      { label: T('التيار / قناة', 'Courant / canal', 'Current / channel'), value: '2 A' },
      { label: T('منافذ التحكّم', 'Broches de contrôle', 'Control pins'), value: '6' }
    ],
    speedTitle: T('السرعة عبر ENA و ENB', 'La vitesse avec ENA et ENB', 'Speed with ENA and ENB'),
    speedText: T(
      'ENA تتحكّم في سرعة المحرّك A، وENB في سرعة المحرّك B. نرسل إليهما إشارة PWM بقيمة من 0 إلى 255 عبر analogWrite(). أزل الوصلة الصغيرة (Jumper) فوق ENA وENB لتفعيل ذلك.',
      'ENA règle la vitesse du moteur A, ENB celle du moteur B. On leur envoie un PWM de 0 à 255 avec analogWrite(). Retire le petit cavalier (jumper) au-dessus de ENA et ENB pour l’utiliser.',
      'ENA sets motor A’s speed, ENB sets motor B’s. We send them a PWM value from 0 to 255 with analogWrite(). Remove the small jumper above ENA and ENB to enable this.'
    ),
    speedScale: [
      { v: '0', pct: 0, label: T('متوقّف', 'Arrêt', 'Stopped') },
      { v: '128', pct: 50, label: '≈ 50%' },
      { v: '255', pct: 100, label: T('أقصى سرعة', 'Pleine vitesse', 'Full speed') }
    ],
    truthTitle: T('جدول الحقيقة للمحرّك A', 'Table de vérité du moteur A', 'Truth table for motor A'),
    truthNote: T('نفس القاعدة تنطبق على المحرّك B مع ENB و IN3 و IN4.', 'La même règle vaut pour le moteur B avec ENB, IN3 et IN4.', 'The same rule applies to motor B with ENB, IN3 and IN4.'),
    truthCols: [ 'ENA', 'IN1', 'IN2', T('النتيجة', 'Résultat', 'Result') ],
    truthRows: [
      { ena: 'PWM', in1: 'HIGH', in2: 'LOW', result: T('دوران أمامي', 'Marche avant', 'Forward'), icon: 'up', tone: 'forward' },
      { ena: 'PWM', in1: 'LOW', in2: 'HIGH', result: T('دوران خلفي', 'Marche arrière', 'Reverse'), icon: 'down', tone: 'back' },
      { ena: 'HIGH', in1: 'LOW', in2: 'LOW', result: T('توقّف حر (Coast)', 'Arrêt libre (coast)', 'Coast stop'), icon: 'stop', tone: 'idle' },
      { ena: 'HIGH', in1: 'HIGH', in2: 'HIGH', result: T('توقّف بالفرملة (Brake)', 'Arrêt freiné (brake)', 'Brake stop'), icon: 'lock', tone: 'brake' },
      { ena: 'LOW', in1: 'X', in2: 'X', result: T('توقّف: لا تصل طاقة', 'Arrêt : aucun signal', 'Stopped: no drive'), icon: 'off', tone: 'idle' }
    ]
  },

  parts: [
    { icon: 'cpu', name: 'Arduino UNO', note: T('المتحكّم', 'Le cerveau', 'The brain') },
    { icon: 'motor', name: 'L298N', note: T('قائدة المحرّكات', 'Module de puissance', 'Motor driver') },
    { icon: 'rotate', name: T('محرّكان DC', '2 moteurs DC', '2 DC motors'), note: T('مع عجلتين', 'Avec 2 roues', 'With 2 wheels') },
    { icon: 'bolt', name: T('بطارية 6–9V', 'Batterie 6–9 V', '6–9 V battery pack'), note: T('4 إلى 6 بطاريات AA', '4 à 6 piles AA', '4 to 6 AA cells') },
    { icon: 'layers', name: T('هيكل روبوت', 'Châssis de robot', 'Robot chassis'), note: T('وعجلة دعم أمامية', 'Et roue libre avant', 'And a front caster wheel') }
  ]
});
