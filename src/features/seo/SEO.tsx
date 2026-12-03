import { Helmet } from "react-helmet-async"
import type { SEOConfig } from "../../shared/types"

const DEFAULT_SEO: SEOConfig = {
  title:
    "Edith Digital Services - Création de sites web, Design, SEO & Services numériques",
  description:
    "Agence digitale spécialisée dans la création de sites web, le développement, le design graphique et le référencement SEO. Accompagnement sur-mesure pour votre transformation numérique.",
  ogType: "website",
  twitterCard: "summary_large_image",
}

const SITE_URL = "https://edithdigital.com"
const SITE_NAME = "Edith Digital Services"
const DEFAULT_OG_IMAGE = "/og-image.svg"

export function SEO({
  title,
  description,
  canonical,
  ogImage,
  ogType,
  twitterCard,
  noIndex = false,
  noFollow = false,
  structuredData,
}: SEOConfig) {
  const fullTitle = title.includes(SITE_NAME)
    ? title
    : `${title} | ${SITE_NAME}`
  const finalOgImage = ogImage
    ? `${SITE_URL}${ogImage}`
    : `${SITE_URL}${DEFAULT_OG_IMAGE}`
  const finalCanonical = canonical ? `${SITE_URL}${canonical}` : SITE_URL

  const jsonLd = structuredData
    ? {
        "@context": "https://schema.org",
        ...structuredData,
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={`${noIndex ? "noindex" : "index"},${
          noFollow ? "nofollow" : "follow"
        }`}
      />
      <link rel="canonical" href={finalCanonical} />

      <meta property="og:type" content={ogType || DEFAULT_SEO.ogType} />
      <meta property="og:url" content={finalCanonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={finalOgImage} />
      <meta property="og:site_name" content={SITE_NAME} />

      <meta
        name="twitter:card"
        content={twitterCard || DEFAULT_SEO.twitterCard}
      />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={finalOgImage} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  )
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Edith Digital Services",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      "https://linkedin.com/company/edith-digital",
      "https://twitter.com/edithdigital",
      "https://facebook.com/edithdigital",
      "https://instagram.com/edithdigital",
      "https://youtube.com/channel/UCXJ7rZT2kbDkdVG30qNeTWQ",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+33-6-78-58-13-06",
      contactType: "customer service",
      availableLanguage: ["French", "English"],
    },
  }
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Edith Digital Services",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }
}

export function generateServiceSchema(service: {
  name: string
  description: string
  url: string
  provider: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: service.url,
    provider: {
      "@type": "Organization",
      name: service.provider,
    },
  }
}

export function generateVideoObjectSchema(video: {
  name: string
  description: string
  thumbnailUrl: string
  uploadDate: string
  duration?: string
  contentUrl: string
  embedUrl: string
  interactionCount?: number
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.name,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: video.contentUrl,
    embedUrl: video.embedUrl,
    interactionStatistic: video.interactionCount
      ? {
          "@type": "InteractionCounter",
          interactionType: { "@type": "WatchAction" },
          userInteractionCount: video.interactionCount,
        }
      : undefined,
  }
}

interface BreadcrumbItem {
  name: string
  url: string
}

export function generateBreadcrumbSchema(items: Array<BreadcrumbItem>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

interface FAQItem {
  question: string
  answer: string
}

export function generateFAQSchema(faqs: Array<FAQItem>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}
