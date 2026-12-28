/* =========================================================
   Miftah — Servo SG90 (part 2: code, simulator, takeaways)
   ========================================================= */
Object.assign(UI, {
  'servo.sim.statusClosed': T('الحاجز مغلق عند 0°', 'Barrière fermée à 0°', 'Barrier closed at 0°'),
  'servo.sim.statusOpen': T('الحاجز مفتوح عند 90°', 'Barrière ouverte à 90°', 'Barrier open at 90°'),
  'servo.sim.statusMid': T('الحاجز في زاوية وسطية', 'Barrière en position intermédiaire', 'Barrier at an intermediate angle'),
  'servo.sim.note': T('حرّك المؤشّر وشاهد كيف يتغيّر عرض النبضة والزاوية معًا.', 'Bouge le curseur et observe la largeur d’impulsion et l’angle évoluer ensemble.', 'Move the slider and watch the pulse width and angle change together.'),
  'servo.examplesKicker': T('أمثلة تطبيقية', 'Applications concrètes', 'Real-world projects'),
  'servo.examplesTitle': T('أين نرى السيرفو حولنا؟', 'Où trouve-t-on des servos autour de nous ?', 'Where do servos show up in real life?'),
  'servo.examplesLead': T(
    'نفس الفكرة تتكرّر في كل مكان يحتاج إلى «زاوية دقيقة»: بوّابات، أبواب، أذرع آلية، وألواح شمسية.',
    'La même idée revient partout où il faut un « angle précis » : barrières, portes, bras robotisés, panneaux solaires.',
    'The same idea appears wherever a precise angle is needed: gates, doors, robot arms and solar panels.'
  ),
  'servo.summaryKicker': T('أستخلص', 'Je retiens', 'Key takeaways'),
  'servo.summaryTitle': T('خلاصة الدرس في أربع نقاط', 'La leçon en quatre points', 'The lesson in four points'),
  'servo.quizKicker': T('اختبر فهمك', 'Teste ta compréhension', 'Test yourself'),
  'servo.quizTitle': T('هل أتقنت السيرفو SG90؟', 'As-tu maîtrisé le servo SG90 ?', 'Have you mastered the SG90 servo?'),
  'servo.quizLead': T('8 أسئلة قصيرة مع تصحيح فوري وتفسير لكل إجابة.', '8 questions courtes avec correction immédiate et explication.', '8 short questions with instant feedback and an explanation for each.')
});

Object.assign(SERVO, {
  problemKicker: T('الوضعية المشكلة', 'Situation-problème', 'Situation'),
  problemTitle: T('حاجز المواقف: أين المشكلة؟', 'La barrière de parking : où est le problème ?', 'The parking barrier: what is the challenge?'),

  code: {
    kicker: T('أبرمج', 'Je programme', 'Program it'),
    title: T('الكود: افتح الحاجز ثم أغلقْه', 'Le code : lever puis baisser la barrière', 'The code: raise, hold, lower'),
    lead: T(
      'برنامج قصير يعيد نفس الدورة: إغلاق 0°، انتظار، فتح 90°، انتظار أطول، ثم إغلاق. اضغط على أي شرح على اليسار لتظليل الأسطر المقصودة.',
      'Un programme court qui répète le cycle : fermer à 0°, attendre, ouvrir à 90°, attendre plus longtemps, puis refermer. Clique sur une explication pour surligner les lignes concernées.',
      'A short program that repeats one cycle: close at 0°, wait, open to 90°, hold longer, then close again. Click an explanation to highlight the matching lines.'
    ),
    tip: T(
      'write() لا «يشغّل» السيرفو ثم ينساه: إنه يطلب زاوية، والسيرفو يبقى ثابتًا فيها طوال مدة الانتظار.',
      'write() ne « lance » pas le servo pour l’oublier : elle demande un angle, et le servo s’y maintient pendant toute l’attente.',
      'write() does not just give the servo a spin: it requests an angle, and the servo holds that angle throughout the wait.'
    ),
    examples: [
      {
        id: 'barrier',
        tab: T('حاجز المواقف', 'Barrière de parking', 'Parking barrier'),
        file: 'barrier.ino',
        challenge: false,
        code: `#include <Servo.h>

Servo barrier;
const int SERVO_PIN = 9;

void setup() {
  barrier.attach(SERVO_PIN);
}

void loop() {
  barrier.write(0);        // closed
  delay(2000);
  barrier.write(90);       // open
  delay(3000);
  barrier.write(0);        // close again
  delay(2000);
}`,
        explain: [
          { lines: [1, 4], title: T('تحضير المكتبة والسيرفو', 'Préparer la bibliothèque et le servo', 'Load the library and create the servo'), text: T('نستدعي Servo.h ثم ننشئ الكائن barrier ونحفظ رقم المنفذ D9 في ثابت.', 'On appelle Servo.h, on crée l’objet barrier et on garde le numéro de broche D9 dans une constante.', 'We include Servo.h, create the barrier object and store pin D9 in a constant.') },
          { lines: [6, 8], title: T('attach(9): ربط السيرفو', 'attach(9) : relier le servo', 'attach(9): connect the servo'), text: T('تُنفَّذ مرة واحدة عند الإقلاع. تربط مكتبة Servo إشارة PWM إلى المنفذ 9.', 'Exécutée une seule fois au démarrage. Elle relie le signal PWM du servo à la broche 9.', 'Runs once at startup. It links the servo’s PWM signal to pin 9.') },
          { lines: [10, 12], title: T('write(0) ثم انتظار', 'write(0) puis attente', 'write(0), then wait'), text: T('write(0) يطلب الزاوية 0° (الحاجز مغلق). delay(2000) يبقي كل شيء ثابتًا لثانيتين.', 'write(0) demande l’angle 0° (barrière fermée). delay(2000) maintient le tout pendant deux secondes.', 'write(0) requests 0° (barrier closed). delay(2000) holds everything for two seconds.') },
          { lines: [13, 14], title: T('write(90): الفتح', 'write(90) : ouvrir', 'write(90): open'), text: T('السيرفو ينتقل إلى 90° فيصبح الحاجز عموديًا، ثم ننتظر 3 ثوانٍ قبل الإغلاق.', 'Le servo passe à 90°, la barrière devient verticale, puis on attend 3 secondes avant de fermer.', 'The servo moves to 90° so the barrier stands upright; we then wait 3 seconds before closing.') },
          { lines: [15, 16], title: T('الإغلاق من جديد', 'Refermer', 'Close again'), text: T('write(0) يعيد الحاجز إلى وضعية الإغلاق، وdelay(2000) يترك وقتًا قبل بدء الدورة التالية.', 'write(0) ramène la barrière en position fermée, et delay(2000) laisse du temps avant le cycle suivant.', 'write(0) brings the barrier back down, and delay(2000) leaves time before the next cycle.') }
        ]
      },
      {
        id: 'sweep',
        tab: T('تحدٍّ: مسح 0° ← 180°', 'Défi : balayer de 0° à 180°', 'Challenge: sweep 0° → 180°'),
        file: 'sweep.ino',
        challenge: true,
        code: `#include <Servo.h>

Servo scanServo;

void setup() {
  scanServo.attach(9);
}

void loop() {
  for (int angle = 0; angle <= 180; angle += 10) {
    scanServo.write(angle);
    delay(150);
  }
  for (int angle = 180; angle >= 0; angle -= 10) {
    scanServo.write(angle);
    delay(150);
  }
}`,
        explain: [
          { lines: [1, 8], title: T('نفس البداية', 'Le même départ', 'The same start'), text: T('نستدعي المكتبة، ننشئ الكائن scanServo، ونربطه بالمنفذ 9 في setup().', 'On appelle la bibliothèque, on crée l’objet scanServo et on le relie à la broche 9 dans setup().', 'Include the library, create scanServo and attach it to pin 9 inside setup().') },
          { lines: [10, 12], title: T('حلقة تصاعدية', 'Boucle croissante', 'Counting up'), text: T('for تبدأ من 0 وتزيد 10 في كل مرة حتى 180. في كل خطوة نرسل الزاوية وننتظر 150ms.', 'La boucle for part de 0 et ajoute 10 jusqu’à 180. À chaque pas, on envoie l’angle et on attend 150 ms.', 'The for loop starts at 0 and adds 10 up to 180. At each step we send the angle and wait 150 ms.') },
          { lines: [13, 16], title: T('حلقة تنازلية', 'Boucle décroissante', 'Counting down'), text: T('نفس الفكرة في الاتجاه المعاكس: من 180 نعود إلى 0 بخطوات 10.', 'Même idée dans l’autre sens : de 180 on revient à 0 par pas de 10.', 'The same idea in reverse: from 180 back down to 0 in steps of 10.') }
        ]
      }
    ]
  },

  examples: {
    ids: ['smart-barrier', 'smart-door', 'solar-tracker']
  },

  summary: {
    kicker: T('أستخلص', 'Je retiens', 'Key takeaways'),
    title: T('خلاصة الدرس في أربع نقاط', 'La leçon en quatre points', 'The lesson in four points'),
    kickerOutro: T('جملة واحدة تكفي', 'En une phrase', 'In one sentence'),
    conclusion: T(
      'السيرفو محرّك موضعي يتحكّم في الزاوية عبر إشارة PWM، ويحتاج دائمًا إلى تغذية 5V مناسبة وأرضي مشترك.',
      'Le servo est un actionneur de position qui contrôle son angle grâce à un signal PWM ; il a toujours besoin d’une alimentation 5 V adaptée et d’une masse commune.',
      'A servo is a position actuator that controls its angle with a PWM signal; it always needs a suitable 5 V supply and a common ground.'
    ),
    items: [
      T('السيرفو SG90 محرّك موضعي يتحرّك بين 0° و180° ويثبّت ذراعه في الزاوية المطلوبة.', 'Le servo SG90 est un actionneur de position : il se place entre 0° et 180° et maintient son bras.', 'The SG90 is a position actuator: it moves between 0° and 180° and holds its arm there.'),
      T('عرض النبضة يحدّد الزاوية: 1ms ≈ 0°، و1.5ms ≈ 90°، و2ms ≈ 180°، مع دورة ثابتة مدتها 20ms.', 'La largeur d’impulsion fixe l’angle : 1 ms ≈ 0°, 1,5 ms ≈ 90°, 2 ms ≈ 180°, avec une période fixe de 20 ms.', 'Pulse width sets the angle: 1 ms ≈ 0°, 1.5 ms ≈ 90°, 2 ms ≈ 180°, with a fixed 20 ms period.'),
      T('attach(9) يربط السيرفو، وwrite(angle) يطلب الزاوية، وdelay(ms) ينتظر مع تثبيت الوضعية.', 'attach(9) relie le servo, write(angle) demande l’angle et delay(ms) attend en gardant la position.', 'attach(9) connects the servo, write(angle) requests the angle and delay(ms) waits while holding position.'),
      T('غذِّ السيرفو من مصدر 5V خارجي، واربط الأراضي معًا، ولا تُدخل الإشارة إلا على منفذ PWM مثل D9.', 'Alimente le servo en 5 V externe, relie les masses ensemble et n’envoie le signal que sur une broche PWM comme D9.', 'Power the servo from an external 5 V supply, tie the grounds together and send the signal only to a PWM pin such as D9.')
    ]
  }
});

Object.assign(SERVO.sim, {
  kicker: T('أجرّب', 'J’expérimente', 'Experiment'),
  title: T('محاكي السيرفو: من الزاوية إلى النبضة', 'Simulateur servo : de l’angle à l’impulsion', 'Servo simulator: from angle to pulse'),
  lead: T(
    'غيّر الزاوية يدويًا أو شغّل الكود وشاهد الحاجز ومؤشّر PWM. هذه هي نفس الفكرة التي تحدث داخل السيرفو الحقيقي.',
    'Change l’angle à la main ou lance le code et observe la barrière et l’impulsion PWM. C’est exactement ce qui se passe dans un vrai servo.',
    'Change the angle by hand or run the code and watch the barrier and PWM pulse. This is exactly what happens inside a real servo.'
  )
});
