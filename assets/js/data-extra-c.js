/* =========================================================
   Miftah — simplification layer (3/4): Servo SG90 — going further (FAQ)
   ========================================================= */
SERVO.faq = [
  {
    q: T(
      'لماذا نغذّي السيرفو بمصدر 5V خارجي بدل منفذ 5V في الأردوينو؟',
      'Pourquoi alimenter le servo avec une source 5 V externe plutôt qu’avec le 5 V de l’Arduino ?',
      'Why power the servo from an external 5 V source instead of the Arduino’s 5 V pin?'
    ),
    a: T(
      'لأنّ السيرفو عند بدء حركته يسحب دفعة تيار كبيرة (قد تقارب 500 ميلي أمبير أو أكثر) لمدّة قصيرة. منفذ 5V في الأردوينو يأتي من منفذ USB في الحاسوب وهو محدود، فقد يهبط الجهد ويتوقّف الأردوينو عن العمل ويعيد التشغيل من جديد. المصدر الخارجي يعطي السيرفو طاقته الخاصة، ويبقى الأردوينو مطمئنًا. المهمّ دائمًا: الأردوينو والمصدر يتشاركان نفس GND.',
      'Parce que le servo, au démarrage de sa course, appelle brusquement un courant important (souvent près de 500 mA ou plus) pendant un cours instant. Le 5 V de l’Arduino vient du port USB de l’ordinateur, qui est limité : la tension peut chuter, l’Arduino redémarre et tout se bloque. La source externe donne au servo sa propre énergie, et l’Arduino reste serein. Règle vitale : l’Arduino et la source partagent toujours le même GND.',
      'Because a servo, as it starts moving, suddenly pulls a big burst of current (often close to 500 mA or more) for a moment. The Arduino’s 5 V pin comes from the computer’s USB port, which is limited: voltage can sag, the board resets and everything freezes. An external source gives the servo its own energy and keeps the Arduino safe. Vital rule: the Arduino and the source always share the same GND.'
    )
  },
  {
    q: T(
      'لماذا نقول 50 هرتز و 20 ملي ثانية؟ وماذا يحدث لو غيّرنا هذا التكرار؟',
      'Pourquoi parle-t-on de 50 Hz et de 20 ms ? Et que se passe-t-il si on change cette fréquence ?',
      'Why do we say 50 Hz and 20 ms? And what happens if we change that frequency?'
    ),
    a: T(
      '20ms = 0.020 ثانية، وفي الثانية الواحدة 50 فترة من هذا الطول: 50 × 0.020 = 1 ثانية، ولهذا نقول 50 هرتز. السيرفو التقليدي مصمّم لهذه الإيقاع: يقرأ عرض النبضة التي تصل خلال كل 20ms ليعرف الزاوية المطلوبة. لو أرسلنا النبضات بسرعة أكبر أو أقل بكثير، تختلط على السيرفو المعلومة فيرجّف أو يهتزّ أو يتوقّف عن الاستجابة. في الأردوينو، مكتبة Servo تحترم 50Hz تلقائيًا فلا نحتاج لحسابها يدويًا.',
      '20 ms = 0,020 seconde, et dans une seconde il y a 50 périodes de cette durée : 50 × 0,020 = 1 s, d’où « 50 Hz ». Le servo classique est conçu pour ce rythme : il lit la largeur de l’impulsion reçue toutes les 20 ms pour connaître l’angle demandé. Si l’on envoie les impulsions beaucoup plus vite ou beaucoup plus lentement, le servo perd l’information : il tremble, vibre ou ne répond plus. Avec l’Arduino, la bibliothèque Servo respecte automatiquement les 50 Hz, inutile de les calculer à la main.',
      '20 ms = 0.020 second, and one second holds 50 periods of that length: 50 × 0.020 = 1 s, hence “50 Hz”. A classic servo is built for that rhythm: it reads the width of the pulse arriving every 20 ms to know the requested angle. If pulses arrive much faster or much slower, the servo misreads the message: it twitches, buzzes or stops responding. On the Arduino, the Servo library automatically keeps 50 Hz, so there is no need to calculate it by hand.'
    )
  },
  {
    q: T(
      'ما الفرق بين PWM العادي وواش يعطيه أمر Servo؟ وهل نحتاج analogWrite؟',
      'Quelle différence entre le PWM ordinaire et l’ordre donné par la bibliothèque Servo ? Faut-il analogWrite ?',
      'What is the difference between ordinary PWM and the command the Servo library sends? Do we need analogWrite?'
    ),
    a: T(
      'في LED نستعمل PWM عاديًا (analogWrite) نسبته تتراوح من 0% إلى 100% فنحصل على سطوع متغيّر. أمّا السيرفو فلا يهمّه هذا كلّه: يريد فقط نبضة تتراوح بين 1ms و 2ms داخل نافذة مدّتها 20ms، أي نسبة صغيرة جدًا (5% إلى 10%). لذلك نكتب رقم الزاوية (0–180) وتتكفّل مكتبة Servo بحساب عرض النبضة وتوليدها على المنفذ المطلوب (D9 عندنا). إن استعملت analogWrite بنفسك، لن تتحكّم بسهولة في هذه النافذة الزمنية الدقيقة.',
      'Pour une LED on utilise un PWM ordinaire (analogWrite) de 0 % à 100 %, ce qui règle la luminosité. Le servo, lui, n’en a rien à faire : il veut seulement une impulsion entre 1 ms et 2 ms dans une fenêtre de 20 ms, soit un très petit rapport (5 % à 10 %). C’est pourquoi on écrit directement l’angle (0–180) et la bibliothèque Servo s’occupe de calculer la largeur et de la générer sur la broche choisie (D9 chez nous). Avec analogWrite seul, il est difficile de régler cette fenêtre temporelle précise.',
      'For an LED we use ordinary PWM (analogWrite) from 0 % to 100 %, which changes brightness. A servo doesn’t care about that: it only wants a 1 ms to 2 ms pulse inside a 20 ms window, i.e. a tiny duty cycle (5 % to 10 %). That is why we simply write the angle (0–180) and the Servo library works out the pulse width and generates it on the chosen pin (D9 here). Using analogWrite by hand makes it hard to keep that precise timing window.'
    )
  },
  {
    q: T(
      'هل يمكنني تدوير السيرفو SG90 دورة كاملة 360 درجة متواصلة مثل محرّك عادي؟',
      'Peut-on faire tourner le servo SG90 en continu sur 360°, comme un moteur ordinaire ?',
      'Can I spin the SG90 continuously through 360°, like an ordinary motor?'
    ),
    a: T(
      'لا، نسخة SG90 العادية محدودة بزاوية تقارب 180 درجة: لها بداية ونهاية، وتُطلب منها زاوية فتبقى فيها. توجد نسخ تُسمّى «سيرفو دوران مستمر» وتُباع عادة بلون أو كتابة مختلفة، هي التي تدور بلا توقّف وتتحكّم في سرعتها وجهتها بنفس النبضات. إن كان مشروعك يحتاج عجلة تدور دائمًا، فذلك عمل محرّك DC مع سائق L298N (الدرس التالي).',
      'Non, le SG90 classique est limité à environ 180° : il a un début et une fin, on lui demande un angle et il y reste. Il existe des modèles dits « à rotation continue », souvent reconnaissables à leur couleur ou leur étiquette : eux tournent sans s’arrêter et règlent vitesse et sens avec les mêmes impulsions. Si ton projet a besoin d’une roue qui tourne sans fin, c’est le travail d’un moteur DC avec le pilote L298N (la leçon suivante).',
      'No — the classic SG90 is limited to about 180°: it has a start and an end, you ask for an angle and it stays there. There are “continuous rotation” versions, usually sold in another colour or with a different label: those spin endlessly and use the same pulses to set speed and direction. If your project needs a wheel that never stops, that is the job of a DC motor with the L298N driver (next lesson).'
    )
  },
  {
    q: T(
      'الذراع يرتجف أو يطنّ أو يسخن دون أن يتحرّك. من أين يأتي العطل؟',
      'Le bras tremble, bourdonne ou chauffe sans bouger. D’où vient le problème ?',
      'The arm twitches, buzzes or heats up without moving. Where is the fault?'
    ),
    a: T(
      'أكثر ثلاثة أسباب: (1) الأرضي غير مشترك بين الأردوينو والمصدر الخارجي، فلا يفهم السيرفو الإشارة جيدًا. (2) المصدر ضعيف أو البطارية فارغة، فيهبط الجهد عند أول حركة. (3) الذراع مصطدمة بشيء أو تطلب زاوية خارج مداها، فيحاول السيرفو بلا جدوى ويستهلك تيارًا كبيرًا. الحلّ: تحقّق من GND أولًا، ثم قِس جهد المصدر تحت الحمل، ثم حرّر الذراع واختبر زوايا 0° و 90° فقط.',
      'Trois causes fréquentes : (1) la masse n’est pas commune entre l’Arduino et la source externe, le servo ne comprend donc pas bien le signal. (2) La source est faible ou la batterie vide : la tension s’écroule au premier mouvement. (3) Le bras bute contre quelque chose ou on demande un angle hors de sa plage : le servo force inutilement et consomme gros. Remède : vérifie d’abord le GND, mesure la tension de la source en charge, puis libère le bras et teste seulement 0° et 90°.',
      'Three usual suspects: (1) ground is not shared between the Arduino and the external source, so the servo misreads the signal. (2) The supply is weak or the battery is flat, so voltage collapses on the first move. (3) The arm hits something or you ask for an angle outside its range: the servo pushes for nothing and draws heavy current. Fix: check GND first, measure supply voltage under load, then free the arm and test only 0° and 90°.'
    )
  },
  {
    q: T(
      'كيف أجعل الذراع يتحرّك ببطء وبسلاسة بدل القفز المباشر من 0° إلى 90°؟',
      'Comment faire bouger le bras lentement et en douceur au lieu de sauter de 0° à 90° ?',
      'How can I make the arm move slowly and smoothly instead of jumping straight from 0° to 90°?'
    ),
    a: T(
      'السيرفو يذهب دائمًا إلى الزاوية التي تطلبها في أقصى سرعته، فلا يوجد في write(90) خيار «على مهل». الحلّ أن نطلب الزاوية على دفعات صغيرة: نبدأ من 0 ثم نزيد درجة كل بضعة ملي ثوانٍ حتى نصل إلى 90. بدل التعليمات اليدوية الكثيرة، يكفي حلقة صغيرة: for (int a = 0; a <= 90; a++) { servo.write(a); delay(15); }. جرّب تغيير 15: رقم أصغر يعني حركة أسرع. هذا هو نفس المبدأ الذي يجعل باب الحاجز ينفتح بهدوء في المشاريع.',
      'Le servo va toujours vers l’angle demandé à sa vitesse maximale : write(90) n’a pas d’option « doucement ». La solution est de demander l’angle par petits pas : partir de 0 et ajouter un degré toutes les quelques millisecondes jusqu’à 90. Au lieu d’écrire des dizaines d’instructions, une petite boucle suffit : for (int a = 0; a <= 90; a++) { servo.write(a); delay(15); }. Essaie de changer 15 : plus petit = plus rapide. C’est le même principe qui fait s’ouvrir doucement la barrière des projets.',
      'A servo always heads to the requested angle at full speed: write(90) has no “slowly” option. The trick is to ask for the angle in tiny steps: start at 0 and add one degree every few milliseconds until 90. Instead of dozens of lines, a small loop does it: for (int a = 0; a <= 90; a++) { servo.write(a); delay(15); }. Try changing 15: smaller means faster. The same idea makes the barrier gate open gently in the projects.'
    )
  }
];
