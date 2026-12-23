import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { homeContent } from "@/content/pages/home";
import { siteConfig } from "@/content/site";

export function Hero() {
    const { hero } = homeContent;
    const hasImage = hero.image && !hero.image.startsWith("[");

    return (
        <section className="relative overflow-hidden bg-brand-50">
            <Container>
                <div className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
                    {/* Texto */}
                    <div className="max-w-xl">
                        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
                            {hero.eyebrow}
                        </p>
                        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-brand-700 md:text-5xl">
                            {hero.title}
                        </h1>
                        <p className="mt-4 text-lg text-neutral-600">{hero.subtitle}</p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Button href={hero.primaryCta.href} size="lg">
                                {hero.primaryCta.label}
                                <ArrowRight aria-hidden="true" className="h-5 w-5" />
                            </Button>
                            <Button href={hero.secondaryCta.href} variant="secondary" size="lg">
                                <Phone aria-hidden="true" className="h-5 w-5" />
                                {hero.secondaryCta.label}
                            </Button>
                        </div>
                    </div>

                    {/* Imagen / marcador */}
                    <div className="relative">
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)]">
                            {hasImage ? (
                                <Image
                                    src={hero.image}
                                    alt={hero.imageAlt}
                                    fill
                                    priority
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-neutral-500">
                                    [PENDIENTE: imagen de portada]
                                </div>
                            )}
                        </div>
                        <p className="sr-only">{siteConfig.name}</p>
                    </div>
                </div>
            </Container>
        </section>
    );
}