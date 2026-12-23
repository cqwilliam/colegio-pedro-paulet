import { CheckCircle2, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { requisitosContent } from "@/content/pages/admision";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: requisitosContent.title,
    path: "/admision/requisitos",
});

export default function RequisitosPage() {
    const c = requisitosContent;

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <div className="py-12 md:py-16">
                    <p className="max-w-3xl text-base leading-relaxed text-neutral-700 md:text-lg">
                        {c.intro}
                    </p>

                    <Reveal>
                        <ul className="mt-8 max-w-2xl space-y-3">
                            {c.items.map((item) => (
                                <li key={item} className="flex gap-3 text-neutral-700">
                                    <CheckCircle2
                                        aria-hidden="true"
                                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                                    />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    <div className="mt-8 flex items-start gap-2 rounded-md border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
                        <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                        <p>{c.note}</p>
                    </div>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <Button href="/admision/matriculas">Ver proceso de matrícula</Button>
                        <Button href="/contacto" variant="secondary">
                            Contáctanos
                        </Button>
                    </div>
                </div>
            </Container>
        </>
    );
}