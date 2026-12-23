import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import { propuestaContent } from "@/content/pages/propuesta";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: propuestaContent.title,
    path: "/propuesta-educativa",
});

export default function PropuestaEducativaPage() {
    const c = propuestaContent;

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />

            <Container>
                <p className="max-w-3xl py-10 text-base leading-relaxed text-neutral-700 md:py-12 md:text-lg">
                    {c.intro}
                </p>
            </Container>

            {/* Pilares */}
            <Container>
                <Stagger className="grid gap-6 pb-12 md:grid-cols-3 md:pb-16">
                    {c.pillars.map((p) => (
                        <StaggerItem key={p.title}>
                            <Card as="article" className="h-full p-6">
                                <h2 className="font-display text-lg font-semibold text-brand-700">
                                    {p.title}
                                </h2>
                                <p className="mt-2 text-neutral-700">{p.description}</p>
                            </Card>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>

            {/* Formación pre militar */}
            <section className="bg-neutral-50 py-12 md:py-16">
                <Container>
                    <Reveal>
                        <div className="grid gap-8 md:grid-cols-2 md:items-center">
                            <SectionTitle title={c.preMilitary.title} />
                            <div>
                                <p className="text-neutral-700">{c.preMilitary.body}</p>
                                <ul className="mt-5 space-y-3">
                                    {c.preMilitary.bullets.map((b) => (
                                        <li key={b} className="flex gap-3 text-neutral-700">
                                            <CheckCircle2
                                                aria-hidden="true"
                                                className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                                            />
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </Reveal>
                </Container>
            </section>

            {/* CTA */}
            <section className="bg-brand-600 py-12 text-white md:py-16">
                <Container>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
                            {c.cta.title}
                        </h2>
                        <p className="mt-3 text-brand-100">{c.cta.body}</p>
                        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                            <Button href={c.cta.primary.href} variant="accent">
                                {c.cta.primary.label}
                            </Button>
                            <Button
                                href={c.cta.secondary.href}
                                variant="secondary"
                                className="border-white bg-transparent text-white hover:bg-white/10"
                            >
                                {c.cta.secondary.label}
                            </Button>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}