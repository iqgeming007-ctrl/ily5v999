/* =========================================================
   Miftah — core data (helpers + shell strings)
   Every string is stored as { ar, fr, en } so translations
   stay side by side. Content files extend UI via Object.assign.
   ========================================================= */
const T = (ar, fr, en) => ({ ar, fr, en });
const UI = {};

Object.assign(UI, {
  'brand.name': T('ILY@5v999', 'ILY@5v999', 'ILY@5v999'),
  'brand.tag': T('مختبر الروبوتيك', 'Labo robotique', 'Robotics lab'),

  'side.learn': T('مسار التعلّم', 'Parcours', 'Learning path'),
  'side.practice': T('تدرّب وطبّق', 'Entraîne-toi', 'Practice & apply'),
  'side.overview': T('نظرة عامة', 'Vue d’ensemble', 'Overview'),
  'side.overviewSub': T('ابدأ من هنا', 'Commence ici', 'Start here'),
  'side.lesson1': T('السيرفو SG90', 'Servo SG90', 'SG90 Servo'),
  'side.lesson1Sub': T('حركة دقيقة', 'Mouvement précis', 'Precise motion'),
  'side.lesson2': T('محرّكات DC و L298N', 'Moteurs DC & L298N', 'DC Motors & L298N'),
  'side.lesson2Sub': T('الروبوت المتحرّك', 'Robot mobile', 'Mobile robot'),
  'side.projects': T('الورشة التطبيقية', 'Ateliers pratiques', 'Project workshop'),
  'side.quizzes': T('الاختبارات', 'Quiz', 'Quizzes'),
  'side.glossary': T('قاموس المصطلحات', 'Glossaire', 'Glossary'),
  'side.progressTitle': T('تقدّمك في المسار', 'Ta progression', 'Your progress'),
  'side.progressCount': T('{done} من 2 دروس مكتملة', '{done} leçon terminée sur 2', '{done} of 2 lessons complete'),
  'side.progressCountZero': T('لم تُكمل أي درس بعد', 'Aucune leçon terminée', 'No lessons completed yet'),
  'side.progressCountAll': T('أكملت الدرسين! جاهز للاختبار النهائي', 'Les 2 leçons sont terminées ! Place au quiz final', 'Both lessons complete! Ready for the final quiz'),
  'side.reset': T('إعادة ضبط التقدّم', 'Réinitialiser la progression', 'Reset progress'),
  'side.resetConfirm': T(
    'هل تريد مسح تقدّمك ونتائج اختباراتك المحفوظة؟ لا يمكن التراجع عن هذه الخطوة.',
    'Effacer ta progression et tes scores enregistrés ? Cette action est irréversible.',
    'Clear your saved progress and quiz scores? This cannot be undone.'
  ),
  'side.footer': T('Arduino UNO · تعلّم تفاعلي', 'Arduino UNO · Apprentissage actif', 'Arduino UNO · Active learning'),
  'side.closeMenu': T('إغلاق القائمة', 'Fermer le menu', 'Close menu'),

  'topbar.menu': T('فتح القائمة', 'Ouvrir le menu', 'Open menu'),
  'topbar.lang': T('تغيير اللغة', 'Changer de langue', 'Change language'),
  'topbar.themeToDark': T('تفعيل الوضع الليلي', 'Activer le mode sombre', 'Switch to dark mode'),
  'topbar.themeToLight': T('تفعيل الوضع النهاري', 'Activer le mode clair', 'Switch to light mode'),
  'topbar.homeEyebrow': T('مسار Arduino التفاعلي', 'Parcours Arduino interactif', 'Interactive Arduino path'),
  'topbar.homeTitle': T('نظرة عامة', 'Vue d’ensemble', 'Overview'),
  'topbar.learnEyebrow': T('مسار التعلّم', 'Parcours d’apprentissage', 'Learning path'),
  'topbar.practiceEyebrow': T('تدرّب وطبّق', 'Pratique', 'Practice'),
  'topbar.quizEyebrow': T('اختبر فهمك', 'Teste ta compréhension', 'Test your understanding'),
  'topbar.quizTitle': T('الاختبارات', 'Quiz', 'Quizzes'),
  'topbar.examTitle': T('الاختبار الشامل', 'Examen final', 'Final exam'),

  'common.minutes': T('{n} دقيقة', '{n} min', '{n} min'),
  'common.questions': T('{n} أسئلة', '{n} questions', '{n} questions'),
  'common.components': T('المكوّنات', 'Composants', 'Components'),
  'common.duration': T('المدة المقترحة', 'Durée conseillée', 'Suggested time'),
  'common.level': T('المستوى', 'Niveau', 'Level'),
  'common.quizMeta': T('اختبار قصير', 'Quiz rapide', 'Quick quiz'),
  'common.startLesson': T('ابدأ الدرس', 'Commencer la leçon', 'Start lesson'),
  'common.continueLesson': T('أكمل الدرس', 'Continuer la leçon', 'Continue lesson'),
  'common.reviewLesson': T('راجع الدرس', 'Revoir la leçon', 'Review lesson'),
  'common.openProject': T('افتح المشروع', 'Ouvrir le projet', 'Open project'),
  'common.close': T('إغلاق', 'Fermer', 'Close'),
  'common.copy': T('نسخ الكود', 'Copier le code', 'Copy code'),
  'common.copied': T('تم النسخ', 'Copié !', 'Copied!'),
  'common.backHome': T('العودة إلى النظرة العامة', 'Retour à la vue d’ensemble', 'Back to overview'),
  'common.backQuizzes': T('كل الاختبارات', 'Tous les quiz', 'All quizzes'),
  'common.all': T('الكل', 'Tout', 'All'),
  'common.servoCat': T('السيرفو SG90', 'Servo SG90', 'SG90 Servo'),
  'common.motorsCat': T('محرّكات DC و L298N', 'Moteurs DC & L298N', 'DC Motors & L298N'),
  'common.lessonOf': T('الدرس {n}', 'Leçon {n}', 'Lesson {n}'),
  'common.inThisLesson': T('في هذا الدرس', 'Dans cette leçon', 'In this lesson'),
  'common.explore': T('استكشف', 'Explorer', 'Explore'),
  'footer.note': T(
    'ILY@5v999 · تجربة تعليمية تفاعلية حول السيرفو SG90 وجسر L298N مع Arduino UNO.',
    'ILY@5v999 · expérience éducative interactive autour du servo SG90 et du pont L298N avec Arduino UNO.',
    'ILY@5v999 · an interactive learning experience about the SG90 servo and L298N bridge with Arduino UNO.'
  )
});
