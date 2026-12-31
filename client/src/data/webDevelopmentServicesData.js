export const services = [
  {
    id: "site-web",
    title: "Création de site web",
    description: "Site web professionnel sur mesure, responsive et optimisé pour votre activité.",
    price: 3500,
    category: "web-development",
    icon: "🌐",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80&v=9999",
    popular: true,
    tags: ["site-web", "developpement", "responsive"],
    features: [
      "Design responsive mobile-first",
      "Architecture moderne et performante",
      "Optimisation des performances",
      "Intégration de contenu",
      "Formulaire de contact fonctionnel",
    ],
  },
  {
    id: "seo-referencement",
    title: "SEO Référencement",
    description: "Optimisation de votre site pour les moteurs de recherche et amélioration du classement.",
    price: 2000,
    category: "web-development",
    icon: "🌐",
    image: "https://images.unsplash.com/photo-1743796055664-3473eedab36e?auto=format&fit=crop&w=600&q=80&v=9999",
    popular: true,
    tags: ["seo", "referencement", "google"],
    features: [
      "Audit SEO complet",
      "Optimisation on-page",
      "Analyse des mots-clés",
      "Amélioration de la vitesse",
      "Rapport mensuel de performance",
    ],
  },
  {
    id: "deployment",
    title: "Deployment",
    description: "Mise en production et déploiement continu de votre application web.",
    price: 1500,
    category: "web-development",
    icon: "🌐",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80&v=9999",
    tags: ["deployment", "devops", "production"],
    features: [
      "Configuration serveur",
      "CI/CD automatisé",
      "Domaine et hébergement",
      "Certificat SSL",
      "Monitoring et sauvegardes",
    ],
  },
  {
    id: "dashboard-creation",
    title: "Création de dashboard",
    description: "Tableaux de bord interactifs et analytiques pour piloter votre activité en temps réel.",
    price: 4000,
    category: "web-development",
    icon: "🌐",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80&v=9999",
    tags: ["dashboard", "analytics", "data"],
    features: [
      "Visualisation de données",
      "Graphiques interactifs",
      "Filtres et export CSV",
      "Interface administrateur",
      "Responsive design",
    ],
  },
  {
    id: "landing-page",
    title: "Landing Page",
    description: "Page d'atterrissage optimisée pour convertir vos visiteurs en clients.",
    price: 2000,
    category: "web-development",
    icon: "🌐",
    // image removed: this photo now returns 404
    popular: true,
    tags: ["landing-page", "conversion", "marketing"],
    features: [
      "Design orienté conversion",
      "Formulaire de capture",
      "Animations fluides",
      "Appels à l'action optimisés",
      "Intégration analytics",
    ],
  },
  {
    id: "portfolio",
    title: "Portfolio",
    description: "Site portfolio élégant pour présenter vos projets et attirer de nouveaux clients.",
    price: 2500,
    category: "web-development",
    icon: "🌐",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80&v=9999",
    tags: ["portfolio", "showcase", "professionnel"],
    features: [
      "Galerie de projets",
      "Page à propos",
      "Formulaire de contact",
      "Design personnalisé",
      "Optimisé mobile",
    ],
  },

  // ─── AI and automation builds ────────────────────────────────────────
  // Software, not documents: these are built, tested and handed over
  // running, like the rest of this family.
  {
    id: "technical-seo-audit",
    title: "Technical SEO Audit",
    description: "Why your site is not appearing, checked against the live pages: indexing, speed, structured data, and what to fix in what order.",
    price: 3000,
    category: "web-development",
    icon: "📈",
    tags: ["seo", "audit", "performance", "indexing"],
    features: [
      "Indexing checked page by page, with what Google actually sees",
      "Core Web Vitals measured, not estimated",
      "Titles, descriptions, canonicals and hreflang reviewed",
      "Structured data validated against what the page shows",
      "A fix list ordered by impact, each item with the exact change",
    ],
  },
];

export const bundles = [
  {
    id: "web-complet",
    title: "Site Web Complet",
    description: "Site web professionnel avec SEO et déploiement inclus.",
    price: 6000,
    category: "web-development",
    icon: "🌐",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80&v=9999",
    services: ["site-web", "seo-referencement", "deployment"],
    savings: 1000,
  },
  {
    id: "presence-en-ligne",
    title: "Présence en Ligne",
    description: "Landing page + portfolio pour établir votre présence digitale.",
    price: 3800,
    category: "web-development",
    icon: "🌐",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80&v=9999",
    services: ["landing-page", "portfolio"],
    savings: 700,
  },
];

export const recommendations = [
  { from: "site-web", to: "seo-referencement", reason: "Maximisez votre visibilité" },
  { from: "landing-page", to: "deployment", reason: "Mettez votre page en ligne" },
];

export const categories = [
  { id: "all", name: "All Services" },
  { id: "sites", name: "Sites" },
  { id: "optimisation", name: "Optimisation" },
  { id: "devops", name: "DevOps" },
];
