const YOUTUBE_ID_PATTERN =
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/;

export function getYouTubeId(url: string): string | null {
    const match = url.match(YOUTUBE_ID_PATTERN);
    return match?.[1] ?? null;
}

export function getYouTubeThumbnail(videoId: string): string {
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function getYouTubeEmbed(videoId: string): string {
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
}
