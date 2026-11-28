import type { Metadata } from "next";
import { client } from "../../../sanity/lib/client";
import { postsQuery, type PostListItem } from "../../../sanity/lib/queries";
import { getFooterContent } from "../../content/footer-section/getFooterContent";
import { DSLayoutBackground } from "@repo/ui/design-systems/DSLayout";
import RegularSection from "@repo/ui/design-systems/layouts/RegularSection";
import RegularContainer from "@repo/ui/design-systems/layouts/RegularContainer";
import Footer from "@repo/ui/design-systems/components/footer/Footer";
import SecondaryNavBar from "../../SecondaryNavBar";
import PostCard from "./PostCard";

export const revalidate = 60;

export const metadata: Metadata = {
    title: "Blog | Annie Ali",
    description:
        "Articles and videos from Annie Ali on clarity, confidence, and life transitions.",
    alternates: { canonical: "https://www.annieali.ca/blogs" },
};

export default async function BlogsPage() {
    const posts = await client.fetch<PostListItem[]>(postsQuery);

    return (
        <main>
            <SecondaryNavBar />

            <RegularSection background={DSLayoutBackground.accent}>
                <RegularContainer>
                    <header className="mb-10 text-center">
                        <h1 className="font-[family-name:var(--font-heading)] text-5xl">
                            Blog
                        </h1>
                    </header>

                    {posts.length === 0 ? (
                        <p className="text-center text-gray-700">
                            New articles are on the way. Check back soon.
                        </p>
                    ) : (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <PostCard key={post._id} post={post} />
                            ))}
                        </div>
                    )}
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
