import { useState, useRef, useEffect } from "react"
import { cn } from "../utils"
import { Play, X, Maximize2, Minimize2 } from "lucide-react"
import { useReducedMotion } from "../hooks"

export interface VideoPlayerProps {
  videoId: string
  title: string
  thumbnail?: string
  autoplay?: boolean
  showTitle?: boolean
  className?: string
}

export function VideoPlayer({
  videoId,
  title,
  thumbnail,
  autoplay = false,
  showTitle = true,
  className,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const embedUrl = `https://www.youtube.com/embed/${videoId}?${new URLSearchParams(
    {
      autoplay: isPlaying || autoplay ? "1" : "0",
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
      enablejsapi: "1",
      origin: window.location.origin,
    },
  )}`

  const thumbnailUrl =
    thumbnail || `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`

  const handlePlay = () => {
    setIsPlaying(true)
  }

  const handleFullscreenToggle = () => {
    if (!document.fullscreenElement) {
      iframeRef.current?.requestFullscreen?.()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          "relative aspect-video rounded-lg bg-gray-100",
          className,
        )}
      >
        <img
          src={thumbnailUrl}
          alt={`Miniature de la vidéo : ${title}`}
          className="w-full h-full object-cover rounded-lg"
          loading="lazy"
        />
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center gap-2 p-4 bg-black/50 rounded-lg text-white font-medium hover:bg-black/60 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <svg
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
          <span>Voir sur YouTube</span>
        </a>
        {showTitle && (
          <p className="mt-2 text-sm font-medium text-gray-900 text-center">
            {title}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className={cn("relative", className)}>
      <div className="relative aspect-video rounded-lg bg-gray-100 overflow-hidden">
        {!isPlaying && (
          <>
            <img
              src={thumbnailUrl}
              alt={`Miniature de la vidéo : ${title}`}
              className="w-full h-full object-cover transition-opacity duration-300"
              loading="lazy"
            />
            <button
              type="button"
              onClick={handlePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-gray-900"
              aria-label={`Lire la vidéo : ${title}`}
            >
              <Play
                className="h-16 w-16 text-white drop-shadow-lg"
                aria-hidden="true"
              />
            </button>
          </>
        )}
        {isPlaying && (
          <iframe
            ref={iframeRef}
            src={embedUrl}
            title={`Lecteur vidéo YouTube : ${title}`}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>

      {showTitle && (
        <p className="mt-3 text-sm font-medium text-gray-900 text-center line-clamp-2">
          {title}
        </p>
      )}

      {isPlaying && (
        <div className="mt-2 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(false)}
            className="btn btn-secondary btn-sm"
          >
            Fermer la vidéo
          </button>
          <button
            type="button"
            onClick={handleFullscreenToggle}
            className="btn btn-ghost btn-sm p-2"
            aria-label={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm p-2"
            aria-label="Ouvrir sur YouTube"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </div>
      )}
    </div>
  )
}

interface VideoGridColumns {
  mobile: number
  tablet: number
  desktop: number
}

export interface VideoGridProps {
  videos: Array<{
    id: string
    title: string
    thumbnail?: string
    publishedAt?: string
    viewCount?: number
  }>
  columns?: VideoGridColumns
  className?: string
}

export function VideoGrid({
  videos,
  columns = { mobile: 1, tablet: 2, desktop: 3 },
  className = "",
}: VideoGridProps) {
  return (
    <div
      className={cn(
        "grid gap-6",
        `grid-cols-${columns.mobile}`,
        `md:grid-cols-${columns.tablet}`,
        `lg:grid-cols-${columns.desktop}`,
        className,
      )}
      role="list"
      aria-label="Liste des vidéos"
    >
      {videos.map((video: VideoGridProps["videos"][0]) => (
        <article key={video.id} className="group" role="listitem">
          <VideoPlayer
            videoId={video.id}
            title={video.title}
            thumbnail={video.thumbnail}
          />
          {video.publishedAt || video.viewCount !== undefined ? (
            <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
              {video.publishedAt && (
                <time dateTime={video.publishedAt}>
                  {new Date(video.publishedAt).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              )}
              {video.viewCount !== undefined && (
                <span aria-label={`${video.viewCount} vues`}>
                  {video.viewCount.toLocaleString("fr-FR")} vues
                </span>
              )}
            </div>
          ) : null}
        </article>
      ))}
    </div>
  )
}
