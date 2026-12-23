import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/pages/home";

export function CallToAction() {
    const { cta } = homeContent;

    return (
        <section className="bg-brand-600 py-16 text-white md:py-20">
            <Container>
                <Reveal>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
                            {cta.title}
                        </h2>
                        <p className="mt-3 text-brand-100">{cta.body}</p>
                        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                            <Button href={cta.primary.href} variant="accent" size="lg">
                                {cta.primary.label}
                            </Button>
                            <Button
                                href={cta.secondary.href}
                                variant="secondary"
                                size="lg"
                                className="border-white bg-transparent text-white hover:bg-white/10"
                            >
                                {cta.secondary.label}
                            </Button>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}