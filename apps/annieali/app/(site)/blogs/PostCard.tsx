import Image from "next/image";
import Link from "next/link";
import { getYouTubeId, getYouTubeThumbnail } from "../../../sanity/lib/youtube";
import type { PostListItem } from "../../../sanity/lib/queries";

export function formatPostDate(iso: string): string {
    return new Date(iso).toLocaleDateString("en-CA", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
    });
}

export default function PostCard({ post }: { post: PostListItem }) {
    const videoId = post.youtubeUrl ? getYouTubeId(post.youtubeUrl) : null;
    const imageSrc =
        post.coverImageUrl ?? (videoId ? getYouTubeThumbnail(videoId) : null);

    return (
        <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
            <Link href={`/blogs/${post.slug}`} className="block">
                {imageSrc && (
                    <div className="relative aspect-video w-full">
                        <Image
                            src={imageSrc}
                            alt={post.coverImageAlt ?? post.title}
                            fill
                            sizes="(min-width: 1024px) 30vw, 100vw"
                            className="object-cover"
                        />
                        {videoId && (
                            <span className="absolute inset-0 flex items-center justify-center">
                                <span className="rounded-full bg-black/60 px-4 py-2 text-sm font-semibold text-white">
                                    ▶ Watch
                                </span>
                            </span>
                        )}
                    </div>
                )}
                <div className="flex flex-col gap-2 p-6">
                    <p className="text-sm uppercase tracking-wide text-gray-500">
                        {post.category} · {formatPostDate(post.publishedAt)}
                    </p>
                    <h2 className="font-[family-name:var(--font-heading)] text-2xl">
                        {post.title}
                    </h2>
                    <p className="text-gray-700">{post.excerpt}</p>
                </div>
            </Link>
        </article>
    );
}
