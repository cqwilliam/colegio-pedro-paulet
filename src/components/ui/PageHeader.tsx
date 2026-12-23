import { Container } from "@/components/ui/Container";

export function PageHeader({
    title,
    subtitle,
}: {
    title: string;
    subtitle?: string;
}) {
    return (
        <section className="border-b border-neutral-100 bg-brand-50 py-12 md:py-16">
            <Container>
                <h1 className="font-display text-3xl font-bold text-brand-700 md:text-4xl">
                    {title}
                </h1>
                {subtitle && (
                    <p className="mt-3 max-w-2xl text-base text-neutral-600 md:text-lg">
                        {subtitle}
                    </p>
                )}
            </Container>
        </section>
    );
}