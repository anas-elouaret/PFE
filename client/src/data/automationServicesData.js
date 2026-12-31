/**
 * Automatisation et agents IA — the seventh service family.
 *
 * The offer this family sells was written out in full before any of it
 * reached the site (the automation offer doc: three capabilities sold on
 * their own or together, three target sectors, and a four-step sales path
 * that always starts with a free diagnostic). Until now the site carried
 * only two loose services from it, filed under web development, so the
 * offer existed on paper and nowhere a visitor could see it.
 *
 * Two deliberate choices:
 *
 * No `price` on the services below. The setup-and-subscription figures are
 * internal: they belong in a written quote after the diagnostic, not in a
 * JavaScript bundle any visitor can read. Prices are hidden sitewide anyway
 * (SHOW_PRICES), so every card shows "Sur devis" and the cart treats a
 * missing price as 0 rather than breaking.
 *
 * No promise about sales. The offer is explicit that what is sold is time
 * recovered and orders not lost, both measurable, never a percentage added
 * to revenue. The copy below keeps that line: a client who is told sales
 * will rise holds us to something outside our hands, and leaves in month two.
 */
export const services = [
  {
    id: "diagnostic-automatisation",
    title: "Diagnostic d'automatisation",
    description:
      "Une demi-heure pour compter ce que vous traitez à la main : messages par semaine, questions qui reviennent, et où les commandes se perdent. Vous repartez avec une page de chiffres, que la suite se fasse avec nous ou non.",
    category: "automation",
    icon: "🔍",
    popular: true,
    tags: ["diagnostic", "audit", "gratuit"],
    features: [
      "Volume réel de messages et de demandes sur une semaine type",
      "Les dix questions qui reviennent le plus, comptées sur vos conversations",
      "Les points où une demande se perd entre Instagram, WhatsApp et le téléphone",
      "Une estimation du temps récupérable, en heures",
      "Aucun chiffrage avant ce diagnostic : le périmètre se mesure, il ne se devine pas",
    ],
  },
  {
    id: "agent-whatsapp",
    title: "Agent WhatsApp",
    description:
      "Un agent sur WhatsApp Business qui répond en darija et en français à partir de votre catalogue, de vos prix et de vos règles, et qui passe la main à une personne dès qu'il ne sait pas.",
    category: "automation",
    icon: "💬",
    popular: true,
    tags: ["whatsapp", "agent", "service-client"],
    features: [
      "Répond depuis vos contenus à vous, jamais depuis des connaissances générales",
      "Darija et français dans la même conversation",
      "Testé sur 30 à 50 vraies questions tirées de vos anciennes discussions avant la mise en service",
      "Transfert à un humain avec le contexte de la conversation",
      "Se présente comme assistant automatique dès le premier message",
    ],
  },
  {
    id: "organisation-commandes",
    title: "Organisation des commandes",
    description:
      "Les commandes arrivent d'Instagram, de WhatsApp et du téléphone et se perdent dans les discussions. Une seule entrée les collecte, les enregistre dans un tableau ou votre CRM, et vous notifie.",
    category: "automation",
    icon: "📋",
    tags: ["commandes", "process", "crm"],
    features: [
      "Collecte le nom, le téléphone, le produit et la ville avant d'enregistrer",
      "Enregistrement dans Google Sheets ou dans votre CRM",
      "Notification à chaque nouvelle commande",
      "Mesuré : part de commandes incomplètes avant et après",
      "Mesuré : délai entre la demande et la confirmation",
    ],
  },
  {
    id: "confirmation-cod",
    title: "Confirmation des commandes COD",
    description:
      "Chaque colis payé à la livraison et refusé à la porte, ce sont des frais de livraison perdus. Un message de confirmation part avant l'expédition, et sans réponse sous 24 heures la commande est signalée pour un appel.",
    category: "automation",
    icon: "📦",
    popular: true,
    tags: ["cod", "e-commerce", "livraison"],
    features: [
      "Message de confirmation sur WhatsApp avant que le colis parte",
      "Sans réponse sous 24 heures, la commande passe en file d'appel",
      "Relance qui s'arrête dès que le client répond",
      "Les commandes confirmées sortent confirmées, pas supposées",
      "Mesuré : taux de refus à la livraison avant et après",
    ],
  },
  {
    id: "qualification-leads",
    title: "Qualification des leads",
    description:
      "Pour l'immobilier surtout : l'agent répond aux questions sur le bien et filtre avant la visite — budget, financement, ville, disponibilité. Les leads qui passent le filtre arrivent qualifiés dans le CRM.",
    category: "automation",
    icon: "🎯",
    tags: ["immobilier", "leads", "qualification"],
    features: [
      "Répond en moins d'une minute, 24 h sur 24, depuis votre base d'annonces",
      "Filtre sur le budget, le financement (crédit ou comptant), la ville et le délai",
      "Les leads qualifiés arrivent dans le CRM avec leurs réponses",
      "Les autres sont enregistrés sans mobiliser votre temps",
      "Des visites filtrées au lieu de visites à l'aveugle",
    ],
  },
  {
    id: "reservation-automatique",
    title: "Prise de réservation",
    description:
      "Pour les restaurants : l'agent prend la réservation — couverts, heure, nom, téléphone — l'enregistre dans un seul tableau avec confirmation automatique, et bascule vers le téléphone dès que la demande sort de l'ordinaire.",
    category: "automation",
    icon: "🍽️",
    tags: ["restaurant", "reservation", "whatsapp"],
    features: [
      "Couverts, heure, nom et téléphone enregistrés dans un tableau unique",
      "Confirmation envoyée automatiquement au client",
      "Répond au menu, aux horaires et à l'adresse, carte à l'appui",
      "Les grandes tables et les demandes particulières passent au téléphone",
      "Le service n'est plus interrompu par le téléphone aux heures de pointe",
    ],
  },
  {
    id: "integration-crm",
    title: "Intégration CRM",
    description:
      "L'équipe ressaisit la même information à trois endroits et les suivis se perdent. L'information part de la conversation vers un seul CRM, et y reste à jour.",
    category: "automation",
    icon: "🔗",
    tags: ["crm", "integration", "hubspot"],
    features: [
      "Un CRM au choix : HubSpot, Odoo ou Airtable",
      "L'information saisie une fois, disponible partout",
      "Les comptes et les clés restent au nom de votre entreprise, pas de la nôtre",
      "Historique des échanges rattaché à chaque contact",
      "Documentation de la liaison, pour que rien ne soit une boîte noire",
    ],
  },
  {
    id: "pack-conformite-cndp",
    title: "Pack conformité CNDP",
    description:
      "Un agent qui collecte un nom et un numéro traite des données personnelles au sens de la loi 09-08, qui impose une déclaration préalable. Le dossier est préparé avec vous : texte de consentement, politique de confidentialité, registre et aide à la déclaration.",
    category: "automation",
    icon: "📑",
    tags: ["cndp", "conformite", "09-08"],
    features: [
      "Texte de consentement et mention d'assistant automatique dans la conversation",
      "Politique de confidentialité rédigée pour le traitement réellement en place",
      "Registre des traitements, demandé lors des contrôles",
      "Durée de conservation fixée par écrit et suppression programmée",
      "Aide à la déclaration sur portail.cndp.ma — la déclaration reste au nom du client, responsable du traitement",
    ],
  },
  {
    id: "formation-equipe-ia",
    title: "Formation de l'équipe",
    description:
      "Deux heures avec les personnes qui vont vivre avec l'agent au quotidien : reprendre une conversation, corriger une réponse fausse, et reconnaître ce qui est une panne de ce qui est une demande de changement.",
    category: "automation",
    icon: "🎓",
    tags: ["formation", "equipe", "autonomie"],
    features: [
      "Reprendre la main sur une conversation en cours",
      "Mettre à jour le contenu dont l'agent se sert",
      "Distinguer une panne d'une demande d'évolution",
      "Lire le rapport mensuel et savoir quoi en faire",
      "Session enregistrée, pour les personnes qui arrivent après",
    ],
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot for Your Site",
    description:
      "An assistant on your own site that answers from your services, your prices and your pages, and hands a lead over with the details filled in.",
    price: 6000,
    category: "automation",
    icon: "🤖",
    tags: ["ai", "chatbot", "support", "leads"],
    features: [
      "Answers drawn from your own content, not from general knowledge",
      "A written fallback for every question it cannot answer",
      "Captures name, need and contact, and emails them to you",
      "French, Moroccan Arabic and English in the same conversation",
      "A monthly cost estimate before anything is switched on",
    ],
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    description:
      "The repeated parts of your week, automated: quote replies, follow-ups, order entries and a weekly report that writes itself.",
    price: 4500,
    category: "automation",
    icon: "⚙️",
    tags: ["automation", "operations", "reporting"],
    features: [
      "Up to three workflows mapped with you before anything is built",
      "Form, order or message routed automatically where it belongs",
      "Follow-up sequences that stop when a human replies",
      "A weekly summary mailed to you, built from your real data",
      "Documentation so the automation is not a black box",
    ],
  },
];

export const categories = [
  { id: "all", name: "All Services" },
  { id: "agents", name: "Agents" },
  { id: "process", name: "Process" },
  { id: "conformite", name: "Conformité" },
];

/**
 * No price or savings on these bundles: the setup and subscription figures
 * are internal and stay in the written quote.
 */
export const bundles = [
  {
    id: "automatisation-essentiel",
    title: "Automatisation Essentiel",
    description: "Un canal, l'agent et les commandes organisées : le point de départ d'un petit projet.",
    category: "automation",
    icon: "💬",
    services: ["diagnostic-automatisation", "agent-whatsapp", "organisation-commandes"],
  },
  {
    id: "automatisation-croissance",
    title: "Automatisation Croissance",
    description: "Plusieurs canaux, le CRM relié et le dossier de conformité préparé.",
    category: "automation",
    icon: "🔗",
    services: ["agent-whatsapp", "integration-crm", "workflow-automation", "pack-conformite-cndp"],
  },
];
