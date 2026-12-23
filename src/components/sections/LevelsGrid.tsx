import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { homeContent } from "@/content/pages/home";
import { niveles } from "@/content/pages/levels";

export function LevelsGrid() {
    const { levels } = homeContent;

    return (
        <section className="py-16 md:py-24">
            <Container>
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <SectionTitle title={levels.title} subtitle={levels.subtitle} />
                    <Link
                        href={levels.cta.href}
                        className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors duration-150 hover:text-brand-600"
                    >
                        {levels.cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>

                <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {niveles.map((nivel) => {
                        const hasImage = nivel.image && !nivel.image.startsWith("[");
                        return (
                            <StaggerItem key={nivel.slug}>
                                <Card as="article" className="flex h-full flex-col overflow-hidden">
                                    <div className="relative aspect-[4/3] w-full bg-neutral-50">
                                        {hasImage ? (
                                            <Image
                                                src={nivel.image}
                                                alt={nivel.imageAlt}
                                                fill
                                                loading="lazy"
                                                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center p-4 text-center text-xs text-neutral-500">
                                                [PENDIENTE: imagen]
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <h3 className="font-display text-lg font-semibold text-brand-700">
                                            {nivel.name}
                                        </h3>
                                        <p className="mt-2 flex-1 text-sm text-neutral-500">
                                            {nivel.shortDescription}
                                        </p>
                                        <Link
                                            href={`/niveles/${nivel.slug}`}
                                            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors duration-150 hover:text-brand-600"
                                        >
                                            Ver más
                                            <ArrowRight aria-hidden="true" className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </Card>
                            </StaggerItem>
                        );
                    })}
                </Stagger>
            </Container>
        </section>
    );
}