import { SEO } from "../../features/seo/SEO"
import { generateServiceSchema } from "../../features/seo/SEO"
import { Breadcrumbs } from "../../shared/ui/Navigation"
import { Card, CardContent, CardHeader, CardTitle } from "../../shared/ui/Card"
import { LinkButton } from "../../shared/ui/Button"
import { services, common } from "../../content/copy"
import { cn } from "../../shared/utils"
import {
  Layout,
  Code,
  Palette,
  Search,
  Zap,
  ArrowRight,
  Check,
} from "lucide-react"

const serviceIcons = {
  Layout,
  Code,
  Palette,
  Search,
  Zap,
}

function ServiceDetail({
  category,
}: {
  category: typeof services.categories[0]
}) {
  const Icon =
    serviceIcons[(category.icon as keyof typeof serviceIcons)] || Layout
  const serviceSchema = generateServiceSchema({
    name: category.title,
    description: category.description,
    url: `${window.location.origin}/services#${category.id}`,
    provider: "Edith Digital Services",
  })

  return (
    <article
      id={category.id}
      className="py-16 border-t border-gray-100 first:border-t-0"
      itemScope
      itemType="https://schema.org/Service"
    >
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="sticky top-24 lg:sticky lg:top-24">
          <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
            <Icon className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2
            itemProp="name"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            {category.title}
          </h2>
          <p itemProp="description" className="text-lg text-gray-600 mb-8">
            {category.description}
          </p>
          <ul className="space-y-3 mb-8" role="list">
            {category.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-gray-700">
                <Check
                  className="h-5 w-5 text-primary flex-shrink-0"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <LinkButton
            size="lg"
            className="w-full sm:w-auto"
            href={category.ctaHref}
          >
            {category.ctaText} <ArrowRight className="h-4 w-4 ml-2" />
          </LinkButton>
        </div>
        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Ce que nous livrons
          </h3>
          <div className="space-y-4">
            {category.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-100"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{feature}</h4>
                  <p className="text-sm text-gray-500 mt-1">
                    {feature.includes("sur-mesure") ||
                    feature.includes("personnalis")
                      ? "Solution adaptée à vos besoins spécifiques"
                      : feature.includes("optimis")
                        ? "Performance et référencement intégrés"
                        : feature.includes("maintenance") ||
                            feature.includes("support")
                          ? "Accompagnement long terme inclus"
                          : "Livré selon les standards du marché"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </article>
  )
}

export function ServicesPage() {
  return (
    <>
      <SEO title={services.title} description={services.subtitle} />

      <nav className="container py-4" aria-label="Fil d'Ariane">
        <Breadcrumbs items={[{ label: services.title }]} />
      </nav>

      <section
        className="section bg-gray-50"
        aria-labelledby="services-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1
              id="services-hero-heading"
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              {services.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8">{services.subtitle}</p>
            <p className="text-lg text-gray-500">
              Chaque prestation est conçue sur-mesure pour répondre à vos enjeux
              business spécifiques.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-list-heading">
        <div className="container">
          <header className="sr-only">
            <h2 id="services-list-heading">Détail de nos prestations</h2>
          </header>
          <div className="max-w-6xl mx-auto">
            {services.categories.map((category) => (
              <ServiceDetail key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gray-50" aria-labelledby="process-heading">
        <div className="container">
          <header className="text-center max-w-3xl mx-auto mb-12">
            <h2
              id="process-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Comment nous travaillons ensemble
            </h2>
            <p className="text-lg text-gray-600">
              Un processus éprouvé pour des projets livrés dans les temps et le
              budget.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                step: 1,
                title: "Audit & Conseil",
                desc: "Analyse de l'existant, définition des objectifs, recommandations techniques.",
                icon: Search,
              },
              {
                step: 2,
                title: "Conception",
                desc: "Wireframes, maquettes UI/UX, architecture technique, validation client.",
                icon: Palette,
              },
              {
                step: 3,
                title: "Développement",
                desc: "Code propre, tests automatisés, intégration continue, revues de code.",
                icon: Code,
              },
              {
                step: 4,
                title: "Lancement & Suivi",
                desc: "Déploiement, formation, monitoring, support et optimisation continue.",
                icon: Zap,
              },
            ].map((step) => (
              <Card key={step.step} className="text-center p-6 h-full">
                <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section bg-primary text-white text-center"
        aria-labelledby="cta-heading"
      >
        <div className="container">
          <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold mb-4">
            Vous avez un projet en tête ?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Obtenez un devis personnalisé sous 48h. Sans engagement, sans
            surprise.
          </p>
          <LinkButton
            variant="secondary"
            size="lg"
            className="border-white text-white hover:bg-white/10"
            href="/contact"
          >
            Demander mon devis gratuit
          </LinkButton>
        </div>
      </section>
    </>
  )
}
