import type { SiteConfig, NavItem, FooterSection } from "../shared/types"

export const siteConfig: SiteConfig = {
  name: "Edith Digital Services",
  description:
    "Agence digitale spécialisée dans la création de sites web, le développement, le design graphique et le référencement SEO. Accompagnement sur-mesure pour votre transformation numérique.",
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

export const navItems: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Vidéos", href: "/videos" },
  { label: "Contact", href: "/contact" },
]

export const footerSections: FooterSection[] = [
  {
    title: "Services",
    links: [
      { label: "Création de sites web", href: "/services#sites-web" },
      { label: "Développement web", href: "/services#developpement" },
      { label: "Design graphique", href: "/services#design" },
      { label: "Référencement SEO", href: "/services#seo" },
      { label: "Services numériques", href: "/services#numeriques" },
    ],
  },
  {
    title: "Entreprise",
    links: [
      { label: "À propos", href: "/a-propos" },
      { label: "Réalisations", href: "/realisations" },
      { label: "Vidéos", href: "/videos" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Légal",
    links: [
      { label: "Mentions légales", href: "/mentions-legales" },
      {
        label: "Politique de confidentialité",
        href: "/politique-confidentialite",
      },
      { label: "Cookies", href: "/cookies" },
    ],
  },
]
