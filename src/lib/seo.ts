import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Metadatos base reutilizables. */
export function buildMetadata({
    title,
    description,
    path = "/",
    image,
}: {
    title?: string;
    description?: string;
    path?: string;
    image?: string;
}): Metadata {
    const fullTitle = title
        ? `${title} | ${siteConfig.shortName}`
        : `${siteConfig.name} — ${siteConfig.city}`;
    const desc = description ?? siteConfig.description;
    const url = new URL(path, SITE_URL).toString();

    return {
        title: fullTitle,
        description: desc,
        metadataBase: new URL(SITE_URL),
        alternates: { canonical: url },
        openGraph: {
            title: fullTitle,
            description: desc,
            url,
            siteName: siteConfig.name,
            locale: "es_PE",
            type: "website",
            images: image ? [{ url: image }] : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description: desc,
            images: image ? [image] : undefined,
        },
        robots: { index: true, follow: true },
    };
}