import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/pages/home";

export function Proposal() {
    const { proposal } = homeContent;

    return (
        <section className="bg-neutral-50 py-16 md:py-24">
            <Container>
                <Reveal>
                    <div className="grid gap-10 md:grid-cols-2 md:items-center">
                        <SectionTitle title={proposal.title} />
                        <div>
                            <p className="text-base leading-relaxed text-neutral-700 md:text-lg">
                                {proposal.body}
                            </p>
                            <ul className="mt-6 space-y-3">
                                {proposal.bullets.map((bullet) => (
                                    <li key={bullet} className="flex gap-3 text-neutral-700">
                                        <CheckCircle2
                                            aria-hidden="true"
                                            className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                                        />
                                        <span>{bullet}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8">
                                <Button href={proposal.cta.href}>{proposal.cta.label}</Button>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}