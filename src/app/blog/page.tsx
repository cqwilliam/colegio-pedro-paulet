import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PostList } from "@/components/blog/PostList";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { getAllPosts } from "@/lib/blog";
// import { blogContent } from "@/content/pages/blog";
import { buildMetadata } from "@/lib/seo";
import { blogContent } from "@/content/pages/blog";

export const metadata = buildMetadata({
    title: blogContent.title,
    description: blogContent.subtitle,
    path: "/blog",
});

export default function BlogPage() {
    const posts = getAllPosts();

    return (
        <>
            <PageHeader title={blogContent.title} subtitle={blogContent.subtitle} />
            <Container>
                <div className="py-8">
                    <CategoryFilter />
                </div>
                <div className="pb-12 md:pb-16">
                    <PostList posts={posts} />
                </div>
            </Container>
        </>
    );
}