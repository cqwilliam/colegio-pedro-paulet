import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { planaDocenteContent } from "@/content/pages/conocenos";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: planaDocenteContent.title,
    path: "/conocenos/plana-docente",
});

export default function PlanaDocentePage() {
    const c = planaDocenteContent;

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <p className="max-w-3xl py-8 text-neutral-700 md:py-10">{c.intro}</p>
                <Stagger className="grid gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-3 md:pb-16">
                    {c.teachers.map((t) => {
                        const hasImage = t.image && !t.image.startsWith("[");
                        return (
                            <StaggerItem key={t.name}>
                                <Card as="article" className="h-full overflow-hidden">
                                    <div className="relative aspect-square w-full bg-neutral-50">
                                        {hasImage ? (
                                            <Image
                                                src={t.image}
                                                alt={t.imageAlt}
                                                fill
                                                loading="lazy"
                                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center p-4 text-center text-xs text-neutral-500">
                                                [PENDIENTE: foto]
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-5">
                                        <h2 className="font-display text-base font-semibold text-brand-700">
                                            {t.name}
                                        </h2>
                                        <p className="mt-1 text-sm text-neutral-500">{t.role}</p>
                                    </div>
                                </Card>
                            </StaggerItem>
                        );
                    })}
                </Stagger>
            </Container>
        </>
    );
}