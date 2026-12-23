import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: "Conócenos",
    path: "/conocenos",
});

const items = [
    { label: "Quiénes somos", href: "/conocenos/quienes-somos" },
    { label: "Misión y visión", href: "/conocenos/mision-vision" },
    { label: "Valores", href: "/conocenos/valores" },
    { label: "Servicios", href: "/conocenos/servicios" },
    { label: "Plana docente", href: "/conocenos/plana-docente" },
];

export default function ConocenosPage() {
    return (
        <>
            <PageHeader
                title="Conócenos"
                subtitle="[PENDIENTE: subtítulo de la sección Conócenos]"
            />
            <Container>
                <Stagger className="grid gap-6 py-12 sm:grid-cols-2 md:py-16">
                    {items.map((it) => (
                        <StaggerItem key={it.href}>
                            <Card as="article" className="p-6">
                                <h2 className="font-display text-lg font-semibold text-brand-700">
                                    {it.label}
                                </h2>
                                <Link
                                    href={it.href}
                                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors duration-150 hover:text-brand-600"
                                >
                                    Ver más
                                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                                </Link>
                            </Card>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </>
    );
}