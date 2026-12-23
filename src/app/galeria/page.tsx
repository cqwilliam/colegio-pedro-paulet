import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galeriaContent } from "@/content/pages/galeria";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: galeriaContent.title,
    path: "/galeria",
});

export default function GaleriaPage() {
    const validItems = galeriaContent.items.filter(
        (it) => it.image && !it.image.startsWith("[")
    );

    return (
        <>
            <PageHeader
                title={galeriaContent.title}
                subtitle={galeriaContent.subtitle}
            />
            <Container>
                <div className="py-12 md:py-16">
                    {validItems.length === 0 ? (
                        <div className="rounded-[var(--radius-card)] border border-dashed border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
                            [PENDIENTE: agregar imágenes en content/pages/galeria.ts]
                        </div>
                    ) : (
                        <GalleryGrid items={validItems} />
                    )}
                </div>
            </Container>
        </>
    );
}