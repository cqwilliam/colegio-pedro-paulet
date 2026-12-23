import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/pages/home";

export function Presentation() {
    const { presentation } = homeContent;

    return (
        <section className="py-16 md:py-24">
            <Container>
                <Reveal>
                    <div className="grid gap-10 md:grid-cols-2 md:items-center">
                        <SectionTitle title={presentation.title} />
                        <div>
                            <p className="text-base leading-relaxed text-neutral-700 md:text-lg">
                                {presentation.body}
                            </p>
                            <div className="mt-6">
                                <Button href={presentation.cta.href} variant="secondary">
                                    {presentation.cta.label}
                                </Button>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}