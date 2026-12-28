/* =========================================================
   Miftah — quiz strings + Servo quiz
   ========================================================= */
Object.assign(UI, {
  'quiz.questionOf': T('السؤال {i} من {n}', 'Question {i} sur {n}', 'Question {i} of {n}'),
  'quiz.score': T('النقاط', 'Score', 'Score'),
  'quiz.correct': T('إجابة صحيحة!', 'Bonne réponse !', 'Correct!'),
  'quiz.wrong': T('إجابة غير صحيحة.', 'Ce n’est pas la bonne réponse.', 'Not quite.'),
  'quiz.next': T('السؤال التالي', 'Question suivante', 'Next question'),
  'quiz.showResult': T('اعرض النتيجة', 'Voir le résultat', 'See my result'),
  'quiz.review': T('مراجعة الإجابات', 'Revoir les réponses', 'Review answers'),
  'quiz.retry': T('أعد المحاولة', 'Réessayer', 'Try again'),
  'quiz.resultExcellent': T('ممتاز! أتقنت الدرس.', 'Excellent ! Tu maîtrises.', 'Excellent! You’ve mastered it.'),
  'quiz.resultGood': T('عمل جيد! أنت قريب جدًا.', 'Bon travail ! Tu y es presque.', 'Good job! You’re almost there.'),
  'quiz.resultRetry': T('لا بأس، المراجعة تصنع الفرق.', 'Pas de souci, révise et réessaie.', 'No worries — review and try again.'),
  'quiz.resultText': T(
    'أجبت بشكل صحيح عن {score} من {total} أسئلة. اقرأ التفسيرات أدناه ثم أعد المحاولة إن أردت.',
    'Tu as répondu correctement à {score} questions sur {total}. Lis les explications ci-dessous puis réessaie si tu veux.',
    'You answered {score} of {total} questions correctly. Read the explanations below, then try again if you like.'
  ),
  'quiz.yourAnswer': T('إجابتك: {answer}', 'Ta réponse : {answer}', 'Your answer: {answer}'),
  'quiz.correctAnswer': T('الإجابة الصحيحة: {answer}', 'Bonne réponse : {answer}', 'Correct answer: {answer}'),
  'quiz.shortCorrect': T('صحيحة', 'Correcte', 'Correct'),
  'quiz.shortWrong': T('خاطئة', 'Incorrecte', 'Incorrect'),
  'quiz.best': T('أفضل نتيجة: {score}/{total}', 'Meilleur score : {score}/{total}', 'Best score: {score}/{total}'),
  'quiz.bestShort': T('أفضل نتيجة', 'Meilleur score', 'Best score'),
  'quiz.attempts': T('{n} محاولة', '{n} tentative(s)', '{n} attempt(s)'),
  'quiz.noBest': T('لم تجرّب بعد', 'Pas encore tenté', 'Not attempted yet'),
  'quiz.inProgress': T('قيد الإنجاز', 'En cours', 'In progress'),
  'quiz.start': T('ابدأ الاختبار', 'Commencer le quiz', 'Start quiz'),
  'quiz.restart': T('أعد الاختبار', 'Refaire le quiz', 'Retake quiz'),
  'quiz.continue': T('أكمل الاختبار', 'Continuer le quiz', 'Continue quiz'),
  'quiz.backQuizzes': T('كل الاختبارات', 'Tous les quiz', 'All quizzes'),
  'quiz.relatedLesson': T('راجع الدرس المرتبط', 'Revoir la leçon liée', 'Review the related lesson'),
  'quiz.correctIs': T('الصواب: {answer}', 'La bonne réponse : {answer}', 'Correct answer: {answer}'),

  'hub.eyebrow': T('اختبر فهمك', 'Teste ta compréhension', 'Test your understanding'),
  'hub.title': T('أسئلة قصيرة، فهم أعمق.', 'Des questions courtes, une compréhension plus solide.', 'Short questions, deeper understanding.'),
  'hub.lead': T(
    'كل سؤال يأتي بتصحيح فوري وتفسير. أعد المحاولة كما تشاء: نَحفظ أفضل نتيجة فقط.',
    'Chaque question est corrigée immédiatement et expliquée. Réessaie autant que tu veux : seul ton meilleur score est conservé.',
    'Every question comes with instant feedback and an explanation. Retry as often as you like: only your best score is saved.'
  ),
  'hub.examEyebrow': T('التحدّي النهائي', 'Le défi final', 'The final challenge'),
  'hub.examTitle': T('الاختبار الشامل', 'Examen global', 'Comprehensive exam'),
  'hub.examText': T(
    '10 أسئلة تجمع بين السيرفو SG90 ومحرّكات DC و L298N. هل تستطيع تجاوز 80%؟',
    '10 questions qui réunissent le servo SG90, les moteurs DC et le L298N. Sauras-tu dépasser 80 % ?',
    '10 questions mixing the SG90 servo, DC motors and the L298N. Can you score above 80%?'
  ),
  'hub.examBtn': T('ابدأ الاختبار الشامل', 'Lancer l’examen global', 'Start the exam'),
  'hub.examRetake': T('أعد الاختبار الشامل', 'Refaire l’examen global', 'Retake the exam'),
  'hub.tipTitle': T('كيف تستفيد من الاختبارات؟', 'Comment bien utiliser les quiz ?', 'How to get the most from quizzes'),
  'hub.tipText': T(
    'لا تنظر إلى النتيجة فقط: اقرأ تفسير كل إجابة خاطئة، ثم عد إلى قسم المفاهيم أو المحاكي في الدرس. الشرح أهم من العلامة.',
    'Ne regarde pas seulement le score : lis l’explication de chaque erreur, puis retourne à la partie Notions ou Simulateur de la leçon. Comprendre compte plus que la note.',
    'Don’t focus on the score alone: read the explanation for every mistake, then revisit the Concepts or Simulator section in the lesson. Understanding matters more than marks.'
  ),
  'hub.questionsCount': T('{n} أسئلة', '{n} questions', '{n} questions'),
  'hub.lesson07': T('اختبار الدرس 07', 'Quiz de la leçon 07', 'Lesson 07 quiz'),
  'hub.lesson08': T('اختبار الدرس 08', 'Quiz de la leçon 08', 'Lesson 08 quiz')
});

const QUIZZES = {};

QUIZZES.servo = {
  id: 'servo',
  kind: 'lesson',
  accent: 'orange',
  num: '07',
  title: T('اختبار السيرفو SG90', 'Quiz : le servo SG90', 'Quiz: the SG90 servo'),
  lessonId: 'servo',
  questions: [
    {
      question: T('ما الخاصية الأساسية لمحرّك السيرفو SG90؟', 'Quelle est la caractéristique principale du servo SG90 ?', 'What is the main feature of the SG90 servo?'),
      options: [
        T('يتحرّك إلى زاوية محدّدة ويحافظ عليها', 'Il se place à un angle précis et l’y maintient', 'It moves to a precise angle and holds it there'),
        T('يدور باستمرار دون توقّف', 'Il tourne sans arrêt', 'It spins continuously without stopping'),
        T('يكتشف العوائق فقط', 'Il détecte seulement les obstacles', 'It only detects obstacles'),
        T('يحوّل الصوت إلى حركة', 'Il transforme le son en mouvement', 'It turns sound into motion')
      ],
      answer: 0,
      explain: T('السيرفو محرّك موضعي: نطلب منه زاوية من 0° إلى 180°، فينتقل إليها ويثبّت ذراعه.', 'Le servo est un actionneur de position : on lui demande un angle entre 0° et 180°, il s’y place et garde son bras.', 'A servo is a position actuator: you ask for an angle between 0° and 180°, it moves there and holds its arm.')
    },
    {
      question: T('أيّ منفذ من هذه يمكن استعماله لإشارة السيرفو على Arduino UNO؟', 'Laquelle de ces broches peut recevoir le signal du servo sur un Arduino UNO ?', 'Which of these pins can carry the servo signal on an Arduino UNO?'),
      options: [ 'D9 (PWM)', 'D0 (RX)', 'AREF', T('طرف 5V', 'borne 5 V', '5 V pin') ],
      answer: 0,
      explain: T('نستعمل منفذًا رقميًا يدعم PWM مثل D9. أمّا 5V فهو للتغذية وليس للإشارة، وD0 يُستعمل غالبًا للاتصال التسلسلي.', 'On utilise une broche numérique PWM comme D9. La broche 5 V sert à l’alimentation, pas au signal, et D0 est généralement réservée à la liaison série.', 'We use a PWM-capable digital pin such as D9. The 5 V pin is for power, not signal, and D0 is normally used for serial communication.')
    },
    {
      question: T('ما عرض النبضة الموافق للزاوية 90° في السيرفو SG90؟', 'Quelle largeur d’impulsion correspond à l’angle de 90° sur le SG90 ?', 'Which pulse width corresponds to 90° on the SG90?'),
      options: [ '1,5 ms', '0,5 ms', '3 ms', '20 ms' ],
      answer: 0,
      explain: T('عرض النبضة يتغيّر خطيًا: 1ms ≈ 0°، 1.5ms ≈ 90°، 2ms ≈ 180°. أمّا 20ms فهي مدة الدورة الكاملة.', 'La largeur varie linéairement : 1 ms ≈ 0°, 1,5 ms ≈ 90°, 2 ms ≈ 180°. Les 20 ms correspondent à la période complète.', 'Pulse width varies linearly: 1 ms ≈ 0°, 1.5 ms ≈ 90°, 2 ms ≈ 180°. The 20 ms is the full period.')
    },
    {
      question: T('أي سطر يضع السيرفو في الزاوية 45°؟', 'Quelle ligne place le servo à l’angle de 45° ?', 'Which line moves the servo to 45°?'),
      options: [ 'servo.write(45);', 'servo.attach(45);', 'digitalWrite(9, 45);', 'delay(45);' ],
      answer: 0,
      explain: T('write(angle) تطلب الزاوية المطلوبة. أمّا attach() فتربط السيرفو بمنفذ، وdelay() تنتظر فقط.', 'write(angle) demande l’angle voulu. attach() relie le servo à une broche, et delay() ne fait qu’attendre.', 'write(angle) requests the target angle. attach() connects the servo to a pin, and delay() only waits.')
    },
    {
      question: T('هل يمكن تغذية السيرفو مباشرة من طرف 5V في الأردوينو دون مشكلة؟', 'Peut-on alimenter le servo directement depuis la broche 5 V de l’Arduino sans problème ?', 'Can the servo be powered straight from the Arduino’s 5 V pin without any problem?'),
      options: [
        T('لا، لأن السيرفو قد يسحب تيارًا أكبر مما يتحمّله الأردوينو', 'Non, car le servo peut tirer plus de courant que l’Arduino ne peut en fournir', 'No, because the servo may draw more current than the Arduino can safely supply'),
        T('نعم، دائمًا ومن دون قيود', 'Oui, toujours et sans limite', 'Yes, always and without any limit'),
        T('نعم، لكن بشرط حذف مكتبة Servo.h', 'Oui, à condition de supprimer la bibliothèque Servo.h', 'Yes, provided you delete the Servo.h library'),
        T('لا، لأن السيرفو يعمل بـ 12V فقط', 'Non, car le servo ne fonctionne qu’en 12 V', 'No, because the servo only runs on 12 V')
      ],
      answer: 0,
      explain: T('نستعمل مصدر 5V خارجيًا لتغذية السيرفو، مع ربط الأراضي (GND) معًا. الأردوينو يرسل الإشارة فقط.', 'On utilise une alimentation 5 V externe pour le servo, en reliant les masses (GND) ensemble. L’Arduino n’envoie que le signal.', 'We use an external 5 V supply for the servo and tie the grounds (GND) together. The Arduino only sends the signal.')
    },
    {
      question: T('ماذا يحدث بعد تنفيذ barrier.write(90) ثم delay(2000)؟', 'Que se passe-t-il après barrier.write(90) puis delay(2000) ?', 'What happens after barrier.write(90) followed by delay(2000)?'),
      options: [
        T('يبقى الحاجز عند 90° لمدة ثانيتين', 'La barrière reste à 90° pendant deux secondes', 'The barrier stays at 90° for two seconds'),
        T('ينتقل الحاجز إلى 180°', 'La barrière passe à 180°', 'The barrier moves to 180°'),
        T('يتوقّف السيرفو عن الاستجابة نهائيًا', 'Le servo cesse de répondre définitivement', 'The servo stops responding permanently'),
        T('ينتظر الأردوينو 2000 دقيقة', 'L’Arduino attend 2000 minutes', 'The Arduino waits 2,000 minutes')
      ],
      answer: 0,
      explain: T('delay(2000) توقف تنفيذ الكود مؤقّتًا لمدة 2000ms = ثانيتين. خلالها يبقى السيرفو ثابتًا في الزاوية 90°.', 'delay(2000) suspend l’exécution pendant 2000 ms = 2 secondes. Pendant ce temps, le servo reste à 90°.', 'delay(2000) pauses code execution for 2000 ms = 2 seconds. During that time, the servo holds 90°.')
    },
    {
      question: T('لماذا يجب ربط GND الخاص بالأردوينو بـ GND الخاص بمصدر 5V؟', 'Pourquoi relier le GND de l’Arduino à celui de l’alimentation 5 V ?', 'Why must the Arduino GND be connected to the 5 V supply GND?'),
      options: [
        T('ليكون للإشارة مرجع كهربائي مشترك يفهمه الطرفان', 'Pour que le signal ait une référence électrique commune comprise des deux côtés', 'So the signal has a shared electrical reference that both sides understand'),
        T('لزيادة سرعة السيرفو', 'Pour augmenter la vitesse du servo', 'To increase the servo speed'),
        T('لشحن بطارية الأردوينو', 'Pour recharger la carte Arduino', 'To recharge the Arduino'),
        T('لأن ذلك يجعل السيرفو يدور 360°', 'Parce que cela fait tourner le servo sur 360°', 'Because it makes the servo spin 360°')
      ],
      answer: 0,
      explain: T('الإشارة الكهربائية تُقاس بالنسبة إلى الأرضي. إذا اختلف الأرضيان، قد يفسد الأردوينو الأمر أو لا يصل.', 'Un signal électrique se mesure par rapport à la masse. Si les masses diffèrent, l’Arduino peut envoyer un ordre erroné ou incompréhensible.', 'An electrical signal is measured relative to ground. If the grounds differ, the Arduino’s command can be misinterpreted or lost.')
    },
    {
      question: T('نريد فتح الحاجز إلى 90° لمدة 3 ثوانٍ ثم إغلاقه. ما التسلسل الصحيح؟', 'On veut ouvrir la barrière à 90° pendant 3 secondes puis la fermer. Quelle est la bonne séquence ?', 'We want to open the barrier to 90° for 3 seconds, then close it. Which sequence is correct?'),
      options: [
        'write(0); delay(3000); write(90);',
        'write(90); delay(3000); write(0);',
        'write(180); delay(3000); write(90);',
        'attach(90); delay(3000); detach(0);'
      ],
      answer: 1,
      explain: T('write(90) يفتح الحاجز، delay(3000) يبقيه مفتوحًا 3 ثوانٍ، ثم write(0) يعيده إلى الإغلاق.', 'write(90) ouvre la barrière, delay(3000) la garde ouverte 3 secondes, puis write(0) la referme.', 'write(90) opens the barrier, delay(3000) keeps it open for 3 seconds, then write(0) closes it again.')
    }
  ]
};
