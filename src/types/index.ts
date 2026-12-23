/** Tipos compartidos del proyecto. */

export type NivelSlug = "inicial" | "primaria" | "secundaria" | "academias";

export interface Nivel {
    slug: NivelSlug;
    name: string;
    shortDescription: string;
    description: string;
    image: string;
    imageAlt: string;
    ages?: string;
    highlights: string[];
}

export type BlogCategory = "noticias" | "actividades" | "comunicados";

export interface BlogPostMeta {
    slug: string;
    title: string;
    date: string; // ISO 8601
    category: BlogCategory;
    summary: string;
    cover: string;
    coverAlt: string;
    author: string;
    readingTime: string;
}

export interface BlogPost extends BlogPostMeta {
    content: string;
}

export interface StatItem {
    value: string;
    label: string;
    suffix?: string;
}