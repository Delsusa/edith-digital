export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const baseClass = "flex items-center gap-2 text-sm"
  const navClass = className ? `${baseClass} ${className}` : baseClass

  return (
    <nav className={navClass} aria-label="Fil d'Ariane">
      <ol className="flex items-center gap-2" role="list">
        <li>
          <a
            href="/"
            className="flex items-center gap-1 text-gray-500 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
            aria-label="Accueil"
          >
            <svg
              className="h-4 w-4"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span className="sr-only">Accueil</span>
          </a>
        </li>
        {items.map((item, index) => (
          <li key={item.href || item.label} className="flex items-center gap-2">
            <svg
              className="h-4 w-4 text-gray-400 flex-shrink-0"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
            {item.href ? (
              <a
                href={item.href}
                className="text-gray-500 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-gray-900 font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
  showNumbers?: boolean
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
  showNumbers = true,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = showNumbers
    ? Array.from({ length: totalPages }, (_, i) => i + 1)
    : []

  const baseNavClass = "flex items-center justify-center gap-2"
  const navClass = className ? `${baseNavClass} ${className}` : baseNavClass

  return (
    <nav className={navClass} aria-label="Pagination">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="btn btn-outline btn-sm"
        aria-label="Page précédente"
        aria-disabled={currentPage === 1}
      >
        <svg
          className="h-4 w-4 rotate-180"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {showNumbers && (
        <div
          className="flex items-center gap-1"
          role="navigation"
          aria-label="Pages"
        >
          {pages.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={
                "w-10 h-10 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary " +
                (page === currentPage
                  ? "bg-primary text-white"
                  : "text-gray-600 hover:bg-gray-100")
              }
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="btn btn-outline btn-sm"
        aria-label="Page suivante"
        aria-disabled={currentPage === totalPages}
      >
        <svg
          className="h-4 w-4"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </nav>
  )
}

export interface SkipLinkProps {
  targetId?: string
}

export function SkipLink({ targetId = "main-content" }: SkipLinkProps) {
  return (
    <a href={`#${targetId}`} className="skip-link">
      Aller au contenu principal
    </a>
  )
}
