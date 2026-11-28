import { groq } from "next-sanity";
import type { PortableTextBlock } from "@portabletext/react";

export interface PostListItem {
    _id: string;
    title: string;
    slug: string;
    publishedAt: string;
    excerpt: string;
    category: string;
    coverImageUrl: string | null;
    coverImageAlt: string | null;
    youtubeUrl: string | null;
}

export interface PostDetail extends PostListItem {
    author: string | null;
    tags: string[] | null;
    seoTitle: string | null;
    seoDescription: string | null;
    body: PortableTextBlock[];
}

const listFields = groq`
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    category,
    "coverImageUrl": coverImage.asset->url,
    "coverImageAlt": coverImage.alt,
    youtubeUrl
`;

export const postsQuery = groq`
    *[_type == "post" && defined(slug.current) && publishedAt <= now()]
    | order(publishedAt desc) {
        ${listFields}
    }
`;

export const postSlugsQuery = groq`
    *[_type == "post" && defined(slug.current)].slug.current
`;

export const postBySlugQuery = groq`
    *[_type == "post" && slug.current == $slug && publishedAt <= now()][0] {
        ${listFields},
        author,
        tags,
        seoTitle,
        seoDescription,
        body[]{
            ...,
            _type == "image" => {
                ...,
                "url": asset->url
            }
        }
    }
`;
