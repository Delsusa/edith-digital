import { useQuery } from "@tanstack/react-query"
import { SEO } from "../../features/seo/SEO"
import { generateVideoObjectSchema } from "../../features/seo/SEO"
import { Breadcrumbs } from "../../shared/ui/Navigation"
import { VideoPlayer, VideoGrid } from "../../shared/ui/VideoPlayer"
import { Button, LinkButton } from "../../shared/ui/Button"
import { videos, common } from "../../content/copy"
import { cn } from "../../shared/utils"
import { ExternalLink, Loader2 } from "lucide-react"

const YOUTUBE_RSS_URL =
  "https://www.youtube.com/feeds/videos.xml?channel_id=UCXJ7rZT2kbDkdVG30qNeTWQ"

interface YouTubeVideo {
  id: string
  title: string
  description: string
  thumbnail: string
  publishedAt: string
  viewCount: number
  url: string
  embedUrl: string
}

async function fetchYouTubeVideos(): Promise<YouTubeVideo[]> {
  const response = await fetch(`/api/youtube-videos.json`)
  if (!response.ok) throw new Error("Failed to fetch videos")
  return response.json()
}

function VideoCard({ video }: { video: YouTubeVideo }) {
  const videoSchema = generateVideoObjectSchema({
    name: video.title,
    description: video.description.slice(0, 200),
    thumbnailUrl: video.thumbnail,
    uploadDate: video.publishedAt,
    contentUrl: video.url,
    embedUrl: video.embedUrl,
    interactionCount: video.viewCount,
  })

  return (
    <article
      className="group"
      itemScope
      itemType="https://schema.org/VideoObject"
    >
      <VideoPlayer
        videoId={video.id}
        title={video.title}
        thumbnail={video.thumbnail}
      />
      <div className="mt-3">
        <time dateTime={video.publishedAt} className="text-xs text-gray-500">
          {new Date(video.publishedAt).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </time>
        <span
          className="text-xs text-gray-500 ml-2"
          aria-label={`${video.viewCount} vues`}
        >
          {video.viewCount.toLocaleString("fr-FR")} vues
        </span>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />
    </article>
  )
}

function VideosGrid({
  videosData,
}: {
  videosData: YouTubeVideo[] | undefined
}) {
  if (!videosData) {
    return (
      <div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Vidéos en chargement"
      >
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-video bg-gray-200 rounded-xl mb-3" />
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
            <div className="h-3 bg-gray-200 rounded w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  if (videosData.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="h-12 w-12 mx-auto text-gray-300 mb-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Aucune vidéo disponible
        </h3>
        <p className="text-gray-500">
          La chaîne YouTube ne contient pas encore de vidéos publiques.
        </p>
      </div>
    )
  }

  return <VideoGrid videos={videosData} className="" />
}

export function VideosPage() {
  const {
    data: videosData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["youtube-videos"],
    queryFn: fetchYouTubeVideos,
    staleTime: 1000 * 60 * 60, // 1 hour
  })

  return (
    <>
      <SEO title={videos.title} description={videos.subtitle} />

      <nav className="container py-4" aria-label="Fil d'Ariane">
        <Breadcrumbs items={[{ label: videos.title }]} />
      </nav>

      <section
        className="section bg-gray-50"
        aria-labelledby="videos-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1
              id="videos-hero-heading"
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              {videos.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8">{videos.subtitle}</p>
            <div className="flex items-center justify-center gap-4">
              <a
                href={videos.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary-hover transition-colors"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Voir la chaîne YouTube
              </a>
              <LinkButton
                variant="outline"
                href={videos.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                S'abonner <ExternalLink className="h-4 w-4 ml-2" />
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="videos-list-heading">
        <div className="container">
          <header className="sr-only">
            <h2 id="videos-list-heading">Nos dernières vidéos</h2>
          </header>
          <VideosGrid videosData={videosData} />
        </div>
      </section>

      <section className="section bg-gray-50" aria-labelledby="cta-heading">
        <div className="container text-center">
          <h2
            id="cta-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Besoin d\'un accompagnement digital ?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Nos vidéos vous ont plu ? Contactez-nous pour discuter de votre
            projet.
          </p>
          <LinkButton size="lg" href="/contact">
            Demander un devis
          </LinkButton>
        </div>
      </section>
    </>
  )
}
