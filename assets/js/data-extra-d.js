/* =========================================================
   Miftah — simplification layer (4/4): Motors & L298N — going further (FAQ)
   ========================================================= */
MOTORS.faq = [
  {
    q: T(
      'لماذا لا نصل المحرّكات مباشرة بمنافذ الأردوينو بدل استعمال L298N؟',
      'Pourquoi ne pas brancher les moteurs directement sur les broches de l’Arduino au lieu d’utiliser le L298N ?',
      'Why not connect motors straight to the Arduino pins instead of using the L298N?'
    ),
    a: T(
      'لأنّ منفذ الأردوينو الواحد مصمّم لتيار صغير جدًا (في حدود 20 إلى 40 ميلي أمبير)، بينما محرّك DC صغير يسحب مئات الميلي أمبير عند الدوران وأكثر من أمبير عند الانطلاق أو عند إيقافه بالقوة. لو وصلناه مباشرة فكأنّنا نطلب من طفل أن يدفع سيارة. L298N هو الوسيط: يستقبل أمرًا ضعيفًا من الأردوينو، ثم يفتح له طريقًا قويًا من البطارية نحو المحرّك. زيادة على ذلك، المحرّك يرجع نبضات كهربائية عند إطفائه قد تتلف المنافذ.',
      'Parce qu’une broche de l’Arduino est prévue pour un tout petit courant (de l’ordre de 20 à 40 mA), alors qu’un petit moteur DC appelle des centaines de milliampères en rotation et plus d’un ampère au démarrage ou s’il est bloqué. Le brancher en direct, c’est demander à un enfant de pousser une voiture. Le L298N est l’intermédiaire : il reçoit un ordre faible de l’Arduino, puis ouvre un chemin puissant depuis la batterie vers le moteur. En plus, le moteur renvoie des impulsions électriques quand on le coupe, ce qui peut abîmer les broches.',
      'Because a single Arduino pin is designed for a tiny current (around 20 to 40 mA), while a small DC motor pulls hundreds of milliamps when spinning and over an amp when starting or stalled. Connecting it directly is like asking a child to push a car. The L298N is the middleman: it takes a weak order from the Arduino, then opens a powerful path from the battery to the motor. On top of that, a motor sends back electrical spikes when switched off, which can damage the pins.'
    )
  },
  {
    q: T(
      'ماذا يعني طرف 12V في اللوحة؟ ولماذا نضع بطارية 6–9V عليه وجسر 5V موجود؟',
      'Que signifie la borne 12V de la carte ? Pourquoi mettre une batterie 6–9 V dessus avec le cavalier 5 V en place ?',
      'What does the 12V terminal on the board mean? Why use a 6–9 V battery there with the 5 V jumper on?'
    ),
    a: T(
      'طرف 12V هو مدخل تغذية المحرّكات في L298N (يسمّى VMS في الوثائق): يستقبل عادة من 5 إلى 35 فولت، ولذلك نستعمل بطارية 6–9V مناسبة لمحرّكات SG90 الصغيرة. أمّا الجسر الصغير المكتوب عليه 5V فهو يشغّل منظّم جهد داخلي يأخذ من هذه التغذية ويعطي 5 فولت للجزء المنطقي من اللوحة وللأردوينو. نُبقيه عندما تكون البطارية في هذا المجال. أمّا إذا استعملت بطارية 12V أو أكثر، فالأفضل نزع الجسر وتغذية الطرف 5V بخمسة فولت منفصلة.',
      'La borne 12V est l’entrée d’alimentation des moteurs du L298N (appelée VMS dans la documentation) : elle accepte en général de 5 à 35 V, d’où une batterie 6–9 V adaptée aux petits moteurs. Le petit cavalier marqué 5V active un régulateur interne qui tire de cette alimentation du 5 V pour la partie logique de la carte. On le garde tant que la batterie reste dans cette plage. Avec une batterie de 12 V ou plus, mieux vaut retirer le cavalier et alimenter la borne 5V séparément en 5 V.',
      'The 12V terminal is the motor power input of the L298N (called VMS in the datasheet): it usually accepts 5 to 35 V, which is why a 6–9 V battery suits small motors. The little jumper marked 5V enables an onboard regulator that draws from this supply and provides 5 V for the board’s logic side. Keep it while the battery stays in that range. With a 12 V battery or more, it is better to remove the jumper and feed the 5V terminal from a separate 5 V source.'
    )
  },
  {
    q: T(
      'لماذا ننزع جسرَي ENA و ENB ونوصلهما بالمنفذين D9 و D3؟',
      'Pourquoi retirer les cavaliers ENA et ENB pour les relier à D9 et D3 ?',
      'Why pull the ENA and ENB jumpers and wire them to D9 and D3?'
    ),
    a: T(
      'مع وجود الجسر، يكون طرف ENA (أو ENB) موصولًا دائمًا بالمستوى المرتفع، أي أنّ المحرّك يعمل بأقصى سرعة دائمًا، ولا يمكننا التحكّم في سرعته. عندما ننزع الجسر، يصبح الطرف حرًّا نستطيع أن نغذّيه بإشارة PWM من الأردوينو: كلّما ارتفعت نسبة النبضة زادت السرعة. اخترنا D9 و D3 لأنّهما من المنافذ التي تدعم PWM على الأردوينو UNO (المعلّمة بالرمز ~). إذا نزعت الجسر ونسيت توصيله، لن يدور المحرّك أبدًا مهما كتبت في الكود، فهذه أشهر غلطة في التركيب.',
      'Avec le cavalier en place, la borne ENA (ou ENB) est reliée en permanence au niveau haut : le moteur tourne donc toujours à fond et la vitesse n’est pas réglable. En retirant le cavalier, la borne devient libre et reçoit un signal PWM de l’Arduino : plus le rapport est élevé, plus ça tourne vite. On a choisi D9 et D3 car ce sont des broches PWM de l’Arduino UNO (marquées ~). Si on retire le cavalier sans rien rebrancher, le moteur ne tournera jamais, quoi qu’on écrive dans le code : c’est l’erreur de montage la plus fréquente.',
      'With the jumper in place, ENA (or ENB) is permanently tied high: the motor always runs flat out and speed cannot be adjusted. Remove the jumper and the pin is free to receive a PWM signal from the Arduino: the higher the duty cycle, the faster it spins. We chose D9 and D3 because they support PWM on the Arduino UNO (marked ~). If you remove the jumper and forget to wire it, the motor will never turn, whatever the code says — the most common assembly mistake.'
    )
  },
  {
    q: T(
      'ما الفرق بين إيقاف المحرّك الحرام (coast) والفرملة (brake)؟ ومتى نستعمل كلًّا منهما؟',
      'Quelle différence entre arrêt libre (coast) et freinage (brake) ? Quand utiliser chacun ?',
      'What is the difference between coasting and braking? When do we use each?'
    ),
    a: T(
      'عندما يكون IN1 و IN2 منخفضين معًا، يتوقّف تدفّق التيار في المحرّك، لكن العجلة تبقى تدور بقصورها الذاتي ثم تتوقّف تدريجيًا: هذا هو التوقّف الحر (coast). أمّا عندما يكونان مرتفعين معًا، فالفريقان متساويان والتوازن يمنع الدوران فيُكبح المحرّك بقوة أكبر: هذا هو الفرملة (brake). التوقّف الحر مناسب للاقتصاد في الطاقة ولترك العجلة تهدأ بهدوء، والفرملة مفيدة عندما نريد إيقافًا سريعًا وحاسمًا مثل توقّف الروبوت أمام حاجز. كلاهما يُستعملان في المحاكي ويمكنك تجربتهما.',
      'Quand IN1 et IN2 sont tous deux bas, le courant ne circule plus dans le moteur, mais la roue continue sur son élan puis s’arrête peu à peu : c’est l’arrêt libre (coast). Quand les deux sont hauts, les deux côtés sont au même potentiel et le moteur se retient davantage : c’est le freinage (brake). L’arrêt libre convient pour économiser l’énergie et laisser la roue s’apaiser, le freinage est utile pour un arrêt net et rapide, comme devant un obstacle. Les deux existent dans le simulateur et tu peux les essayer.',
      'When IN1 and IN2 are both low, no current flows and the wheel keeps spinning on its own momentum, then slows to a stop: that is coasting. When both are high, both sides sit at the same potential and the motor holds back harder: that is braking. Coasting saves energy and lets the wheel settle gently; braking gives a sharp, decisive stop, handy in front of an obstacle. Both are available in the simulator so you can try them.'
    )
  },
  {
    q: T(
      'الروبوت يدور حول نفسه بدل أن يمشي مستقيمًا، أو أحد المحرّكين يدور في الاتجاه المعاكس. ماذا أفعل؟',
      'Le robot tourne sur lui-même au lieu d’avancer droit, ou un moteur tourne à l’envers. Que faire ?',
      'The robot spins instead of going straight, or one motor runs backwards. What should I do?'
    ),
    a: T(
      'هذا ليس عطلًا في البرنامج بالضرورة: محرّكان متماثلان تقريبًا لكن اتجاه دورانهما يعتمد على ترتيب السلكين. الحلّ الأول والأسهل: افصل البطارية ثم بدّل مكان السلكين للمحرّك المعاكس على طرفَي OUT1/OUT2 (أو OUT3/OUT4) — هكذا يعكس اتجاهه دون تغيير الكود. الحلّ الثاني: بدّل أرقام IN1 مع IN2 في الكود. أمّا إذا كان الروبوت يميل قليلًا بدل أن يستقيم، فالسبب فرق بسيط في سرعة المحرّكين؛ يمكن تعديل السرعة يدويًا مثلًا analogWrite(ENA, 170) و analogWrite(ENB, 155) حتى يسير مستقيمًا.',
      'Ce n’est pas forcément un bug : deux moteurs presque identiques voient leur sens de rotation dépendre de l’ordre des fils. Solution la plus simple : coupe la batterie puis croise les deux fils du moteur fautif sur OUT1/OUT2 (ou OUT3/OUT4) : il tourne dans l’autre sens sans toucher au code. Autre solution : échanger IN1 et IN2 dans le code. Si le robot tire légèrement d’un côté au lieu de suivre une ligne droite, c’est une petite différence de vitesse : on ajuste à la main, par exemple analogWrite(ENA, 170) et analogWrite(ENB, 155), jusqu’à ce qu’il roule droit.',
      'It is not necessarily a code bug: two nearly identical motors take their spin direction from the order of their wires. Easiest fix: switch the battery off, then swap the two wires of the offending motor on OUT1/OUT2 (or OUT3/OUT4) — it reverses without touching the code. Alternative: swap IN1 and IN2 in the code. If the robot drifts slightly instead of going straight, that is a small speed mismatch: trim it by hand, e.g. analogWrite(ENA, 170) and analogWrite(ENB, 155), until it tracks straight.'
    )
  },
  {
    q: T(
      'الأردوينو يعيد التشغيل كلّما اشتغل المحرّكان، أو يعمل المحرّك باهتًا. ما السبب؟',
      'L’Arduino redémarre dès que les moteurs tournent, ou les moteurs tournent faiblement. Pourquoi ?',
      'The Arduino keeps restarting as soon as the motors run, or the motors feel weak. Why?'
    ),
    a: T(
      'احتمالان كبيران ومتشابهان في السبب: التغذية والأرضي. إذا كنت تغذّي المحرّكات من منفذ 5V للأردوينو أو من نفس منفذ USB، فسحب المحرّكات يخفض الجهد فيهبط الأردوينو ويعيد التشغيل. الحلّ: بطارية 6–9V مستقلة على طرفَي 12V و GND في L298N، والأردوينو يبقى مغذّى من USB أو مصدره الخاص. الاحتمال الثاني: نسيت ربط GND اللوحة مع GND الأردوينو، فلا يفهم L298N ما تعنيه الأوامر. وأخيرًا، الأسلاك الرقيقة جدًا أو المهتزّة أو البطارية المنهكة تجعل المحرّك باهتًا: استعمل أسلاكًا قصيرة ومتينة وتحقّق من جهد البطارية تحت الحمل.',
      'Deux pistes très proches : l’alimentation et la masse. Si tu alimentes les moteurs depuis le 5 V de l’Arduino ou depuis le même port USB, leur appel de courant fait chuter la tension, l’Arduino redémarre. Remède : une batterie 6–9 V indépendante sur 12V et GND du L298N, l’Arduino restant alimenté par l’USB ou sa propre source. Deuxième piste : le GND de la carte n’est pas relié à celui de l’Arduino, le L298N ne comprend donc pas les ordres. Enfin, des fils trop fins, mal tenus ou une batterie fatiguée affaiblissent les moteurs : utilise des fils courts et solides et mesure la tension batterie en charge.',
      'Two closely related suspects: power and ground. If you feed the motors from the Arduino’s 5 V pin or the same USB port, their current draw drags the voltage down and the Arduino resets. Fix: an independent 6–9 V battery on the L298N’s 12V and GND, while the Arduino keeps its own USB or supply. Second suspect: the board’s GND is not joined to the Arduino’s GND, so the L298N cannot read the orders. Finally, very thin or loose wires, or a tired battery, make motors feel weak: use short, solid wires and measure battery voltage under load.'
    )
  }
];
