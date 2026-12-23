import { Target, Eye } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { misionVisionContent } from "@/content/pages/conocenos";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: misionVisionContent.title,
    path: "/conocenos/mision-vision",
});

export default function MisionVisionPage() {
    const c = misionVisionContent;
    const blocks = [
        { ...c.mission, Icon: Target },
        { ...c.vision, Icon: Eye },
    ];

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <Stagger className="grid gap-6 py-12 md:grid-cols-2 md:py-16">
                    {blocks.map(({ title, body, Icon }) => (
                        <StaggerItem key={title}>
                            <Card as="article" className="h-full p-6 md:p-8">
                                <Icon aria-hidden="true" className="h-8 w-8 text-brand-600" />
                                <h2 className="mt-4 font-display text-xl font-bold text-brand-700">
                                    {title}
                                </h2>
                                <p className="mt-3 text-neutral-700">{body}</p>
                            </Card>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </>
    );
}