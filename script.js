/* ========================================
   ProPredict AI - Website Script
   - i18n (EN/FR/AR)
   - Theme switcher (auto/light/dark)
   - Language switcher
   - QR code generation
   ======================================== */

// ============ CONFIG ============
// Change this to your actual GitHub releases URL after first build
const APK_DOWNLOAD_URL = 'https://github.com/ArarZaki/ProPredictAI/releases/latest';

// ============ TRANSLATIONS ============
const i18n = {
  en: {
    nav_features: 'Features',
    nav_screenshots: 'Screenshots',
    nav_how: 'How it works',
    nav_download: 'Download',
    nav_about: 'About',
    hero_badge: '⚽ Football Analytics · Powered by Statistics',
    hero_title_1: 'ProPredict',
    hero_title_2: 'AI',
    hero_subtitle: 'Statistical probabilities for football matches, powered by Poisson distribution, Elo ratings, and recent form data. Transparent. Educational. <strong>Not</strong> a betting tipster.',
    hero_cta: 'Download APK',
    hero_cta_2: 'Learn more',
    hero_pill_1: 'No tracking',
    hero_pill_2: 'Lightweight',
    hero_pill_3: '3 languages',
    hero_card_subtitle: 'Match Analytics & Probabilities',
    hero_card_h: 'H',
    hero_card_d: 'D',
    hero_card_a: 'A',
    hero_card_prob: 'Over 2.5 goals',
    hero_badge_1_label: 'BTTS',
    hero_badge_2_label: 'Live',
    hero_badge_2_value: '6 matches',
    disclaimer: '<strong>For informational purposes only.</strong> The probabilities shown are statistical estimates based on historical data, recent form and head-to-head records. They are <strong>NOT</strong> guaranteed outcomes. Please bet responsibly.',
    features_eyebrow: 'Why ProPredict AI',
    features_title: 'Built for football fans who love data',
    features_subtitle: 'A transparent, statistical approach to understanding match probabilities — without the hype.',
    feat_1_title: 'Transparent AI model',
    feat_1_desc: 'Poisson distribution + Elo ratings + recent form. See exactly which factors contributed to every probability.',
    feat_2_title: 'Live & upcoming matches',
    feat_2_desc: 'Track live scores, browse upcoming fixtures across top leagues, and dive into detailed match analysis.',
    feat_3_title: 'Smart probabilities',
    feat_3_desc: '1X2, Over/Under 2.5, Both Teams To Score, expected goals, and most likely scoreline.',
    feat_4_title: 'League standings & stats',
    feat_4_desc: 'Full standings, top scorers, head-to-head records, injuries and suspensions — all in one place.',
    feat_5_title: 'Tri-lingual',
    feat_5_desc: 'Full support for English, French, and Arabic with proper RTL layout. Switch instantly in settings.',
    feat_6_title: 'Light & dark themes',
    feat_6_desc: 'Material Design 3 with full dark mode support. Beautiful on OLED screens, easy on the eyes.',
    ss_eyebrow: 'Screenshots',
    ss_title: 'A clean, modern interface',
    ss_subtitle: 'Designed mobile-first for the best experience on any device.',
    ss_1: 'Live match',
    ss_2_title: 'Probability',
    ss_3: 'Analysis',
    ss_4_title: 'Standings',
    ss_5: 'Standings',
    ss_6_title: 'Settings',
    ss_7: 'Settings',
    how_eyebrow: 'How it works',
    how_title: 'Three steps to get started',
    step_1_title: 'Download the APK',
    step_1_desc: 'Tap the download button below or scan the QR code from your phone. The APK is around 8 MB.',
    step_2_title: 'Allow installation',
    step_2_desc: 'On Android, allow your browser to install unknown apps (one-time setting). Then install and open.',
    step_3_title: 'Explore the data',
    step_3_desc: 'Browse matches, view probabilities, and switch between English, French and Arabic anytime.',
    dl_eyebrow: '🚀 Ready to install',
    dl_title: 'Get ProPredict AI on your phone',
    dl_subtitle: 'Free, lightweight, and respectful of your privacy. No tracking, no ads, no nonsense.',
    dl_btn: 'Download APK',
    dl_btn_2: 'View source',
    dl_check_1: 'Android 10+',
    dl_check_2: 'No tracking',
    dl_check_3: 'Open source',
    qr_label: '📱 Scan with your phone to install',
    qr_hint: 'Opens the latest release page',
    about_title: 'About ProPredict AI',
    about_desc: 'A transparent statistical model for football match probabilities. Built with passion for the beautiful game and respect for the data behind it.',
    about_version: 'Version',
    about_platform: 'Platform',
    about_license: 'License',
    about_license_value: 'All rights reserved',
    about_made_by: 'Made by',
    footer_tagline: 'Football analytics & probabilities. Statistical estimates, not betting tips.',
    footer_links_title: 'Links',
    footer_contact_title: 'Contact',
    footer_privacy: 'Privacy policy',
    footer_terms: 'Terms of use',
    footer_rights: '© 2026 All rights reserved – Arar Zaki',
    footer_made: 'Made with <i class="fa-solid fa-heart text-rose-500"></i> by Arar Zaki'
  },
  fr: {
    nav_features: 'Fonctionnalités',
    nav_screenshots: 'Captures',
    nav_how: 'Comment ça marche',
    nav_download: 'Télécharger',
    nav_about: 'À propos',
    hero_badge: '⚽ Analyses football · Basé sur les statistiques',
    hero_title_1: 'ProPredict',
    hero_title_2: 'IA',
    hero_subtitle: 'Probabilités statistiques pour les matchs de football, basées sur la distribution de Poisson, le classement Elo et la forme récente. Transparent. Éducatif. <strong>Pas</strong> un pronostiqueur.',
    hero_cta: 'Télécharger l\'APK',
    hero_cta_2: 'En savoir plus',
    hero_pill_1: 'Aucun tracking',
    hero_pill_2: 'Léger',
    hero_pill_3: '3 langues',
    hero_card_subtitle: 'Analyses & Probabilités',
    hero_card_h: 'D',
    hero_card_d: 'N',
    hero_card_a: 'E',
    hero_card_prob: 'Plus de 2,5 buts',
    hero_badge_1_label: 'BTTS',
    hero_badge_2_label: 'En direct',
    hero_badge_2_value: '6 matchs',
    disclaimer: '<strong>À titre informatif uniquement.</strong> Les probabilités affichées sont des estimations statistiques basées sur l\'historique, la forme récente et les confrontations directes. Elles ne sont <strong>PAS</strong> garanties. Pariez de manière responsable.',
    features_eyebrow: 'Pourquoi ProPredict AI',
    features_title: 'Conçu pour les fans de foot qui aiment les données',
    features_subtitle: 'Une approche statistique transparente pour comprendre les probabilités — sans battage.',
    feat_1_title: 'Modèle IA transparent',
    feat_1_desc: 'Distribution de Poisson + classement Elo + forme récente. Voyez exactement quels facteurs ont contribué à chaque probabilité.',
    feat_2_title: 'Matchs en direct & à venir',
    feat_2_desc: 'Suivez les scores en direct, parcourez les matchs à venir et plongez dans l\'analyse détaillée.',
    feat_3_title: 'Probabilités intelligentes',
    feat_3_desc: '1X2, Plus/Moins 2,5, Les deux équipes marquent, buts attendus, score le plus probable.',
    feat_4_title: 'Classement & statistiques',
    feat_4_desc: 'Classement complet, meilleurs buteurs, confrontations, blessures et suspensions.',
    feat_5_title: 'Trilingue',
    feat_5_desc: 'Support complet pour l\'anglais, le français et l\'arabe avec mise en page RTL. Changez instantanément.',
    feat_6_title: 'Thèmes clair & sombre',
    feat_6_desc: 'Material Design 3 avec support complet du mode sombre. Magnifique sur écran OLED.',
    ss_eyebrow: 'Captures d\'écran',
    ss_title: 'Une interface moderne et épurée',
    ss_subtitle: 'Conçu mobile-first pour la meilleure expérience sur tout appareil.',
    ss_1: 'Match en direct',
    ss_2_title: 'Probabilité',
    ss_3: 'Analyse',
    ss_4_title: 'Classement',
    ss_5: 'Classement',
    ss_6_title: 'Paramètres',
    ss_7: 'Paramètres',
    how_eyebrow: 'Comment ça marche',
    how_title: 'Trois étapes pour commencer',
    step_1_title: 'Téléchargez l\'APK',
    step_1_desc: 'Touchez le bouton ci-dessous ou scannez le QR code depuis votre téléphone. L\'APK fait environ 8 Mo.',
    step_2_title: 'Autorisez l\'installation',
    step_2_desc: 'Sur Android, autorisez votre navigateur à installer des apps inconnues (une seule fois).',
    step_3_title: 'Explorez les données',
    step_3_desc: 'Parcourez les matchs, voyez les probabilités et changez de langue à tout moment.',
    dl_eyebrow: '🚀 Prêt à installer',
    dl_title: 'Obtenez ProPredict AI sur votre téléphone',
    dl_subtitle: 'Gratuit, léger et respectueux de votre vie privée. Pas de tracking, pas de pub.',
    dl_btn: 'Télécharger l\'APK',
    dl_btn_2: 'Voir le code source',
    dl_check_1: 'Android 10+',
    dl_check_2: 'Aucun tracking',
    dl_check_3: 'Open source',
    qr_label: '📱 Scannez avec votre téléphone',
    qr_hint: 'Ouvre la dernière release',
    about_title: 'À propos de ProPredict AI',
    about_desc: 'Un modèle statistique transparent pour les probabilités de matchs. Construit avec passion pour le beau jeu.',
    about_version: 'Version',
    about_platform: 'Plateforme',
    about_license: 'Licence',
    about_license_value: 'Tous droits réservés',
    about_made_by: 'Réalisé par',
    footer_tagline: 'Analyses et probabilités footballistiques. Estimations statistiques, pas de pronostics.',
    footer_links_title: 'Liens',
    footer_contact_title: 'Contact',
    footer_privacy: 'Confidentialité',
    footer_terms: 'Conditions d\'utilisation',
    footer_rights: '© 2026 Tous droits réservés – Arar Zaki',
    footer_made: 'Fait avec <i class="fa-solid fa-heart text-rose-500"></i> par Arar Zaki'
  },
  ar: {
    nav_features: 'المميزات',
    nav_screenshots: 'الشاشات',
    nav_how: 'كيف يعمل',
    nav_download: 'تحميل',
    nav_about: 'حول',
    hero_badge: '⚽ تحليلات كرة القدم · مدعوم بالإحصاءات',
    hero_title_1: 'برو',
    hero_title_2: 'بريدكت',
    hero_subtitle: 'احتمالات إحصائية لمباريات كرة القدم، مدعومة بتوزيع بويسون وتصنيفات إيلو والأداء الأخير. شفاف. تعليمي. <strong>ليس</strong> مرشدًا للمراهنات.',
    hero_cta: 'تحميل التطبيق',
    hero_cta_2: 'اعرف المزيد',
    hero_pill_1: 'بدون تتبع',
    hero_pill_2: 'خفيف',
    hero_pill_3: '3 لغات',
    hero_card_subtitle: 'تحليلات واحتمالات المباريات',
    hero_card_h: 'ف',
    hero_card_d: 'ت',
    hero_card_a: 'خ',
    hero_card_prob: 'أكثر من 2.5 هدف',
    hero_badge_1_label: 'كلا يسجل',
    hero_badge_2_label: 'مباشر',
    hero_badge_2_value: '6 مباريات',
    disclaimer: '<strong>لأغراض إعلامية فقط.</strong> الاحتمالات المعروضة تقديرات إحصائية مبنية على البيانات التاريخية والأداء الأخير وسجل المواجهات. <strong>وليست</strong> نتائج مضمونة. المراهنة مسؤولية شخصية.',
    features_eyebrow: 'لماذا ProPredict AI',
    features_title: 'صُنع لعشاق كرة القدم الذين يعشقون البيانات',
    features_subtitle: 'نهج إحصائي شفاف لفهم احتمالات المباريات — بدون مبالغة.',
    feat_1_title: 'نموذج ذكاء شفاف',
    feat_1_desc: 'توزيع بويسون + تصنيفات إيلو + الأداء الأخير. شاهد العوامل التي ساهمت في كل احتمال.',
    feat_2_title: 'مباريات مباشرة وقادمة',
    feat_2_desc: 'تابع النتائج الحية وتصفح المباريات القادمة واغوص في تحليلات تفصيلية.',
    feat_3_title: 'احتمالات ذكية',
    feat_3_desc: 'فوز/تعادل/خسارة، أكثر/أقل من 2.5، كلا الفريقين يسجل، الأهداف المتوقعة، النتيجة المرجحة.',
    feat_4_title: 'ترتيب وإحصاءات الدوري',
    feat_4_desc: 'ترتيب كامل، هدافون، مواجهات مباشرة، إصابات وإيقافات.',
    feat_5_title: 'ثلاث لغات',
    feat_5_desc: 'دعم كامل للإنجليزية والفرنسية والعربية مع تخطيط RTL صحيح. تبديل فوري.',
    feat_6_title: 'وضع فاتح وداكن',
    feat_6_desc: 'Material Design 3 مع دعم كامل للوضع الداكن. جميل على شاشات OLED.',
    ss_eyebrow: 'لقطات الشاشة',
    ss_title: 'واجهة عصرية ونظيفة',
    ss_subtitle: 'مصممة للهاتف أولاً لأفضل تجربة على أي جهاز.',
    ss_1: 'مباراة مباشرة',
    ss_2_title: 'الاحتمال',
    ss_3: 'التحليل',
    ss_4_title: 'الترتيب',
    ss_5: 'الترتيب',
    ss_6_title: 'الإعدادات',
    ss_7: 'الإعدادات',
    how_eyebrow: 'كيف يعمل',
    how_title: 'ثلاث خطوات للبدء',
    step_1_title: 'حمّل الـ APK',
    step_1_desc: 'اضغط زر التحميل أو امسح رمز QR من هاتفك. حجم التطبيق حوالي 8 ميجابايت.',
    step_2_title: 'اسمح بالتثبيت',
    step_2_desc: 'على Android، اسمح لمتصفحك بتثبيت التطبيقات غير المعروفة (مرة واحدة).',
    step_3_title: 'استكشف البيانات',
    step_3_desc: 'تصفح المباريات، شاهد الاحتمالات، وبدّل بين الإنجليزية والفرنسية والعربية.',
    dl_eyebrow: '🚀 جاهز للتثبيت',
    dl_title: 'احصل على ProPredict AI على هاتفك',
    dl_subtitle: 'مجاني وخفيف ويحترم خصوصيتك. بدون تتبع، بدون إعلانات.',
    dl_btn: 'تحميل APK',
    dl_btn_2: 'عرض المصدر',
    dl_check_1: 'Android 10+',
    dl_check_2: 'بدون تتبع',
    dl_check_3: 'مفتوح المصدر',
    qr_label: '📱 امسح بهاتفك للتثبيت',
    qr_hint: 'يفتح صفحة آخر إصدار',
    about_title: 'حول ProPredict AI',
    about_desc: 'نموذج إحصائي شفاف لاحتمالات مباريات كرة القدم. بُني بحب للعبة الجميلة.',
    about_version: 'الإصدار',
    about_platform: 'المنصة',
    about_license: 'الترخيص',
    about_license_value: 'جميع الحقوق محفوظة',
    about_made_by: 'من تطوير',
    footer_tagline: 'تحليلات واحتمالات كرة القدم. تقديرات إحصائية، ليست توقعات.',
    footer_links_title: 'روابط',
    footer_contact_title: 'تواصل',
    footer_privacy: 'سياسة الخصوصية',
    footer_terms: 'شروط الاستخدام',
    footer_rights: '© 2026 جميع الحقوق محفوظة – عرار زاكي',
    footer_made: 'صُنع بـ <i class="fa-solid fa-heart text-rose-500"></i> بواسطة عرار زاكي'
  }
};

// ============ STATE ============
let currentLang = localStorage.getItem('lang') || 'en';
let currentTheme = localStorage.getItem('theme') || 'auto';

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  applyTheme(currentTheme);
  generateQR(APK_DOWNLOAD_URL);
  setupEventListeners();
  setupDownloadButton();
  // Fade in body
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.4s';
    document.body.style.opacity = '1';
  });
});

// ============ LANGUAGE ============
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  const dict = i18n[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
  const labels = { en: 'EN', fr: 'FR', ar: 'ع' };
  document.getElementById('langLabel').textContent = labels[lang];
}

// ============ THEME ============
function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('theme', theme);
  const html = document.documentElement;
  const isDark = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  html.classList.toggle('dark', isDark);
}

// React to system theme changes when in auto mode
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (currentTheme === 'auto') applyTheme('auto');
});

// ============ EVENT LISTENERS ============
function setupEventListeners() {
  // Theme toggle (cycles: auto -> light -> dark -> auto)
  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = currentTheme === 'auto' ? 'light' : currentTheme === 'light' ? 'dark' : 'auto';
    applyTheme(next);
    showToast('Theme: ' + next);
  });

  // Language menu
  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langMenu.classList.toggle('hidden');
  });
  document.addEventListener('click', () => langMenu.classList.add('hidden'));
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
      langMenu.classList.add('hidden');
    });
  });

  // Mobile menu
  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('hidden');
  });

  // Close mobile menu on link click
  document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('mobileMenu').classList.add('hidden');
    });
  });
}

// ============ DOWNLOAD BUTTON ============
function setupDownloadButton() {
  document.getElementById('downloadBtn').href = APK_DOWNLOAD_URL;
  document.getElementById('qrUrl').textContent = APK_DOWNLOAD_URL;
}

// ============ QR CODE ============
function generateQR(url) {
  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  const size = 8;
  const moduleCount = qr.getModuleCount();
  const cellSize = size;
  let svg = `<svg width="${moduleCount * cellSize}" height="${moduleCount * cellSize}" viewBox="0 0 ${moduleCount * cellSize} ${moduleCount * cellSize}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect width="100%" height="100%" fill="white"/>`;
  for (let r = 0; r < moduleCount; r++) {
    for (let c = 0; c < moduleCount; c++) {
      if (qr.isDark(r, c)) {
        svg += `<rect x="${c * cellSize}" y="${r * cellSize}" width="${cellSize}" height="${cellSize}" fill="#1B5E20"/>`;
      }
    }
  }
  svg += '</svg>';
  document.getElementById('qrcode').innerHTML = svg;
}

// ============ TOAST ============
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 1800);
}