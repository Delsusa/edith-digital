import { SEO } from "../../features/seo/SEO"
import { Breadcrumbs } from "../../shared/ui/Navigation"
import { legal, common } from "../../content/copy"
import { cn } from "../../shared/utils"

export function LegalPrivacyPage() {
  return (
    <>
      <SEO
        title={legal.privacy.title}
        description={legal.privacy.sections[0].content.slice(0, 160)}
        noIndex={true}
      />

      <nav className="container py-4" aria-label="Fil d'Ariane">
        <Breadcrumbs items={[{ label: legal.privacy.title }]} />
      </nav>

      <section className="section" aria-labelledby="privacy-heading">
        <div className="container max-w-3xl">
          <header className="mb-10">
            <h1
              id="privacy-heading"
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              {legal.privacy.title}
            </h1>
            <p className="text-gray-500">{legal.privacy.lastUpdated}</p>
          </header>

          <div className="prose prose-gray max-w-none space-y-8">
            {legal.privacy.sections.map((section, index) => (
              <section key={index} className="space-y-3">
                <h2 className="text-2xl font-bold text-gray-900">
                  {section.title}
                </h2>
                <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
