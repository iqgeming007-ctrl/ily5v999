/* =========================================================
   ILY@5v999 — options panel, quick search, personal notes,
   fullscreen, sound effects, import/export, toast
   ========================================================= */
const DEFAULT_PREFS = {
  accent: 'orange',   // orange | teal | violet | ocean
  font: 'md',         // sm | md | lg
  motion: 'normal',   // normal | reduced
  simple: true,       // show "In plain words" callouts
  sound: true,        // subtle UI / quiz sound cues
  soundPack: 'studio' // studio | marimba | minimal
};

Object.assign(UI, {
  'top.search': T('بحث سريع', 'Recherche rapide', 'Quick search'),
  'top.notes': T('ملاحظاتي', 'Mes notes', 'My notes'),
  'top.fullscreen': T('ملء الشاشة', 'Plein écran', 'Fullscreen'),
  'top.exitFullscreen': T('إنهاء ملء الشاشة', 'Quitter le plein écran', 'Exit fullscreen'),
  'top.settings': T('الإعدادات والخيارات', 'Options et paramètres', 'Options & settings'),
  'ig.follow': T('تابعني على إنستغرام', 'Suivez-moi sur Instagram', 'Follow me on Instagram'),
  'dl.btn': T('تحميل التطبيق لويندوز', 'Télécharger pour Windows', 'Download for Windows'),
  'dl.short': T('تحميل التطبيق', 'Télécharger l’appli', 'Download app'),
  'dl.aria': T('تحميل ILY@5v999.exe لويندوز (نسخة تعمل دون إنترنت)', 'Télécharger ILY@5v999.exe pour Windows (version hors ligne)', 'Download ILY@5v999.exe for Windows (offline version)'),

  'opt.title': T('إعدادات وخيارات التطبيق', 'Options de l’application', 'App options'),
  'opt.sub': T('خصّص المظهر والأداء والبيانات حسب راحتك — تُحفظ اختياراتك تلقائيًا.', 'Personnalise l’apparence, l’expérience et tes données — tout est enregistré automatiquement.', 'Customize appearance, experience, and data — changes are saved automatically.'),
  'opt.secAppear': T('المظهر والقراءة', 'Apparence et lecture', 'Appearance & reading'),
  'opt.theme': T('الوضع', 'Thème', 'Theme'),
  'opt.themeLight': T('نهاري', 'Clair', 'Light'),
  'opt.themeDark': T('ليلي', 'Sombre', 'Dark'),
  'opt.accent': T('لون التمييز الأساسي', 'Couleur principale', 'Primary accent color'),
  'opt.accentOrange': T('برتقالي', 'Orange', 'Orange'),
  'opt.accentTeal': T('فيروزي', 'Turquoise', 'Teal'),
  'opt.accentViolet': T('بنفسجي', 'Violet', 'Violet'),
  'opt.accentOcean': T('أزرق', 'Bleu', 'Ocean'),
  'opt.font': T('حجم النص', 'Taille du texte', 'Text size'),
  'opt.fontSm': T('صغير', 'Petit', 'Small'),
  'opt.fontMd': T('عادي', 'Normal', 'Normal'),
  'opt.fontLg': T('كبير', 'Grand', 'Large'),

  'opt.secExp': T('التجربة والتعلّم', 'Expérience et apprentissage', 'Experience & learning'),
  'opt.sound': T('المؤثرات الصوتية', 'Effets sonores', 'Sound effects'),
  'opt.soundSub': T('أصوات احترافية ناعمة عند الضغط، التنقّل، الاختبارات ونسخ الكود', 'Sons professionnels doux pour les clics, quiz et copies', 'Polished tactile sounds for clicks, navigation, quizzes & copy'),
  'opt.soundPack': T('نمط الأصوات', 'Style sonore', 'Sound pack'),
  'opt.packStudio': T('ستوديو', 'Studio', 'Studio'),
  'opt.packMarimba': T('ماريمبا', 'Marimba', 'Marimba'),
  'opt.packMinimal': T('هادئ', 'Doux', 'Minimal'),
  'opt.testSound': T('تجربة', 'Tester', 'Preview'),
  'opt.motion': T('تقليل الحركة', 'Réduire les animations', 'Reduce motion'),
  'opt.motionSub': T('تعطيل الانتقالات والحركات لتسريع التصفح وراحة العين', 'Désactive les animations pour une lecture plus calme', 'Disables transitions and animations for calmer reading'),
  'opt.simple': T('إظهار صناديق «ببساطة»', 'Afficher les encarts « En clair »', 'Show “In plain words” boxes'),
  'opt.simpleSub': T('ملخص مبسّط يظهر تحت عنوان كل قسم داخل الدروس', 'Un résumé simple sous le titre de chaque section', 'A plain-words summary under each lesson section title'),
  'opt.on': T('مفعّل', 'Activé', 'On'),
  'opt.off': T('معطّل', 'Désactivé', 'Off'),

  'opt.secTools': T('الأدوات والبيانات', 'Outils et données', 'Tools & data'),
  'opt.print': T('طباعة / حفظ PDF', 'Imprimer / PDF', 'Print / Save PDF'),
  'opt.export': T('تصدير التقدّم', 'Exporter la progression', 'Export progress'),
  'opt.import': T('استيراد نسخة', 'Importer une sauvegarde', 'Import backup'),
  'opt.resetPrefs': T('إعادة ضبط الإعدادات', 'Réinitialiser les options', 'Reset options'),
  'opt.resetAll': T('مسح التقدّم', 'Effacer la progression', 'Reset progress'),
  'opt.importOk': T('تم استيراد بياناتك بنجاح!', 'Sauvegarde importée avec succès !', 'Backup imported successfully!'),
  'opt.importErr': T('الملف غير صالح أو تالف.', 'Fichier de sauvegarde invalide.', 'Invalid or corrupted backup file.'),
  'opt.exportOk': T('تم تنزيل نسخة من تقدّمك وملاحظاتك.', 'Sauvegarde téléchargée.', 'Backup file downloaded.'),
  'opt.prefsResetOk': T('تمت إعادة الإعدادات إلى الوضع الافتراضي.', 'Options rétablies par défaut.', 'Options restored to defaults.'),
  'opt.fsFallback': T('اضغط F11 لتفعيل ملء الشاشة في التطبيق.', 'Appuie sur F11 pour le plein écran.', 'Press F11 to toggle fullscreen.'),

  'opt.secKeys': T('اختصارات لوحة المفاتيح', 'Raccourcis clavier', 'Keyboard shortcuts'),
  'opt.keySearch': T('البحث السريع', 'Recherche rapide', 'Quick search'),
  'opt.keySettings': T('فتح الإعدادات', 'Ouvrir les options', 'Open options'),
  'opt.keyNotes': T('فتح الملاحظات', 'Ouvrir les notes', 'Open notes'),
  'opt.keyFull': T('ملء الشاشة', 'Plein écran', 'Fullscreen'),
  'opt.keyReload': T('إعادة التحميل', 'Recharger', 'Reload'),
  'opt.keyClose': T('إغلاق النافذة', 'Fermer la fenêtre', 'Close window'),

  'search.title': T('بحث سريع في التطبيق', 'Recherche rapide', 'Quick search'),
  'search.placeholder': T('ابحث عن درس، مشروع، مصطلح أو اختبار...', 'Cherche une leçon, un projet, un terme ou un quiz…', 'Search lessons, projects, glossary, or quizzes…'),
  'search.empty': T('لا توجد نتائج مطابقة لـ «{q}».', 'Aucun résultat pour « {q} ».', 'No matches for “{q}”.'),
  'search.hint': T('اكتب للبحث الفوري · Enter للفتح · Esc للإغلاق', 'Tape pour chercher · Entrée pour ouvrir · Échap pour fermer', 'Type to search · Enter to open · Esc to close'),
  'search.catLesson': T('درس', 'Leçon', 'Lesson'),
  'search.catProject': T('مشروع', 'Projet', 'Project'),
  'search.catQuiz': T('اختبار', 'Quiz', 'Quiz'),
  'search.catGlossary': T('مصطلح', 'Glossaire', 'Glossary'),

  'notes.title': T('ملاحظاتي الشخصية', 'Mes notes personnelles', 'Personal notes'),
  'notes.sub': T('سجّل أفكارك، أرقام المنافذ أو ملاحظاتك حول Arduino — تُحفظ تلقائيًا على هذا الجهاز.', 'Note tes idées, brochages ou rappels Arduino — sauvegardé automatiquement ici.', 'Jot down ideas, pinouts, or Arduino reminders — auto-saved on this device.'),
  'notes.placeholder': T('مثال:\n- SG90: سلك الإشارة → D9\n- لا تنسَ GND المشترك مع البطارية!', 'Exemple :\n- SG90 : fil signal → D9\n- Penser à la masse commune GND !', 'Example:\n- SG90: signal wire → D9\n- Remember common GND with the battery!'),
  'notes.saved': T('محفوظ تلقائيًا', 'Sauvegardé', 'Auto-saved'),
  'notes.chars': T('{n} حرف', '{n} caractères', '{n} chars'),
  'notes.copy': T('نسخ', 'Copier', 'Copy'),
  'notes.download': T('تحميل .txt', 'Télécharger .txt', 'Download .txt'),
  'notes.clear': T('مسح', 'Effacer', 'Clear'),
  'notes.clearConfirm': T('هل تريد مسح جميع ملاحظاتك الشخصية؟', 'Effacer toutes tes notes personnelles ?', 'Clear all your personal notes?'),
  'notes.copied': T('تم نسخ الملاحظات!', 'Notes copiées !', 'Notes copied!'),
  'notes.downloaded': T('تم حفظ ملف الملاحظات.', 'Fichier texte téléchargé.', 'Notes file downloaded.'),

  'tts.short': T('اقرأ بصوت', 'Écouter', 'Listen'),
  'tts.heroListen': T('اسمع الدرس', 'Écouter la leçon', 'Listen to the lesson'),
  'tts.btn': T('اقرأ الصفحة كاملة بصوت', 'Lire toute la page', 'Read entire page aloud'),
  'tts.btnTip': T('اقرأ كل محتوى الصفحة الحالية بصوت مسموع', 'Lire tout le contenu affiché', 'Read all page content aloud'),
  'tts.playing': T('جاري القراءة…', 'Lecture en cours…', 'Reading aloud…'),
  'tts.paused': T('متوقّف مؤقتًا', 'En pause', 'Paused'),
  'tts.pause': T('إيقاف مؤقت', 'Pause', 'Pause'),
  'tts.resume': T('متابعة', 'Reprendre', 'Resume'),
  'tts.stop': T('إيقاف', 'Arrêter', 'Stop'),
  'tts.prev': T('الجملة السابقة', 'Phrase précédente', 'Previous sentence'),
  'tts.next': T('الجملة التالية', 'Phrase suivante', 'Next sentence'),
  'tts.speed': T('سرعة القراءة', 'Vitesse de lecture', 'Reading speed'),
  'tts.loading': T('جاري تجهيز الصوت…', 'Préparation de la voix…', 'Preparing the voice…'),
  'tts.neural': T('صوت طبيعي مدمج', 'Voix naturelle intégrée', 'Built-in natural voice'),
  'tts.builtin': T('صوت مدمج', 'Voix intégrée', 'Built-in voice'),
  'tts.engineError': T(
    'تعذّر تشغيل الصوت المدمج. تأكّد من أن ملفات التطبيق كاملة.',
    'Impossible de démarrer la voix intégrée. Vérifie que les fichiers de l’application sont complets.',
    'Could not start the built-in voice. Make sure the app files are complete.'
  ),
  'tts.empty': T('لا يوجد نص للقراءة في هذه الصفحة.', 'Aucun texte à lire sur cette page.', 'No readable text on this page.'),
  'tts.unsupported': T('القراءة الصوتية غير مدعومة في هذا المتصفّح.', 'La lecture vocale n’est pas prise en charge.', 'Text-to-speech is not supported here.'),
  'tts.noVoice': T(
    'لا يوجد صوت مثبّت للغة «{lang}» على جهازك، وتعذّر تشغيل الصوت المدمج. أضِفه من: إعدادات Windows ← الوقت واللغة ← الكلام (Speech).',
    'Aucune voix « {lang} » installée sur Windows et la voix intégrée n’a pas pu démarrer. Ajoute-la dans : Paramètres → Heure et langue → Voix.',
    'No “{lang}” voice installed on Windows and the built-in voice could not start. Add it in: Settings → Time & language → Speech.'
  ),
  'tts.langAr': T('العربية', 'Arabe', 'Arabic'),
  'tts.langMa': T('الدارجة المغربية / العربية', 'Darija / Arabe', 'Darija / Arabic'),
  'tts.langFr': T('الفرنسية', 'Français', 'French'),
  'tts.langEn': T('الإنجليزية', 'Anglais', 'English')
});

/* ---------- Studio-grade Web Audio Sound Engine (no external files) ---------- */
let _audioCtx = null;
let _audioBus = null;
let _reverbNode = null;
let _noiseBuf = null;

function ensureAudioEngine() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!_audioCtx) {
    _audioCtx = new AudioCtx();

    // Gentle master compressor so layered chords stay warm and never clip
    const comp = _audioCtx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.14;

    const master = _audioCtx.createGain();
    master.gain.value = 0.88;
    comp.connect(master);
    master.connect(_audioCtx.destination);
    _audioBus = comp;

    // Soft stereo room convolution impulse (0.42s, warm filtered tail)
    try {
      const len = Math.floor(_audioCtx.sampleRate * 0.42);
      const ir = _audioCtx.createBuffer(2, len, _audioCtx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / len;
          const env = Math.pow(1 - t, 3.4);
          const raw = (Math.random() * 2 - 1) * env;
          lp = lp * 0.62 + raw * 0.38;
          d[i] = lp * 0.55;
        }
      }
      const conv = _audioCtx.createConvolver();
      conv.buffer = ir;
      const wet = _audioCtx.createGain();
      wet.gain.value = 0.24;
      conv.connect(wet);
      wet.connect(_audioBus);
      _reverbNode = conv;
    } catch (err) { _reverbNode = null; }

    // Reusable noise buffer for woody/tactile transients & airy whooshes
    const nLen = Math.floor(_audioCtx.sampleRate * 0.35);
    _noiseBuf = _audioCtx.createBuffer(1, nLen, _audioCtx.sampleRate);
    const nd = _noiseBuf.getChannelData(0);
    for (let i = 0; i < nLen; i++) nd[i] = Math.random() * 2 - 1;
  }
  if (_audioCtx.state === 'suspended') _audioCtx.resume();
  return _audioCtx;
}

function playTone(kind = 'click') {
  if (!state.prefs || !state.prefs.sound) return;
  try {
    const ctx = ensureAudioEngine();
    if (!ctx || !_audioBus) return;
    const pack = state.prefs.soundPack || 'studio';
    const volScale = pack === 'minimal' ? 0.52 : 1.0;
    const now = ctx.currentTime;

    const connectOut = (node, wetAmt = 0) => {
      node.connect(_audioBus);
      if (wetAmt > 0 && _reverbNode) {
        const s = ctx.createGain();
        s.gain.value = wetAmt;
        node.connect(s);
        s.connect(_reverbNode);
      }
    };

    // Pure harmonic voice with optional pitch sweep, lowpass filter & reverb send
    const voice = (freq, start, dur, opts = {}) => {
      const {
        type = 'sine', gain = 0.12, endFreq = null,
        attack = 0.005, lp = 6000, wet = 0.18, detune = 0
      } = opts;
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = type;
      osc.detune.value = detune;
      osc.frequency.setValueAtTime(Math.max(40, freq), now + start);
      if (endFreq != null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + start + dur);
      }
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(lp, now + start);
      g.gain.setValueAtTime(0.0001, now + start);
      g.gain.linearRampToValueAtTime(gain * volScale, now + start + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(flt);
      flt.connect(g);
      connectOut(g, wet);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.04);
    };

    // Filtered noise burst for realistic tactile clicks / switch snaps / air puffs
    const noise = (start, dur, opts = {}) => {
      if (!_noiseBuf) return;
      const { freq = 1800, endFreq = null, Q = 1.6, gain = 0.07, type = 'bandpass', wet = 0.08 } = opts;
      const src = ctx.createBufferSource();
      src.buffer = _noiseBuf;
      const flt = ctx.createBiquadFilter();
      flt.type = type;
      flt.Q.value = Q;
      flt.frequency.setValueAtTime(freq, now + start);
      if (endFreq != null) flt.frequency.exponentialRampToValueAtTime(Math.max(80, endFreq), now + start + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + start);
      g.gain.linearRampToValueAtTime(gain * volScale, now + start + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      src.connect(flt);
      flt.connect(g);
      connectOut(g, wet);
      src.start(now + start);
      src.stop(now + start + dur + 0.02);
    };

    // Rich instrument note builders
    const bell = (freq, start, dur, gain = 0.1, wet = 0.45) => {
      voice(freq, start, dur, { type: 'sine', gain, attack: 0.004, lp: 5800, wet });
      voice(freq * 2, start, dur * 0.55, { type: 'sine', gain: gain * 0.28, attack: 0.004, lp: 7200, wet: wet * 0.8 });
      voice(freq * 3.01, start, dur * 0.24, { type: 'sine', gain: gain * 0.09, attack: 0.003, lp: 8000, wet: wet * 0.6 });
    };

    const marimba = (freq, start, dur, gain = 0.13, wet = 0.35) => {
      voice(freq, start, dur, { type: 'sine', gain, attack: 0.003, lp: 3200, wet });
      voice(freq * 3.98, start, Math.min(dur * 0.28, 0.075), { type: 'sine', gain: gain * 0.22, attack: 0.002, lp: 4500, wet: wet * 0.5 });
      noise(start, 0.014, { freq: freq * 2.2, Q: 2.6, gain: gain * 0.18, wet: 0.05 });
    };

    const note = (freq, start, dur, gain = 0.11, wet = 0.4) => {
      if (pack === 'marimba') marimba(freq, start, dur, gain * 1.15, wet);
      else if (pack === 'minimal') voice(freq, start, dur * 0.85, { type: 'sine', gain: gain * 0.85, attack: 0.008, lp: 2800, wet: 0.25 });
      else bell(freq, start, dur, gain, wet);
    };

    switch (kind) {
      case 'click':
        if (pack === 'minimal') {
          voice(540, 0, 0.036, { gain: 0.06, endFreq: 310, lp: 2400, wet: 0.06 });
          noise(0, 0.01, { freq: 2400, Q: 2.4, gain: 0.035, wet: 0 });
        } else if (pack === 'marimba') {
          marimba(392, 0, 0.09, 0.09, 0.18);
        } else {
          // Luxury "thock + glass tap"
          voice(310, 0, 0.048, { type: 'sine', gain: 0.11, endFreq: 135, attack: 0.002, lp: 1600, wet: 0.1 });
          voice(1480, 0, 0.032, { type: 'sine', gain: 0.032, endFreq: 980, attack: 0.002, lp: 4800, wet: 0.14 });
          noise(0, 0.012, { freq: 2800, endFreq: 1100, Q: 1.8, gain: 0.065, wet: 0.04 });
        }
        break;

      case 'toggle':
        if (pack === 'minimal') {
          voice(680, 0, 0.035, { gain: 0.055, endFreq: 480, wet: 0.08 });
        } else if (pack === 'marimba') {
          marimba(523.25, 0, 0.075, 0.085, 0.2);
          marimba(659.25, 0.025, 0.075, 0.06, 0.22);
        } else {
          // Crisp tactile switch snap
          noise(0, 0.011, { freq: 3400, endFreq: 1400, Q: 2.2, gain: 0.075, wet: 0.05 });
          voice(420, 0, 0.04, { gain: 0.095, endFreq: 210, lp: 2200, wet: 0.12 });
          voice(980, 0.018, 0.045, { gain: 0.045, endFreq: 1240, lp: 4800, wet: 0.18 });
        }
        break;

      case 'nav':
        // Silky airy whoosh + soft musical fifth
        noise(0, 0.085, { freq: 700, endFreq: 2400, Q: 1.4, gain: pack === 'minimal' ? 0.018 : 0.042, wet: 0.25 });
        note(587.33, 0, 0.14, 0.075, 0.38);
        note(880.0, 0.045, 0.2, 0.065, 0.44);
        break;

      case 'select':
        // Glass droplet / kalimba chime
        note(659.25, 0, 0.16, 0.095, 0.42);
        note(987.77, 0.05, 0.24, 0.09, 0.48);
        break;

      case 'tick':
        // Apple Watch Digital Crown precision detent
        noise(0, 0.008, { freq: 3800, Q: 3.0, gain: 0.042, wet: 0.02 });
        voice(780, 0, 0.018, { gain: 0.036, endFreq: 520, lp: 3600, wet: 0.04 });
        break;

      case 'copy':
        // Sparkling confirmation chime
        note(783.99, 0, 0.18, 0.095, 0.45);
        note(987.77, 0.05, 0.22, 0.09, 0.48);
        note(1174.66, 0.1, 0.3, 0.085, 0.52);
        break;

      case 'correct':
        // Joyful major-9th ascending chime (warm & motivating)
        note(523.25, 0.0, 0.26, 0.11, 0.42);
        note(659.25, 0.065, 0.28, 0.11, 0.46);
        note(783.99, 0.13, 0.32, 0.11, 0.5);
        note(987.77, 0.195, 0.46, 0.10, 0.58);
        break;

      case 'wrong':
        // Polite muted wooden low double-tap (never harsh!)
        voice(220, 0, 0.16, { type: 'triangle', gain: 0.11, endFreq: 196, attack: 0.006, lp: 620, wet: 0.18 });
        voice(174.61, 0.11, 0.24, { type: 'triangle', gain: 0.11, endFreq: 146.83, attack: 0.006, lp: 540, wet: 0.22 });
        noise(0, 0.02, { freq: 520, Q: 2.0, gain: 0.035, wet: 0.06 });
        break;

      case 'finish':
        // Studio victory fanfare shimmer
        note(523.25, 0.0, 0.38, 0.11, 0.48);
        note(659.25, 0.09, 0.42, 0.11, 0.52);
        note(783.99, 0.18, 0.48, 0.115, 0.55);
        note(1046.5, 0.27, 0.72, 0.125, 0.65);
        voice(523.25, 0.27, 0.65, { type: 'sine', gain: 0.055, attack: 0.04, lp: 1800, wet: 0.6, detune: -5 });
        voice(783.99, 0.27, 0.65, { type: 'sine', gain: 0.045, attack: 0.04, lp: 2200, wet: 0.6, detune: 5 });
        break;

      default:
        voice(360, 0, 0.045, { gain: 0.09, endFreq: 180, wet: 0.1 });
        break;
    }
  } catch (err) { /* audio blocked or unavailable */ }
}

/* ---------- global click / navigation / slider sound hooks ---------- */
(function bindGlobalClickSounds() {
  let _lastTick = 0;
  document.addEventListener('pointerdown', (e) => {
    const target = e.target;
    if (!target || !target.closest) return;
    const hit = target.closest('button, a, summary, [role="button"], [role="switch"], [role="tab"], .wire-row, .wire-hit, .pin-btn, .project-card, .search-item, select, label.lang-switch');
    if (!hit) return;
    if (hit.disabled || hit.getAttribute('aria-disabled') === 'true') return;
    // Skip elements that immediately play dedicated feedback chimes or toggle sound itself
    if (hit.matches('[data-opt], [data-copy], .copy-btn, .code-copy, [data-pref-toggle], [data-set-theme], [data-set-pref], [data-opt-act="export"], [data-opt-act="import"], [data-opt-act="reset-prefs"], [data-notes-act="copy"], [data-notes-act="download"], [data-notes-act="clear"], .preset-btn, #servoRunBtn, #motorDemoBtn, #wheelDemoBtn, #barDemoBtn, #ttsBtn, #motorDpad [data-move], [data-motor-dir]')) return;
    if (hit.matches('select, label.lang-switch')) return; // handled on change
    if (hit.matches('a, .side-link, .brand, .mobile-brand, .footer-links a')) {
      playTone('nav');
    } else if (hit.matches('#themeBtn, #fullBtn, #settingsBtn, #searchBtn, #notesBtn, .filter-chip, .section-tab, .opt-swatch')) {
      playTone('toggle');
    } else {
      playTone('click');
    }
  }, true);

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el && el.tagName === 'SELECT') playTone('select');
  }, true);

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (!el || el.type !== 'range') return;
    // Simulators have dedicated realistic servo/motor audio engines
    if (el.id === 'servoSlider' || el.id === 'motorSpeed' || el.id === 'motorSpeedA' || el.id === 'motorSpeedB') return;
    const now = performance.now();
    if (now - _lastTick > 65) {
      _lastTick = now;
      playTone('tick');
    }
  }, true);
})();

/* ---------- AAA Physical-Modeling Robotics Simulator Sound Engine ---------- */
const simAudio = (() => {
  let _lastServoTime = 0;
  let _motorRig = null;
  let _lastMotion = 'stop';
  let _softCurve = null;

  function enabled() {
    return !!(state.prefs && state.prefs.sound);
  }
  function volMul() {
    return (state.prefs && state.prefs.soundPack === 'minimal') ? 0.45 : 1.0;
  }

  // Warm analog saturation curve (softens harsh digital harmonics into physical plastic/metal warmth)
  function getSoftCurve(ctx) {
    if (_softCurve) return _softCurve;
    const n = 512;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * 1.9) / Math.tanh(1.9);
    }
    _softCurve = curve;
    return curve;
  }

  /* ---- SG90 Micro-Servo: AM nylon gear chatter + body formants + spring-damped latch ---- */
  function servoMove(oldAngle, newAngle, opts = {}) {
    if (!enabled()) return;
    const delta = Math.abs(newAngle - oldAngle);
    if (delta < 2 && !opts.force) return;
    const nowMs = performance.now();
    const isDrag = !!opts.drag;
    if (isDrag && nowMs - _lastServoTime < 72) return;
    _lastServoTime = nowMs;

    try {
      const ctx = ensureAudioEngine();
      if (!ctx || !_audioBus) return;
      const now = ctx.currentTime;
      const mul = volMul();
      const opening = newAngle > oldAngle;
      const dur = isDrag
        ? 0.082
        : Math.max(0.16, Math.min(0.48, 0.11 + (delta / 180) * 0.37));

      // Warm saturation bus for the servo housing
      const shaper = ctx.createWaveShaper();
      shaper.curve = getSoftCurve(ctx);
      const bus = ctx.createGain();
      bus.gain.setValueAtTime(0.0001, now);
      // Natural S-curve acceleration & deceleration envelope
      const peak = (isDrag ? 0.055 : 0.095) * mul;
      bus.gain.linearRampToValueAtTime(peak, now + Math.min(0.025, dur * 0.18));
      bus.gain.setValueAtTime(peak * 0.94, now + dur * 0.68);
      bus.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.035);

      shaper.connect(bus);
      bus.connect(_audioBus);
      if (_reverbNode) {
        const send = ctx.createGain();
        send.gain.value = 0.14;
        bus.connect(send);
        send.connect(_reverbNode);
      }

      // Layer 1: Micro-DC core rotor + nylon gear harmonic
      const rotor = ctx.createOscillator();
      const gear = ctx.createOscillator();
      rotor.type = 'triangle';
      gear.type = 'sawtooth';
      const f0 = opening ? 245 + oldAngle * 0.55 : 310 + oldAngle * 0.55;
      const f1 = opening ? 315 + newAngle * 0.6 : 230 + newAngle * 0.55;
      rotor.frequency.setValueAtTime(f0, now);
      rotor.frequency.exponentialRampToValueAtTime(Math.max(80, f1), now + dur);
      gear.frequency.setValueAtTime(f0 * 2.52, now);
      gear.frequency.exponentialRampToValueAtTime(Math.max(160, f1 * 2.52), now + dur);

      // Authentic AM gear-teeth chatter LFO (42–58Hz inside SG90 casing!)
      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      const modGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(opening ? 44 : 38, now);
      lfo.frequency.linearRampToValueAtTime(opening ? 58 : 34, now + dur);
      lfoDepth.gain.value = 0.28;
      modGain.gain.value = 0.72;
      lfo.connect(lfoDepth);
      lfoDepth.connect(modGain.gain);

      // Three acoustic formants mimicking a hollow blue plastic servo shell
      const formBody = ctx.createBiquadFilter();
      formBody.type = 'bandpass';
      formBody.frequency.setValueAtTime(560, now);
      formBody.Q.value = 2.1;

      const formWhine = ctx.createBiquadFilter();
      formWhine.type = 'bandpass';
      formWhine.frequency.setValueAtTime(opening ? 1280 : 1080, now);
      formWhine.frequency.linearRampToValueAtTime(opening ? 1560 : 940, now + dur);
      formWhine.Q.value = 2.8;

      const rMix = ctx.createGain(); rMix.gain.value = 0.8;
      const gMix = ctx.createGain(); gMix.gain.value = 0.42;

      rotor.connect(rMix);
      gear.connect(gMix);
      rMix.connect(modGain);
      gMix.connect(modGain);
      modGain.connect(formBody);
      modGain.connect(formWhine);
      formBody.connect(shaper);
      formWhine.connect(shaper);

      rotor.start(now); gear.start(now); lfo.start(now);
      rotor.stop(now + dur + 0.05); gear.stop(now + dur + 0.05); lfo.stop(now + dur + 0.05);

      // Layer 2: Crisp nylon tooth friction noise texture
      if (_noiseBuf) {
        const src = ctx.createBufferSource();
        src.buffer = _noiseBuf;
        src.loop = true;
        const nf = ctx.createBiquadFilter();
        nf.type = 'bandpass';
        nf.frequency.setValueAtTime(opening ? 2550 : 2100, now);
        nf.Q.value = 3.6;
        const ng = ctx.createGain();
        ng.gain.value = 0.24;
        src.connect(nf);
        nf.connect(ng);
        ng.connect(modGain);
        src.start(now);
        src.stop(now + dur + 0.05);
      }

      // Layer 3: Spring-damped parking barrier arm stop bounce at 0°, 90°, 180°
      if (!isDrag && (newAngle === 0 || newAngle === 90 || newAngle === 180)) {
        const hit = (tOff, fStart, fEnd, lvl) => {
          const at = now + dur - 0.012 + tOff;
          const o = ctx.createOscillator();
          const og = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(fStart, at);
          o.frequency.exponentialRampToValueAtTime(fEnd, at + 0.055);
          og.gain.setValueAtTime(0.0001, at);
          og.gain.linearRampToValueAtTime(lvl * mul, at + 0.003);
          og.gain.exponentialRampToValueAtTime(0.0001, at + 0.068);
          o.connect(og);
          og.connect(_audioBus);
          if (_reverbNode) {
            const ws = ctx.createGain();
            ws.gain.value = 0.22;
            og.connect(ws);
            ws.connect(_reverbNode);
          }
          o.start(at);
          o.stop(at + 0.085);
        };
        hit(0, newAngle === 0 ? 225 : 310, 72, 0.115);      // Primary seat latch
        hit(0.036, newAngle === 0 ? 185 : 240, 88, 0.042);  // Tiny realistic spring bounce
      }
    } catch (err) { /* ignore */ }
  }

  /* ---- Friendly futuristic Robot Boot / Sleep chimes (Vector / Wall-E inspired) ---- */
  function simStart() {
    if (!enabled()) return;
    try {
      const ctx = ensureAudioEngine();
      if (!ctx || !_audioBus) return;
      const now = ctx.currentTime;
      const mul = volMul();
      const seq = [
        [392.00, 0.00, 0.18, 0.075],
        [523.25, 0.06, 0.20, 0.085],
        [659.25, 0.12, 0.24, 0.095],
        [1046.5, 0.19, 0.42, 0.105]
      ];
      seq.forEach(([f, dt, d, lvl]) => {
        const o = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o2.type = 'triangle';
        o.frequency.setValueAtTime(f, now + dt);
        o2.frequency.setValueAtTime(f * 2, now + dt);
        const og2 = ctx.createGain();
        og2.gain.value = 0.22;
        g.gain.setValueAtTime(0.0001, now + dt);
        g.gain.linearRampToValueAtTime(lvl * mul, now + dt + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dt + d);
        o.connect(g); o2.connect(og2); og2.connect(g);
        g.connect(_audioBus);
        if (_reverbNode) {
          const w = ctx.createGain(); w.gain.value = 0.36;
          g.connect(w); w.connect(_reverbNode);
        }
        o.start(now + dt); o2.start(now + dt);
        o.stop(now + dt + d + 0.04); o2.stop(now + dt + d + 0.04);
      });
    } catch (err) { /* ignore */ }
  }

  function simStop() {
    if (!enabled()) return;
    try {
      const ctx = ensureAudioEngine();
      if (!ctx || !_audioBus) return;
      const now = ctx.currentTime;
      const mul = volMul();
      [[783.99, 0.00, 0.22], [587.33, 0.065, 0.24], [392.00, 0.135, 0.34]].forEach(([f, dt, d]) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, now + dt);
        o.frequency.exponentialRampToValueAtTime(f * 0.96, now + dt + d);
        g.gain.setValueAtTime(0.0001, now + dt);
        g.gain.linearRampToValueAtTime(0.075 * mul, now + dt + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dt + d);
        o.connect(g);
        g.connect(_audioBus);
        if (_reverbNode) {
          const w = ctx.createGain(); w.gain.value = 0.32;
          g.connect(w); w.connect(_reverbNode);
        }
        o.start(now + dt);
        o.stop(now + dt + d + 0.04);
      });
    } catch (err) { /* ignore */ }
  }

  /* ---- Crisp magnetic L298N H-bridge relay clack ---- */
  function motorRelay() {
    if (!enabled()) return;
    try {
      const ctx = ensureAudioEngine();
      if (!ctx || !_audioBus) return;
      const now = ctx.currentTime;
      const mul = volMul();
      if (_noiseBuf) {
        const src = ctx.createBufferSource();
        src.buffer = _noiseBuf;
        const flt = ctx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.setValueAtTime(1950, now);
        flt.Q.value = 2.8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.095 * mul, now + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
        src.connect(flt);
        flt.connect(g);
        g.connect(_audioBus);
        src.start(now);
        src.stop(now + 0.028);
      }
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(340, now);
      o.frequency.exponentialRampToValueAtTime(95, now + 0.032);
      og.gain.setValueAtTime(0.0001, now);
      og.gain.linearRampToValueAtTime(0.08 * mul, now + 0.003);
      og.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
      o.connect(og);
      og.connect(_audioBus);
      o.start(now);
      o.stop(now + 0.048);
    } catch (err) { /* ignore */ }
  }

  /* ---- Physical-modeled Twin Brushed TT Gear-Motors + RPM Brush Hiss + PWM ---- */
  function ensureMotorRig() {
    if (_motorRig) return _motorRig;
    const ctx = ensureAudioEngine();
    if (!ctx || !_audioBus) return null;

    const shaper = ctx.createWaveShaper();
    shaper.curve = getSoftCurve(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 680;
    filter.Q.value = 1.6;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    shaper.connect(filter);
    filter.connect(master);
    master.connect(_audioBus);

    const makeMotor = (panVal) => {
      const sub = ctx.createOscillator();     // Smooth chassis body hum
      const mesh = ctx.createOscillator();    // Gearbox tooth whine (~2.95x)
      sub.type = 'triangle';
      mesh.type = 'sine';
      sub.frequency.value = 78;
      mesh.frequency.value = 230;

      const subG = ctx.createGain(); subG.gain.value = 0.72;
      const meshG = ctx.createGain(); meshG.gain.value = 0.24;

      const outG = ctx.createGain();
      outG.gain.value = 0.0001;

      sub.connect(subG); subG.connect(outG);
      mesh.connect(meshG); meshG.connect(outG);

      // Subtle commutator brush friction noise per wheel
      let brushFlt = null, brushG = null;
      if (_noiseBuf) {
        const bSrc = ctx.createBufferSource();
        bSrc.buffer = _noiseBuf;
        bSrc.loop = true;
        brushFlt = ctx.createBiquadFilter();
        brushFlt.type = 'bandpass';
        brushFlt.frequency.value = 1200;
        brushFlt.Q.value = 2.6;
        brushG = ctx.createGain();
        brushG.gain.value = 0.14;
        bSrc.connect(brushFlt);
        brushFlt.connect(brushG);
        brushG.connect(outG);
        bSrc.start();
      }

      let dest = outG;
      if (ctx.createStereoPanner) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = panVal;
        outG.connect(pan);
        dest = pan;
      }
      dest.connect(shaper);
      sub.start();
      mesh.start();
      return { sub, mesh, brushFlt, g: outG };
    };

    // Authentic subtle Arduino UNO 490Hz PWM carrier whisper
    const pwmOsc = ctx.createOscillator();
    pwmOsc.type = 'sine';
    pwmOsc.frequency.value = 490;
    const pwmGain = ctx.createGain();
    pwmGain.gain.value = 0.0001;
    pwmOsc.connect(pwmGain);
    pwmGain.connect(_audioBus);
    pwmOsc.start();

    const left = makeMotor(-0.55);
    const right = makeMotor(0.55);
    _motorRig = { ctx, left, right, pwmOsc, pwmGain, filter, master };
    return _motorRig;
  }

  function motorUpdate(snap) {
    if (!snap) return;
    const active = enabled() && (snap.aSpeed > 0 || snap.bSpeed > 0) && snap.motion !== 'stop';
    if (snap.motion !== _lastMotion) {
      if (_lastMotion !== 'stop' || active) motorRelay();
      _lastMotion = snap.motion;
    }
    if (!active) {
      if (_motorRig) {
        const now = _motorRig.ctx.currentTime;
        // Authentic mechanical coasting spin-down inertia
        _motorRig.master.gain.setTargetAtTime(0.0001, now, 0.14);
        _motorRig.pwmGain.gain.setTargetAtTime(0.0001, now, 0.06);
        _motorRig.left.sub.frequency.setTargetAtTime(42, now, 0.2);
        _motorRig.right.sub.frequency.setTargetAtTime(44, now, 0.2);
        _motorRig.left.mesh.frequency.setTargetAtTime(124, now, 0.2);
        _motorRig.right.mesh.frequency.setTargetAtTime(130, now, 0.2);
      }
      return;
    }
    try {
      const rig = ensureMotorRig();
      if (!rig) return;
      const now = rig.ctx.currentTime;
      const mul = volMul();
      const aNorm = snap.aSpeed / 255;
      const bNorm = snap.bSpeed / 255;
      const maxNorm = Math.max(aNorm, bNorm);

      // Slight character difference between forward & reverse gear meshing
      const aDirMul = snap.aDir === 'backward' ? 0.89 : 1.0;
      const bDirMul = snap.bDir === 'backward' ? 0.89 : 1.0;

      const aBase = (68 + aNorm * 142) * aDirMul;
      const bBase = (71 + bNorm * 145) * bDirMul;

      rig.left.sub.frequency.setTargetAtTime(aBase, now, 0.055);
      rig.right.sub.frequency.setTargetAtTime(bBase, now, 0.055);
      rig.left.mesh.frequency.setTargetAtTime(aBase * 2.95, now, 0.055);
      rig.right.mesh.frequency.setTargetAtTime(bBase * 2.98, now, 0.055);

      if (rig.left.brushFlt) rig.left.brushFlt.frequency.setTargetAtTime(800 + aNorm * 1850, now, 0.06);
      if (rig.right.brushFlt) rig.right.brushFlt.frequency.setTargetAtTime(820 + bNorm * 1900, now, 0.06);

      rig.left.g.gain.setTargetAtTime(aNorm > 0 ? (0.065 + aNorm * 0.085) : 0.0001, now, 0.05);
      rig.right.g.gain.setTargetAtTime(bNorm > 0 ? (0.065 + bNorm * 0.085) : 0.0001, now, 0.05);

      rig.filter.frequency.setTargetAtTime(360 + maxNorm * 1050, now, 0.06);
      rig.master.gain.setTargetAtTime((0.46 + maxNorm * 0.42) * mul, now, 0.06);

      // Soft Arduino 490Hz PWM whisper peaking around 50% duty cycle
      const midDuty = Math.sin(maxNorm * Math.PI);
      rig.pwmOsc.frequency.setTargetAtTime(472 + maxNorm * 42, now, 0.06);
      rig.pwmGain.gain.setTargetAtTime(midDuty * 0.012 * mul, now, 0.06);
    } catch (err) { /* ignore */ }
  }

  function stopAll() {
    _lastMotion = 'stop';
    if (_motorRig) {
      try {
        const now = _motorRig.ctx.currentTime;
        _motorRig.master.gain.setTargetAtTime(0.0001, now, 0.04);
        _motorRig.pwmGain.gain.setTargetAtTime(0.0001, now, 0.03);
      } catch (err) { /* ignore */ }
    }
  }

  return { servoMove, simStart, simStop, motorRelay, motorUpdate, stopAll };
})();

/* ---------- toast notifications ---------- */
let _toastTimer = null;
function showToast(message, icon = 'info') {
  const root = $('#toastRoot');
  if (!root) return;
  root.innerHTML = `<div class="toast-pill">${I(icon)}<span>${esc(message)}</span></div>`;
  root.classList.add('is-show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    root.classList.remove('is-show');
  }, icon === 'alert' ? 5200 : 2400);
}

/* ---------- fullscreen ---------- */
function toggleFullscreen() {
  const doc = document;
  if (!doc.fullscreenElement) {
    const el = doc.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => showToast(t('opt.fsFallback'), 'info'));
    } else {
      showToast(t('opt.fsFallback'), 'info');
    }
  } else if (doc.exitFullscreen) {
    doc.exitFullscreen().catch(() => {});
  }
}

/* ---------- export / import progress ---------- */
function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportProgress() {
  const payload = {
    app: 'ILY@5v999',
    version: 1,
    exportedAt: new Date().toISOString(),
    lang: state.lang,
    theme: state.theme,
    prefs: state.prefs,
    progress: state.progress,
    notes: state.notes || ''
  };
  const dateStr = new Date().toISOString().slice(0, 10);
  downloadTextFile(`ILY@5v999-backup-${dateStr}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
  playTone('copy');
  showToast(t('opt.exportOk'), 'download');
}

function importProgressFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || ''));
      if (!data || typeof data !== 'object' || !data.progress) throw new Error('bad');
      if (['ar', 'ma', 'fr', 'en'].includes(data.lang)) state.lang = data.lang;
      if (['light', 'dark'].includes(data.theme)) state.theme = data.theme;
      if (data.prefs && typeof data.prefs === 'object') {
        if (['orange', 'teal', 'violet', 'ocean'].includes(data.prefs.accent)) state.prefs.accent = data.prefs.accent;
        if (['sm', 'md', 'lg'].includes(data.prefs.font)) state.prefs.font = data.prefs.font;
        if (['normal', 'reduced'].includes(data.prefs.motion)) state.prefs.motion = data.prefs.motion;
        if (typeof data.prefs.simple === 'boolean') state.prefs.simple = data.prefs.simple;
        if (['studio', 'marimba', 'minimal'].includes(data.prefs.soundPack)) state.prefs.soundPack = data.prefs.soundPack;
        if (typeof data.prefs.sound === 'boolean') state.prefs.sound = data.prefs.sound;
      }
      if (data.progress.lessons) {
        state.progress.lessons.servo = !!data.progress.lessons.servo;
        state.progress.lessons.motors = !!data.progress.lessons.motors;
      }
      if (data.progress.quiz) {
        Object.keys(state.progress.quiz).forEach(id => {
          const q = data.progress.quiz[id];
          if (q) {
            state.progress.quiz[id].best = typeof q.best === 'number' ? q.best : null;
            state.progress.quiz[id].attempts = typeof q.attempts === 'number' ? q.attempts : 0;
          }
        });
      }
      if (typeof data.notes === 'string') state.notes = data.notes;
      persist();
      renderApp({ preserveScroll: true });
      playTone('correct');
      showToast(t('opt.importOk'), 'checkCircle');
    } catch (err) {
      playTone('wrong');
      showToast(t('opt.importErr'), 'alert');
    }
  };
  reader.readAsText(file);
}

/* ---------- preference setter ---------- */
function setPref(key, value) {
  if (!(key in DEFAULT_PREFS)) return;
  state.prefs[key] = value;
  persist();
  applyDocAttrs();
  if (key === 'sound' && value) playTone('select');
  else if (key === 'sound' && !value && typeof simAudio !== 'undefined') simAudio.stopAll();
  else if (key === 'soundPack') playTone('correct');
  else if (key !== 'sound') playTone('toggle');
  if (state.overlay === 'settings') renderOverlay();
}

function resetPrefs() {
  state.prefs = Object.assign({}, DEFAULT_PREFS);
  persist();
  applyDocAttrs();
  renderTopbar(topbarInfo(getRoute()));
  if (state.overlay === 'settings') renderOverlay();
  playTone('click');
  showToast(t('opt.prefsResetOk'), 'rotate');
}

/* ---------- quick search index ---------- */
function buildSearchIndex() {
  const items = [];
  if (typeof LESSONS !== 'undefined') {
    Object.keys(LESSONS).forEach(id => {
      const les = LESSONS[id];
      items.push({
        kind: 'lesson',
        badge: t('search.catLesson'),
        icon: id === 'servo' ? 'servo' : 'motor',
        title: `${les.num || ''} · ${L(les.title)}`.replace(/^\s*·\s*/, ''),
        sub: L(les.subtitle || ''),
        action: () => { location.hash = `#/lesson/${id}`; }
      });
    });
  }
  if (typeof PROJECTS !== 'undefined' && Array.isArray(PROJECTS)) {
    PROJECTS.forEach(p => {
      items.push({
        kind: 'project',
        badge: t('search.catProject'),
        icon: p.icon || 'projects',
        title: L(p.title),
        sub: L(p.summary || ''),
        action: () => { closeOverlay(); openProjectModal(p.id); }
      });
    });
  }
  if (typeof QUIZZES !== 'undefined') {
    Object.keys(QUIZZES).forEach(id => {
      const q = QUIZZES[id];
      items.push({
        kind: 'quiz',
        badge: t('search.catQuiz'),
        icon: 'quiz',
        title: L(q.title),
        sub: t('common.questions', { n: (q.questions || []).length }),
        action: () => { location.hash = `#/quiz/${id}`; }
      });
    });
  }
  if (typeof GLOSSARY !== 'undefined' && Array.isArray(GLOSSARY)) {
    GLOSSARY.forEach(g => {
      items.push({
        kind: 'glossary',
        badge: t('search.catGlossary'),
        icon: 'glossary',
        title: L(g.term),
        sub: L(g.def),
        action: () => {
          state.glossaryQuery = L(g.term);
          state.glossaryCat = 'all';
          location.hash = '#/glossary';
        }
      });
    });
  }
  return items;
}

/* ---------- overlay rendering (settings / search / notes) ---------- */
function renderSettingsModal() {
  const p = state.prefs;
  const accents = [
    ['orange', '#F46B3C', t('opt.accentOrange')],
    ['teal', '#0F8A7E', t('opt.accentTeal')],
    ['violet', '#6E5AE6', t('opt.accentViolet')],
    ['ocean', '#2B7FFF', t('opt.accentOcean')]
  ];
  const switchBtn = (key, checked, label, sub, icon) => `
    <button type="button" class="opt-row opt-toggle-row ${checked ? 'is-on' : ''}" data-pref-toggle="${key}" role="switch" aria-checked="${checked ? 'true' : 'false'}">
      <span class="opt-ico">${I(icon)}</span>
      <span class="opt-copy"><strong>${esc(label)}</strong><small>${esc(sub)}</small></span>
      <span class="opt-switch" aria-hidden="true"><i></i></span>
    </button>`;
  return `<div class="modal-scrim overlay-scrim" data-close-overlay="scrim">
    <article class="modal-card opt-modal" role="dialog" aria-modal="true" aria-labelledby="optModalTitle">
      <button class="modal-close" type="button" data-close-overlay aria-label="${esc(t('common.close'))}">${I('close')}</button>
      <header class="opt-head">
        <div class="opt-head-ico">${I('settings')}</div>
        <div>
          <h2 id="optModalTitle">${esc(t('opt.title'))}</h2>
          <p>${esc(t('opt.sub'))}</p>
        </div>
      </header>
      <div class="opt-body">
        <section class="opt-section">
          <h3>${I('palette')}${esc(t('opt.secAppear'))}</h3>
          <div class="opt-row">
            <span class="opt-copy"><strong>${esc(t('opt.theme'))}</strong></span>
            <div class="opt-seg">
              <button type="button" class="${state.theme === 'light' ? 'is-active' : ''}" data-set-theme="light">${I('sun')}<span>${esc(t('opt.themeLight'))}</span></button>
              <button type="button" class="${state.theme === 'dark' ? 'is-active' : ''}" data-set-theme="dark">${I('moon')}<span>${esc(t('opt.themeDark'))}</span></button>
            </div>
          </div>
          <div class="opt-row">
            <span class="opt-copy"><strong>${esc(t('opt.accent'))}</strong></span>
            <div class="opt-swatches">
              ${accents.map(([id, hex, label]) => `<button type="button" class="opt-swatch ${p.accent === id ? 'is-active' : ''}" data-set-pref="accent" data-val="${id}" title="${esc(label)}" aria-label="${esc(label)}" style="--sw:${hex}"><span></span><small>${esc(label)}</small></button>`).join('')}
            </div>
          </div>
          <div class="opt-row">
            <span class="opt-copy"><strong>${esc(t('opt.font'))}</strong></span>
            <div class="opt-seg">
              <button type="button" class="${p.font === 'sm' ? 'is-active' : ''}" data-set-pref="font" data-val="sm">A-</button>
              <button type="button" class="${p.font === 'md' ? 'is-active' : ''}" data-set-pref="font" data-val="md">A</button>
              <button type="button" class="${p.font === 'lg' ? 'is-active' : ''}" data-set-pref="font" data-val="lg">A+</button>
            </div>
          </div>
        </section>

        <section class="opt-section">
          <h3>${I('sliders')}${esc(t('opt.secExp'))}</h3>
          ${switchBtn('sound', !!p.sound, t('opt.sound'), t('opt.soundSub'), p.sound ? 'volumeOn' : 'volumeOff')}
          ${p.sound ? `<div class="opt-row">
            <span class="opt-copy"><strong>${esc(t('opt.soundPack'))}</strong></span>
            <div class="opt-seg">
              <button type="button" class="${(p.soundPack || 'studio') === 'studio' ? 'is-active' : ''}" data-set-pref="soundPack" data-val="studio">${esc(t('opt.packStudio'))}</button>
              <button type="button" class="${p.soundPack === 'marimba' ? 'is-active' : ''}" data-set-pref="soundPack" data-val="marimba">${esc(t('opt.packMarimba'))}</button>
              <button type="button" class="${p.soundPack === 'minimal' ? 'is-active' : ''}" data-set-pref="soundPack" data-val="minimal">${esc(t('opt.packMinimal'))}</button>
            </div>
          </div>` : ''}
          ${switchBtn('motion', p.motion === 'reduced', t('opt.motion'), t('opt.motionSub'), 'zap')}
          ${switchBtn('simple', !!p.simple, t('opt.simple'), t('opt.simpleSub'), p.simple ? 'eye' : 'eyeOff')}
        </section>

        <section class="opt-section">
          <h3>${I('layers')}${esc(t('opt.secTools'))}</h3>
          <div class="opt-actions-grid">
            <button type="button" class="opt-action-btn" data-opt-act="print">${I('printer')}<span>${esc(t('opt.print'))}</span></button>
            <button type="button" class="opt-action-btn" data-opt-act="export">${I('download')}<span>${esc(t('opt.export'))}</span></button>
            <button type="button" class="opt-action-btn" data-opt-act="import">${I('upload')}<span>${esc(t('opt.import'))}</span></button>
            <button type="button" class="opt-action-btn" data-opt-act="reset-prefs">${I('rotate')}<span>${esc(t('opt.resetPrefs'))}</span></button>
          </div>
          <input type="file" id="importBackupInput" accept=".json,application/json" hidden>
        </section>

        <section class="opt-section">
          <h3>${I('keyboard')}${esc(t('opt.secKeys'))}</h3>
          <div class="opt-keys-grid">
            <div><kbd>Ctrl+K</kbd><span>${esc(t('opt.keySearch'))}</span></div>
            <div><kbd>Ctrl+,</kbd><span>${esc(t('opt.keySettings'))}</span></div>
            <div><kbd>Ctrl+M</kbd><span>${esc(t('opt.keyNotes'))}</span></div>
            <div><kbd>F11</kbd><span>${esc(t('opt.keyFull'))}</span></div>
            <div><kbd>F5</kbd><span>${esc(t('opt.keyReload'))}</span></div>
            <div><kbd>Esc</kbd><span>${esc(t('opt.keyClose'))}</span></div>
          </div>
        </section>
      </div>
    </article>
  </div>`;
}

function renderSearchResultsHtml(items, query, activeIdx) {
  if (!items.length) {
    return `<div class="search-empty">${I('search')}<p>${esc(t('search.empty', { q: query }))}</p></div>`;
  }
  return items.map((it, i) => `
    <button type="button" class="search-item ${i === activeIdx ? 'is-active' : ''}" data-search-idx="${i}">
      <span class="search-item-ico">${I(it.icon)}</span>
      <span class="search-item-copy">
        <strong>${esc(it.title)}</strong>
        ${it.sub ? `<small>${esc(it.sub.length > 90 ? it.sub.slice(0, 90) + '…' : it.sub)}</small>` : ''}
      </span>
      <span class="search-item-badge">${esc(it.badge)}</span>
    </button>`).join('');
}

function renderSearchModal() {
  return `<div class="modal-scrim overlay-scrim" data-close-overlay="scrim">
    <article class="modal-card search-modal" role="dialog" aria-modal="true" aria-labelledby="searchModalTitle">
      <div class="search-input-wrap">
        <span class="search-lead-ico">${I('search')}</span>
        <input id="quickSearchInput" type="search" autocomplete="off" placeholder="${esc(t('search.placeholder'))}" aria-label="${esc(t('search.title'))}">
        <button class="search-close-btn" type="button" data-close-overlay aria-label="${esc(t('common.close'))}">${I('close')}</button>
      </div>
      <div class="search-results" id="quickSearchResults"></div>
      <footer class="search-foot"><span>${esc(t('search.hint'))}</span></footer>
    </article>
  </div>`;
}

function renderNotesModal() {
  const val = state.notes || '';
  return `<div class="modal-scrim overlay-scrim" data-close-overlay="scrim">
    <article class="modal-card notes-modal" role="dialog" aria-modal="true" aria-labelledby="notesModalTitle">
      <button class="modal-close" type="button" data-close-overlay aria-label="${esc(t('common.close'))}">${I('close')}</button>
      <header class="opt-head">
        <div class="opt-head-ico">${I('note')}</div>
        <div>
          <h2 id="notesModalTitle">${esc(t('notes.title'))}</h2>
          <p>${esc(t('notes.sub'))}</p>
        </div>
      </header>
      <div class="notes-body">
        <textarea id="notesTextarea" rows="10" placeholder="${esc(t('notes.placeholder'))}">${esc(val)}</textarea>
        <div class="notes-bar">
          <div class="notes-meta">
            <span class="notes-saved">${I('checkCircle')}${esc(t('notes.saved'))}</span>
            <span id="notesCount">${esc(t('notes.chars', { n: val.length }))}</span>
          </div>
          <div class="notes-btns">
            <button type="button" class="opt-mini-btn" data-notes-act="copy">${I('copy')}<span>${esc(t('notes.copy'))}</span></button>
            <button type="button" class="opt-mini-btn" data-notes-act="download">${I('download')}<span>${esc(t('notes.download'))}</span></button>
            <button type="button" class="opt-mini-btn danger" data-notes-act="clear">${I('trash')}<span>${esc(t('notes.clear'))}</span></button>
          </div>
        </div>
      </div>
    </article>
  </div>`;
}

function renderOverlay() {
  const root = $('#overlayRoot');
  if (!root) return;
  if (!state.overlay) {
    root.innerHTML = '';
    root.classList.remove('is-open');
    if (!state.openProject) document.body.classList.remove('modal-open');
    if (typeof ttsContextChanged === 'function') ttsContextChanged();
    return;
  }
  if (state.overlay === 'settings') root.innerHTML = renderSettingsModal();
  else if (state.overlay === 'search') root.innerHTML = renderSearchModal();
  else if (state.overlay === 'notes') root.innerHTML = renderNotesModal();
  root.classList.add('is-open');
  document.body.classList.add('modal-open');
  bindOverlay();
  if (typeof ttsContextChanged === 'function') ttsContextChanged();
}

function openOverlay(type) {
  if (state.openProject) closeProjectModal();
  state.overlay = type;
  renderOverlay();
  if (type === 'search') {
    const inp = $('#quickSearchInput');
    if (inp) inp.focus({ preventScroll: true });
  } else if (type === 'notes') {
    const ta = $('#notesTextarea');
    if (ta) ta.focus({ preventScroll: true });
  } else {
    const closeBtn = $('#overlayRoot [data-close-overlay]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
}

function closeOverlay() {
  if (!state.overlay) return;
  state.overlay = null;
  renderOverlay();
}

function bindOverlay() {
  const root = $('#overlayRoot');
  if (!root) return;

  root.querySelectorAll('[data-close-overlay]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (el.dataset.closeOverlay === 'scrim' && e.target !== el) return;
      closeOverlay();
    });
  });

  if (state.overlay === 'settings') {
    root.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.setTheme;
        if (state.theme === next) return;
        state.theme = next;
        persist();
        applyDocAttrs();
        renderTopbar(topbarInfo(getRoute()));
        renderOverlay();
        playTone('click');
      });
    });
    root.querySelectorAll('[data-set-pref]').forEach(btn => {
      btn.addEventListener('click', () => {
        setPref(btn.dataset.setPref, btn.dataset.val);
      });
    });
    root.querySelectorAll('[data-pref-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.prefToggle;
        if (k === 'motion') setPref('motion', state.prefs.motion === 'reduced' ? 'normal' : 'reduced');
        else setPref(k, !state.prefs[k]);
      });
    });
    const fileInput = $('#importBackupInput');
    if (fileInput) {
      fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files[0]) importProgressFile(fileInput.files[0]);
        fileInput.value = '';
      });
    }
    root.querySelectorAll('[data-opt-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.optAct;
        if (act === 'print') { closeOverlay(); setTimeout(() => window.print(), 120); }
        else if (act === 'export') exportProgress();
        else if (act === 'import' && fileInput) fileInput.click();
        else if (act === 'reset-prefs') resetPrefs();
      });
    });
  }

  if (state.overlay === 'search') {
    const allItems = buildSearchIndex();
    const inp = $('#quickSearchInput');
    const listEl = $('#quickSearchResults');
    let filtered = allItems;
    let activeIdx = 0;

    const refresh = () => {
      const q = (inp.value || '').trim().toLowerCase();
      filtered = q
        ? allItems.filter(it => (it.title + ' ' + it.sub + ' ' + it.badge).toLowerCase().includes(q))
        : allItems;
      if (activeIdx >= filtered.length) activeIdx = 0;
      listEl.innerHTML = renderSearchResultsHtml(filtered, inp.value.trim(), activeIdx);
      listEl.querySelectorAll('[data-search-idx]').forEach(b => {
        b.addEventListener('click', () => {
          const item = filtered[Number(b.dataset.searchIdx)];
          if (item) { closeOverlay(); item.action(); }
        });
      });
    };
    refresh();
    inp.addEventListener('input', () => { activeIdx = 0; refresh(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length) { activeIdx = (activeIdx + 1) % filtered.length; refresh(); }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length) { activeIdx = (activeIdx - 1 + filtered.length) % filtered.length; refresh(); }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = filtered[activeIdx];
        if (item) { closeOverlay(); item.action(); }
      }
    });
  }

  if (state.overlay === 'notes') {
    const ta = $('#notesTextarea');
    const countEl = $('#notesCount');
    ta.addEventListener('input', () => {
      state.notes = ta.value;
      if (countEl) countEl.textContent = t('notes.chars', { n: state.notes.length });
      persist();
    });
    root.querySelectorAll('[data-notes-act]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const act = btn.dataset.notesAct;
        if (act === 'copy') {
          if (!state.notes) return;
          const ok = await copyToClipboard(state.notes);
          if (ok) { playTone('copy'); showToast(t('notes.copied'), 'check'); }
        } else if (act === 'download') {
          downloadTextFile('ILY@5v999-notes.txt', state.notes || '');
          playTone('copy');
          showToast(t('notes.downloaded'), 'download');
        } else if (act === 'clear') {
          if (!state.notes) return;
          if (!window.confirm(t('notes.clearConfirm'))) return;
          state.notes = '';
          ta.value = '';
          if (countEl) countEl.textContent = t('notes.chars', { n: 0 });
          persist();
          playTone('click');
        }
      });
    });
  }
}
