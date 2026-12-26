/**
 * VERDANTINO EDUCATION — YouTube URL & Metadata Helpers
 *
 * Supports standard YouTube watch URLs, youtu.be short links,
 * embed URLs, and YouTube Shorts URLs.
 */

export interface ParsedYouTubeUrl {
  videoId: string;
  isShort: boolean;
  embedUrl: string;
  thumbnailUrl: string;
  watchUrl: string;
}

/**
 * Extracts a YouTube video ID from standard, share, or Shorts URLs.
 * Returns null if the URL is not a valid YouTube video URL.
 */
export function parseYouTubeUrl(rawUrl: string): ParsedYouTubeUrl | null {
  if (!rawUrl) return null;

  try {
    const url = new URL(rawUrl.trim());
    const host = url.hostname.replace(/^www\./, "");
    let videoId = "";
    let isShort = false;

    if (host === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v") ?? "";
      } else if (url.pathname.startsWith("/shorts/")) {
        videoId = url.pathname.split("/")[2] ?? "";
        isShort = true;
      } else if (url.pathname.startsWith("/embed/")) {
        videoId = url.pathname.split("/")[2] ?? "";
      }
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return {
      videoId,
      isShort,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      watchUrl: isShort
        ? `https://www.youtube.com/shorts/${videoId}`
        : `https://www.youtube.com/watch?v=${videoId}`,
    };
  } catch {
    return null;
  }
}

export const VERDANTINO_YOUTUBE_CHANNEL_URL =
  "https://www.youtube.com/@verdantino";
