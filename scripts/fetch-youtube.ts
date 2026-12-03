import Parser from "rss-parser"
import { writeFileSync, mkdirSync, existsSync } from "fs"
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
  const feed = await parser.parseURL(YOUTUBE_RSS_URL)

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

async function main() {
  try {
    console.log("Fetching YouTube videos from RSS feed...")
    const videos = await fetchYouTubeVideos()
    console.log(`Fetched ${videos.length} videos`)

    const outputDir = resolve(__dirname, "../public/api")
    if (!existsSync(outputDir)) {
      mkdirSync(outputDir, { recursive: true })
    }

    const outputPath = resolve(outputDir, "youtube-videos.json")
    writeFileSync(outputPath, JSON.stringify(videos, null, 2))
    console.log(`Videos saved to ${outputPath}`)
  } catch (error) {
    console.error("Error fetching YouTube videos:", error)
    process.exit(1)
  }
}

main()
