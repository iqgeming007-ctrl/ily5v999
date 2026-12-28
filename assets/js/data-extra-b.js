/* =========================================================
   Miftah — simplification layer (2/4): Motors & L298N “in plain words” + build checklist
   ========================================================= */
Object.assign(MOTORS, {
  simple: {
    problem: T(
      'المشكلة هنا: عجلة واحدة لا تكفي لقيادة روبوت، ومحرّك DC بسيط لا يعرف سوى «دوّر» أو «توقّف». السائق L298N هو المدير: يُشغّل كل محرّك في الاتجاه الذي نطلبه، ويفصله بتيار خاص به كي لا يتعب الأردوينو. تخيّل L298N كعاملَي تحويل: الأردوينو يقول «يمين/يسار»، والعاملان يحوّلان التيار فعليًا.',
      'Le problème ici : une seule roue ne suffit pas à conduire un robot, et un simple moteur à courant continu ne sait que « tourner » ou « s’arrêter ». Le pont L298N est le chef d’orchestre : il fait tourner chaque moteur dans le sens demandé et leur fournit leur propre courant pour ne pas fatiguer l’Arduino. Vois le L298N comme deux aiguilleurs : l’Arduino dit « droite/gauche », eux font passer le courant.',
      'The problem here: one wheel can’t steer a robot, and a plain DC motor only knows “spin” or “stop”. The L298N is the manager: it turns each motor in the direction we ask and supplies their own current so the Arduino doesn’t get tired. Think of the L298N as two railway switchmen: the Arduino says “right/left”, they route the current.'
    ),
    concepts: T(
      'المحرّك لا يفهم «للأمام» ولا «للخلف»، بل يفهم من أين يدخل التيار ومن أين يخرج. إذا دخل من طرف وخرج من الآخر دار في جهة، وإذا عكسنا الطرفين دار في الجهة المعاكسة. لذلك كل محرّك يحتاج سلكين (لذلك نسمّيه ثنائي القطب DC). أمّا تغيير السرعة فيتم بنفس فكرة السيرفو: نبضة PWM (ENB وENA).',
      'Un moteur ne comprend ni « avant » ni « arrière » : il comprend par où entre le courant et par où il sort. S’il entre par un côté et sort de l’autre, il tourne dans un sens ; s’il entre par l’autre côté, il tourne à l’envers. C’est pour cela que chaque moteur a deux fils (d’où « continu à deux bornes »). Pour la vitesse, même idée que le servo : un signal PWM (ENA et ENB).',
      'A motor understands neither “forward” nor “backward” — it understands where current enters and where it leaves. Enter on one side, leave on the other: it spins one way; swap them: it spins the other way. That is why each motor has two wires. For speed, same idea as the servo: a PWM signal (ENA and ENB).'
    ),
    wiring: T(
      'خمس عائلات من الأسلاك: أسلاك التحكّم من الأردوينو (ENA، IN1، IN2، IN3، IN4، ENB)، أسلاك المحرّكين على OUT1/OUT2 و OUT3/OUT4، بطارية 6–9V على 12V و GND، الأرضي المشترك، ثم إعداد اللوحة (نُبقي الجسر على 5V وننزع جسور ENA/ENB).',
      'Cinq familles de fils : les commandes depuis l’Arduino (ENA, IN1, IN2, IN3, IN4, ENB), les fils des deux moteurs sur OUT1/OUT2 et OUT3/OUT4, la batterie 6–9 V sur 12V et GND, la masse commune, puis le réglage de la carte (on garde le cavalier 5 V et on retire ceux d’ENA/ENB).',
      'Five wire families: control wires from the Arduino (ENA, IN1, IN2, IN3, IN4, ENB), the two motors on OUT1/OUT2 and OUT3/OUT4, the 6–9 V battery on 12V and GND, the common ground, then the board setup (keep the 5 V jumper, remove the ENA/ENB jumpers).'
    ),
    code: T(
      'الكود يترجم الحركات إلى أرقام: analogWrite على ENA و ENB يضبط السرعة (من 0 إلى 255)، و digitalWrite على IN1 و IN2 يختار الاتجاه. للقيادة الأمامية نضع IN1 مرتفعًا و IN2 منخفضًا في المحرّكين معًا، وللخلف نعكس، وللدوران نجعل محرّكًا للأمام والآخر للخلف. هذه كلها دوال صغيرة نتعلّمها في مثالين ثم نجمعها في روبوت كامل.',
      'Le code traduit les mouvements en nombres : analogWrite sur ENA et ENB règle la vitesse (de 0 à 255), et digitalWrite sur IN1 et IN2 choisit le sens. Pour avancer on met IN1 au niveau haut et IN2 bas sur les deux moteurs, pour reculer on inverse, et pour tourner on fait tourner un moteur en avant et l’autre en arrière. Ce sont de petites fonctions que l’on apprend en deux exemples avant de les assembler en un vrai robot.',
      'The code translates moves into numbers: analogWrite on ENA and ENB sets the speed (0 to 255), and digitalWrite on IN1 and IN2 chooses the direction. To go forward set IN1 high and IN2 low on both motors; to reverse, swap them; to turn, spin one motor forward and the other backward. These are small functions we learn in two examples, then combine into a full robot.'
    ),
    sim: T(
      'في المحاكي اختر «نمط البرامج» (أزرار: أمام، خلف، يمين، يسار، توقّف) أو «نمط يدوي» لكل محرّك على حدة. راقب جدول الحقيقة في الأسفل: IN1 و IN2 متعاكسان = يدور، متساويان = توقّف حر، مرتفعان معًا = فرملة.',
      'Dans le simulateur, choisis « mode programme » (boutons : avant, arrière, droite, gauche, stop) ou « mode manuel » moteur par moteur. Observe la table de vérité en dessous : IN1 et IN2 différents = ça tourne, égaux = roue libre, tous deux hauts = frein.',
      'In the simulator pick “program mode” (Forward, Back, Left, Right, Stop buttons) or “manual mode” for each motor separately. Watch the truth table below: IN1 and IN2 different = spinning, equal = coasting, both high = braking.'
    ),
    examples: T(
      'كل المشاريع الأربعة هنا تستعمل نفس الوصفة: L298N + محرّكان + بطارية + منطق أوامر مختلف. الفرق بين روبوت يمشي في مربّع وروبوت يتلقّى الأوامر من الهاتف هو بضع أسطر في الدالة التي تقرأ الأوامر.',
      'Les quatre projets ici utilisent la même recette : L298N + deux moteurs + batterie + une logique d’ordres différente. Ce qui sépare un robot qui fait un carré d’un robot piloté au téléphone tient en quelques lignes dans la fonction qui lit les ordres.',
      'All four projects here use the same recipe: L298N + two motors + battery + a different command logic. What separates a robot drawing a square from a phone-controlled robot is a few lines in the function that reads the commands.'
    ),
    summary: T(
      'الخلاصة في ثلاثة أسطر: (1) الأردوينو يفكّر و L298N يغذّي المحرّكات من البطارية. (2) IN1/IN2 يحدّدان الاتجاه، ENA/ENB يحدّد السرعة، و GND مشترك دائمًا. (3) افصل البطارية وأنت تركّب الأسلاك، وضع جسر 5V قبل التشغيل.',
      'Résumé en trois lignes : (1) l’Arduino réfléchit et le L298N alimente les moteurs depuis la batterie. (2) IN1/IN2 fixent le sens, ENA/ENB la vitesse, et le GND reste toujours commun. (3) Débranche la batterie pendant le câblage, et garde le cavalier 5 V avant d’allumer.',
      'Summary in three lines: (1) the Arduino thinks and the L298N feeds the motors from the battery. (2) IN1/IN2 set direction, ENA/ENB set speed, and GND is always shared. (3) Disconnect the battery while wiring, and keep the 5 V jumper before powering up.'
    )
  }
});

MOTORS.wiring.checklist = [
  T(
    'أطفئ كل شيء: افصل البطارية والأردوينو عن الحاسوب قبل تركيب أي سلك.',
    'Tout éteint : débranche la batterie et l’Arduino de l’ordinateur avant de câbler.',
    'Everything off: unplug the battery and the Arduino from the computer before wiring.'
  ),
  T(
    'اربط أسلاك التحكّم الستة: ENA→D9، IN1→D8، IN2→D7، IN3→D4، IN4→D2، ENB→D3.',
    'Branche les six commandes : ENA→D9, IN1→D8, IN2→D7, IN3→D4, IN4→D2, ENB→D3.',
    'Wire the six control lines: ENA→D9, IN1→D8, IN2→D7, IN3→D4, IN4→D2, ENB→D3.'
  ),
  T(
    'صِل المحرّك الأيسر على OUT1 و OUT2، والمحرّك الأيمن على OUT3 و OUT4 (لا يهمّ الترتيب: يمكن عكسه في الكود).',
    'Relie le moteur gauche sur OUT1 et OUT2, le moteur droit sur OUT3 et OUT4 (l’ordre n’a pas d’importance : on peut l’inverser dans le code).',
    'Connect the left motor to OUT1 and OUT2, the right motor to OUT3 and OUT4 (order doesn’t matter: you can swap it in code).'
  ),
  T(
    'أدخل البطارية (6–9V) على طرفَي 12V و GND، واربط GND اللوحة مع GND الأردوينو (أرضي مشترك).',
    'Branche la batterie (6–9 V) sur 12V et GND, et relie le GND de la carte à celui de l’Arduino (masse commune).',
    'Connect the battery (6–9 V) to 12V and GND, and join the board GND to the Arduino GND (common ground).'
  ),
  T(
    'أبقِ الجسر على 5V، وانزع جسرَي ENA و ENB لتصلهما بالمنفذين D9 و D3، ثم ارفع المحرّكين عن الطاولة قبل أول اختبار.',
    'Garde le cavalier 5 V, retire ceux d’ENA et d’ENB pour les relier à D9 et D3, puis surélève les moteurs de la table avant le premier essai.',
    'Keep the 5 V jumper, pull the ENA and ENB jumpers so they can go to D9 and D3, then lift the motors off the table before the first test.'
  )
];
