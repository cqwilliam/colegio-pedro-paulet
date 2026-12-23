import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { preguntasFrecuentesContent } from "@/content/pages/admision";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: preguntasFrecuentesContent.title,
    path: "/admision/preguntas-frecuentes",
});

export default function PreguntasFrecuentesPage() {
    const c = preguntasFrecuentesContent;
    const items = c.items.map((it) => ({
        id: it.id,
        title: it.question,
        content: <p className="text-sm leading-relaxed">{it.answer}</p>,
    }));

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <div className="max-w-3xl py-12 md:py-16">
                    <Reveal>
                        <Accordion items={items} />
                    </Reveal>
                </div>
            </Container>
        </>
    );
}