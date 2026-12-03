export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  ctaText?: string
  ctaHref?: string
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  image: string
  imageAlt: string
  tags: string[]
  url?: string
  client?: string
  year?: number
}

export interface Video {
  id: string
  title: string
  description: string
  thumbnail: string
  publishedAt: string
  viewCount: number
  url: string
  embedUrl: string
  duration?: string
  hasWhatsAppCTA?: boolean
}

export interface Testimonial {
  id: string
  author: string
  role?: string
  company?: string
  content: string
  avatar?: string
  rating?: number
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  avatar?: string
  social?: {
    linkedin?: string
    twitter?: string
  }
}

export interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  subject: string
  service?: string
  budget?: string
  message: string
  consent: boolean
  honeypot?: string
}

export interface ContactFormErrors {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  subject?: string
  message?: string
  consent?: string
}

export interface SEOConfig {
  title: string
  description: string
  canonical?: string
  ogImage?: string
  ogType?: "website" | "article"
  twitterCard?: "summary_large_image" | "summary"
  noIndex?: boolean
  noFollow?: boolean
  structuredData?: Record<string, unknown>
}

export interface SiteConfig {
  name: string
  description: string
  url: string
  ogImage: string
  twitterHandle?: string
  contactEmail: string
  contactPhone?: string
  address?: {
    street: string
    city: string
    postalCode: string
    country: string
  }
  social: {
    linkedin?: string
    twitter?: string
    facebook?: string
    instagram?: string
    youtube?: string
  }
  legal: {
    companyName: string
    siren?: string
    tva?: string
    rcs?: string
    capital?: string
    director: string
    host: {
      name: string
      url: string
    }
  }
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface FooterLink {
  label: string
  href: string
}

export interface FooterSection {
  title: string
  links: FooterLink[]
}
