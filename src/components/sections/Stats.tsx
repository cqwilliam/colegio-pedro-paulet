import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { homeContent } from "@/content/pages/home";

export function Stats() {
    const { stats } = homeContent;

    return (
        <section className="bg-brand-700 py-16 text-white md:py-20">
            <Container>
                <SectionTitle
                    title={stats.title}
                    align="center"
                    className="text-white [&_h2]:text-white"
                />
                <Stagger className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
                    {stats.items.map((item) => (
                        <StaggerItem key={item.label} className="text-center">
                            <p className="font-display text-3xl font-bold text-accent-500 md:text-4xl">
                                {item.value}
                                {item.suffix ?? ""}
                            </p>
                            <p className="mt-1 text-sm text-brand-100">{item.label}</p>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}