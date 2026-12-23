import { CreditCard, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { mediosDePagoContent } from "@/content/pages/admision";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: mediosDePagoContent.title,
    path: "/admision/medios-de-pago",
});

export default function MediosDePagoPage() {
    const c = mediosDePagoContent;

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <div className="py-12 md:py-16">
                    <p className="max-w-3xl text-base leading-relaxed text-neutral-700 md:text-lg">
                        {c.intro}
                    </p>

                    <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
                        {c.accounts.map((acc) => (
                            <StaggerItem key={`${acc.bank}-${acc.accountNumber}`}>
                                <Card as="article" className="h-full p-6">
                                    <div className="flex items-center gap-3">
                                        <CreditCard aria-hidden="true" className="h-6 w-6 text-brand-600" />
                                        <h2 className="font-display text-lg font-semibold text-brand-700">
                                            {acc.bank}
                                        </h2>
                                    </div>
                                    <dl className="mt-4 space-y-2 text-sm">
                                        <Row label="Tipo de cuenta" value={acc.accountType} />
                                        <Row label="Número de cuenta" value={acc.accountNumber} />
                                        <Row label="CCI" value={acc.cci} />
                                        <Row label="Titular" value={acc.holder} />
                                    </dl>
                                </Card>
                            </StaggerItem>
                        ))}
                    </Stagger>

                    <div className="mt-8 flex items-start gap-2 rounded-md border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
                        <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                        <p>{c.note}</p>
                    </div>
                </div>
            </Container>
        </>
    );
}

function Row({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2 last:border-b-0 last:pb-0">
            <dt className="text-neutral-500">{label}</dt>
            <dd className="text-right font-medium text-neutral-900">{value}</dd>
        </div>
    );
}