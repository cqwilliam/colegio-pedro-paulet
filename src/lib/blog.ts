import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { BlogCategory, BlogPost, BlogPostMeta } from "@/types";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

export const BLOG_CATEGORIES: BlogCategory[] = [
    "noticias",
    "actividades",
    "comunicados",
];

export const CATEGORY_LABEL: Record<BlogCategory, string> = {
    noticias: "Noticias",
    actividades: "Actividades",
    comunicados: "Comunicados",
};

function readPostMeta(file: string): BlogPostMeta | null {
    const slug = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);
    if (!data.title || !data.date) return null;

    const category = (data.category as BlogCategory) ?? "noticias";
    if (!BLOG_CATEGORIES.includes(category)) return null;

    return {
        slug: (data.slug as string) ?? slug,
        title: data.title as string,
        date: new Date(data.date).toISOString(),
        category,
        summary: (data.summary as string) ?? "",
        cover: (data.cover as string) ?? "",
        coverAlt: (data.coverAlt as string) ?? "",
        author: (data.author as string) ?? "",
        readingTime: readingTime(content).text,
    };
}

export function getAllPosts(): BlogPostMeta[] {
    if (!fs.existsSync(BLOG_DIR)) return [];
    return fs
        .readdirSync(BLOG_DIR)
        .filter((f) => /\.mdx?$/.test(f))
        .map(readPostMeta)
        .filter((p): p is BlogPostMeta => p !== null)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostsByCategory(category: BlogCategory): BlogPostMeta[] {
    return getAllPosts().filter((p) => p.category === category);
}

export function getPostBySlug(slug: string): BlogPost | null {
    if (!fs.existsSync(BLOG_DIR)) return null;
    const file = fs
        .readdirSync(BLOG_DIR)
        .find((f) => f.replace(/\.mdx?$/, "") === slug);
    if (!file) return null;
    const meta = readPostMeta(file);
    if (!meta) return null;
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { content } = matter(raw);
    return { ...meta, content };
}

export function getRelatedPosts(
    current: BlogPostMeta,
    limit = 3
): BlogPostMeta[] {
    const sameCategory = getAllPosts().filter(
        (p) => p.slug !== current.slug && p.category === current.category
    );
    const others = getAllPosts().filter(
        (p) => p.slug !== current.slug && p.category !== current.category
    );
    return [...sameCategory, ...others].slice(0, limit);
}