import { SEO } from "../features/seo/SEO"
import { LinkButton } from "../shared/ui/Button"
import { notFound, common } from "../content/copy"
import { Search, ArrowLeft, Mail } from "lucide-react"

export function NotFound() {
  return (
    <>
      <SEO
        title={notFound.title}
        description={notFound.description}
        noIndex={true}
      />

      <section className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gray-100 flex items-center justify-center">
            <Search className="h-12 w-12 text-gray-400" />
          </div>
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            {notFound.title}
          </h2>
          <p className="text-gray-500 mb-8">{notFound.description}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <LinkButton variant="primary" size="lg" href={notFound.ctaHref}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {notFound.ctaLabel}
            </LinkButton>
            <LinkButton variant="outline" size="lg" href="/services">
              Nos services
            </LinkButton>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-4">Besoin d'aide ?</p>
            <div className="flex items-center justify-center gap-6 text-sm">
              <a
                href="/contact"
                className="text-primary hover:text-primary-hover flex items-center gap-1"
              >
                <Mail className="h-4 w-4" /> Contact
              </a>
              <a
                href="mailto:contact@edithdigital.com"
                className="text-primary hover:text-primary-hover flex items-center gap-1"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
