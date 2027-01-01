const BASE = "https://images.unsplash.com/";
const QUALITY = "auto=format&fit=crop&w=600&q=80&v=9999";

const serviceAssets = {
  // ─── GRAPHIC DESIGN ─────────────────────────────────────────────
  "logo-design": {
    visualCore: "Vector Logo Drafts – designer tablet screen with clean mark explorations",
    url: `${BASE}photo-1561070791-2526d30994b5?${QUALITY}`,
  },
  "brand-identity": {
    visualCore: "Brand Identity Style Guide – stationery, color palette swatches, and business cards",
    url: `${BASE}photo-1558655146-9f40138edfeb?${QUALITY}`,
  },
  "social-media-design": {
    visualCore: "Social Media Grid – vibrant post templates displayed on monitor and tablet",
    url: `${BASE}photo-1781606989242-2f2fe281d227?${QUALITY}`,
  },
  "poster-design": {
    visualCore: "High-Contrast Typography – bold editorial layout on magazine spread",
    url: `${BASE}photo-1572700432881-42c60fe8c869?${QUALITY}`,
  },
  "flyer-design": {
    visualCore: "Promotional Print Collateral – folded flyer mockup on branded desk",
    url: `${BASE}photo-1572044162444-ad60f128bdea?${QUALITY}`,
  },
  "business-cards": {
    visualCore: "Premium Stationery – debossed business cards on textured surface",
    url: `${BASE}photo-1718670013921-2f144aba173a?${QUALITY}`,
  },
  "packaging-design": {
    visualCore: "Product Packaging Mockup – box dieline with branded wrap",
    url: `${BASE}photo-1608248543803-ba4f8c70ae0b?${QUALITY}`,
  },
  "infographic-design": {
    visualCore: "Data Visualization – colorful charts and infographic layout",
    url: `${BASE}photo-1551288049-bebda4e38f71?${QUALITY}`,
  },

  // ─── SOCIAL MEDIA ───────────────────────────────────────────────
  "ig-management": {
    visualCore: "Instagram Feed Curation – phone screen with photo grid",
    url: `${BASE}photo-1781606989061-420b8dda8a17?${QUALITY}`,
  },
  "fb-management": {
    visualCore: "Facebook Brand Page – social dashboard on laptop",
    url: `${BASE}photo-1758613656529-e3f28f3b413a?${QUALITY}`,
  },
  "tiktok-management": {
    visualCore: "TikTok Content Feed – short-form video interface on phone",
    url: `${BASE}photo-1764160750157-b177825db165?${QUALITY}`,
  },
  "linkedin-management": {
    visualCore: "LinkedIn Professional Network – B2B profile and content",
    url: `${BASE}photo-1573164713714-d95e436ab8d6?${QUALITY}`,
  },
  "content-calendar": {
    visualCore: "Editorial Planner – monthly calendar with content blocks",
    url: `${BASE}photo-1506784983877-45594efa4cbe?${QUALITY}`,
  },
  "community-management": {
    visualCore: "Engagement Hub – conversation bubbles and community icons",
    url: `${BASE}photo-1556157382-97eda2d62296?${QUALITY}`,
  },
  "analytics-reporting": {
    visualCore: "Data Dashboard – performance metrics and KPI charts",
    url: `${BASE}photo-1686061594225-3e92c0cd51b0?${QUALITY}`,
  },

  // ─── MARKETING STRATEGY ─────────────────────────────────────────
  "brand-positioning": {
    visualCore: "Strategy Workshop – whiteboard with brand positioning maps",
    url: `${BASE}photo-1559136555-9303baea8ebd?${QUALITY}`,
  },
  "market-research": {
    visualCore: "Research Desk – market reports, personas, and data sheets",
    url: `${BASE}photo-1454165804606-c3d57bc86b40?${QUALITY}`,
  },
  "competitor-analysis": {
    visualCore: "Competitive Landscape – comparison matrix and SWOT board",
    url: `${BASE}photo-1507925921958-8a62f3d1a50d?${QUALITY}`,
  },
  "launch-plan-90": {
    visualCore: "Launch Timeline – monthly planner open across three months",
    url: `${BASE}photo-1435527173128-983b87201f4d?${QUALITY}`,
  },
  "workflow-automation": {
    visualCore: "Automated Reporting – laptop showing a live operations view",
    url: `${BASE}photo-1608222351212-18fe0ec7b13b?${QUALITY}`,
  },
  "technical-seo-audit": {
    visualCore: "Performance Graphs – web vitals and traffic curves on screen",
    url: `${BASE}photo-1551288049-bebda4e38f71?${QUALITY}`,
  },
  "content-strategy": {
    visualCore: "Editorial Blueprint – content pillars, topics, and channel plan",
    url: `${BASE}photo-1434030216411-0b793f4b4173?${QUALITY}`,
  },
  "funnel-strategy": {
    visualCore: "Conversion Funnel – awareness-to-retention pipeline visualization",
    url: `${BASE}photo-1460925895917-afdab827c52f?${QUALITY}`,
  },
  "launch-strategy": {
    visualCore: "Go-To-Market Launch – product reveal and campaign timeline",
    url: `${BASE}photo-1519389950473-47ba0277781c?${QUALITY}`,
  },
  "growth-strategy": {
    visualCore: "Growth Trajectory – scaling metrics and hockey-stick chart",
    url: `${BASE}photo-1620325867502-221cfb5faa5f?${QUALITY}`,
  },

  // ─── UGC CONTENT ────────────────────────────────────────────────
  "tiktok-videos": {
    visualCore: "TikTok Creator Setup – ring light, phone tripod, behind-the-scenes",
    url: `${BASE}photo-1764162051343-73cff9ec72f7?${QUALITY}`,
  },
  "instagram-reels": {
    visualCore: "Reels Production – dynamic framing with music waveform overlay",
    // Was photo-1611162616475: the 3D YouTube logo, same series as the
    // Instagram icons already pulled. Replaced with a real shoot setup.
    url: `${BASE}photo-1764013003144-2e367f91c690?${QUALITY}`,
  },
  "product-reviews": {
    visualCore: "Honest Review Setup – product on clean background with review card",
    url: `${BASE}photo-1633533452148-a9657d2c9a5f?${QUALITY}`,
  },
  "unboxing-videos": {
    visualCore: "Unboxing Experience – packaging tear with product reveal moment",
    url: `${BASE}photo-1585221330389-24fb30535ec7?${QUALITY}`,
  },
  "lifestyle-videos": {
    visualCore: "Authentic Lifestyle – natural product integration in real-world scene",
    url: `${BASE}photo-1758273238952-9f9521504c7d?${QUALITY}`,
  },
  "storytelling-ads": {
    visualCore: "Narrative Ad Production – storyboard with emotional arc frames",
    url: `${BASE}photo-1432888498266-38ffec3eaf0a?${QUALITY}`,
  },
  "tutorial-videos": {
    visualCore: "How-To Content – step-by-step demonstration with tool close-up",
    url: `${BASE}photo-1764664035133-0d2ca12016dd?${QUALITY}`,
  },
  "before-after": {
    visualCore: "Transformation Comparison – split-screen before/after result",
    // url removed: the photo it pointed at returns 404
  },

  // ─── PHOTOGRAPHY ────────────────────────────────────────────────
  "product-photography": {
    visualCore: "Studio Product Shot – professional lighting with focus on texture",
    url: `${BASE}photo-1542038784456-1ea8e935640e?${QUALITY}`,
  },
  "lifestyle-photography": {
    visualCore: "Candid Lifestyle – natural light portrait in authentic setting",
    url: `${BASE}photo-1512813498716-3e640fed3f39?${QUALITY}`,
  },
  "corporate-photography": {
    visualCore: "Corporate Headshot – professional portrait with office backdrop",
    url: `${BASE}photo-1573164713714-d95e436ab8d6?${QUALITY}`,
  },
  "event-photography": {
    visualCore: "Event Coverage – keynote speaker with audience in conference hall",
    url: `${BASE}photo-1505373877841-8d25f7d46678?${QUALITY}`,
  },
  "food-photography": {
    visualCore: "Food Styling – overhead flat lay of plated dish with props",
    url: `${BASE}photo-1467003909585-2f8a72700288?${QUALITY}`,
  },
  "ecommerce-photography": {
    visualCore: "E-Commerce Catalog – consistent product isolation on white",
    url: `${BASE}photo-1556742049-0cfed4f6a45d?${QUALITY}`,
  },
  "fashion-photography": {
    visualCore: "Editorial Fashion – dramatic lighting with styled lookbook composition",
    url: `${BASE}photo-1469334031218-e382a71b716b?${QUALITY}`,
  },
  "real-estate-photography": {
    visualCore: "Interior Architecture – wide-angle room with natural light",
    url: `${BASE}photo-1560448204-e02f11c3d0e2?${QUALITY}`,
  },
  "portrait-photography": {
    visualCore: "Portrait Session – professional depth-of-field with subject focus",
    url: `${BASE}photo-1519699047748-de8e457a634e?${QUALITY}`,
  },
  "architectural-photography": {
    visualCore: "Structural Architecture – geometric lines of modern facade",
    url: `${BASE}photo-1518005020951-eccb494ad742?${QUALITY}`,
  },

  // ─── WRITTEN & AI-BUILT DELIVERABLES ────────────────────────────
  // Documents and software, so the photograph stands for the artefact the
  // client receives: a planner, a brief, a dashboard. Five of the eighteen
  // new services carry no photo on purpose — nothing honest was available —
  // and fall back to the drawn panel in ServiceVisual.
  "brand-copy-pack": {
    visualCore: "Brand Naming Cards – name and tagline options laid out on a desk",
    url: `${BASE}photo-1763705857736-2b4f16a33758?${QUALITY}`,
  },
  "brand-book-written": {
    visualCore: "Brand Book Pages – printed guideline cards beside a notepad",
    url: `${BASE}photo-1648260295961-2773afba56ce?${QUALITY}`,
  },
  "brand-audit": {
    visualCore: "Audit Spread – printed samples compared side by side on paper",
    url: `${BASE}photo-1651164653520-010c766aebf1?${QUALITY}`,
  },
  "content-calendar-30": {
    visualCore: "Month Planner – wall calendar with posts pinned across the weeks",
    url: `${BASE}photo-1633526543814-9718c8922b7a?${QUALITY}`,
  },
  "caption-pack": {
    visualCore: "Blank Page – open notebook and pen, captions about to be written",
    url: `${BASE}photo-1501618669935-18b6ecb13d6d?${QUALITY}`,
  },
  "reels-script-pack": {
    visualCore: "Script Notebook – open pages with pens laid out for a shot list",
    url: `${BASE}photo-1761322572550-967ea8c0bfd9?${QUALITY}`,
  },
  "hook-bank": {
    visualCore: "Highlighted Lines – marker picking out openings on a written page",
    url: `${BASE}photo-1506784365847-bbad939e9335?${QUALITY}`,
  },
  "creator-brief": {
    visualCore: "Brief on the Desk – workspace set up with notebooks and stationery",
    url: `${BASE}photo-1590102425712-1c28a0d6b85b?${QUALITY}`,
  },

  // ─── UGC CONTENT ────────────────────────────────────────────────

  // ─── PHOTOGRAPHY ────────────────────────────────────────────────

  "profile-optimization": {
    visualCore: "Profile Audit – phone showing a polished brand profile",
    url: `${BASE}photo-1611926653458-09294b3142bf?${QUALITY}`,
  },
  "personas-messaging": {
    visualCore: "Persona Cards – audience profiles laid out on a desk",
    url: `${BASE}photo-1522071820081-009f0129c71c?${QUALITY}`,
  },
  "product-copy-seo": {
    visualCore: "Product Listing – clean product shot beside its description",
    url: `${BASE}photo-1556742049-0cfed4f6a45d?${QUALITY}`,
  },
  "shot-list-moodboard": {
    visualCore: "Shot List – contact sheet and moodboard pinned to a wall",
    url: `${BASE}photo-1542744173-8e7e53415bb0?${QUALITY}`,
  },
  "product-shoot-guide": {
    visualCore: "Studio Setup – product lit on a seamless backdrop",
    url: `${BASE}photo-1581291518857-4e27b48ff24e?${QUALITY}`,
  },
  "site-web": {
    visualCore: "Website Build – browser window of a finished site",
    url: `${BASE}photo-1460925895917-afdab827c52f?${QUALITY}`,
  },
  "seo-referencement": {
    visualCore: "Search Results – analytics showing organic growth",
    url: `${BASE}photo-1551288049-bebda4e38f71?${QUALITY}`,
  },
  "deployment": {
    visualCore: "Deployment – terminal showing a successful build",
    url: `${BASE}photo-1498050108023-c5249f4df085?${QUALITY}`,
  },
  "dashboard-creation": {
    visualCore: "Dashboard – live metrics on a wide screen",
    url: `${BASE}photo-1543286386-713bdd548da4?${QUALITY}`,
  },
  "landing-page": {
    visualCore: "Landing Page – single-page layout open on a laptop",
    url: `${BASE}photo-1467232004584-a241de8bcf5d?${QUALITY}`,
  },
  "portfolio": {
    visualCore: "Portfolio – creative work displayed across a grid",
    url: `${BASE}photo-1545665277-5937489579f2?${QUALITY}`,
  },
  "ai-chatbot": {
    visualCore: "Chat Assistant – conversation window answering a visitor",
    url: `${BASE}photo-1587560699334-cc4ff634909a?${QUALITY}`,
  },
  "competitor-deep-dive": {
    visualCore: "Competitor Report – five brands compared page by page",
    url: `${BASE}photo-1590650153855-d9e808231d41?${QUALITY}`,
  },
  "diagnostic-automatisation": {
    visualCore: "Diagnostic – notes and message counts worked out on paper",
    url: `${BASE}photo-1454165804606-c3d57bc86b40?${QUALITY}`,
  },
  "agent-whatsapp": {
    visualCore: "Phone Chat – a conversation answered on a messaging app",
    url: `${BASE}photo-1611746872915-64382b5c76da?${QUALITY}`,
  },
  "organisation-commandes": {
    visualCore: "Order Desk – incoming orders collected into one list",
    url: `${BASE}photo-1552664730-d307ca884978?${QUALITY}`,
  },
  "confirmation-cod": {
    visualCore: "Parcel Confirmed – package checked before dispatch",
    url: `${BASE}photo-1586769852836-bc069f19e1b6?${QUALITY}`,
  },
  "qualification-leads": {
    visualCore: "Viewing – keys and a property handed over",
    url: `${BASE}photo-1560518883-ce09059eeffa?${QUALITY}`,
  },
  "reservation-automatique": {
    visualCore: "Set Table – restaurant table laid for a booking",
    url: `${BASE}photo-1517248135467-4c7edcad34c4?${QUALITY}`,
  },
  "integration-crm": {
    visualCore: "Connected Systems – records flowing into one place",
    url: `${BASE}photo-1563986768609-322da13575f3?${QUALITY}`,
  },
  "pack-conformite-cndp": {
    visualCore: "Compliance File – signed paperwork in a folder",
    url: `${BASE}photo-1521791136064-7986c2920216?${QUALITY}`,
  },
  "formation-equipe-ia": {
    visualCore: "Team Session – a short training round a laptop",
    url: `${BASE}photo-1573164713988-8665fc963095?${QUALITY}`,
  },
  "mariage-marocain": {
    visualCore: "Wedding Day – bride and groom photographed during the celebration",
    url: `${BASE}photo-1519225421980-715cb0215aed?${QUALITY}`,
  },
  "video-evenement": {
    visualCore: "Event Filming – camera on a stabiliser covering a celebration",
    url: `${BASE}photo-1493225457124-a3eb161ffa5f?${QUALITY}`,
  },
  "best-of-montage": {
    visualCore: "Edit Suite – footage cut together on a timeline",
    url: `${BASE}photo-1574717024653-61fd2cf4d44d?${QUALITY}`,
  },
  "fiancailles": {
    visualCore: "Engagement – rings exchanged between two hands",
    url: `${BASE}photo-1505236858219-8359eb29e329?${QUALITY}`,
  },
  "ceremonie-henne": {
    visualCore: "Henna Night – henna patterns drawn on hands",
    url: `${BASE}photo-1596178065887-1198b6148b2b?${QUALITY}`,
  },
  "anniversaire": {
    visualCore: "Birthday – candles lit on a cake before the guests",
    url: `${BASE}photo-1530103862676-de8c9debad1d?${QUALITY}`,
  },
  "fete-privee": {
    visualCore: "Family Gathering – a private celebration in full swing",
    url: `${BASE}photo-1529636798458-92182e662485?${QUALITY}`,
  },
  "salle-fetes": {
    visualCore: "Reception Hall – a venue dressed and lit for an evening",
    url: `${BASE}photo-1519167758481-83f550bb49b3?${QUALITY}`,
  },
};

export default serviceAssets;

export function getServiceImage(serviceId) {
  const asset = serviceAssets[serviceId];
  return asset ? asset.url : null;
}

export function getServiceVisualCore(serviceId) {
  const asset = serviceAssets[serviceId];
  return asset ? asset.visualCore : null;
}
