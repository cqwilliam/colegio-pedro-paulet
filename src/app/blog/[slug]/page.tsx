import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, User, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/blog/PostCard";
import {
    CATEGORY_LABEL,
    getAllPosts,
    getPostBySlug,
    getRelatedPosts,
} from "@/lib/blog";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return buildMetadata({ title: "Entrada no encontrada" });
    return buildMetadata({
        title: post.title,
        description: post.summary,
        path: `/blog/${post.slug}`,
        image: post.cover && !post.cover.startsWith("[") ? post.cover : undefined,
    });
}

export default async function PostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) notFound();

    const related = getRelatedPosts(post, 3);
    const hasCover = post.cover && !post.cover.startsWith("[");

    return (
        <>
            <Container>
                <div className="pt-8">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors duration-150 hover:text-brand-600"
                    >
                        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                        Volver al blog
                    </Link>
                </div>

                <article className="mx-auto max-w-3xl py-8">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                        {CATEGORY_LABEL[post.category]}
                    </p>
                    <h1 className="mt-3 font-display text-3xl font-bold text-brand-700 md:text-4xl">
                        {post.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-500">
                        <span className="inline-flex items-center gap-1.5">
                            <CalendarDays aria-hidden="true" className="h-4 w-4" />
                            <time dateTime={post.date}>{formatDate(post.date)}</time>
                        </span>
                        {post.author && (
                            <span className="inline-flex items-center gap-1.5">
                                <User aria-hidden="true" className="h-4 w-4" />
                                {post.author}
                            </span>
                        )}
                        <span className="inline-flex items-center gap-1.5">
                            <Clock aria-hidden="true" className="h-4 w-4" />
                            {post.readingTime}
                        </span>
                    </div>

                    {hasCover && (
                        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-[var(--radius-card)] bg-neutral-50 shadow-[var(--shadow-card)]">
                            <Image
                                src={post.cover}
                                alt={post.coverAlt}
                                fill
                                priority
                                sizes="(min-width: 768px) 768px, 100vw"
                                className="object-cover"
                            />
                        </div>
                    )}

                    <div className="mt-8">
                        <PostBody source={post.content} />
                    </div>
                </article>
            </Container>

            {related.length > 0 && (
                <section className="border-t border-neutral-100 bg-neutral-50 py-12 md:py-16">
                    <Container>
                        <h2 className="font-display text-2xl font-bold text-brand-700">
                            También te puede interesar
                        </h2>
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {related.map((p) => (
                                <PostCard key={p.slug} post={p} />
                            ))}
                        </div>
                    </Container>
                </section>
            )}
        </>
    );
}