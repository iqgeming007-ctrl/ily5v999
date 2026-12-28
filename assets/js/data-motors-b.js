/* =========================================================
   Miftah — DC motors & L298N (part 2: wiring, code, sim)
   ========================================================= */
Object.assign(UI, {
  'motors.diagram.battery': T('بطارية 6–9V', 'Batterie 6–9 V', '6–9 V battery'),
  'motors.diagram.motorA': T('المحرّك A', 'Moteur A', 'Motor A'),
  'motors.diagram.motorB': T('المحرّك B', 'Moteur B', 'Motor B'),
  'motors.diagram.left': T('يسار', 'gauche', 'left'),
  'motors.diagram.right': T('يمين', 'droite', 'right'),
  'motors.diagram.outputs': T('مخارج المحرّكات', 'Sorties moteurs', 'Motor outputs'),
  'motors.diagram.keepJumper': T('5V: اتركها للمنظّم الداخلي', '5 V : laisse le régulateur interne', '5 V: leave to onboard regulator'),
  'motors.sim.statusClosed': T('المحرّك متوقّف', 'Moteur arrêté', 'Motor stopped'),
  'motors.sim.statusOpen': T('المحرّك يدور', 'Moteur en rotation', 'Motor spinning'),
  'motors.sim.note': T('جرّب الاتجاهات والسرعة، ثم انتقل إلى وضع «تحكّم مستقل» لتحريك كل عجلة على حدة.', 'Essaie les directions et la vitesse, puis passe en « contrôle indépendant » pour piloter chaque roue séparément.', 'Try directions and speed, then switch to “Independent control” to drive each wheel on its own.'),
  'motors.examplesKicker': T('أمثلة تطبيقية', 'Applications concrètes', 'Real-world projects'),
  'motors.examplesTitle': T('من الفكرة إلى روبوت كامل', 'De l’idée au robot complet', 'From idea to a complete robot'),
  'motors.examplesLead': T(
    'نفس مبدأ الاتجاه والسرعة يبني روبوتات أكثر ذكاءً: تتبع الخط، تجنّب العوائق، أو القيادة عن بُعد.',
    'Le même principe de sens et de vitesse permet des robots plus malins : suiveur de ligne, éviteur d’obstacles ou pilotage à distance.',
    'The same direction-and-speed principle builds smarter robots: line followers, obstacle avoiders or remote-controlled cars.'
  ),
  'motors.summaryKicker': T('أستخلص', 'Je retiens', 'Key takeaways'),
  'motors.summaryTitle': T('خلاصة الدرس في أربع نقاط', 'La leçon en quatre points', 'The lesson in four points'),
  'motors.quizKicker': T('اختبر فهمك', 'Teste ta compréhension', 'Test yourself'),
  'motors.quizTitle': T('هل أتقنت محرّكات DC و L298N؟', 'As-tu maîtrisé les moteurs DC et le L298N ?', 'Have you mastered DC motors and the L298N?'),
  'motors.quizLead': T('8 أسئلة قصيرة مع تصحيح فوري وتفسير لكل إجابة.', '8 questions courtes avec correction immédiate et explication.', '8 short questions with instant feedback and an explanation for each.')
});

Object.assign(MOTORS, {
  problemKicker: T('الوضعية المشكلة', 'Situation-problème', 'Situation'),
  problemTitle: T('الروبوت المتحرّك: أين المشكلة؟', 'Le robot mobile : où est le problème ?', 'The mobile robot: what is the challenge?'),

  wiring: {
    kicker: T('أركّب', 'Je réalise', 'Build it'),
    title: T('مخطط التوصيل: الأردوينو يقود، وL298N ينفّذ', 'Câblage : l’Arduino commande, le L298N exécute', 'Wiring: Arduino commands, L298N executes'),
    lead: T(
      'الأردوينو يرسل إشارات صغيرة إلى مداخل L298N، والبطارية تغذّي المحرّكات عبر اللوحة. لا تنسَ الأرضي المشترك!',
      'L’Arduino envoie de petits signaux aux entrées du L298N, et la batterie alimente les moteurs via le module. N’oublie pas la masse commune !',
      'The Arduino sends small signals to the L298N inputs, while the battery powers the motors through the board. Don’t forget the common ground!'
    ),
    tip: T(
      'أبقِ وصلة 5V كما هي ليعمل المنظّم الداخلي، ولا تصل طرف 5V بالأردوينو إن كان مغذّى عبر USB. المهم أن تشترك البطارية والأردوينو واللوحة في GND واحد.',
      'Laisse le cavalier 5 V en place pour que le régulateur interne fonctionne, et ne relie pas la borne 5 V à l’Arduino s’il est alimenté par USB. L’essentiel : batterie, Arduino et module partagent le même GND.',
      'Leave the 5 V jumper in place so the onboard regulator works, and do not connect the 5 V terminal to the Arduino if it is USB-powered. The key: battery, Arduino and board share one GND.'
    ),
    wires: [
      { id: 'ena', tabSignal: 'ENA', tabPin: 'D9 (PWM)', tabModule: 'ENA', color: 'orange', name: 'ENA', role: T('يتحكّم في سرعة المحرّك A عبر PWM. انزع الوصلة الصغيرة فوق ENA لتفعيل التحكّم في السرعة.', 'Règle la vitesse du moteur A par PWM. Retire le petit cavalier au-dessus d’ENA pour activer le réglage de vitesse.', 'Controls motor A’s speed with PWM. Remove the small jumper above ENA to enable speed control.') },
      { id: 'in1', tabSignal: 'IN1', tabPin: 'D8', tabModule: 'IN1', color: 'blue', name: 'IN1', role: T('المدخل الأول لاتجاه المحرّك A. مع IN2 يحدّد أيّ طرفي المحرّك يتلقّى التيار.', 'Première entrée de sens du moteur A. Avec IN2, elle choisit quel côté du moteur reçoit le courant.', 'First direction input for motor A. Together with IN2 it chooses which side of the motor gets current.') },
      { id: 'in2', tabSignal: 'IN2', tabPin: 'D7', tabModule: 'IN2', color: 'blue', name: 'IN2', role: T('المدخل الثاني لاتجاه المحرّك A. عكس حالته مقارنة بـ IN1 يعكس اتجاه الدوران.', 'Deuxième entrée de sens du moteur A. L’inverser par rapport à IN1 inverse la rotation.', 'Second direction input for motor A. Flipping it relative to IN1 reverses rotation.') },
      { id: 'in3', tabSignal: 'IN3', tabPin: 'D4', tabModule: 'IN3', color: 'blue', name: 'IN3', role: T('المدخل الأول لاتجاه المحرّك B. نفس منطق IN1 لكن للعجلة الثانية.', 'Première entrée de sens du moteur B. Même logique que IN1, pour la seconde roue.', 'First direction input for motor B. Same logic as IN1, for the second wheel.') },
      { id: 'in4', tabSignal: 'IN4', tabPin: 'D2', tabModule: 'IN4', color: 'blue', name: 'IN4', role: T('المدخل الثاني لاتجاه المحرّك B. مع IN3 يتحكّم في دوران العجلة الثانية.', 'Deuxième entrée de sens du moteur B. Avec IN3, elle contrôle la rotation de la seconde roue.', 'Second direction input for motor B. With IN3 it controls the second wheel’s rotation.') },
      { id: 'enb', tabSignal: 'ENB', tabPin: 'D3 (PWM)', tabModule: 'ENB', color: 'orange', name: 'ENB', role: T('يتحكّم في سرعة المحرّك B عبر PWM. انزع الوصلة الصغيرة فوق ENB لتفعيل التحكّم في السرعة.', 'Règle la vitesse du moteur B par PWM. Retire le petit cavalier au-dessus d’ENB.', 'Controls motor B’s speed with PWM. Remove the small jumper above ENB.') },
      { id: 'gnd', tabSignal: 'GND', tabPin: 'GND', tabModule: 'GND', color: 'dark', name: T('الأرضي المشترك', 'Masse commune', 'Common ground'), role: T('يربط أرضي الأردوينو بأرضي بطارية المحرّكات عبر لوحة L298N. بدونه تكون الإشارات غير مستقرّة.', 'Relie la masse de l’Arduino à celle de la batterie via le module L298N. Sans elle, les signaux sont instables.', 'Connects Arduino ground to the motor battery ground through the L298N. Without it, signals are unreliable.') },
      { id: 'power', tabSignal: T('التغذية', 'Alimentation', 'Power'), tabPin: '—', tabModule: '12V / GND', color: 'red', name: T('تغذية المحرّكات', 'Alimentation moteurs', 'Motor power'), role: T('بطارية 6–9V: الموجب (+) إلى طرف 12V، والسالب (−) إلى GND. هذه هي الطاقة التي تدير المحرّكات فعليًا.', 'Batterie 6–9 V : le + vers la borne 12V, le − vers GND. C’est l’énergie qui fait réellement tourner les moteurs.', 'Battery 6–9 V: + to the 12V terminal, − to GND. This is the energy that actually turns the motors.') },
      { id: 'motorA', tabSignal: 'OUT1 / OUT2', tabPin: '—', tabModule: 'OUT1 / OUT2', color: 'amber', name: T('المحرّك A (العجلة اليسرى)', 'Moteur A (roue gauche)', 'Motor A (left wheel)'), role: T('سلكا المحرّك الأيسر. إذا دار في الاتجاه المعاكس، اعكس السلكين هنا فقط.', 'Les deux fils du moteur gauche. S’il tourne à l’envers, inverse simplement ces deux fils.', 'The two wires of the left motor. If it spins the wrong way, swap these two wires only.') },
      { id: 'motorB', tabSignal: 'OUT3 / OUT4', tabPin: '—', tabModule: 'OUT3 / OUT4', color: 'amber', name: T('المحرّك B (العجلة اليمنى)', 'Moteur B (roue droite)', 'Motor B (right wheel)'), role: T('سلكا المحرّك الأيمن. OUT3 و OUT4 يغذّيان المحرّك B بالتوالي حسب أوامر IN3 و IN4.', 'Les deux fils du moteur droit. OUT3 et OUT4 alimentent le moteur B selon les ordres IN3 et IN4.', 'The two wires of the right motor. OUT3 and OUT4 power motor B according to IN3 and IN4.') }
    ]
  },

  code: {
    kicker: T('أبرمج', 'Je programme', 'Program it'),
    title: T('الكود: حرّك المحرّكين ثم استدر', 'Le code : faire tourner les moteurs puis tourner', 'The code: drive the motors, then turn'),
    lead: T(
      'أول برنامج يختبر المحرّكين معًا: أمام، خلف، ثم توقّف. أما البرنامج الثاني فيجمع الحركات في دوالّ قصيرة يسهل إعادة استعمالها.',
      'Le premier programme teste les deux moteurs ensemble : avant, arrière, puis arrêt. Le second regroupe les mouvements dans de courtes fonctions réutilisables.',
      'The first program tests both motors together: forward, backward, then stop. The second bundles moves into short reusable functions.'
    ),
    tip: T(
      'إذا دار أحد المحرّكين في الاتجاه المعاكس، لا تغيّر الكود: اعكس فقط سلكَي ذلك المحرّك في OUT1/OUT2 أو OUT3/OUT4.',
      'Si un moteur tourne à l’envers, ne change pas le code : inverse simplement ses deux fils sur OUT1/OUT2 ou OUT3/OUT4.',
      'If one motor spins the wrong way, don’t change the code: just swap that motor’s two wires on OUT1/OUT2 or OUT3/OUT4.'
    ),
    examples: [
      {
        id: 'test',
        tab: T('اختبار المحرّكين', 'Test des 2 moteurs', 'Test both motors'),
        file: 'motor_test.ino',
        challenge: false,
        code: `// Motor A (left): ENA, IN1, IN2
const int ENA = 9, IN1 = 8, IN2 = 7;
// Motor B (right): ENB, IN3, IN4
const int ENB = 3, IN3 = 4, IN4 = 2;

void setup() {
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
}

void loop() {
  // Forward
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, 200); analogWrite(ENB, 200);
  delay(2000);

  // Backward
  digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH);
  digitalWrite(IN3, LOW); digitalWrite(IN4, HIGH);
  analogWrite(ENA, 200); analogWrite(ENB, 200);
  delay(2000);

  // Stop
  analogWrite(ENA, 0); analogWrite(ENB, 0);
  delay(1000);
}`,
        explain: [
          { lines: [1, 4], title: T('تسمية المنافذ', 'Nommer les broches', 'Name the pins'), text: T('نحفظ أرقام منافذ المحرّك A (يسار) والمحرّك B (يمين) في ثوابت واضحة يسهل تغييرها.', 'On garde les numéros de broches du moteur A (gauche) et B (droite) dans des constantes claires.', 'We store the pin numbers for motor A (left) and motor B (right) in clear constants.') },
          { lines: [6, 9], title: T('pinMode: منافذ خرج', 'pinMode : broches en sortie', 'pinMode: outputs'), text: T('كل منافذ التحكّم الستّة تصبح مخرجات. الأردوينو هنا يرسل أوامر فقط ولا يغذّي المحرّكات.', 'Les six broches de contrôle deviennent des sorties. L’Arduino n’envoie que des ordres, il n’alimente pas les moteurs.', 'All six control pins become outputs. The Arduino only sends commands; it does not power the motors.') },
          { lines: [11, 16], title: T('أمام: IN1/IN3 = HIGH', 'Avant : IN1/IN3 = HIGH', 'Forward: IN1/IN3 = HIGH'), text: T('كل محرّك يستقبل HIGH من مدخله الأول وLOW من الثاني. analogWrite بالقيمة 200 تعطي نحو 78% من السرعة القصوى.', 'Chaque moteur reçoit HIGH sur sa première entrée et LOW sur la seconde. analogWrite à 200 donne environ 78 % de la vitesse max.', 'Each motor gets HIGH on its first input and LOW on the second. analogWrite at 200 gives about 78% of full speed.') },
          { lines: [18, 22], title: T('خلف: اعكس الإشارتين', 'Arrière : inverse les signaux', 'Backward: flip the signals'), text: T('نبدّل HIGH وLOW في كل زوج: يعكس جسر H اتجاه التيار فيدور المحرّكان في الاتجاه المعاكس.', 'On échange HIGH et LOW dans chaque paire : le pont H inverse le courant et les moteurs tournent à l’envers.', 'We swap HIGH and LOW in each pair: the H-bridge reverses the current and both motors spin backwards.') },
          { lines: [24, 26], title: T('توقّف', 'Arrêt', 'Stop'), text: T('analogWrite بالقيمة 0 تقطع الطاقة عن المحرّكين. ثم ننتظر ثانية قبل إعادة الدورة.', 'analogWrite à 0 coupe l’énergie des deux moteurs. On attend une seconde avant de recommencer.', 'analogWrite at 0 cuts power to both motors. We then wait one second before repeating.') }
        ]
      },
      {
        id: 'moves',
        tab: T('دوال الحركة', 'Fonctions de mouvement', 'Movement functions'),
        file: 'robot_moves.ino',
        challenge: true,
        code: `const int ENA = 9, IN1 = 8, IN2 = 7;   // Motor A (left)
const int ENB = 3, IN3 = 4, IN4 = 2;   // Motor B (right)

void setup() {
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
}

void moteurs(int in1, int in2, int in3, int in4, int vitesse) {
  digitalWrite(IN1, in1); digitalWrite(IN2, in2);
  digitalWrite(IN3, in3); digitalWrite(IN4, in4);
  analogWrite(ENA, vitesse); analogWrite(ENB, vitesse);
}

void avancer(int v)       { moteurs(HIGH, LOW,  HIGH, LOW,  v); }
void reculer(int v)       { moteurs(LOW,  HIGH, LOW,  HIGH, v); }
void tournerGauche(int v) { moteurs(LOW,  HIGH, HIGH, LOW,  v); }
void tournerDroite(int v) { moteurs(HIGH, LOW,  LOW,  HIGH, v); }

void arreter() {
  moteurs(LOW, LOW, LOW, LOW, 0);
}

void loop() {
  avancer(200);       delay(2000);
  reculer(200);       delay(2000);
  tournerGauche(180); delay(800);
  tournerDroite(180); delay(800);
  arreter();          delay(1000);
}`,
        explain: [
          { lines: [1, 7], title: T('نفس التهيئة', 'Le même départ', 'The same setup'), text: T('نفس المنافذ الستّة: D9، D8، D7 للمحرّك A، وD3، D4، D2 للمحرّك B، مع ضبطها كمخرجات.', 'Les six mêmes broches : D9, D8, D7 pour A, et D3, D4, D2 pour B, configurées en sorties.', 'The same six pins: D9, D8, D7 for A, and D3, D4, D2 for B, set as outputs.') },
          { lines: [9, 13], title: T('دالة moteurs(): وصفة واحدة', 'Fonction moteurs() : une seule recette', 'moteurs(): one recipe'), text: T('تأخذ حالات المداخل الأربعة والسرعة، وتطبّقها على المنافذ. هكذا لا نكرّر digitalWrite في كل حركة.', 'Elle reçoit les états des quatre entrées et la vitesse, puis les applique. Fini les digitalWrite répétés.', 'It takes the four input states and the speed, then applies them. No more repeated digitalWrite calls.') },
          { lines: [15, 18], title: T('أربع حركات جاهزة', 'Quatre mouvements prêts', 'Four ready-made moves'), text: T('avancer وreculer: المحرّكان في نفس الاتجاه. للاستدارة: عجلة أمامًا والأخرى خلفًا، فيدور الروبوت حول نفسه.', 'avancer et reculer : les deux moteurs dans le même sens. Pour tourner : une roue en avant, l’autre en arrière, et le robot pivote.', 'avancer and reculer: both motors in the same direction. To turn: one wheel forward, the other backward, and the robot pivots.') },
          { lines: [20, 22], title: T('توقّف نظيف', 'Un arrêt propre', 'A clean stop'), text: T('نُطفئ السرعة (0) ونعيد المداخل الأربعة إلى LOW. لا يبقى أي دوران غير مرغوب.', 'On met la vitesse à 0 et on remet les quatre entrées à LOW. Aucune rotation parasite ne subsiste.', 'Set speed to 0 and bring all four inputs back to LOW. No unwanted spinning remains.') },
          { lines: [24, 30], title: T('loop: قصة قصيرة', 'loop : une petite histoire', 'loop: a short story'), text: T('الروبوت يتقدّم، يتراجع، يستدير يسارًا، ثم يمينًا، وأخيرًا يتوقّف. بدّل المدد والسرعات لتصنع حركتك.', 'Le robot avance, recule, tourne à gauche, puis à droite, et s’arrête. Change les durées et vitesses pour créer ton mouvement.', 'The robot moves forward, backward, turns left, then right, and stops. Tweak durations and speeds to create your own move.') }
        ]
      }
    ]
  },

  sim: {
    kicker: T('أجرّب', 'J’expérimente', 'Experiment'),
    title: T('مختبر المحرّكات: الاتجاه والسرعة مباشرة', 'Labo moteurs : sens et vitesse en direct', 'Motor lab: direction and speed live'),
    lead: T(
      'اختر أمرًا جاهزًا أو تحكّم في كل عجلة على حدة. راقب الروبوت وقراءة المنافذ، ولاحظ كيف ينتج عن تغيير IN1/IN2 أو ENA دوران مختلف.',
      'Choisis une commande prête ou pilote chaque roue séparément. Observe le robot et l’état des broches : changer IN1/IN2 ou ENA suffit à transformer le mouvement.',
      'Pick a ready command or drive each wheel separately. Watch the robot and the pin monitor: changing IN1/IN2 or ENA is all it takes to change the motion.'
    )
  },

  examples: { ids: ['robot-demo', 'square-dance', 'bluetooth-car'] },

  summary: {
    kicker: T('أستخلص', 'Je retiens', 'Key takeaways'),
    title: T('خلاصة الدرس في أربع نقاط', 'La leçon en quatre points', 'The lesson in four points'),
    kickerOutro: T('جملة واحدة تكفي', 'En une phrase', 'In one sentence'),
    conclusion: T(
      'الروبوت الذكي لا يغذّي محرّكاته من الأردوينو مباشرة، بل يرسل أوامر صغيرة إلى جسر H قويّ يضبط الاتجاه عبر IN1–IN4 والسرعة عبر PWM على ENA/ENB.',
      'Un robot intelligent n’alimente pas ses moteurs depuis l’Arduino : il envoie de petits ordres à un pont en H puissant qui gère le sens via IN1–IN4 et la vitesse via le PWM sur ENA/ENB.',
      'A smart robot never powers its motors straight from the Arduino: it sends small commands to a powerful H-bridge that sets direction through IN1–IN4 and speed through PWM on ENA/ENB.'
    ),
    items: [
      T('محرّك DC يحوّل الكهرباء إلى دوران؛ عكس قطبيته يعكس الاتجاه، وزيادة الطاقة تزيد السرعة.', 'Un moteur DC transforme l’électricité en rotation ; inverser ses bornes inverse le sens, augmenter la puissance augmente la vitesse.', 'A DC motor turns electricity into rotation; swapping its terminals reverses direction, and more power means more speed.'),
      T('منافذ الأردوينو ضعيفة التيار، لذلك نستعمل L298N: جسرَي H يتحكّمان في محرّكين حتى 5–35V و2A لكل قناة.', 'Les broches Arduino sont faibles en courant : on utilise donc le L298N, deux ponts H pilotant deux moteurs jusqu’à 5–35 V et 2 A par canal.', 'Arduino pins are current-limited, so we use the L298N: two H-bridges driving two motors up to 5–35 V and 2 A per channel.'),
      T('الاتجاه يحدّده IN1/IN2 للمحرّك A وIN3/IN4 للمحرّك B: (HIGH, LOW) أمامًا و(LOW, HIGH) خلفًا.', 'Le sens est fixé par IN1/IN2 pour A et IN3/IN4 pour B : (HIGH, LOW) en avant, (LOW, HIGH) en arrière.', 'Direction is set by IN1/IN2 for motor A and IN3/IN4 for motor B: (HIGH, LOW) forward, (LOW, HIGH) reverse.'),
      T('السرعة تُضبط بـ analogWrite على ENA/ENB من 0 إلى 255 بعد نزع الوصلة، مع أرضي مشترك وتغذية خارجية للمحرّكات.', 'La vitesse se règle avec analogWrite sur ENA/ENB de 0 à 255 après retrait du cavalier, avec une masse commune et une alimentation moteur externe.', 'Speed is set with analogWrite on ENA/ENB from 0 to 255 once the jumper is removed, with a common ground and external motor power.')
    ]
  }
});
