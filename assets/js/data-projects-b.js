/* =========================================================
   Miftah — DC motor projects
   ========================================================= */
PROJECTS.push({
  id: 'robot-demo',
  lesson: 'motors',
  num: '08',
  accent: 'teal',
  icon: 'motor',
  minutes: 35,
  level: T('سهل', 'Facile', 'Easy'),
  title: T('روبوت يؤدي أربع حركات', 'Un robot qui enchaîne quatre mouvements', 'A robot with four moves'),
  summary: T(
    'أول تشغيل حقيقي لروبوتك: يتقدّم، يتراجع، يستدير يسارًا ويمينًا، ثم يتوقّف. يعتمد على دوالّ قصيرة يسهل تعديل سرعتها ومدّتها.',
    'Premier vrai essai de ton robot : il avance, recule, tourne à gauche et à droite, puis s’arrête. Il repose sur de courtes fonctions faciles à régler.',
    'Your robot’s first real run: forward, backward, left and right turns, then stop. It relies on short functions that are easy to tune.'
  ),
  components: [ 'Arduino UNO', 'L298N', T('محرّكان DC + عجلتان', '2 moteurs DC + roues', '2 DC motors + wheels'), T('هيكل مع عجلة دعم', 'Châssis avec roue libre', 'Chassis with caster wheel'), T('بطارية 6–9V', 'Batterie 6–9 V', '6–9 V battery pack') ],
  steps: [
    { title: T('ثبّت المحرّكين والبطارية', 'Fixe les moteurs et la batterie', 'Mount the motors and battery'), text: T('ثبّت المحرّكين على الهيكل بحيث ينظران في نفس الاتجاه، وضع البطارية في مكان لا يعيق العجلات.', 'Fixe les deux moteurs sur le châssis dans le même sens, et place la batterie sans gêner les roues.', 'Mount both motors on the chassis facing the same way, and place the battery so it does not block the wheels.') },
    { title: T('وصّل L298N', 'Câble le L298N', 'Wire the L298N'), text: T('D9→ENA، D8→IN1، D7→IN2، D4→IN3، D2→IN4، D3→ENB. المحرّك الأيسر على OUT1/OUT2 والأيمن على OUT3/OUT4. البطارية على 12V وGND، وGND مشترك مع الأردوينو. انزع وصّلتَي ENA وENB.', 'D9→ENA, D8→IN1, D7→IN2, D4→IN3, D2→IN4, D3→ENB. Moteur gauche sur OUT1/OUT2, droit sur OUT3/OUT4. Batterie sur 12V et GND, GND commun avec l’Arduino. Retire les cavaliers ENA et ENB.', 'D9→ENA, D8→IN1, D7→IN2, D4→IN3, D2→IN4, D3→ENB. Left motor on OUT1/OUT2, right on OUT3/OUT4. Battery on 12V and GND, GND shared with Arduino. Remove the ENA and ENB jumpers.') },
    { title: T('ارفع الكود واضبط الاتجاه', 'Téléverse et ajuste le sens', 'Upload and adjust direction'), text: T('ارفع الكود والروبوت مرفوع عن الطاولة. إذا دارت عجلة في الاتجاه المعاكس، اعكس سلكَي محرّكها على مخرجاته بدل تغيير الكود.', 'Téléverse avec le robot surélevé. Si une roue tourne à l’envers, inverse ses deux fils sur ses sorties plutôt que de modifier le code.', 'Upload with the robot lifted off the table. If a wheel spins the wrong way, swap that motor’s two output wires instead of editing code.') }
  ],
  code: MOTORS.code.examples[1].code,
  challenge: T(
    'أضف دالة انطلاقًا هادئًا: ابدأ من السرعة 80 ثم ارفعها تدريجيًا إلى 200 خلال 500ms. لاحظ كيف تنقص انطلاقة الروبوت العنيفة.',
    'Ajoute un démarrage progressif : pars de la vitesse 80 puis monte à 200 en 500 ms. Observe comme le démarrage brutal du robot diminue.',
    'Add a soft start: begin at speed 80 and ramp up to 200 over 500 ms. Notice how the robot’s jerky start disappears.'
  )
});

PROJECTS.push({
  id: 'square-dance',
  lesson: 'motors',
  num: '08',
  accent: 'teal',
  icon: 'rotate',
  minutes: 40,
  level: T('متوسط', 'Intermédiaire', 'Intermediate'),
  title: T('روبوت يرسم مربعًا', 'Un robot qui dessine un carré', 'A robot that drives a square'),
  summary: T(
    'أربع ضلوع وأربع استدارات: استعمل حلقة for لتكرار «تقدّم ثم استدر يمينًا» أربع مرات. مشروع ممتاز لفهم العلاقة بين المدّة والزاوية.',
    'Quatre côtés, quatre virages : utilise une boucle for pour répéter « avancer puis tourner à droite » quatre fois. Idéal pour comprendre le lien entre durée et angle.',
    'Four sides, four turns: use a for loop to repeat “go forward, turn right” four times. Perfect for understanding the link between time and angle.'
  ),
  components: [ 'Arduino UNO', 'L298N', T('روبوت بعجلتين جاهز', 'Robot à deux roues prêt', 'Assembled two-wheel robot'), T('بطارية 6–9V', 'Batterie 6–9 V', '6–9 V battery pack'), T('سطح أملس وشريط لاصق', 'Sol lisse et ruban adhésif', 'Smooth floor and masking tape') ],
  steps: [
    { title: T('ابدأ من روبوت الحركات', 'Pars du robot à quatre mouvements', 'Start from the four-move robot'), text: T('استعمل نفس توصيلات مشروع «أربع حركات» وتأكّد أن الروبوت يتقدّم ويستدير يمينًا بشكل صحيح.', 'Reprends le câblage du projet « quatre mouvements » et vérifie que le robot avance et tourne bien à droite.', 'Reuse the wiring from the four-move project and check that the robot drives forward and turns right correctly.') },
    { title: T('عاير الضلع الأول', 'Calibre le premier côté', 'Calibrate the first side'), text: T('ارفع مدّة avancer حتى يصنع الروبوت ضلعًا بطول مناسب (مثلًا 30cm). البطارية الضعيفة تقصّر المسافة، فاختبر بشحن كامل.', 'Augmente la durée de avancer jusqu’à obtenir un côté convenable (par exemple 30 cm). Une batterie faible raccourcit la distance : teste bien chargé.', 'Increase avancer’s duration until a side looks right (say 30 cm). A weak battery shortens the distance, so test fully charged.') },
    { title: T('عاير الاستدارة ثم كرّر', 'Règle le virage puis répète', 'Tune the turn, then repeat'), text: T('اضبط مدّة tournerDroite للحصول على استدارة قريبة من 90°. كرّر الضبط للضلع والاستدارة حتى تُغلق الحلقة. اضغط Reset لإعادة الرسم.', 'Ajuste la durée de tournerDroite pour approcher 90°. Répète le réglage du côté et du virage jusqu’à fermer la boucle. Appuie sur Reset pour recommencer.', 'Tune tournerDroite’s duration to get close to 90°. Refine side and turn until the loop closes. Press Reset to draw again.') }
  ],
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
void tournerDroite(int v) { moteurs(HIGH, LOW,  LOW,  HIGH, v); }
void arreter()            { moteurs(LOW, LOW, LOW, LOW, 0); }

void loop() {
  for (int cote = 0; cote < 4; cote++) {
    avancer(180);        // one side
    delay(1200);
    arreter();
    delay(250);

    tournerDroite(170);  // quarter turn
    delay(650);
    arreter();
    delay(250);
  }
  while (true) { }       // stop here (press Reset to replay)
}`,
  challenge: T(
    'اجعل الروبوت يرسم مثلثًا متساوي الأضلاع (3 أضلاع، استدارة 120° في كل مرة) أو مضلّعًا خماسيًا. غيّر عدد الأضلاع ومدّة الاستدارة وجرّب!',
    'Fais dessiner un triangle équilatéral (3 côtés, virage de 120° à chaque fois) ou un pentagone. Change le nombre de côtés et la durée du virage, puis teste !',
    'Make it draw an equilateral triangle (3 sides, 120° turn each time) or a pentagon. Change the number of sides and the turn duration, then test!'
  )
});

PROJECTS.push({
  id: 'bluetooth-car',
  lesson: 'motors',
  num: '08',
  accent: 'teal',
  icon: 'cpu',
  minutes: 60,
  level: T('متقدّم', 'Avancé', 'Advanced'),
  title: T('سيارة تُقاد بالهاتف عبر Bluetooth', 'Une voiture pilotée au téléphone par Bluetooth', 'A phone-controlled Bluetooth car'),
  summary: T(
    'أضف وحدة HC-05 إلى روبوتك، ثم أرسل أحرفًا من تطبيق الهاتف: F للأمام، B للخلف، L لليسار، R لليمين، S للتوقّف.',
    'Ajoute un module HC-05 à ton robot, puis envoie des lettres depuis une appli mobile : F pour avancer, B pour reculer, L pour gauche, R pour droite, S pour stop.',
    'Add an HC-05 module to your robot, then send letters from a phone app: F for forward, B for backward, L for left, R for right, S for stop.'
  ),
  components: [ 'Arduino UNO', 'L298N + 2 moteurs', 'HC-05 Bluetooth', T('مقاومتان 1kΩ و 2kΩ', 'Résistances 1 kΩ et 2 kΩ', '1 kΩ and 2 kΩ resistors'), T('بطارية 6–9V', 'Batterie 6–9 V', '6–9 V battery pack') ],
  steps: [
    { title: T('ركّب وحدة HC-05', 'Branche le module HC-05', 'Wire the HC-05 module'), text: T('VCC إلى 5V، GND إلى GND. طرف TXD للوحدة إلى D10 في الأردوينو، وطرف RXD إلى D11 عبر مقسّم جهد (1kΩ + 2kΩ) لخفض 5V إلى نحو 3.3V.', 'VCC sur 5 V, GND sur GND. TXD du module vers D10 de l’Arduino, et RXD vers D11 via un diviseur (1 kΩ + 2 kΩ) pour abaisser 5 V à environ 3,3 V.', 'VCC to 5 V, GND to GND. Module TXD to Arduino D10, and RXD to D11 through a divider (1 kΩ + 2 kΩ) to drop 5 V to about 3.3 V.') },
    { title: T('أكمل توصيل المحرّكات', 'Termine le câblage des moteurs', 'Finish the motor wiring'), text: T('نفس توصيل مشروع الروبوت المتحرّك: ENA→D9، IN1→D8، IN2→D7، IN3→D4، IN4→D2، ENB→D3، مع أرضي مشترك وتغذية خارجية.', 'Même câblage que le robot mobile : ENA→D9, IN1→D8, IN2→D7, IN3→D4, IN4→D2, ENB→D3, avec masse commune et alimentation externe.', 'Same wiring as the mobile robot: ENA→D9, IN1→D8, IN2→D7, IN3→D4, IN4→D2, ENB→D3, with common ground and external power.') },
    { title: T('اقترن بالهاتف', 'Appaire ton téléphone', 'Pair your phone'), text: T('ارفع الكود، ثم اقترن بالوحدة (كلمة السر غالبًا 1234 أو 0000) وافتح تطبيق Bluetooth Serial Terminal وأرسل الأحرف F وB وL وR وS.', 'Téléverse, appaire le module (mot de passe souvent 1234 ou 0000), ouvre une appli Terminal Bluetooth Série et envoie F, B, L, R, S.', 'Upload, pair with the module (password often 1234 or 0000), open a Bluetooth serial terminal app and send F, B, L, R, S.') }
  ],
  code: `#include <SoftwareSerial.h>

SoftwareSerial BT(10, 11);             // RX, TX
const int ENA = 9, IN1 = 8, IN2 = 7;   // Motor A (left)
const int ENB = 3, IN3 = 4, IN4 = 2;   // Motor B (right)

void setup() {
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  BT.begin(9600);
}

void moteurs(int in1, int in2, int in3, int in4, int vitesse) {
  digitalWrite(IN1, in1); digitalWrite(IN2, in2);
  digitalWrite(IN3, in3); digitalWrite(IN4, in4);
  analogWrite(ENA, vitesse); analogWrite(ENB, vitesse);
}

void loop() {
  if (BT.available()) {
    char c = BT.read();
    if      (c == 'F') moteurs(HIGH, LOW,  HIGH, LOW,  200); // forward
    else if (c == 'B') moteurs(LOW,  HIGH, LOW,  HIGH, 200); // backward
    else if (c == 'L') moteurs(LOW,  HIGH, HIGH, LOW,  180); // left
    else if (c == 'R') moteurs(HIGH, LOW,  LOW,  HIGH, 180); // right
    else if (c == 'S') moteurs(LOW,  LOW,  LOW,  LOW,  0);   // stop
  }
}`,
  challenge: T(
    'أضف سرعتين: اجعل الحرفين f و b يمثّلان سرعة هادئة (120) والحرفين F و B سرعة سريعة (220). أضف أيضًا حرف H لإطلاق جرس صغير (Buzzer) متّصل بالمنفذ D5.',
    'Ajoute deux vitesses : f et b pour une allure douce (120), F et B pour une allure rapide (220). Ajoute aussi H pour faire sonner un petit buzzer relié à D5.',
    'Add two speeds: f and b for a gentle pace (120), F and B for a fast pace (220). Also add H to beep a small buzzer connected to D5.'
  )
});
