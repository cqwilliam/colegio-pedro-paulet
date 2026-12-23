import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/motion/Reveal";
import { quienesSomosContent } from "@/content/pages/conocenos";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: quienesSomosContent.title,
    path: "/conocenos/quienes-somos",
});

export default function QuienesSomosPage() {
    const c = quienesSomosContent;
    const hasImage = c.image && !c.image.startsWith("[");

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <section className="grid gap-10 py-12 md:grid-cols-2 md:items-start md:py-16">
                    <Reveal>
                        <Prose>
                            {c.body.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </Prose>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-neutral-50 shadow-[var(--shadow-card)]">
                            {hasImage ? (
                                <Image
                                    src={c.image}
                                    alt={c.imageAlt}
                                    fill
                                    loading="lazy"
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-neutral-500">
                                    [PENDIENTE: imagen]
                                </div>
                            )}
                        </div>
                    </Reveal>
                </section>
            </Container>
        </>
    );
}