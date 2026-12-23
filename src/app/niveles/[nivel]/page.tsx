import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/motion/Reveal";
import { niveles, getNivel, nivelSlugs } from "@/content/pages/levels";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
    return nivelSlugs.map((nivel) => ({ nivel }));
}

export function generateMetadata({
    params,
}: {
    params: { nivel: string };
}) {
    const n = getNivel(params.nivel);
    if (!n) return buildMetadata({ title: "Nivel no encontrado" });
    return buildMetadata({
        title: n.name,
        description: n.shortDescription,
        path: `/niveles/${n.slug}`,
    });
}

export default function NivelPage({
    params,
}: {
    params: { nivel: string };
}) {
    const nivel = getNivel(params.nivel);
    if (!nivel) notFound();

    const hasImage = nivel.image && !nivel.image.startsWith("[");
    const others = niveles.filter((n) => n.slug !== nivel.slug);

    return (
        <>
            <PageHeader title={nivel.name} subtitle={nivel.shortDescription} />

            <Container>
                <div className="py-6">
                    <Link
                        href="/niveles"
                        className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors duration-150 hover:text-brand-600"
                    >
                        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                        Volver a niveles
                    </Link>
                </div>

                <section className="grid gap-10 pb-12 md:grid-cols-2 md:items-start md:pb-16">
                    <Reveal>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-neutral-50 shadow-[var(--shadow-card)]">
                            {hasImage ? (
                                <Image
                                    src={nivel.image}
                                    alt={nivel.imageAlt}
                                    fill
                                    loading="lazy"
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-neutral-500">
                                    [PENDIENTE: imagen del nivel]
                                </div>
                            )}
                        </div>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <Prose>
                            <p>{nivel.description}</p>
                        </Prose>

                        {nivel.ages && (
                            <p className="mt-6 text-sm text-neutral-500">
                                <strong className="text-neutral-700">Edades:</strong> {nivel.ages}
                            </p>
                        )}

                        {nivel.highlights.length > 0 && (
                            <ul className="mt-6 space-y-3">
                                {nivel.highlights.map((h) => (
                                    <li key={h} className="flex gap-3 text-neutral-700">
                                        <CheckCircle2
                                            aria-hidden="true"
                                            className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                                        />
                                        <span>{h}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Reveal>
                </section>

                {/* Otros niveles */}
                <section className="border-t border-neutral-100 py-10">
                    <h2 className="font-display text-lg font-semibold text-brand-700">
                        Otros niveles
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-3">
                        {others.map((o) => (
                            <Link
                                key={o.slug}
                                href={`/niveles/${o.slug}`}
                                className="rounded-md border border-neutral-200 px-4 py-2 text-sm font-medium text-brand-700 transition-colors duration-150 hover:border-brand-300 hover:bg-brand-50"
                            >
                                {o.name}
                            </Link>
                        ))}
                    </div>
                </section>
            </Container>
        </>
    );
}