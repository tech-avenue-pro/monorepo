import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { client } from "../../../../sanity/lib/client";
import {
    postBySlugQuery,
    postSlugsQuery,
    type PostDetail,
} from "../../../../sanity/lib/queries";
import {
    getYouTubeEmbed,
    getYouTubeId,
} from "../../../../sanity/lib/youtube";
import { getFooterContent } from "../../../content/footer-section/getFooterContent";
import { DSLayoutBackground } from "@repo/ui/design-systems/DSLayout";
import RegularSection from "@repo/ui/design-systems/layouts/RegularSection";
import RegularContainer from "@repo/ui/design-systems/layouts/RegularContainer";
import Footer from "@repo/ui/design-systems/components/footer/Footer";
import SecondaryNavBar from "../../../SecondaryNavBar";
import { formatPostDate } from "../PostCard";

export const revalidate = 60;

interface PostPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = await client.fetch<string[]>(postSlugsQuery);
    return slugs.map((slug) => ({ slug }));
}

async function getPost(slug: string) {
    return client.fetch<PostDetail | null>(postBySlugQuery, { slug });
}

export async function generateMetadata({
    params,
}: PostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) return { title: "Post not found | Annie Ali" };

    const title = post.seoTitle ?? post.title;
    const description = post.seoDescription ?? post.excerpt;
    const url = `https://www.annieali.ca/blogs/${slug}`;

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            title,
            description,
            url,
            siteName: "Annie Ali",
            type: "article",
            publishedTime: post.publishedAt,
            images: post.coverImageUrl
                ? [{ url: post.coverImageUrl, alt: post.coverImageAlt ?? title }]
                : undefined,
        },
    };
}

const portableTextComponents = {
    types: {
        image: ({
            value,
        }: {
            value: { url?: string; alt?: string };
        }) =>
            value.url ? (
                <div className="relative my-8 aspect-video w-full">
                    <Image
                        src={value.url}
                        alt={value.alt ?? ""}
                        fill
                        sizes="(min-width: 1024px) 720px, 100vw"
                        className="rounded-xl object-cover"
                    />
                </div>
            ) : null,
    },
    block: {
        h2: ({ children }: { children?: React.ReactNode }) => (
            <h2 className="mt-10 mb-4 font-[family-name:var(--font-heading)] text-3xl">
                {children}
            </h2>
        ),
        h3: ({ children }: { children?: React.ReactNode }) => (
            <h3 className="mt-8 mb-3 font-[family-name:var(--font-heading)] text-2xl">
                {children}
            </h3>
        ),
        normal: ({ children }: { children?: React.ReactNode }) => (
            <p className="mb-5 leading-relaxed text-gray-800">{children}</p>
        ),
        blockquote: ({ children }: { children?: React.ReactNode }) => (
            <blockquote className="my-6 border-l-4 border-gray-400 pl-4 italic text-gray-700">
                {children}
            </blockquote>
        ),
    },
    list: {
        bullet: ({ children }: { children?: React.ReactNode }) => (
            <ul className="mb-5 list-disc space-y-2 pl-6">{children}</ul>
        ),
        number: ({ children }: { children?: React.ReactNode }) => (
            <ol className="mb-5 list-decimal space-y-2 pl-6">{children}</ol>
        ),
    },
    marks: {
        link: ({
            value,
            children,
        }: {
            value?: { href?: string };
            children?: React.ReactNode;
        }) => (
            <a
                href={value?.href}
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
            >
                {children}
            </a>
        ),
    },
};

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) notFound();

    const videoId = post.youtubeUrl ? getYouTubeId(post.youtubeUrl) : null;

    return (
        <main>
            <SecondaryNavBar />

            <RegularSection background={DSLayoutBackground.accent}>
                <RegularContainer>
                    <article className="mx-auto max-w-3xl">
                        <p className="mb-3 text-sm uppercase tracking-wide text-gray-600">
                            {post.category} · {formatPostDate(post.publishedAt)}
                        </p>
                        <h1 className="mb-6 font-[family-name:var(--font-heading)] text-4xl md:text-5xl">
                            {post.title}
                        </h1>

                        {videoId && (
                            <div className="mb-10 aspect-video w-full overflow-hidden rounded-xl">
                                <iframe
                                    src={getYouTubeEmbed(videoId)}
                                    title={post.title}
                                    className="h-full w-full"
                                    loading="lazy"
                                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        )}

                        {!videoId && post.coverImageUrl && (
                            <div className="relative mb-10 aspect-video w-full">
                                <Image
                                    src={post.coverImageUrl}
                                    alt={post.coverImageAlt ?? post.title}
                                    fill
                                    priority
                                    sizes="(min-width: 768px) 720px, 100vw"
                                    className="rounded-xl object-cover"
                                />
                            </div>
                        )}

                        <div>
                            <PortableText
                                value={post.body as PortableTextBlock[]}
                                components={portableTextComponents}
                            />
                        </div>

                        {post.author && (
                            <p className="mt-10 text-gray-700">By {post.author}</p>
                        )}
                    </article>
                </RegularContainer>
            </RegularSection>

            <hr className="my-0 border-gray-300" />

            <RegularSection background={DSLayoutBackground.default}>
                <RegularContainer>
                    <Footer {...getFooterContent()} />
                </RegularContainer>
            </RegularSection>
        </main>
    );
}
