import { defineField, defineType } from "sanity";

export const SERVICE_CATEGORIES = [
    "Confidence Rebuild",
    "Clarity & Purpose",
    "Career Transitions",
    "Motherhood Identity",
    "Emotional Mastery",
];

export const post = defineType({
    name: "post",
    title: "Blog post",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Title",
            description: "Main headline shown at the top of the article and on cards.",
            type: "string",
            validation: (rule) => rule.required().max(100),
        }),
        defineField({
            name: "slug",
            title: "Slug",
            description: "The URL path, e.g. /blogs/your-slug. Generated from the title.",
            type: "slug",
            options: { source: "title", maxLength: 96 },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "publishedAt",
            title: "Published at",
            type: "datetime",
            initialValue: () => new Date().toISOString(),
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "excerpt",
            title: "Excerpt",
            description: "Short summary for cards and search results (max 200 characters).",
            type: "text",
            rows: 3,
            validation: (rule) => rule.required().max(200),
        }),
        defineField({
            name: "coverImage",
            title: "Cover image",
            type: "image",
            options: { hotspot: true },
            fields: [
                defineField({
                    name: "alt",
                    title: "Alt text",
                    description: "Describe the image for screen readers.",
                    type: "string",
                    validation: (rule) => rule.required(),
                }),
            ],
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "body",
            title: "Body",
            type: "array",
            of: [
                { type: "block" },
                {
                    type: "image",
                    options: { hotspot: true },
                    fields: [
                        defineField({
                            name: "alt",
                            title: "Alt text",
                            type: "string",
                        }),
                    ],
                },
            ],
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "category",
            title: "Category",
            type: "string",
            options: {
                list: SERVICE_CATEGORIES.map((c) => ({ title: c, value: c })),
                layout: "dropdown",
            },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "author",
            title: "Author",
            type: "string",
            initialValue: "Annie Ali",
        }),
        defineField({
            name: "tags",
            title: "Tags",
            type: "array",
            of: [{ type: "string" }],
            options: { layout: "tags" },
        }),
        defineField({
            name: "featured",
            title: "Featured",
            description: "Marks the post as featured. Homepage display is not built yet.",
            type: "boolean",
            initialValue: false,
        }),
        defineField({
            name: "youtubeUrl",
            title: "YouTube video URL",
            description: "Optional. Paste a youtube.com/watch, youtu.be, or youtube.com/shorts link.",
            type: "url",
            validation: (rule) =>
                rule.uri({ scheme: ["https"] }).custom((value) => {
                    if (!value) return true;
                    return /^https:\/\/(www\.|m\.)?(youtube\.com\/(watch\?v=|shorts\/)|youtu\.be\/)[\w-]+/.test(
                        value,
                    )
                        ? true
                        : "Enter a valid YouTube link";
                }),
        }),
        defineField({
            name: "seoTitle",
            title: "SEO title",
            description: "Optional. Browser tab and search result title. Defaults to the title.",
            type: "string",
            validation: (rule) => rule.max(70),
        }),
        defineField({
            name: "seoDescription",
            title: "SEO description",
            description: "Optional. Search result description. Defaults to the excerpt.",
            type: "text",
            rows: 2,
            validation: (rule) => rule.max(160),
        }),
    ],
    preview: {
        select: { title: "title", subtitle: "publishedAt", media: "coverImage" },
    },
});
