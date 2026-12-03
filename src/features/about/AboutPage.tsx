import { SEO } from "../../features/seo/SEO"
import { generateOrganizationSchema } from "../../features/seo/SEO"
import { Breadcrumbs } from "../../shared/ui"
import { Card, CardContent } from "../../shared/ui/Card"
import { LinkButton } from "../../shared/ui/Button"
import { about, common } from "../../content/copy"
import { cn } from "../../shared/utils"
import {
  Target,
  Eye,
  Heart,
  TrendingUp,
  Users,
  Lightbulb,
  ArrowRight,
} from "lucide-react"

const valueIcons = { Target, Eye, Heart, TrendingUp }

function ValueCard({ value }: { value: typeof about.values[0] }) {
  const Icon = valueIcons[(value.title as keyof typeof valueIcons)] || Lightbulb

  return (
    <Card variant="bordered" className="h-full">
      <CardContent className="p-6">
        <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {value.title}
        </h3>
        <p className="text-gray-600">{value.description}</p>
      </CardContent>
    </Card>
  )
}

function ApproachStep({ step }: { step: typeof about.approach[0] }) {
  return (
    <div className="relative pl-12 pb-12 last:pb-0">
      <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold z-10">
        {step.step}
      </div>
      <div
        className="absolute left-3 top-8 bottom-0 w-0.5 bg-gray-200 last:hidden"
        aria-hidden="true"
      />
      <div className="bg-white p-6 rounded-xl border border-gray-100 hover:border-primary/50 transition-colors">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {step.title}
        </h3>
        <p className="text-gray-600">{step.description}</p>
      </div>
    </div>
  )
}

function TeamMember({ member }: { member: typeof about.team[0] }) {
  return (
    <Card className="text-center p-6">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
        <span className="text-3xl font-bold">{member.name.charAt(0)}</span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
      <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
      <p className="text-gray-600 text-sm">{member.bio}</p>
    </Card>
  )
}

export function AboutPage() {
  const organizationSchema = generateOrganizationSchema()

  return (
    <>
      <SEO
        title={about.title}
        description={about.subtitle}
        structuredData={organizationSchema}
      />

      <nav className="container py-4" aria-label="Fil d'Ariane">
        <Breadcrumbs items={[{ label: about.title }]} />
      </nav>

      <section
        className="section bg-gray-50"
        aria-labelledby="about-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1
              id="about-hero-heading"
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              {about.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8">{about.subtitle}</p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Target className="h-4 w-4" /> Mission : {about.mission}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-4 w-4" /> Vision : {about.vision}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-heading">
        <div className="container">
          <header className="text-center max-w-3xl mx-auto mb-12">
            <h2
              id="values-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Nos valeurs fondamentales
            </h2>
            <p className="text-lg text-gray-600">
              Elles guident chacune de nos décisions et relations clients.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value) => (
              <ValueCard key={value.title} value={value} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="section bg-gray-50"
        aria-labelledby="approach-heading"
      >
        <div className="container">
          <header className="text-center max-w-3xl mx-auto mb-12">
            <h2
              id="approach-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Notre méthode de travail
            </h2>
            <p className="text-lg text-gray-600">
              Un processus structuré et transparent pour garantir la réussite de
              votre projet.
            </p>
          </header>
          <div className="max-w-4xl mx-auto">
            {about.approach.map((step) => (
              <ApproachStep key={step.step} step={step} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="team-heading">
        <div className="container">
          <header className="text-center max-w-3xl mx-auto mb-12">
            <h2
              id="team-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Notre équipe
            </h2>
            <p className="text-lg text-gray-600">
              Des experts passionnés à votre service.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            {about.team.map((member) => (
              <TeamMember key={member.name} member={member} />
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
            Vous souhaitez nous connaître davantage ?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Prenons le temps d\'échanger sur votre projet lors d\'un appel
            découverte gratuit.
          </p>
          <LinkButton
            variant="secondary"
            size="lg"
            className="border-white text-white hover:bg-white/10"
            href="/contact"
          >
            Demander un appel découverte
          </LinkButton>
        </div>
      </section>
    </>
  )
}
