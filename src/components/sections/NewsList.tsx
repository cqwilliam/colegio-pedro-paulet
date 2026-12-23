import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { homeContent } from "@/content/pages/home";
import { CATEGORY_LABEL, getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export function NewsList() {
    const { news } = homeContent;
    const posts = getAllPosts().slice(0, 3);

    return (
        <section className="py-16 md:py-24">
            <Container>
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <SectionTitle title={news.title} />
                    <Link
                        href={news.cta.href}
                        className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors duration-150 hover:text-brand-600"
                    >
                        {news.cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>

                {posts.length === 0 ? (
                    <div className="mt-10 rounded-[var(--radius-card)] border border-dashed border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
                        [PENDIENTE: publicar las primeras noticias en content/blog]
                    </div>
                ) : (
                    <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
                        {posts.map((post) => {
                            const hasCover = post.cover && !post.cover.startsWith("[");
                            return (
                                <StaggerItem key={post.slug}>
                                    <Card as="article" className="flex h-full flex-col overflow-hidden">
                                        <Link href={`/blog/${post.slug}`} className="block">
                                            <div className="relative aspect-video w-full bg-neutral-50">
                                                {hasCover ? (
                                                    <Image
                                                        src={post.cover}
                                                        alt={post.coverAlt}
                                                        fill
                                                        loading="lazy"
                                                        sizes="(min-width: 768px) 33vw, 100vw"
                                                        className="object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center p-4 text-center text-xs text-neutral-500">
                                                        [PENDIENTE: portada]
                                                    </div>
                                                )}
                                            </div>
                                        </Link>
                                        <div className="flex flex-1 flex-col p-5">
                                            <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                                                {CATEGORY_LABEL[post.category]}
                                            </p>
                                            <h3 className="mt-2 font-display text-lg font-semibold text-brand-700">
                                                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                            </h3>
                                            <p className="mt-2 flex-1 text-sm text-neutral-500">
                                                {post.summary}
                                            </p>
                                            <div className="mt-4 flex items-center gap-2 text-xs text-neutral-400">
                                                <CalendarDays aria-hidden="true" className="h-4 w-4" />
                                                <time dateTime={post.date}>{formatDate(post.date)}</time>
                                            </div>
                                        </div>
                                    </Card>
                                </StaggerItem>
                            );
                        })}
                    </Stagger>
                )}
            </Container>
        </section>
    );
}