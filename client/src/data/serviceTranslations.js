/**
 * French and Arabic names for the service catalogue.
 *
 * The catalogue in `*ServicesData.js` is written in English and was shown in
 * English whatever the visitor had selected — including in French, which is
 * the site's default. Rather than rewrite six data files, the English stays
 * where it is and this overlay supplies the other two languages, keyed by
 * service id.
 *
 * Adding a service: add its id here too, in both languages. A missing entry
 * falls back to the English name rather than breaking, so the gap shows up as
 * an untranslated card and not as a blank one.
 */
export const serviceTitles = {
  // Graphic design
  "logo-design": { fr: "Design de logo", ar: "تصميم الشعار" },
  "brand-identity": { fr: "Identité de marque", ar: "الهوية البصرية" },
  "social-media-design": { fr: "Design réseaux sociaux", ar: "تصاميم مواقع التواصل" },
  "poster-design": { fr: "Design d'affiche", ar: "تصميم الملصقات" },
  "flyer-design": { fr: "Design de flyer", ar: "تصميم الفلايرات" },
  "business-cards": { fr: "Cartes de visite", ar: "بطاقات الزيارة" },
  "packaging-design": { fr: "Design de packaging", ar: "تصميم التغليف" },
  "infographic-design": { fr: "Infographie", ar: "تصميم الإنفوغرافيك" },
  "brand-starter": { fr: "Pack Marque Essentiel", ar: "باقة الهوية الأساسية" },
  "print-essentials": { fr: "Pack Impression Essentiel", ar: "باقة المطبوعات الأساسية" },

  // Social media
  "ig-management": { fr: "Gestion Instagram", ar: "تسيير إنستغرام" },
  "fb-management": { fr: "Gestion Facebook", ar: "تسيير فيسبوك" },
  "tiktok-management": { fr: "Gestion TikTok", ar: "تسيير تيك توك" },
  "linkedin-management": { fr: "Gestion LinkedIn", ar: "تسيير لينكد إن" },
  "content-calendar": { fr: "Calendrier de contenu", ar: "رزنامة المحتوى" },
  "community-management": { fr: "Gestion de communauté", ar: "تسيير المجتمع" },
  "analytics-reporting": { fr: "Analyse & reporting", ar: "التحليل والتقارير" },
  "social-starter": { fr: "Pack Réseaux Essentiel", ar: "باقة التواصل الأساسية" },
  "social-growth": { fr: "Pack Réseaux Croissance", ar: "باقة التواصل للنمو" },

  // Marketing strategy
  "brand-positioning": { fr: "Positionnement de marque", ar: "تموضع العلامة" },
  "market-research": { fr: "Étude de marché", ar: "دراسة السوق" },
  "competitor-analysis": { fr: "Analyse concurrentielle", ar: "تحليل المنافسين" },
  "content-strategy": { fr: "Stratégie de contenu", ar: "استراتيجية المحتوى" },
  "funnel-strategy": { fr: "Stratégie de tunnel", ar: "استراتيجية مسار التحويل" },
  "launch-strategy": { fr: "Stratégie de lancement", ar: "استراتيجية الإطلاق" },
  "growth-strategy": { fr: "Stratégie de croissance", ar: "استراتيجية النمو" },
  "strategy-essentials": { fr: "Pack Stratégie Essentiel", ar: "باقة الاستراتيجية الأساسية" },
  "growth-accelerator": { fr: "Accélérateur de croissance", ar: "مسرّع النمو" },

  // UGC
  "tiktok-videos": { fr: "Vidéos UGC TikTok", ar: "فيديوهات UGC لتيك توك" },
  "instagram-reels": { fr: "Reels Instagram", ar: "ريلز إنستغرام" },
  "product-reviews": { fr: "Avis produit", ar: "مراجعات المنتجات" },
  "unboxing-videos": { fr: "Vidéos d'unboxing", ar: "فيديوهات فتح العلب" },
  "lifestyle-videos": { fr: "Contenu lifestyle", ar: "محتوى نمط الحياة" },
  "storytelling-ads": { fr: "Publicités narratives", ar: "إعلانات بأسلوب القصة" },
  "tutorial-videos": { fr: "Vidéos tutoriel", ar: "فيديوهات تعليمية" },
  "before-after": { fr: "Vidéos avant / après", ar: "فيديوهات قبل وبعد" },
  "ugc-starter": { fr: "Pack UGC Essentiel", ar: "باقة UGC الأساسية" },
  "ugc-complete": { fr: "Suite UGC Complète", ar: "حزمة UGC الكاملة" },

  // Photography
  "product-photography": { fr: "Photographie produit", ar: "تصوير المنتجات" },
  "lifestyle-photography": { fr: "Photographie lifestyle", ar: "تصوير نمط الحياة" },
  "corporate-photography": { fr: "Photographie corporate", ar: "تصوير الشركات" },
  "event-photography": { fr: "Photographie d'événement", ar: "تصوير الفعاليات" },
  "food-photography": { fr: "Photographie culinaire", ar: "تصوير الأطعمة" },
  "ecommerce-photography": { fr: "Photographie e-commerce", ar: "تصوير للمتاجر الإلكترونية" },
  "fashion-photography": { fr: "Photographie mode", ar: "تصوير الموضة" },
  "real-estate-photography": { fr: "Photographie immobilière", ar: "التصوير العقاري" },
  "portrait-photography": { fr: "Photographie portrait", ar: "تصوير البورتريه" },
  "architectural-photography": { fr: "Photographie d'architecture", ar: "التصوير المعماري" },
  "photo-starter": { fr: "Pack Photo Essentiel", ar: "باقة التصوير الأساسية" },
  "photo-complete": { fr: "Suite Photo Complète", ar: "حزمة التصوير الكاملة" },

  // Web
  "site-web": { fr: "Création de site web", ar: "إنشاء موقع إلكتروني" },
  "seo-referencement": { fr: "SEO & référencement", ar: "تحسين الظهور في محركات البحث" },
  deployment: { fr: "Mise en ligne", ar: "النشر والاستضافة" },
  "dashboard-creation": { fr: "Création de dashboard", ar: "إنشاء لوحة تحكم" },
  "landing-page": { fr: "Landing page", ar: "صفحة هبوط" },
  portfolio: { fr: "Site portfolio", ar: "موقع أعمال" },
  "web-complet": { fr: "Site web complet", ar: "موقع إلكتروني كامل" },
  "presence-en-ligne": { fr: "Présence en ligne", ar: "الحضور الرقمي" },

  // Written and AI-built deliverables, added across every family
  "brand-copy-pack": { fr: "Pack textes de marque", ar: "باقة نصوص العلامة" },
  "brand-book-written": { fr: "Charte de marque rédigée", ar: "دليل العلامة المكتوب" },
  "brand-audit": { fr: "Audit de marque", ar: "تدقيق العلامة" },
  "content-calendar-30": { fr: "Calendrier de contenu 30 jours", ar: "رزنامة محتوى 30 يوم" },
  "profile-optimization": { fr: "Optimisation du profil", ar: "تحسين الحساب" },
  "caption-pack": { fr: "Pack de légendes bilingues", ar: "باقة تعليقات بلغتين" },
  "reels-script-pack": { fr: "Pack de scripts Reels", ar: "باقة سيناريوهات الريلز" },
  "hook-bank": { fr: "Banque d'accroches", ar: "بنك المقدمات الجذابة" },
  "creator-brief": { fr: "Brief créateur UGC", ar: "بريف صانع المحتوى" },
  "product-copy-seo": { fr: "Fiches produits & SEO images", ar: "وصف المنتجات وسيو الصور" },
  "shot-list-moodboard": { fr: "Shot list & moodboard", ar: "لائحة اللقطات واللوحة المرجعية" },
  "product-shoot-guide": { fr: "Guide de prise de vue", ar: "دليل تصوير المنتجات" },
  "competitor-deep-dive": {
    fr: "Analyse concurrentielle approfondie",
    ar: "تحليل معمّق للمنافسين",
  },
  "launch-plan-90": { fr: "Plan de lancement 90 jours", ar: "خطة إطلاق 90 يوم" },
  deployment: { fr: "Mise en ligne & hébergement", ar: "النشر والاستضافة" },
  portfolio: { fr: "Site portfolio", ar: "موقع بورتفوليو" },

  // Automation and AI agents
  "diagnostic-automatisation": {
    fr: "Diagnostic d'automatisation",
    ar: "تشخيص الأتمتة",
  },
  "agent-whatsapp": { fr: "Agent WhatsApp", ar: "وكيل واتساب" },
  "organisation-commandes": {
    fr: "Organisation des commandes",
    ar: "تنظيم الطلبات",
  },
  "confirmation-cod": {
    fr: "Confirmation des commandes COD",
    ar: "تأكيد الطلبات عند الاستلام",
  },
  "qualification-leads": { fr: "Qualification des leads", ar: "فرز الليدات" },
  "reservation-automatique": { fr: "Prise de réservation", ar: "أخذ الحجوزات" },
  "integration-crm": { fr: "Intégration CRM", ar: "الربط مع CRM" },
  "pack-conformite-cndp": { fr: "Pack conformité CNDP", ar: "باقة المطابقة CNDP" },
  "formation-equipe-ia": { fr: "Formation de l'équipe", ar: "تكوين الفريق" },
  "ai-chatbot": { fr: "Chatbot IA pour votre site", ar: "شاتبوت ذكي لموقعك" },
  "workflow-automation": { fr: "Automatisation des process", ar: "أتمتة المسارات" },

  // Celebrations
  "mariage-marocain": {
    fr: "Couverture de mariage marocain",
    ar: "تغطية العرس المغربي",
  },
  "video-evenement": { fr: "Vidéo d'événement", ar: "تصوير فيديو للمناسبة" },
  "best-of-montage": { fr: "Montage Best Of", ar: "مونتاج Best Of" },
  fiancailles: { fr: "Séance de fiançailles", ar: "تصوير الخطوبة" },
  "ceremonie-henne": { fr: "Cérémonie du henné", ar: "ليلة الحناء" },
  anniversaire: { fr: "Anniversaire", ar: "عيد الميلاد" },
  "fete-privee": { fr: "Fête privée", ar: "حفلات خاصة" },
  "salle-fetes": {
    fr: "Salles des fêtes et lieux de réception",
    ar: "قاعات الحفلات والمناسبات",
  },
  "pack-mariage": { fr: "Pack Mariage", ar: "باقة العرس" },
  "pack-celebration": { fr: "Pack Célébration", ar: "باقة المناسبات" },
  "automatisation-essentiel": {
    fr: "Automatisation Essentiel",
    ar: "باقة الأتمتة الأساسية",
  },
  "automatisation-croissance": {
    fr: "Automatisation Croissance",
    ar: "باقة الأتمتة للنمو",
  },
  "personas-messaging": { fr: "Personas & messages clés", ar: "شخصيات الزبناء والرسائل" },
  "ai-chatbot": { fr: "Chatbot IA pour votre site", ar: "شات بوت ذكي للموقع" },
  "workflow-automation": { fr: "Automatisation des process", ar: "أتمتة المهام" },
  "technical-seo-audit": { fr: "Audit SEO technique", ar: "تدقيق سيو تقني" },
};

/**
 * The service's name in the given language, falling back to whatever the
 * catalogue holds.
 */
export function localizedServiceTitle(service, language) {
  if (!service) return "";
  const lang = String(language || "").split("-")[0];
  const base = service.title || service.name || "";
  if (lang === "en") return base;
  return serviceTitles[service.id]?.[lang] || base;
}

/**
 * Bundle descriptions in the three languages.
 *
 * The bundle cards showed `bundle.description` straight from the data files,
 * which is English for ten of the twelve bundles and French for the two
 * web-development ones. A French or Arabic visitor on /services/graphic-design
 * therefore read an English sentence under a French title. Each entry below
 * supplies every language the data file does not; a missing language falls
 * back to the data, so a new bundle shows its own text rather than a blank.
 */
export const bundleDescriptions = {
  // Graphic design
  "brand-starter": {
    fr: "Les essentiels de l'identité pour une marque qui démarre.",
    ar: "أساسيات الهوية البصرية للعلامات الجديدة.",
  },
  "print-essentials": {
    fr: "Pack complet de design print pour votre entreprise.",
    ar: "باقة تصميم مطبوعات كاملة لشركتك.",
  },

  // Social media
  "social-starter": {
    fr: "Pour une entreprise qui démarre sur les réseaux sociaux.",
    ar: "للشركات اللي بادية فمواقع التواصل.",
  },
  "social-growth": {
    fr: "Accélérez votre présence sur l'ensemble des plateformes.",
    ar: "سرّع حضورك على جميع المنصات.",
  },

  // Marketing strategy
  "strategy-essentials": {
    fr: "Les bases stratégiques d'un marketing solide.",
    ar: "الأسس الاستراتيجية لتسويق متين.",
  },
  "growth-accelerator": {
    fr: "Pack complet pour une entreprise en phase de croissance.",
    ar: "باقة كاملة للشركات فمرحلة النمو.",
  },

  // UGC
  "ugc-starter": {
    fr: "Lancez votre stratégie UGC avec du contenu authentique.",
    ar: "ابدا استراتيجية UGC بمحتوى حقيقي.",
  },
  "ugc-complete": {
    fr: "Suite UGC complète pour un impact maximal.",
    ar: "باقة UGC كاملة لأقصى تأثير.",
  },

  // Photography
  "photo-starter": {
    fr: "Les services photo essentiels pour une nouvelle marque.",
    ar: "خدمات التصوير الأساسية للعلامات الجديدة.",
  },
  "photo-complete": {
    fr: "Couverture photo complète pour une marque établie.",
    ar: "تغطية تصوير كاملة للعلامات المعروفة.",
  },

  // Web development (the data file is French, so these supply en and ar)
  "web-complet": {
    en: "Professional website with SEO and deployment included.",
    ar: "موقع احترافي مع السيو والنشر.",
  },
  "presence-en-ligne": {
    en: "Landing page and portfolio to establish your digital presence.",
    ar: "لاندينغ بيج وبورتفوليو باش تبني حضورك الرقمي.",
  },

  // Automation and AI agents
  "automatisation-essentiel": {
    en: "One channel, the agent and the orders organised: where a small project starts.",
    ar: "قناة وحدة، الوكيل والطلبات منظمين: بداية المشروع الصغير.",
  },
  "automatisation-croissance": {
    en: "Several channels, the CRM wired in and the compliance file prepared.",
    ar: "عدة قنوات، الربط مع CRM وملف المطابقة موجود.",
  },

  // Celebrations
  "pack-mariage": {
    en: "Photo and video of the day, with the Best Of film edited.",
    ar: "تصوير وفيديو ديال النهار، مع فيلم Best Of مونطي.",
  },
  "pack-celebration": {
    en: "The two ceremonies before the wedding, covered together.",
    ar: "الحفلتين لي قبل العرس، مغطيين مع بعض.",
  },
};

/**
 * The bundle's description in the given language, falling back to the
 * catalogue's own text.
 */
export function localizedBundleDescription(bundle, language) {
  if (!bundle) return "";
  const lang = String(language || "").split("-")[0];
  return bundleDescriptions[bundle.id]?.[lang] || bundle.description || "";
}
