import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { valoresContent } from "@/content/pages/conocenos";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: valoresContent.title,
    path: "/conocenos/valores",
});

export default function ValoresPage() {
    const c = valoresContent;

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <Stagger className="grid gap-6 py-12 sm:grid-cols-2 md:py-16">
                    {c.items.map((item) => (
                        <StaggerItem key={item.name}>
                            <Card as="article" className="h-full p-6">
                                <h2 className="font-display text-lg font-semibold text-brand-700">
                                    {item.name}
                                </h2>
                                <p className="mt-2 text-neutral-700">{item.description}</p>
                            </Card>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </>
    );
}