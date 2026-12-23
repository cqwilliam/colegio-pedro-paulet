import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import { CATEGORY_LABEL } from "@/lib/blog";
import type { BlogPostMeta } from "@/types";

export function PostCard({ post }: { post: BlogPostMeta }) {
    const hasCover = post.cover && !post.cover.startsWith("[");

    return (
        <Card as="article" className="flex h-full flex-col overflow-hidden">
            <Link href={`/blog/${post.slug}`} className="block" tabIndex={-1} aria-hidden="true">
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
                <h2 className="mt-2 font-display text-lg font-semibold text-brand-700">
                    <Link href={`/blog/${post.slug}`} className="hover:text-brand-600">
                        {post.title}
                    </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm text-neutral-500">{post.summary}</p>
                <div className="mt-4 flex items-center gap-2 text-xs text-neutral-400">
                    <CalendarDays aria-hidden="true" className="h-4 w-4" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                </div>
            </div>
        </Card>
    );
}