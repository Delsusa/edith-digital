import { SEO } from "../../features/seo/SEO"
import {
  generateWebSiteSchema,
  generateOrganizationSchema,
} from "../../features/seo/SEO"
import { Header } from "../../shared/ui/Header"
import { Footer } from "../../shared/ui/Footer"
import { Button, LinkButton } from "../../shared/ui/Button"
import { Card, CardContent } from "../../shared/ui/Card"
import { hero, services, common } from "../../content/copy"
import { Layout, Zap, Shield, Users, BarChart3 } from "lucide-react"
import { cn } from "../../shared/utils"

const serviceIcons: Record<string, React.ComponentType<{
  className?: string
}>> = {
  Layout,
  Code: () => <Layout className="h-6 w-6" />,
  Palette: () => <Layout className="h-6 w-6" />,
  Search: () => <BarChart3 className="h-6 w-6" />,
  Zap,
  Shield,
  Users,
}

function ServiceCard({
  category,
}: {
  category: typeof services.categories[0]
}) {
  const Icon = serviceIcons[category.icon] || Layout

  return (
    <Card variant="interactive" className="h-full flex flex-col">
      <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {category.title}
      </h3>
      <p className="text-gray-600 mb-4 flex-1">{category.description}</p>
      <ul className="space-y-2 mb-6 flex-1" role="list">
        {category.features.map((feature, index) => (
          <li
            key={index}
            className="flex items-center gap-2 text-sm text-gray-600"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>
      <LinkButton
        variant="secondary"
        className="w-full"
        href={category.ctaHref}
      >
        {category.ctaText}
      </LinkButton>
    </Card>
  )
}

function WhyChooseUs() {
  const reasons = [
    {
      icon: Zap,
      title: "Réactivité",
      description:
        "Réponse sous 24h, interlocuteur unique, gestion de projet agile.",
    },
    {
      icon: Shield,
      title: "Qualité & Sécurité",
      description:
        "Code review, tests automatisés, RGPD, accessibilité, performances.",
    },
    {
      icon: Users,
      title: "Accompagnement humain",
      description:
        "Pas de ticket anonyme : un expert dédié qui comprend votre métier.",
    },
    {
      icon: BarChart3,
      title: "Résultats mesurables",
      description:
        "KPIs définis ensemble, reporting transparent, optimisation continue.",
    },
  ]

  return (
    <section
      className="section bg-gray-50"
      aria-labelledby="why-choose-heading"
    >
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-12">
          <h2
            id="why-choose-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Pourquoi choisir Edith Digital Services ?
          </h2>
          <p className="text-lg text-gray-600">
            Une approche sur-mesure, technique et humaine pour garantir la
            réussite de vos projets digitaux.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <Card key={index} className="text-center p-6 h-full">
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                <reason.icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-600">{reason.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsBar() {
  return (
    <section
      className="section bg-gray-900 text-white"
      aria-label="Statistiques clés"
    >
      <div className="container">
        <div className="grid gap-8 md:grid-cols-4">
          {hero.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section
      className="section bg-primary text-white"
      aria-labelledby="cta-heading"
    >
      <div className="container text-center">
        <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold mb-4">
          Prêt à lancer votre projet digital ?
        </h2>
        <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
          Discutons de vos objectifs lors d\'un appel découverte gratuit et sans
          engagement.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <LinkButton
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto border-white text-white hover:bg-white/10"
            href="/contact"
          >
            Demander un devis gratuit
          </LinkButton>
          <LinkButton
            variant="ghost"
            size="lg"
            className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10"
            href="/realisations"
          >
            Voir nos réalisations
          </LinkButton>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  const websiteSchema = generateWebSiteSchema()
  const organizationSchema = generateOrganizationSchema()

  return (
    <>
      <SEO
        title={hero.title}
        description={hero.description}
        structuredData={{
          "@graph": [websiteSchema, organizationSchema],
        }}
      />

      <section
        className="relative min-h-screen flex items-center pt-20 pb-16 md:pb-24 overflow-hidden"
        aria-labelledby="hero-title"
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white z-0"
          aria-hidden="true"
        />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-slide-up">
              {hero.badge && (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <span
                    className="h-2 w-2 rounded-full bg-primary animate-pulse"
                    aria-hidden="true"
                  />
                  {hero.badge}
                </span>
              )}
              <h1
                id="hero-title"
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 text-balance"
              >
                {hero.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl">
                {hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <LinkButton
                  size="lg"
                  className="w-full sm:w-auto"
                  href={hero.ctaPrimary.href}
                >
                  {hero.ctaPrimary.label}
                </LinkButton>
                <LinkButton
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                  href={hero.ctaSecondary.href}
                >
                  {hero.ctaSecondary.label}
                </LinkButton>
              </div>
              <div className="flex flex-wrap items-center gap-8 text-sm text-gray-500">
                {hero.stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">
                      {stat.value}
                    </span>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative animate-fade-in lg:animate-slide-up">
              <div className="aspect-square max-w-md mx-auto">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-blue-600 flex items-center justify-center p-8 relative overflow-hidden">
                  <div className="relative z-10 text-center text-white">
                    <Layout
                      className="h-24 w-24 mx-auto mb-6 text-white/90"
                      aria-hidden="true"
                    />
                    <h3 className="text-2xl font-bold mb-2">
                      Votre projet digital
                    </h3>
                    <p className="text-blue-100">
                      Conçu sur-mesure, livré clé en main
                    </p>
                  </div>
                  <div
                    className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 100 100%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M20 20h60v60H20z%22 fill=%22none%22 stroke=%22white%22 stroke-width=%221%22 opacity=%220.1%22/%3E%3C/svg%3E')] opacity-20"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div
                className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/20 rounded-full blur-3xl"
                aria-hidden="true"
              />
              <div
                className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <header className="text-center max-w-3xl mx-auto mb-12">
            <h2
              id="services-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              {services.title}
            </h2>
            <p className="text-lg text-gray-600">{services.subtitle}</p>
          </header>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.categories.map((category) => (
              <ServiceCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <StatsBar />
      <CTASection />
    </>
  )
}
