import { useState } from "react"
import { SEO } from "../../features/seo/SEO"
import { Breadcrumbs } from "../../shared/ui/Navigation"
import { Card, CardContent } from "../../shared/ui/Card"
import { LinkButton } from "../../shared/ui/Button"
import { gallery, common } from "../../content/copy"
import { cn } from "../../shared/utils"
import { Image, Search, ExternalLink, Tag } from "lucide-react"

function ProjectCard({ project }: { project: typeof gallery.projects[0] }) {
  return (
    <article className="group">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100">
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <LinkButton
            variant="secondary"
            size="lg"
            className="gap-2"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir le projet <ExternalLink className="h-4 w-4" />
          </LinkButton>
        </div>
        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
          <Image className="h-12 w-12 text-gray-400" aria-hidden="true" />
          <span className="sr-only">Image du projet {project.title}</span>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex items-center gap-2 mb-2">
          <Tag className="h-3 w-3 text-primary" aria-hidden="true" />
          <span className="text-xs font-medium text-primary">
            {project.category}
          </span>
          {project.year && (
            <span className="text-xs text-gray-400">• {project.year}</span>
          )}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {project.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("Tous")

  const filteredProjects =
    activeFilter === "Tous"
      ? gallery.projects
      : gallery.projects.filter((p) => p.category === activeFilter)

  return (
    <>
      <SEO title={gallery.title} description={gallery.subtitle} />

      <nav className="container py-4" aria-label="Fil d'Ariane">
        <Breadcrumbs items={[{ label: gallery.title }]} />
      </nav>

      <section
        className="section bg-gray-50"
        aria-labelledby="gallery-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1
              id="gallery-hero-heading"
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              {gallery.title}
            </h1>
            <p className="text-xl text-gray-600">{gallery.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-filter-heading">
        <div className="container">
          <header className="sr-only">
            <h2 id="gallery-filter-heading">Filtrer les réalisations</h2>
          </header>
          <div
            className="flex flex-wrap gap-3 justify-center mb-10"
            role="tablist"
            aria-label="Catégories de projets"
          >
            {gallery.categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeFilter === category}
                aria-controls={`panel-${category}`}
                id={`tab-${category}`}
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all",
                  activeFilter === category
                    ? "bg-primary text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200",
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`panel-${activeFilter}`}
            aria-labelledby={`tab-${activeFilter}`}
          >
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <Search className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun projet trouvé
                </h3>
                <p className="text-gray-500">
                  Essayez de changer de filtre ou revenez plus tard.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section bg-gray-50" aria-labelledby="cta-heading">
        <div className="container text-center">
          <h2
            id="cta-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Vous avez un projet à nous confier ?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Discutons de vos objectifs et voyons comment nous pouvons vous
            accompagner.
          </p>
          <LinkButton size="lg" href="/contact">
            Demander un devis
          </LinkButton>
        </div>
      </section>
    </>
  )
}
