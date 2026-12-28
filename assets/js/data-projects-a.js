/* =========================================================
   Miftah — project workshop strings + servo projects
   ========================================================= */
Object.assign(UI, {
  'projectsPage.eyebrow': T('الورشة التطبيقية', 'Ateliers pratiques', 'Project workshop'),
  'projectsPage.title': T('ستّة مشاريع تحوّل الفكرة إلى شيء حقيقي.', 'Six projets pour passer de l’idée à une vraie réalisation.', 'Six projects to turn ideas into real things.'),
  'projectsPage.lead': T(
    'كل مشروع يوضّح الفكرة، المكوّنات، خطوات التركيب، الكود كاملًا، وتحدّيًا لتوسيعه. ابدأ بالمشروع المرتبط بدرسك ثم جرّب الباقي.',
    'Chaque projet présente l’idée, le matériel, le montage, le code complet et un défi pour aller plus loin. Commence par ceux de ta leçon, puis essaie les autres.',
    'Each project gives the idea, parts, build steps, full code and a challenge to extend it. Start with your lesson’s projects, then try the rest.'
  ),
  'projectsPage.count': T('{n} مشاريع', '{n} projets', '{n} projects'),
  'projectsPage.empty': T('لا توجد مشاريع في هذا التصنيف.', 'Aucun projet dans cette catégorie.', 'No projects in this category.'),
  'projectsPage.noteTitle': T('قبل أن تشغّل أي محرّك…', 'Avant de faire tourner un moteur…', 'Before spinning any motor…'),
  'projectsPage.noteText': T(
    'تأكّد دائمًا من الأرضي المشترك، ومن أن تغذية المحرّكات لا تأتي من منافذ الأردوينو. ابدأ بالسرعة 150–180 ثم ارفعها تدريجيًا.',
    'Vérifie toujours la masse commune et que les moteurs ne sont pas alimentés par les broches de l’Arduino. Commence à 150–180 puis augmente progressivement.',
    'Always check the common ground, and make sure motors are not powered from Arduino pins. Start at speed 150–180, then increase gradually.'
  ),
  'project.lessonTag': T('الدرس {n}', 'Leçon {n}', 'Lesson {n}'),
  'project.components': T('المكوّنات اللازمة', 'Matériel nécessaire', 'What you need'),
  'project.steps': T('خطوات الإنجاز', 'Étapes de réalisation', 'Build steps'),
  'project.code': T('الكود الكامل', 'Le code complet', 'Full code'),
  'project.challengeTitle': T('وسّع الفكرة', 'Pour aller plus loin', 'Take it further'),
  'project.close': T('إغلاق المشروع', 'Fermer le projet', 'Close project'),
  'project.estimated': T('الزمن المقترح', 'Temps conseillé', 'Suggested time'),
  'project.difficulty': T('الصعوبة', 'Difficulté', 'Difficulty')
});

const PROJECTS = [];

PROJECTS.push({
  id: 'smart-barrier',
  lesson: 'servo',
  num: '07',
  accent: 'orange',
  icon: 'servo',
  minutes: 30,
  level: T('سهل', 'Facile', 'Easy'),
  title: T('حاجز مواقف أوتوماتيكي', 'Barrière de parking automatique', 'Automatic parking barrier'),
  summary: T(
    'حوّل السيرفو إلى حاجز يفتح 90°، ينتظر ثلاث ثوانٍ، ثم يُغلق. المشروع نفسه الذي درسناه، جاهز للتجربة على الطاولة.',
    'Transforme le servo en barrière qui se lève à 90°, attend trois secondes, puis se referme. Le projet même de la leçon, prêt à tester sur ta table.',
    'Turn a servo into a barrier that rises to 90°, waits three seconds, then closes. The very project from the lesson, ready to try on your desk.'
  ),
  components: [ 'Arduino UNO', 'SG90', T('مصدر 5V خارجي', 'Alimentation 5 V externe', 'External 5 V supply'), T('ورق مقوّى للذراع', 'Carton pour le bras', 'Cardboard for the arm'), T('أسلاك توصيل', 'Fils de liaison', 'Jumper wires') ],
  steps: [
    { title: T('ثبّت السيرفو', 'Fixe le servo', 'Mount the servo'), text: T('ألصق جسم السيرفو على قاعدة ثابتة، واربط ذراع الحاجز الورقي بالذراع الدوّار حتى يدور معه.', 'Colle le corps du servo sur un support stable et fixe le bras en carton sur le bras rotatif pour qu’il tourne avec lui.', 'Glue the servo body to a stable base and attach the cardboard arm to the rotating horn so both turn together.') },
    { title: T('وصّل الأسلاك الثلاثة', 'Branche les trois fils', 'Wire the three leads'), text: T('الإشارة إلى D9، الأحمر إلى +5V من المصدر الخارجي، والبني إلى GND المشترك مع الأردوينو والمصدر.', 'Signal sur D9, rouge sur le +5 V de l’alimentation externe, marron sur le GND commun à l’Arduino et à l’alimentation.', 'Signal to D9, red to +5 V on the external supply, brown to the GND shared by Arduino and supply.') },
    { title: T('ارفع الكود وجرّب', 'Téléverse et teste', 'Upload and test'), text: T('ارفع الكود من Arduino IDE. اضبط ذراع الحاجز يدويًا على وضعية الإغلاق عندما يكون السيرفو في 0°، ثم راقب الفتح والإغلاق.', 'Téléverse le code depuis Arduino IDE. Place le bras à la main en position fermée quand le servo est à 0°, puis observe l’ouverture et la fermeture.', 'Upload from the Arduino IDE. With the servo at 0°, set the arm by hand to its closed position, then watch it open and close.') }
  ],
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
  challenge: T(
    'أضف حساس مسافة HC-SR04: إذا اقتربت سيارة (المسافة أقل من 15cm) افتح الحاجز، وانتظر حتى تبتعد ثم أغلقه. ابدأ بفتح الحاجز عند الضغط على زر يدوي قبل إضافة الحساس.',
    'Ajoute un capteur de distance HC-SR04 : si une voiture approche (moins de 15 cm), lève la barrière, attends qu’elle s’éloigne puis referme. Commence par un bouton manuel avant d’ajouter le capteur.',
    'Add an HC-SR04 distance sensor: when a car gets close (under 15 cm), raise the barrier, wait until it leaves, then close. Start with a manual button before adding the sensor.'
  )
});

PROJECTS.push({
  id: 'smart-door',
  lesson: 'servo',
  num: '07',
  accent: 'orange',
  icon: 'layers',
  minutes: 25,
  level: T('سهل', 'Facile', 'Easy'),
  title: T('باب ذكي بزرّ ضغط', 'Porte intelligente à bouton', 'Smart door with a push button'),
  summary: T(
    'باب صغير يفتح 90° عند الضغط على زرّ، يبقى مفتوحًا ثلاث ثوانٍ، ثم يُغلق تلقائيًا. تطبيق مباشر لفكرة «الزاوية المطلوبة».',
    'Une petite porte qui s’ouvre à 90° quand on appuie sur un bouton, reste ouverte trois secondes, puis se referme. Une application directe de l’angle demandé.',
    'A little door that opens to 90° when you press a button, stays open for three seconds, then closes by itself. A direct use of the target-angle idea.'
  ),
  components: [ 'Arduino UNO', 'SG90', T('زرّ ضاغط', 'Bouton-poussoir', 'Push button'), T('مصدر 5V خارجي', 'Alimentation 5 V externe', 'External 5 V supply'), T('أسلاك توصيل', 'Fils de liaison', 'Jumper wires') ],
  steps: [
    { title: T('ركّب الزرّ', 'Branche le bouton', 'Wire the button'), text: T('وصّل أحد طرفَي الزرّ بالمنفذ D2 والطرف الآخر بـ GND. سنستعمل INPUT_PULLUP، لذلك لا نحتاج إلى مقاومة خارجية.', 'Relie une patte du bouton à D2 et l’autre à GND. On utilise INPUT_PULLUP, donc aucune résistance externe n’est nécessaire.', 'Connect one button leg to D2 and the other to GND. We use INPUT_PULLUP, so no external resistor is needed.') },
    { title: T('ركّب السيرفو والباب', 'Monte le servo et la porte', 'Mount the servo and door'), text: T('ثبّت السيرفو واربط الباب بذراعه. وصّل الإشارة بـ D9 والطاقة بمصدر 5V خارجي مع GND مشترك.', 'Fixe le servo et relie la porte à son bras. Connecte le signal à D9 et l’alimentation 5 V externe avec un GND commun.', 'Fix the servo and attach the door to its horn. Connect the signal to D9 and power to the external 5 V supply with a common GND.') },
    { title: T('اضبط الوضع الابتدائي', 'Règle la position de départ', 'Set the starting position'), text: T('قبل رفع الكود، ضع الباب يدويًا في وضعية الإغلاق عندما يكون السيرفو في 0°. ارفع الكود واضغط الزرّ للتجربة.', 'Avant de téléverser, place la porte à la main en position fermée quand le servo est à 0°. Téléverse puis appuie sur le bouton.', 'Before uploading, set the door by hand to closed while the servo is at 0°. Upload, then press the button to test.') }
  ],
  code: `#include <Servo.h>

Servo door;
const int SERVO_PIN = 9;
const int BUTTON_PIN = 2;

void setup() {
  door.attach(SERVO_PIN);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  door.write(0);            // closed at startup
}

void loop() {
  if (digitalRead(BUTTON_PIN) == LOW) {
    door.write(90);         // open
    delay(3000);            // stay open 3 s
    door.write(0);          // close
    delay(500);             // small pause
  }
}`,
  challenge: T(
    'اجعل الباب يُغلق تدريجيًا: بدّل door.write(0) بحلقة for تنقص الزاوية من 90 إلى 0 بخطوات 5 درجات مع delay(30) بين كل خطوة.',
    'Fais se refermer la porte progressivement : remplace door.write(0) par une boucle for qui descend de 90 à 0 par pas de 5, avec delay(30) entre chaque pas.',
    'Make the door close smoothly: replace door.write(0) with a for loop going from 90 down to 0 in steps of 5, with delay(30) between steps.'
  )
});

PROJECTS.push({
  id: 'solar-tracker',
  lesson: 'servo',
  num: '07',
  accent: 'orange',
  icon: 'sun',
  minutes: 40,
  level: T('متوسط', 'Intermédiaire', 'Intermediate'),
  title: T('متتبّع شمسي مصغّر', 'Mini suiveur solaire', 'Mini solar tracker'),
  summary: T(
    'لوح صغير يلحق بمصدر الضوء: يقارن الأردوينو قراءة مقاومتين ضوئيتين (LDR) ويدير السيرفو خطوة نحو الجهة الأكثر إضاءة.',
    'Un petit panneau qui suit la lumière : l’Arduino compare deux photorésistances (LDR) et tourne le servo pas à pas vers le côté le plus éclairé.',
    'A small panel that follows the light: the Arduino compares two light-dependent resistors (LDRs) and nudges the servo toward the brighter side.'
  ),
  components: [ 'Arduino UNO', 'SG90', T('مقاومتان ضوئيتان LDR', '2 photorésistances LDR', '2 LDR light sensors'), T('مقاومتان 10kΩ', '2 résistances 10 kΩ', '2 × 10 kΩ resistors'), T('مصدر 5V خارجي', 'Alimentation 5 V externe', 'External 5 V supply') ],
  steps: [
    { title: T('ابنِ مقسّم الجهد', 'Monte les diviseurs de tension', 'Build the voltage dividers'), text: T('لكل LDR: وصّل طرفًا بـ 5V، والطرف الآخر بـ A0 (أو A1) ومقاومة 10kΩ نحو GND. زيادة الضوء تُنقص مقاومة LDR فيرتفع الجهد على A0/A1.', 'Pour chaque LDR : relie une patte au 5 V, l’autre à A0 (ou A1) et une résistance de 10 kΩ vers GND. Plus la lumière augmente, plus la résistance du LDR baisse et plus la tension sur A0/A1 monte.', 'For each LDR: one leg to 5 V, the other to A0 (or A1) plus a 10 kΩ resistor to GND. More light lowers LDR resistance, so the voltage on A0/A1 rises.') },
    { title: T('ركّب السيرفو واللوح', 'Monte le servo et le panneau', 'Mount the servo and panel'), text: T('ثبّت السيرفو بحيث يدور اللوح أفقيًا، وضع الـ LDR الأيسر والأيمن على حافتَي اللوح. وصّل إشارة السيرفو بـ D9.', 'Fixe le servo pour que le panneau pivote horizontalement, et place les LDR gauche et droit sur les bords du panneau. Relie le signal du servo à D9.', 'Mount the servo so the panel turns horizontally, and place the left and right LDRs on the panel edges. Connect the servo signal to D9.') },
    { title: T('اضبط ثم شغّل', 'Ajuste puis lance', 'Calibrate and run'), text: T('ارفع الكود ووجّه ضوء الهاتف نحو كل LDR بالتناوب. إذا تحرّك السيرفو في الاتجاه المعاكس، بدّل A0 وA1 في الكود أو اعكس تركيب السيرفو.', 'Téléverse et dirige la lampe de ton téléphone vers chaque LDR à tour de rôle. Si le servo part dans l’autre sens, échange A0 et A1 dans le code ou inverse le montage du servo.', 'Upload and shine a phone torch at each LDR in turn. If the servo moves the wrong way, swap A0 and A1 in the code or flip the servo mounting.') }
  ],
  code: `#include <Servo.h>

Servo tracker;
const int LDR_LEFT = A0;
const int LDR_RIGHT = A1;
int angle = 90;

void setup() {
  tracker.attach(9);
  tracker.write(angle);
}

void loop() {
  int left = analogRead(LDR_LEFT);
  int right = analogRead(LDR_RIGHT);

  if (left - right > 80 && angle < 180) {
    angle += 2;              // more light on the left
  } else if (right - left > 80 && angle > 0) {
    angle -= 2;              // more light on the right
  }

  tracker.write(angle);
  delay(40);
}`,
  challenge: T(
    'أضف متوسط 5 قراءات لكل LDR (اجمع ثم اقسم على 5) لتقليل الاهتزاز، وجرّب تغيير العتبة 80 لترى الفرق بين تتبّع سريع وحركة هادئة.',
    'Ajoute une moyenne de 5 mesures pour chaque LDR (additionne puis divise par 5) pour réduire les vibrations, et essaie d’autres seuils que 80 pour comparer suivi rapide et mouvement calme.',
    'Average 5 readings per LDR (add them, divide by 5) to reduce jitter, and try different thresholds than 80 to compare fast tracking with calm motion.'
  )
});
