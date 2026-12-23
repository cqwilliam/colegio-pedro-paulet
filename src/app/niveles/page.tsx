import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { niveles } from "@/content/pages/levels";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: "Niveles",
    path: "/niveles",
});

export default function NivelesIndexPage() {
    return (
        <>
            <PageHeader
                title="Niveles y academias"
                subtitle="[PENDIENTE: subtítulo de la página de niveles]"
            />
            <Container>
                <Stagger className="grid gap-6 py-12 sm:grid-cols-2 md:py-16">
                    {niveles.map((nivel) => {
                        const hasImage = nivel.image && !nivel.image.startsWith("[");
                        return (
                            <StaggerItem key={nivel.slug}>
                                <Card as="article" className="flex h-full flex-col overflow-hidden">
                                    <div className="relative aspect-video w-full bg-neutral-50">
                                        {hasImage ? (
                                            <Image
                                                src={nivel.image}
                                                alt={nivel.imageAlt}
                                                fill
                                                loading="lazy"
                                                sizes="(min-width: 640px) 50vw, 100vw"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center p-4 text-center text-xs text-neutral-500">
                                                [PENDIENTE: imagen]
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <h2 className="font-display text-lg font-semibold text-brand-700">
                                            {nivel.name}
                                        </h2>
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
        </>
    );
}