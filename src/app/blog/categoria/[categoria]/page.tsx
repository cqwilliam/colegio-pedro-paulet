import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PostList } from "@/components/blog/PostList";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import {
    BLOG_CATEGORIES,
    CATEGORY_LABEL,
    getPostsByCategory,
} from "@/lib/blog";
// import { blogContent } from "@/content/pages/blog";
import { buildMetadata } from "@/lib/seo";
import type { BlogCategory } from "@/types";
import { blogContent } from "@/content/pages/blog";

export function generateStaticParams() {
    return BLOG_CATEGORIES.map((categoria) => ({ categoria }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ categoria: string }>;
}) {
    const { categoria } = await params;
    if (!BLOG_CATEGORIES.includes(categoria as BlogCategory)) {
        return buildMetadata({ title: "Categoría no encontrada" });
    }
    const label = CATEGORY_LABEL[categoria as BlogCategory];
    return buildMetadata({
        title: label,
        description: `${label} del ${blogContent.title}`,
        path: `/blog/categoria/${categoria}`,
    });
}

export default async function CategoriaPage({
    params,
}: {
    params: Promise<{ categoria: string }>;
}) {
    const { categoria } = await params;
    if (!BLOG_CATEGORIES.includes(categoria as BlogCategory)) notFound();

    const cat = categoria as BlogCategory;
    const posts = getPostsByCategory(cat);

    return (
        <>
            <PageHeader title={CATEGORY_LABEL[cat]} subtitle={blogContent.subtitle} />
            <Container>
                <div className="py-8">
                    <CategoryFilter active={cat} />
                </div>
                <div className="pb-12 md:pb-16">
                    <PostList posts={posts} />
                </div>
            </Container>
        </>
    );
}