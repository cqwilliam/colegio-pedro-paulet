import { PostCard } from "@/components/blog/PostCard";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import type { BlogPostMeta } from "@/types";

export function PostList({ posts }: { posts: BlogPostMeta[] }) {
    if (posts.length === 0) {
        return (
            <div className="rounded-[var(--radius-card)] border border-dashed border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
                [PENDIENTE: publicar entradas en content/blog]
            </div>
        );
    }

    return (
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
                <StaggerItem key={post.slug}>
                    <PostCard post={post} />
                </StaggerItem>
            ))}
        </Stagger>
    );
}