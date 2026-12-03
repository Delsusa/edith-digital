import type { SiteConfig } from "../shared/types"

const siteConfig: SiteConfig = {
  name: "Edith Digital Services",
  description:
    "Agence digitale spécialisée dans la création de sites web, le développement, le design graphique et le référencement SEO.",
  url: "https://edithdigital.com",
  ogImage: "/og-image.jpg",
  twitterHandle: "@edithdigital",
  contactEmail: "contact@edithdigital.com",
  contactPhone: "+33 6 78 58 13 06",
  address: {
    street: "Adresse à définir",
    city: "France",
    postalCode: "",
    country: "France",
  },
  social: {
    linkedin: "https://linkedin.com/company/edith-digital",
    twitter: "https://twitter.com/edithdigital",
    facebook: "https://facebook.com/edithdigital",
    instagram: "https://instagram.com/edithdigital",
    youtube: "https://youtube.com/channel/UCXJ7rZT2kbDkdVG30qNeTWQ",
  },
  legal: {
    companyName: "Edith Digital Services",
    siren: "SIREN à définir",
    tva: "TVA à définir",
    rcs: "RCS à définir",
    capital: "Capital à définir",
    director: "Dirigeant à définir",
    host: {
      name: "GitHub Pages / Netlify",
      url: "https://pages.github.com",
    },
  },
}

export const hero = {
  badge: "Agence digitale spécialisée",
  title: "Créez votre présence digitale avec expertise",
  description:
    "Edith Digital Services accompagne les entreprises dans leur transformation numérique : création de sites web, développement sur-mesure, design graphique et référencement SEO. Des solutions digitales performantes pour développer votre activité.",
  ctaPrimary: { label: "Demander un devis gratuit", href: "/contact" },
  ctaSecondary: { label: "Voir nos réalisations", href: "/realisations" },
  stats: [
    { value: "50+", label: "Projets réalisés" },
    { value: "5+", label: "Années d'expérience" },
    { value: "100%", label: "Clients satisfaits" },
    { value: "24/7", label: "Support disponible" },
  ],
}

export const services = {
  title: "Nos prestations",
  subtitle: "Une expertise complète pour votre réussite digitale",
  categories: [
    {
      id: "sites-web",
      title: "Création de sites web",
      description:
        "Sites vitrines, institutionnels, e-commerce et landing pages performants, responsive et optimisés pour la conversion.",
      icon: "Layout",
      features: [
        "Sites vitrines professionnels",
        "Sites institutionnels",
        "E-commerce / Boutiques en ligne",
        "Landing pages à haute conversion",
        "Refonte et modernisation",
        "Maintenance et mises à jour",
      ],
      ctaText: "Discuter de votre projet",
      ctaHref: "/contact",
    },
    {
      id: "developpement",
      title: "Développement web",
      description:
        "Développement d'applications web sur-mesure, APIs, intégrations et solutions techniques adaptées à vos besoins métiers.",
      icon: "Code",
      features: [
        "Applications web sur-mesure",
        "Développement React / Next.js",
        "APIs REST & GraphQL",
        "Intégrations tierces (CRM, ERP, Paiement)",
        "Optimisation des performances",
        "Migration et refonte technique",
      ],
      ctaText: "Discuter de votre projet",
      ctaHref: "/contact",
    },
    {
      id: "design",
      title: "Design graphique",
      description:
        "Identité visuelle, supports de communication, UI/UX design et direction artistique pour une image de marque forte et cohérente.",
      icon: "Palette",
      features: [
        "Identité visuelle & Logo",
        "Charte graphique complète",
        "UI/UX Design interfaces",
        "Supports print & digital",
        "Motion design",
        "Présentations & pitch decks",
      ],
      ctaText: "Discuter de votre projet",
      ctaHref: "/contact",
    },
    {
      id: "seo",
      title: "Référencement SEO",
      description:
        "Stratégie de référencement naturel pour améliorer votre visibilité sur les moteurs de recherche et générer du trafic qualifié.",
      icon: "Search",
      features: [
        "Audit SEO technique & sémantique",
        "Stratégie de mots-clés",
        "Optimisation on-page & technique",
        "Création de contenu optimisé",
        "Netlinking & autorité",
        "Suivi & reporting mensuel",
      ],
      ctaText: "Demander un audit gratuit",
      ctaHref: "/contact",
    },
    {
      id: "numeriques",
      title: "Services numériques",
      description:
        "Accompagnement global dans votre transformation digitale : conseil, stratégie, formation et gestion de projet.",
      icon: "Zap",
      features: [
        "Conseil & stratégie digitale",
        "Gestion de projet web",
        "Formation aux outils numériques",
        "Audit de maturité digitale",
        "Automatisation & no-code",
        "Support & maintenance continue",
      ],
      ctaText: "Discuter de vos besoins",
      ctaHref: "/contact",
    },
  ],
}

export const about = {
  title: "À propos d'Edith Digital Services",
  subtitle: "Votre partenaire de confiance pour la réussite digitale",
  mission:
    "Rendre le digital accessible et performant pour toutes les entreprises.",
  vision:
    "Devenir la référence des agences digitales à taille humaine, reconnues pour leur expertise technique et leur accompagnement personnalisé.",
  values: [
    {
      title: "Expertise technique",
      description:
        "Maîtrise des technologies modernes et des meilleures pratiques du développement web.",
    },
    {
      title: "Transparence",
      description:
        "Communication claire, devis détaillés, pas de frais cachés, reporting régulier.",
    },
    {
      title: "Proximité",
      description:
        "Un interlocuteur unique, réactif, qui comprend votre métier et vos enjeux.",
    },
    {
      title: "Résultats",
      description:
        "Approche orientée ROI : chaque projet vise des résultats mesurables et durables.",
    },
  ],
  approach: [
    {
      step: 1,
      title: "Découverte",
      description:
        "Analyse de vos besoins, objectifs et contraintes lors d'un premier échange gratuit.",
    },
    {
      step: 2,
      title: "Stratégie",
      description:
        "Proposition d'une solution adaptée avec planning, budget et livrables clairs.",
    },
    {
      step: 3,
      title: "Réalisation",
      description:
        "Développement itératif avec validations régulières et communication transparente.",
    },
    {
      step: 4,
      title: "Lancement",
      description:
        "Mise en production, formation, documentation et accompagnement post-lancement.",
    },
  ],
  team: [
    {
      name: "Édith Fondatrice",
      role: "Fondatrice & Directrice digitale",
      bio: "Experte en stratégie digitale et développement web avec plus de 10 ans d'expérience auprès de PME et grands comptes.",
    },
  ],
}

export const gallery = {
  title: "Nos réalisations",
  subtitle: "Découvrez quelques-uns de nos projets récents",
  categories: [
    "Tous",
    "Sites web",
    "E-commerce",
    "Applications",
    "Design",
    "SEO",
  ],
  projects: [
    {
      id: "proj-1",
      title: "Site institutionnel - Collectivité",
      category: "Sites web",
      description:
        "Refonte complète du site institutionnel avec accessibilité RGAA, gestion de contenus multilingue et intranet agents.",
      image: "/projects/collectivite.jpg",
      imageAlt: "Capture d'écran du site institutionnel",
      tags: ["React", "Accessibilité", "Multilingue"],
      client: "Collectivité territoriale",
      year: 2024,
    },
    {
      id: "proj-2",
      title: "E-commerce - Mode & Accessoires",
      category: "E-commerce",
      description:
        "Boutique en ligne performante avec gestion des stocks, paiement sécurisé, espace client et tableau de bord analytics.",
      image: "/projects/ecommerce-mode.jpg",
      imageAlt: "Capture d'écran de la boutique en ligne",
      tags: ["Next.js", "Stripe", "CMS Headless"],
      client: "Marque de mode",
      year: 2024,
    },
    {
      id: "proj-3",
      title: "Application SaaS - Gestion RH",
      category: "Applications",
      description:
        "Application web de gestion des ressources humaines : congés, évaluations, organigramme, reporting automatisé.",
      image: "/projects/saas-rh.jpg",
      imageAlt: "Capture d'écran de l'application SaaS",
      tags: ["React", "Node.js", "PostgreSQL"],
      client: "Startup RH",
      year: 2023,
    },
    {
      id: "proj-4",
      title: "Identité visuelle - Cabinet Conseil",
      category: "Design",
      description:
        "Création d'une identité visuelle complète : logo, charte graphique, supports print, templates digitaux.",
      image: "/projects/identite-conseil.jpg",
      imageAlt: "Mockup de l'identité visuelle",
      tags: ["Branding", "Print", "Digital"],
      client: "Cabinet de conseil",
      year: 2023,
    },
    {
      id: "proj-5",
      title: "Refonte SEO - Site E-commerce",
      category: "SEO",
      description:
        "Audit technique, restructuration sémantique, optimisation contenus, netlinking : +150% de trafic organique en 6 mois.",
      image: "/projects/seo-ecommerce.jpg",
      imageAlt: "Graphique de progression du trafic SEO",
      tags: ["Audit SEO", "Contenu", "Netlinking"],
      client: "E-commerce B2B",
      year: 2024,
    },
    {
      id: "proj-6",
      title: "Landing Page - Lancement Produit",
      category: "Sites web",
      description:
        "Page de conversion optimisée A/B testing, intégration CRM, tracking avancé, temps de chargement < 1s.",
      image: "/projects/landing-produit.jpg",
      imageAlt: "Capture de la landing page",
      tags: ["Conversion", "A/B Testing", "Analytics"],
      client: "Editeur logiciel",
      year: 2024,
    },
  ],
}

export const videos = {
  title: "Nos vidéos",
  subtitle:
    "Conseils, actualités et expertise digitale sur notre chaîne YouTube",
  channelUrl: "https://youtube.com/channel/UCXJ7rZT2kbDkdVG30qNeTWQ",
  channelName: "Edith Digital",
}

export const contact = {
  title: "Contactez-nous",
  subtitle: "Parlons de votre projet digital",
  description:
    "Vous avez un projet ? Besoin d'un conseil ? Remplissez le formulaire ci-dessous, nous vous recontactons sous 24h ouvrées.",
  form: {
    firstNameLabel: "Prénom *",
    firstNamePlaceholder: "Votre prénom",
    lastNameLabel: "Nom *",
    lastNamePlaceholder: "Votre nom",
    emailLabel: "Email professionnel *",
    emailPlaceholder: "vous@entreprise.com",
    phoneLabel: "Téléphone",
    phonePlaceholder: "+33 6 XX XX XX XX",
    subjectLabel: "Objet *",
    subjectPlaceholder: "Objet de votre demande",
    subjectOptions: [
      { value: "", label: "Sélectionner un sujet" },
      { value: "devis", label: "Demande de devis" },
      { value: "site-web", label: "Création de site web" },
      { value: "developpement", label: "Développement web" },
      { value: "design", label: "Design graphique" },
      { value: "seo", label: "Référencement SEO" },
      { value: "maintenance", label: "Maintenance / Support" },
      { value: "autre", label: "Autre" },
    ],
    serviceLabel: "Type de prestation souhaitée",
    servicePlaceholder: "Choisir un type de prestation",
    serviceOptions: [
      { value: "", label: "Non précisé" },
      { value: "site-vitrine", label: "Site vitrine" },
      { value: "ecommerce", label: "E-commerce" },
      { value: "application", label: "Application web" },
      { value: "refonte", label: "Refonte de site existant" },
      { value: "design-branding", label: "Identité visuelle / Branding" },
      { value: "seo-audit", label: "Audit / Stratégie SEO" },
      { value: "maintenance", label: "Maintenance / Support" },
      { value: "conseil", label: "Conseil / Accompagnement" },
    ],
    budgetLabel: "Budget estimatif (optionnel)",
    budgetPlaceholder: "Sélectionner une fourchette",
    budgetOptions: [
      { value: "", label: "Non précisé" },
      { value: "<5k", label: "Moins de 5 000 €" },
      { value: "5k-15k", label: "5 000 € - 15 000 €" },
      { value: "15k-30k", label: "15 000 € - 30 000 €" },
      { value: "30k-50k", label: "30 000 € - 50 000 €" },
      { value: ">50k", label: "Plus de 50 000 €" },
    ],
    messageLabel: "Message *",
    messagePlaceholder: "Décrivez votre projet, vos objectifs, vos délais...",
    consentLabel:
      "J'accepte que mes données soient utilisées pour me recontacter dans le cadre de cette demande *",
    consentHint:
      "Vos données ne seront jamais vendues ni partagées. Consultez notre politique de confidentialité.",
    submitLabel: "Envoyer ma demande",
    submittingLabel: "Envoi en cours...",
    successTitle: "Message envoyé avec succès !",
    successMessage:
      "Nous avons bien reçu votre demande. Notre équipe vous recontactera sous 24h ouvrées à l'adresse email indiquée.",
    errorTitle: "Erreur lors de l'envoi",
    errorMessage:
      "Une erreur est survenue. Veuillez réessayer ou nous contacter directement par email à contact@edithdigital.com.",
  },
  info: [
    {
      icon: "Mail",
      label: "Email",
      value: "contact@edithdigital.com",
      href: "mailto:contact@edithdigital.com",
    },
    {
      icon: "Phone",
      label: "Téléphone",
      value: "+33 6 78 58 13 06",
      href: "tel:+33678581306",
    },
    {
      icon: "MapPin",
      label: "Localisation",
      value: "France (intervention à distance)",
      href: "#",
    },
    {
      icon: "Clock",
      label: "Disponibilité",
      value: "Lun-Ven : 9h-18h",
      href: "#",
    },
  ],
}

export const legal = {
  mentions: {
    title: "Mentions légales",
    lastUpdated: "Dernière mise à jour : Décembre 2024",
    sections: [
      {
        title: "1. Éditeur du site",
        content: `Le site edithdigital.com est édité par :\n\nEdith Digital Services\n${siteConfig.legal.companyName}\nCapital social : ${siteConfig.legal.capital}\nSIREN : ${siteConfig.legal.siren}\nRCS : ${siteConfig.legal.rcs}\nTVA intracommunautaire : ${siteConfig.legal.tva}\nSiège social : ${siteConfig.address?.street}, ${siteConfig.address?.postalCode} ${siteConfig.address?.city}\nDirecteur de la publication : ${siteConfig.legal.director}`,
      },
      {
        title: "2. Hébergement",
        content: `Le site est hébergé par :\n\n${siteConfig.legal.host.name}\n${siteConfig.legal.host.url}`,
      },
      {
        title: "3. Propriété intellectuelle",
        content: `L'ensemble du contenu du site (textes, images, logos, vidéos, code, structure) est la propriété exclusive d'Edith Digital Services ou fait l'objet d'une autorisation d'utilisation. Toute reproduction, représentation, modification ou exploitation non autorisée est interdite et constitue une contrefaçon sanctionnée par le Code de la propriété intellectuelle.`,
      },
      {
        title: "4. Responsabilité",
        content: `Edith Digital Services s'efforce de fournir des informations exactes et à jour. Toutefois, l'agence ne peut garantir l'exactitude, la complétude ou l'actualité des informations diffusées. L'utilisateur utilise le site à ses propres risques. Edith Digital Services ne saurait être tenue responsable de dommages directs ou indirects résultant de l'accès au site.`,
      },
      {
        title: "5. Liens hypertextes",
        content: `Le site peut contenir des liens vers des sites tiers. Edith Digital Services n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu. La création de liens vers le site edithdigital.com est autorisée sous réserve de ne pas porter atteinte à l'image de l'agence.`,
      },
      {
        title: "6. Droit applicable",
        content: `Les présentes mentions légales sont régies par le droit français. Tout litige relève de la compétence exclusive des tribunaux français.`,
      },
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    lastUpdated: "Dernière mise à jour : Décembre 2024",
    sections: [
      {
        title: "1. Responsable de traitement",
        content: `Edith Digital Services (voir mentions légales pour les coordonnées complètes) est responsable du traitement de vos données personnelles collectées via le site edithdigital.com.`,
      },
      {
        title: "2. Données collectées",
        content: `Nous collectons uniquement les données que vous nous transmettez volontairement via le formulaire de contact :\n\n• Identité : prénom, nom\n• Coordonnées : email, téléphone\n• Informations professionnelles : entreprise, type de projet, budget\n• Contenu du message\n\nNous ne collectons aucune donnée sensible.`,
      },
      {
        title: "3. Finalités du traitement",
        content: `Vos données sont traitées pour :\n\n• Répondre à votre demande de contact ou de devis\n• Vous adresser des informations commerciales (si consentement donné)\n• Établir des statistiques anonymes de fréquentation\n• Respecter nos obligations légales`,
      },
      {
        title: "4. Base légale",
        content: `• Exécution de mesures précontractuelles (demande de devis)\n• Consentement (newsletter, communications commerciales)\n• Intérêt légitime (statistiques, sécurité)\n• Obligation légale (facturation, comptabilité)`,
      },
      {
        title: "5. Destinataires",
        content: `Vos données sont accessibles uniquement :\n\n• À l'équipe d'Edith Digital Services (besoin d'en connaître)\n• Aux sous-traitants techniques (hébergement, email transactionnel) sous contrat de confidentialité\n• Aux autorités compétentes sur réquisition légale`,
      },
      {
        title: "6. Durée de conservation",
        content: `• Données de contact : 3 ans après le dernier contact\n• Données contractuelles : 10 ans (obligation comptable)\n• Cookies : 13 mois maximum (voir politique cookies)`,
      },
      {
        title: "7. Vos droits",
        content: `Conformément au RGPD, vous disposez des droits suivants :\n\n• Accès à vos données\n• Rectification des données inexactes\n• Effacement (« droit à l'oubli »)\n• Limitation du traitement\n• Portabilité de vos données\n• Opposition au traitement\n• Retrait du consentement à tout moment\n\nPour exercer vos droits : contact@edithdigital.com ou par courrier à l'adresse du siège social. Réponse sous 1 mois.`,
      },
      {
        title: "8. Sécurité",
        content: `Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données : chiffrement HTTPS, accès restreints, sauvegardes, formation de l'équipe.`,
      },
      {
        title: "9. Transferts hors UE",
        content: `Aucun transfert de données hors de l'Union Européenne n'est effectué, sauf si vous nous contactez depuis l'étranger (dans ce cas, le transfert est nécessaire à l'exécution du contact).`,
      },
      {
        title: "10. Réclamation",
        content: `En cas de litige, vous pouvez saisir la CNIL (Commission Nationale de l'Informatique et des Libertés) : www.cnil.fr`,
      },
    ],
  },
  cookies: {
    title: "Politique des cookies",
    lastUpdated: "Dernière mise à jour : Décembre 2024",
    sections: [
      {
        title: "1. Qu'est-ce qu'un cookie ?",
        content: `Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, smartphone, tablette) lors de la visite d'un site web. Il permet de stocker des informations de navigation.`,
      },
      {
        title: "2. Cookies utilisés",
        content: `• Cookies nécessaires (obligatoires) : fonctionnement du site, sécurité, session\n• Cookies d'analyse (optionnels) : Google Analytics / Matomo pour mesurer l'audience\n• Cookies tiers (optionnels) : YouTube (vidéos embarquées), réseaux sociaux (boutons de partage)`,
      },
      {
        title: "3. Gestion du consentement",
        content: `Un bandeau de consentement s'affiche à votre première visite. Vous pouvez :\n\n• Accepter tous les cookies\n• Refuser les cookies optionnels\n• Personnaliser vos choix\n• Modifier vos préférences à tout moment via le lien "Cookies" en bas de page`,
      },
      {
        title: "4. Durées de conservation",
        content: `• Cookies de session : supprimés à la fermeture du navigateur\n• Cookies persistants : 13 mois maximum (conformément aux recommandations CNIL)`,
      },
      {
        title: "5. Vos choix",
        content: `Vous pouvez configurer votre navigateur pour refuser ou supprimer les cookies. Notez que le refus des cookies nécessaires peut empêcher le bon fonctionnement du site.`,
      },
    ],
  },
}

export const notFound = {
  title: "Page introuvable",
  description: "La page que vous cherchez n'existe pas ou a été déplacée.",
  ctaLabel: "Retour à l'accueil",
  ctaHref: "/",
}

export const common = {
  loading: "Chargement...",
  error: "Une erreur est survenue",
  retry: "Réessayer",
  back: "Retour",
  next: "Suivant",
  previous: "Précédent",
  readMore: "Lire la suite",
  viewProject: "Voir le projet",
  contactUs: "Nous contacter",
  freeQuote: "Devis gratuit",
  learnMore: "En savoir plus",
}
