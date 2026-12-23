import { CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { matriculasContent } from "@/content/pages/admision";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: matriculasContent.title,
    path: "/admision/matriculas",
});

export default function MatriculasPage() {
    const c = matriculasContent;

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <div className="py-12 md:py-16">
                    <p className="max-w-3xl text-base leading-relaxed text-neutral-700 md:text-lg">
                        {c.intro}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
                        <CalendarDays aria-hidden="true" className="h-4 w-4" />
                        {c.dates}
                    </div>

                    <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {c.steps.map((step, i) => (
                            <StaggerItem key={step.title}>
                                <div className="h-full rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
                                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-bold text-white">
                                        {i + 1}
                                    </span>
                                    <h2 className="mt-4 font-display text-lg font-semibold text-brand-700">
                                        {step.title}
                                    </h2>
                                    <p className="mt-2 text-sm text-neutral-700">{step.description}</p>
                                </div>
                            </StaggerItem>
                        ))}
                    </Stagger>

                    <div className="mt-10">
                        <Button href={c.cta.href}>{c.cta.label}</Button>
                    </div>
                </div>
            </Container>
        </>
    );
}