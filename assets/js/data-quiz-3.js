/* =========================================================
   Miftah — comprehensive final exam (10 questions)
   ========================================================= */
QUIZZES.final = {
  id: 'final',
  kind: 'final',
  accent: 'violet',
  num: '★',
  title: T('الاختبار الشامل', 'Examen global', 'Comprehensive exam'),
  lessonId: null,
  questions: [
    {
      question: T('أي مكوّن يحوّل الطاقة الكهربائية إلى حركة دورانية؟', 'Quel composant transforme l’énergie électrique en rotation ?', 'Which component turns electrical energy into rotational motion?'),
      options: [
        T('محرّك DC', 'Un moteur DC', 'A DC motor'),
        T('مقاومة', 'Une résistance', 'A resistor'),
        T('مكثّف', 'Un condensateur', 'A capacitor'),
        T('مفتاح ضاغط', 'Un bouton-poussoir', 'A push button')
      ],
      answer: 0,
      explain: T('محرّك DC يحوّل الطاقة الكهربائية إلى طاقة حركية دورانية. المقاومة تعارض التيار، والمكثّف يخزّن الشحنة، والزرّ يفتح الدارة أو يغلقها.', 'Un moteur DC convertit l’énergie électrique en énergie mécanique de rotation. Une résistance s’oppose au courant, un condensateur stocke des charges et un bouton ouvre ou ferme un circuit.', 'A DC motor converts electrical energy into rotational motion. A resistor opposes current, a capacitor stores charge and a button opens or closes a circuit.')
    },
    {
      question: T('ما الذي تحدّده إشارة PWM عند السيرفو SG90؟', 'Qu’est-ce que le signal PWM détermine sur le servo SG90 ?', 'What does the PWM signal determine on the SG90 servo?'),
      options: [
        T('الزاوية المطلوبة عبر عرض النبضة', 'L’angle demandé, via la largeur d’impulsion', 'The target angle, through pulse width'),
        T('لون السلك الواجب توصيله', 'La couleur du fil à brancher', 'The colour of the wire to connect'),
        T('درجة حرارة السيرفو', 'La température du servo', 'The servo’s temperature'),
        T('عنوان الأردوينو على الشبكة', 'L’adresse réseau de l’Arduino', 'The Arduino’s network address')
      ],
      answer: 0,
      explain: T('عرض النبضة داخل دورة مدتها 20ms يحدّد الزاوية: 1ms ≈ 0°، 1.5ms ≈ 90°، 2ms ≈ 180°.', 'La largeur de l’impulsion dans une période de 20 ms fixe l’angle : 1 ms ≈ 0°, 1,5 ms ≈ 90°, 2 ms ≈ 180°.', 'The pulse width within a 20 ms period sets the angle: 1 ms ≈ 0°, 1.5 ms ≈ 90°, 2 ms ≈ 180°.')
    },
    {
      question: T('ما لون سلك الإشارة في سيرفو SG90 عادةً؟', 'Quelle est généralement la couleur du fil de signal d’un servo SG90 ?', 'What colour is the signal wire on an SG90 servo usually?'),
      options: [
        T('البرتقالي أو الأصفر', 'Orange ou jaune', 'Orange or yellow'),
        T('الأحمر', 'Rouge', 'Red'),
        T('البني أو الأسود', 'Marron ou noir', 'Brown or black'),
        T('الأخضر', 'Vert', 'Green')
      ],
      answer: 0,
      explain: T('عادةً: البرتقالي/الأصفر للإشارة، الأحمر للتغذية +5V، والبني/الأسود للأرضي GND.', 'En général : orange/jaune pour le signal, rouge pour l’alimentation +5 V, marron/noir pour la masse GND.', 'Usually: orange/yellow for signal, red for +5 V power and brown/black for GND.')
    },
    {
      question: T('أيّ عرض نبضة يطلب من السيرفو الزاوية 0°؟', 'Quelle largeur d’impulsion demande l’angle 0° au servo ?', 'Which pulse width requests 0° from the servo?'),
      options: [ '1 ms', '1,5 ms', '2 ms', '20 ms' ],
      answer: 0,
      explain: T('1ms تعادل 0°، 1.5ms تعادل 90°، و2ms تعادل 180°. أمّا 20ms فهي مدة الدورة الكاملة بين نبضتين.', '1 ms correspond à 0°, 1,5 ms à 90° et 2 ms à 180°. Les 20 ms sont la période complète entre deux impulsions.', '1 ms maps to 0°, 1.5 ms to 90° and 2 ms to 180°. The 20 ms is the full period between two pulses.')
    },
    {
      question: T('أفضل طريقة لتغذية سيرفو SG90 هي:', 'La meilleure façon d’alimenter un servo SG90 est :', 'The best way to power an SG90 servo is:'),
      options: [
        T('مصدر 5V خارجي مع أرضي مشترك مع الأردوينو', 'Une alimentation 5 V externe avec une masse commune à l’Arduino', 'An external 5 V supply with a ground shared with the Arduino'),
        T('منفذ D9 مباشرة', 'Directement depuis la broche D9', 'Directly from pin D9'),
        T('منفذ A0', 'Depuis la broche A0', 'From pin A0'),
        T('بطارية 9V دون أرضي مشترك', 'Une pile 9 V sans masse commune', 'A 9 V battery with no common ground')
      ],
      answer: 0,
      explain: T('السيرفو يحتاج تيارًا يتجاوز ما يوفّره منفذ الأردوينو بأمان. نستعمل مصدر 5V خارجيًا ونربط الأراضي جميعًا. D9 للإشارة فقط.', 'Le servo demande plus de courant qu’une broche Arduino ne peut en fournir sûrement. On utilise une alimentation 5 V externe et on relie toutes les masses. D9 ne sert qu’au signal.', 'The servo needs more current than an Arduino pin can safely supply. Use an external 5 V supply and tie all grounds together. D9 only carries the signal.')
    },
    {
      question: T('لماذا ننزع الوصلة الصغيرة (Jumper) فوق ENA و ENB في لوحة L298N؟', 'Pourquoi retirer le petit cavalier (jumper) au-dessus de ENA et ENB sur le L298N ?', 'Why remove the small jumper above ENA and ENB on the L298N?'),
      options: [
        T('لتمكين التحكّم في السرعة عبر PWM من الأردوينو', 'Pour permettre le réglage de la vitesse par PWM depuis l’Arduino', 'To enable PWM speed control from the Arduino'),
        T('لزيادة جهد البطارية', 'Pour augmenter la tension de la batterie', 'To increase the battery voltage'),
        T('لتحويل المحرّك إلى سيرفو', 'Pour transformer le moteur en servo', 'To turn the motor into a servo'),
        T('لإلغاء الحاجة إلى GND', 'Pour supprimer le besoin de GND', 'To remove the need for GND')
      ],
      answer: 0,
      explain: T('الوصلة تربط ENA/ENB بالمنطق المرتفع (سرعة قصوى دائمًا). نزعها يتيح إرسال PWM من منفذ مثل D9 أو D3 لضبط السرعة.', 'Le cavalier relie ENA/ENB à l’état haut (pleine vitesse en permanence). Le retirer permet d’envoyer un PWM depuis une broche comme D9 ou D3 pour régler la vitesse.', 'The jumper ties ENA/ENB high (always full speed). Removing it lets a PWM pin such as D9 or D3 set the speed.')
    },
    {
      question: T('أيّ زوج من منافذ Arduino UNO يدعم PWM ويصلح لـ ENA و ENB؟', 'Quelle paire de broches Arduino UNO supporte le PWM et convient à ENA et ENB ?', 'Which pair of Arduino UNO pins supports PWM and suits ENA and ENB?'),
      options: [ 'D9 و D3', 'D8 و D7', 'D4 و D2', 'D0 و D1' ],
      answer: 0,
      explain: T('D9 وD3 وD5 وD6 وD10 وD11 منافذ PWM على UNO. في درسنا ENA على D9 وENB على D3. أمّا D8 وD7 وD4 وD2 فتُستعمل لإشارات الاتجاه.', 'D9, D3, D5, D6, D10 et D11 sont les broches PWM de l’UNO. Ici ENA est sur D9 et ENB sur D3. D8, D7, D4 et D2 servent aux signaux de sens.', 'D9, D3, D5, D6, D10 and D11 are the UNO’s PWM pins. Here ENA is on D9 and ENB on D3. D8, D7, D4 and D2 carry direction signals.')
    },
    {
      question: T('لجعل الروبوت يستدير نحو اليمين حول نفسه، نرسل:', 'Pour faire pivoter le robot vers la droite sur place, on envoie :', 'To make the robot pivot to the right in place, we send:'),
      options: [
        T('A أمامًا و B خلفيًا', 'A en avant et B en arrière', 'A forward and B backward'),
        T('A خلفيًا و B أماميًا', 'A en arrière et B en avant', 'A backward and B forward'),
        T('A و B أمامًا', 'A et B en avant', 'A and B forward'),
        T('A و B خلفيًا', 'A et B en arrière', 'A and B backward')
      ],
      answer: 0,
      explain: T('العجلة اليسرى تتقدّم واليمنى تتراجع، فيدور الهيكل نحو اليمين. أمّا (A خلفًا، B أمامًا) فيديره نحو اليسار، والاتجاهان معًا للحركة المستقيمة.', 'La roue gauche avance et la droite recule : le châssis pivote à droite. (A arrière, B avant) le fait pivoter à gauche ; les deux dans le même sens le font avancer ou reculer.', 'The left wheel moves forward and the right wheel backward, so the chassis pivots right. (A backward, B forward) pivots left; both in the same direction drive straight.')
    },
    {
      question: T('ما تأثير analogWrite(ENB, 255)؟', 'Quel est l’effet de analogWrite(ENB, 255) ?', 'What is the effect of analogWrite(ENB, 255)?'),
      options: [
        T('المحرّك B يعمل بأقصى سرعة متاحة', 'Le moteur B tourne à sa vitesse maximale', 'Motor B runs at its maximum speed'),
        T('المحرّك B يتوقّف تمامًا', 'Le moteur B s’arrête complètement', 'Motor B stops completely'),
        T('المحرّك B يعمل بنصف السرعة', 'Le moteur B tourne à mi-vitesse', 'Motor B runs at half speed'),
        T('المحرّك B يدور في الاتجاه المعاكس', 'Le moteur B tourne en sens inverse', 'Motor B spins in reverse')
      ],
      answer: 0,
      explain: T('القيمة 255 هي أقصى قيمة في analogWrite، أي إشارة PWM بنسبة 100%: أقصى سرعة. الاتجاه يبقى محدّدًا بـ IN3 و IN4.', '255 est la valeur maximale de analogWrite, soit un PWM à 100 % : vitesse maximale. Le sens reste fixé par IN3 et IN4.', '255 is the maximum analogWrite value, i.e. 100% PWM: full speed. Direction is still set by IN3 and IN4.')
    },
    {
      question: T('في برنامج السيرفو، ماذا يحدث أثناء barrier.write(90); delay(3000);؟', 'Dans le programme du servo, que se passe-t-il pendant barrier.write(90); delay(3000); ?', 'In the servo program, what happens during barrier.write(90); delay(3000);?'),
      options: [
        T('يبقى الحاجز عند 90° لمدة 3 ثوانٍ ثم يكمل الكود', 'La barrière reste à 90° pendant 3 secondes, puis le code continue', 'The barrier holds at 90° for 3 seconds, then the code continues'),
        T('يفتح الحاجز تدريجيًا من 0° إلى 3000°', 'La barrière s’ouvre progressivement de 0° à 3000°', 'The barrier gradually opens from 0° to 3000°'),
        T('يُغلق الحاجز فورًا ثم ينتظر', 'La barrière se ferme aussitôt puis attend', 'The barrier closes immediately and then waits'),
        T('يُعاد تشغيل الأردوينو من البداية', 'L’Arduino redémarre depuis le début', 'The Arduino restarts from the beginning')
      ],
      answer: 0,
      explain: T('write(90) يطلب الزاوية 90°، وdelay(3000) يوقف مؤقّتًا تنفيذ الكود 3000ms. السيرفو يحافظ على 90° طوال الانتظار ثم ينتقل الكود إلى الأمر التالي.', 'write(90) demande l’angle 90°, et delay(3000) suspend le code pendant 3000 ms. Le servo garde 90° durant l’attente, puis le code passe à l’instruction suivante.', 'write(90) requests 90°, and delay(3000) pauses the code for 3000 ms. The servo holds 90° during the wait, then the code moves on.')
    }
  ]
};
