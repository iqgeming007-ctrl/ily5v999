/* =========================================================
   Miftah — simplification layer (1/4): UI strings, Servo “in plain words” + build checklist
   ========================================================= */
Object.assign(UI, {
  'simple.tag': T('ببساطة', 'En clair', 'In plain words'),
  'wiring.checklistTitle': T('خطوات التركيب على أرض الواقع', 'Montage pas à pas', 'Build it step by step'),
  'faq.kicker': T('تفاصيل أكثر', 'Pour aller plus loin', 'Going further'),
  'faq.title': T('أسئلة شائعة تشرح الفكرة أكثر', 'Questions fréquentes pour comprendre encore mieux', 'FAQ: the questions everyone asks'),
  'faq.lead': T(
    'أجوبة مبسّطة عن الأسئلة التي تظهر عادة بعد الدرس: «لماذا؟» و«ماذا يحدث لو…؟».',
    'Des réponses simples aux questions qui viennent après la leçon : « pourquoi ? » et « que se passe-t-il si… ? ».',
    'Simple answers to the questions that usually come up after the lesson: “why?” and “what happens if…?”.'
  )
});

/* ---------- Servo: one plain-language callout per section ---------- */
Object.assign(SERVO, {
  simple: {
    problem: T(
      'المشكلة بسيطة: محرّك عادي يدور بلا توقّف، أمّا نحن فنريد ذراعًا يتوقّف بالضبط عند 90°. السيرفو يفعل ذلك: يكفي أن نطلب منه الزاوية، فيتحرّك إليها ويبقى واقفًا فيها.',
      'Le problème est simple : un moteur ordinaire tourne sans s’arrêter, alors qu’on veut un bras qui s’arrête pile à 90°. Le servo sait le faire : il suffit de lui demander l’angle, il s’y place et il y reste.',
      'The problem is simple: an ordinary motor spins endlessly, but we need an arm that stops at exactly 90°. A servo does that: you just ask it for the angle, it moves there and stays put.'
    ),
    concepts: T(
      'تخيّل السيرفو كذراع يقلب الصفحات: لكل زاوية نبضة بطول مختلف. 0° نبضة قصيرة (1ms)، 90° في الوسط (1.5ms)، و180° نبضة طويلة (2ms). هذه النبضة تتكرّر 50 مرة في الثانية، ووصولها إلى السيرفو هو ما يحدّد مكان الذراع.',
      'Imagine le servo comme un bras qui tourne des pages : chaque angle correspond à une impulsion de longueur différente. 0° = impulsion courte (1 ms), 90° = au milieu (1,5 ms), 180° = longue (2 ms). Ce cycle se répète 50 fois par seconde, et c’est lui qui fixe la position du bras.',
      'Think of the servo as an arm turning pages: every angle needs a pulse of a different length. 0° = short pulse (1 ms), 90° = middle (1.5 ms), 180° = long pulse (2 ms). The cycle repeats 50 times a second, and that is what sets the arm’s position.'
    ),
    wiring: T(
      'ثلاثة أسلاك فقط: الإشارة تذهب إلى D9، الطاقة تأتي من مصدر 5V خارجي، والأرضي (GND) يربط الجميع. القاعدة الذهبية: الأردوينو يعطي الأوامر فقط، وليس هو من يغذّي المحرّك.',
      'Trois fils seulement : le signal va sur D9, l’énergie vient d’une alimentation 5 V externe, et la masse (GND) relie tout le monde. Règle d’or : l’Arduino donne les ordres, ce n’est pas lui qui alimente le moteur.',
      'Just three wires: the signal goes to D9, power comes from an external 5 V supply, and ground (GND) ties everything together. Golden rule: the Arduino gives orders, it does not power the motor.'
    ),
    code: T(
      'البرنامج قصة من أربع خطوات: أغلق (0°)، انتظر، افتح (90°)، انتظر، ثم أغلق من جديد. الأمر attach يجهّز السيرفو على المنفذ 9، والأمر write يطلب الزاوية، و delay ينتظر بينما يبقى السيرفو محافظًا على مكانه.',
      'Le programme est une petite histoire en quatre étapes : fermer (0°), attendre, ouvrir (90°), attendre, puis refermer. attach prépare le servo sur la broche 9, write demande l’angle et delay attend pendant que le servo garde sa position.',
      'The program is a little story in four steps: close (0°), wait, open (90°), wait, then close again. attach prepares the servo on pin 9, write requests the angle and delay waits while the servo holds its position.'
    ),
    sim: T(
      'اسحب المنزلق وشاهد: كلما كبرت الزاوية طالت النبضة الصفراء (PWM) وارتفع ذراع الحاجز. جرّب أيضًا «تشغيل الكود» لترى الحاجز يتصرّف كما في البرنامج الحقيقي.',
      'Bouge le curseur et observe : plus l’angle augmente, plus l’impulsion jaune (PWM) s’allonge et plus le bras se lève. Essaie aussi « Lancer le code » pour voir la barrière réagir comme dans le vrai programme.',
      'Move the slider and watch: the bigger the angle, the longer the yellow PWM pulse and the higher the arm rises. Also try “Run code” to see the barrier behave like the real program.'
    ),
    examples: T(
      'نفس الفكرة (زاوية + PWM) تُستعمل في الحاجز والباب الذكي والمتتبّع الشمسي. الفرق الوحيد هو «متى» نطلب من السيرفو أن يتحرّك ومن أي مصدر نأتي بالزاوية.',
      'La même idée (angle + PWM) sert dans la barrière, la porte intelligente et le suiveur solaire. Seul change le moment où l’on demande au servo de bouger, et la source de cet angle.',
      'The same idea (angle + PWM) powers the barrier, the smart door and the solar tracker. Only the moment we ask the servo to move — and where the angle comes from — changes.'
    ),
    summary: T(
      'إذا حفظت شيئًا واحدًا فليكن هذا: الزاوية ← عرض النبضة ← إشارة PWM على المنفذ D9، مع تغذية 5V خارجية وأرضي مشترك. هذا هو الدرس كله في سطر واحد.',
      'Si tu ne retiens qu’une chose : angle → largeur d’impulsion → signal PWM sur D9, avec une alimentation 5 V externe et une masse commune. Tout le cours tient dans cette phrase.',
      'If you remember one thing, make it this: angle → pulse width → PWM signal on D9, with an external 5 V supply and a common ground. That is the whole lesson in one sentence.'
    )
  }
});

SERVO.wiring.checklist = [
  T(
    'أدخل السلك البرتقالي (الإشارة) في المنفذ D9.',
    'Branche le fil orange (signal) sur la broche D9.',
    'Plug the orange signal wire into pin D9.'
  ),
  T(
    'صِل السلك الأحمر بـ +5V من مصدر خارجي، لا من لوحة الأردوينو.',
    'Relie le fil rouge au +5 V d’une alimentation externe, pas à l’Arduino.',
    'Connect the red wire to +5 V on an external supply, not to the Arduino.'
  ),
  T(
    'صِل السلك البني (أو الأسود) بأرضي المصدر GND (−).',
    'Relie le fil marron (ou noir) à la masse de l’alimentation, GND (−).',
    'Connect the brown (or black) wire to the supply’s ground, GND (−).'
  ),
  T(
    'اربط منفذ GND في الأردوينو بأرضي المصدر نفسه: هذا هو الأرضي المشترك.',
    'Relie le GND de l’Arduino à la masse de l’alimentation : c’est la masse commune.',
    'Connect the Arduino’s GND pin to the same supply ground: that is the common ground.'
  ),
  T(
    'قبل رفع الكود، شغّل المصدر الخارجي وتأكّد أن السيرفو يستجيب بسلاسة ودون سخونة.',
    'Avant de téléverser, allume l’alimentation externe et vérifie que le servo répond sans chauffer.',
    'Before uploading, switch on the external supply and check that the servo responds smoothly without heating.'
  )
];
