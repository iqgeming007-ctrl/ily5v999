/* =========================================================
   Miftah — DC motors & L298N quiz
   ========================================================= */
QUIZZES.l298n = {
  id: 'l298n',
  kind: 'lesson',
  accent: 'teal',
  num: '08',
  title: T('اختبار محرّكات DC و L298N', 'Quiz : moteurs DC et L298N', 'Quiz: DC motors and the L298N'),
  lessonId: 'motors',
  questions: [
    {
      question: T('لماذا لا نوصل محرّك DC مباشرة بمنفذ الأردوينو؟', 'Pourquoi ne branche-t-on pas un moteur DC directement sur une broche Arduino ?', 'Why shouldn’t a DC motor be connected directly to an Arduino pin?'),
      options: [
        T('لأن المحرّك يسحب تيارًا أكبر مما يتحمّله المنفذ', 'Parce que le moteur tire plus de courant que la broche ne peut en supporter', 'Because the motor draws more current than the pin can handle'),
        T('لأن الأردوينو لا يفهم لغة المحرّكات', 'Parce que l’Arduino ne comprend pas le langage des moteurs', 'Because the Arduino cannot understand motor language'),
        T('لأن المحرّك يعمل بالتيار المتناوب فقط', 'Parce que le moteur ne fonctionne qu’en courant alternatif', 'Because the motor only runs on alternating current'),
        T('لأن ذلك يزيد سرعة المحرّك أكثر من اللازم', 'Parce que cela rend le moteur beaucoup trop rapide', 'Because it makes the motor far too fast')
      ],
      answer: 0,
      explain: T('منافذ الأردوينو مصمّمة لإشارات ضعيفة التيار. المحرّك يحتاج تيارًا أكبر، لذلك نستعمل لوحة قيادة مثل L298N.', 'Les broches Arduino sont faites pour de faibles courants. Le moteur en demande davantage : on utilise donc un module de puissance comme le L298N.', 'Arduino pins are designed for tiny currents. A motor needs much more, so we use a driver board such as the L298N.')
    },
    {
      question: T('ما دور لوحة L298N؟', 'Quel est le rôle du module L298N ?', 'What is the role of the L298N board?'),
      options: [
        T('قيادة محرّكين DC: الاتجاه عبر جسرَي H والسرعة عبر PWM', 'Piloter deux moteurs DC : le sens via deux ponts H et la vitesse via PWM', 'Driving two DC motors: direction via two H-bridges and speed via PWM'),
        T('قراءة درجة الحرارة والرطوبة', 'Mesurer la température et l’humidité', 'Measuring temperature and humidity'),
        T('تحويل التيار المستمر إلى متناوب', 'Convertir le courant continu en alternatif', 'Converting DC into AC'),
        T('تخزين الكود بدلًا من الأردوينو', 'Stocker le code à la place de l’Arduino', 'Storing the code instead of the Arduino')
      ],
      answer: 0,
      explain: T('L298N لوحة قيادة تحتوي جسرَي H. توفّر الطاقة للمحرّكات وتستقبل أوامر صغيرة من الأردوينو لتحديد الاتجاه والسرعة.', 'Le L298N est un module de puissance contenant deux ponts en H. Il fournit l’énergie aux moteurs et reçoit de petits ordres de l’Arduino pour le sens et la vitesse.', 'The L298N is a power board with two H-bridges. It supplies energy to the motors and takes small commands from the Arduino for direction and speed.')
    },
    {
      question: T('إذا كان IN1 = HIGH و IN2 = LOW و ENA = 200، فماذا يفعل المحرّك A؟', 'Si IN1 = HIGH, IN2 = LOW et ENA = 200, que fait le moteur A ?', 'If IN1 = HIGH, IN2 = LOW and ENA = 200, what does motor A do?'),
      options: [
        T('يدور في الاتجاه الأمامي بسرعة متوسطة إلى عالية', 'Il tourne en marche avant à une vitesse moyenne-haute', 'It spins forward at a medium-high speed'),
        T('يدور في الاتجاه الخلفي', 'Il tourne en marche arrière', 'It spins backwards'),
        T('يتوقّف بالفرملة', 'Il s’arrête en freinant', 'It brakes to a stop'),
        T('لا يتلقّى أي طاقة', 'Il ne reçoit aucune énergie', 'It receives no power')
      ],
      answer: 0,
      explain: T('(HIGH, LOW) على (IN1, IN2) تعني دورانًا أماميًا، و200 على ENA عبر PWM تعطي نحو 78% من السرعة القصوى.', '(HIGH, LOW) sur (IN1, IN2) correspond à la marche avant, et 200 sur ENA via PWM donne environ 78 % de la vitesse maximale.', '(HIGH, LOW) on (IN1, IN2) means forward rotation, and 200 on ENA via PWM gives about 78% of full speed.')
    },
    {
      question: T('ماذا تعني analogWrite(ENA, 128) تقريبًا؟', 'Que signifie à peu près analogWrite(ENA, 128) ?', 'What does analogWrite(ENA, 128) roughly mean?'),
      options: [
        T('نحو 50% من السرعة القصوى للمحرّك A', 'Environ 50 % de la vitesse maximale du moteur A', 'About 50% of motor A’s maximum speed'),
        T('سرعة قصوى كاملة', 'La pleine vitesse maximale', 'Full maximum speed'),
        T('توقّف تام', 'Un arrêt complet', 'A complete stop'),
        T('128% من السرعة', '128 % de la vitesse', '128% of the speed')
      ],
      answer: 0,
      explain: T('analogWrite تقبل قيمة من 0 إلى 255. القيمة 128 تقع في المنتصف تقريبًا، أي إشارة PWM بنسبة 50%.', 'analogWrite accepte une valeur de 0 à 255. 128 se situe presque au milieu, soit un PWM de 50 %.', 'analogWrite takes a value from 0 to 255. 128 sits almost halfway, i.e. a 50% PWM duty cycle.')
    },
    {
      question: T('كيف نجعل محرّك DC يدور في الاتجاه المعاكس؟', 'Comment faire tourner un moteur DC dans le sens inverse ?', 'How do we make a DC motor spin the other way?'),
      options: [
        T('بعكس اتجاه التيار فيه عبر تبديل حالة IN1 و IN2', 'En inversant le courant qui le traverse via IN1 et IN2', 'By reversing the current through it via IN1 and IN2'),
        T('برفع السرعة إلى 255 فقط', 'En mettant simplement la vitesse à 255', 'By simply setting the speed to 255'),
        T('بوصل GND بطرف 5V', 'En reliant GND à la borne 5 V', 'By connecting GND to the 5 V terminal'),
        T('بزيادة مدة الانتظار delay()', 'En augmentant l’attente delay()', 'By increasing the delay() time')
      ],
      answer: 0,
      explain: T('عكس قطبية المحرّك يعكس اتجاه الدوران. في L298N نبدّل حالة IN1 و IN2: (LOW, HIGH) بدل (HIGH, LOW).', 'Inverser la polarité du moteur inverse la rotation. Sur le L298N, on échange IN1 et IN2 : (LOW, HIGH) au lieu de (HIGH, LOW).', 'Reversing the motor’s polarity reverses rotation. On the L298N we swap IN1 and IN2: (LOW, HIGH) instead of (HIGH, LOW).')
    },
    {
      question: T('لماذا نربط GND الأردوينو بـ GND لوحة L298N وبسالب البطارية؟', 'Pourquoi relier le GND de l’Arduino au GND du L298N et au − de la batterie ?', 'Why connect the Arduino GND to the L298N GND and the battery negative?'),
      options: [
        T('لأن الإشارات الرقمية تحتاج مرجعًا كهربائيًا مشتركًا', 'Parce que les signaux numériques ont besoin d’une référence électrique commune', 'Because digital signals need a shared electrical reference'),
        T('لتشغيل المحرّكات بسرعة أكبر', 'Pour faire tourner les moteurs plus vite', 'To make the motors spin faster'),
        T('لإعادة شحن الأردوينو من البطارية', 'Pour recharger l’Arduino avec la batterie', 'To recharge the Arduino from the battery'),
        T('لتحويل إشارة PWM إلى إشارة تناظرية', 'Pour transformer le PWM en signal analogique', 'To turn the PWM signal into an analog signal')
      ],
      answer: 0,
      explain: T('HIGH يعني «5V بالنسبة إلى GND». إذا لم تشترك الأطراف في GND واحد، لا يستطيع L298N قراءة أوامر الأردوينو بشكل موثوق.', 'HIGH signifie « 5 V par rapport à GND ». Si les masses ne sont pas communes, le L298N ne peut pas lire les ordres de l’Arduino de façon fiable.', 'HIGH means “5 V relative to GND”. If the grounds are not shared, the L298N cannot reliably read the Arduino’s commands.')
    },
    {
      question: T('المحرّك الأيسر A يدور للخلف، والأيمن B يدور للأمام بنفس السرعة. ماذا يفعل الروبوت؟', 'Le moteur gauche A tourne en arrière et le droit B en avant, à la même vitesse. Que fait le robot ?', 'Left motor A spins backward and right motor B spins forward at the same speed. What does the robot do?'),
      options: [
        T('يستدير حول نفسه نحو اليسار', 'Il pivote sur place vers la gauche', 'It pivots in place to the left'),
        T('يستدير حول نفسه نحو اليمين', 'Il pivote sur place vers la droite', 'It pivots in place to the right'),
        T('يتقدّم في خط مستقيم', 'Il avance tout droit', 'It drives straight forward'),
        T('يبقى ثابتًا دون حركة', 'Il reste immobile', 'It stays still')
      ],
      answer: 0,
      explain: T('العجلة اليسرى تتراجع واليمنى تتقدّم، فيدور الهيكل حول مركزه نحو اليسار. للاستدارة يمينًا نعكس الحالتين.', 'La roue gauche recule et la droite avance : le châssis pivote vers la gauche. Pour tourner à droite, on inverse les deux.', 'The left wheel goes back while the right moves forward, so the chassis pivots left. To turn right, reverse both.')
    },
    {
      question: T('عند ENA = HIGH و IN1 = HIGH و IN2 = HIGH، ما حالة المحرّك A؟', 'Avec ENA = HIGH, IN1 = HIGH et IN2 = HIGH, dans quel état est le moteur A ?', 'With ENA = HIGH, IN1 = HIGH and IN2 = HIGH, what is motor A doing?'),
      options: [
        T('متوقّف بالفرملة (Brake)', 'Arrêté en freinage (brake)', 'Braking to a stop'),
        T('يدور أمامًا بأقصى سرعة', 'Il tourne en avant à pleine vitesse', 'Spinning forward at full speed'),
        T('يدور خلفيًا بأقصى سرعة', 'Il tourne en arrière à pleine vitesse', 'Spinning backward at full speed'),
        T('يتوقّف حرًا دون فرملة (Coast)', 'En roue libre, sans frein (coast)', 'Coasting freely (no brake)')
      ],
      answer: 0,
      explain: T('عندما يكون المدخلان معًا HIGH، يُغلق جسر H طرفَي المحرّك من نفس الجهة فيتوقّف بالفرملة. أمّا (LOW, LOW) فيعني توقّفًا حرًا.', 'Quand les deux entrées sont à HIGH, le pont H relie les deux bornes du moteur du même côté : c’est un arrêt freiné. (LOW, LOW) donne un arrêt libre.', 'When both inputs are HIGH, the H-bridge ties both motor terminals to the same side: that is a brake stop. (LOW, LOW) gives a coast stop.')
    }
  ]
};
