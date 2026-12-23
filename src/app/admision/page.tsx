import Link from "next/link";
import { ArrowRight, CheckCircle2, CalendarDays, CreditCard, HelpCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: "Admisión",
    path: "/admision",
});

const items = [
    {
        label: "Requisitos",
        href: "/admision/requisitos",
        description: "[PENDIENTE: descripción breve de requisitos]",
        Icon: CheckCircle2,
    },
    {
        label: "Matrículas",
        href: "/admision/matriculas",
        description: "[PENDIENTE: descripción breve de matrículas]",
        Icon: CalendarDays,
    },
    {
        label: "Medios de pago",
        href: "/admision/medios-de-pago",
        description: "[PENDIENTE: descripción breve de medios de pago]",
        Icon: CreditCard,
    },
    {
        label: "Preguntas frecuentes",
        href: "/admision/preguntas-frecuentes",
        description: "[PENDIENTE: descripción breve de preguntas frecuentes]",
        Icon: HelpCircle,
    },
];

export default function AdmisionPage() {
    return (
        <>
            <PageHeader
                title="Admisión"
                subtitle="[PENDIENTE: subtítulo de la página de admisión]"
            />
            <Container>
                <Stagger className="grid gap-6 py-12 sm:grid-cols-2 md:py-16">
                    {items.map(({ label, href, description, Icon }) => (
                        <StaggerItem key={href}>
                            <Card as="article" className="h-full p-6">
                                <Icon aria-hidden="true" className="h-7 w-7 text-brand-600" />
                                <h2 className="mt-3 font-display text-lg font-semibold text-brand-700">
                                    {label}
                                </h2>
                                <p className="mt-2 text-sm text-neutral-500">{description}</p>
                                <Link
                                    href={href}
                                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors duration-150 hover:text-brand-600"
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