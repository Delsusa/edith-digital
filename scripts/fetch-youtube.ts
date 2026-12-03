import Parser from "rss-parser"
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs"
import { resolve, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))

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
  const parser = new Parser()

  // Add timeout using Promise.race to prevent hanging on Netlify
  const feedPromise = parser.parseURL(YOUTUBE_RSS_URL)
  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(
      () => reject(new Error("YouTube RSS fetch timeout (15s)")),
      15000,
    ),
  )

  const feed = await Promise.race([feedPromise, timeoutPromise])

  const videos: YouTubeVideo[] = feed.items.map((item) => {
    const videoId = item.guid || item.link?.split("/").pop() || ""
    const cleanId = videoId.replace("yt:video:", "")

    return {
      id: cleanId,
      title: item.title || "Sans titre",
      description: item.contentSnippet || item.content || "",
      thumbnail: `https://img.youtube.com/vi/${cleanId}/hqdefault.jpg`,
      publishedAt: item.pubDate || new Date().toISOString(),
      viewCount: 0,
      url: `https://www.youtube.com/watch?v=${cleanId}`,
      embedUrl: `https://www.youtube.com/embed/${cleanId}`,
    }
  })

  return videos
}

function getFallbackVideos(): YouTubeVideo[] {
  const fallbackPath = resolve(__dirname, "../public/api/youtube-videos.json")
  if (existsSync(fallbackPath)) {
    try {
      const content = readFileSync(fallbackPath, "utf-8")
      return JSON.parse(content)
    } catch {
      // Fallback file corrupted or invalid
    }
  }
  return []
}

async function main() {
  const outputDir = resolve(__dirname, "../public/api")
  const outputPath = resolve(outputDir, "youtube-videos.json")

  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true })
  }

  try {
    console.log("Fetching YouTube videos from RSS feed...")
    const videos = await fetchYouTubeVideos()
    console.log(`Fetched ${videos.length} videos`)

    writeFileSync(outputPath, JSON.stringify(videos, null, 2))
    console.log(`Videos saved to ${outputPath}`)
  } catch (error) {
    console.warn(
      "YouTube fetch failed, using fallback:",
      error instanceof Error ? error.message : String(error),
    )

    const fallbackVideos = getFallbackVideos()
    if (fallbackVideos.length > 0) {
      console.log(
        `Using ${fallbackVideos.length} videos from committed fallback`,
      )
      writeFileSync(outputPath, JSON.stringify(fallbackVideos, null, 2))
    } else {
      console.warn("No fallback available, writing empty array")
      writeFileSync(outputPath, JSON.stringify([], null, 2))
    }
    // Don't fail the build - YouTube is optional enhancement
  }
}

main()
