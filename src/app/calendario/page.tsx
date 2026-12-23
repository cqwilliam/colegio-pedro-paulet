import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { CalendarList } from "@/components/calendar/CalendarList";
import { calendarioContent } from "@/content/pages/calendario";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: calendarioContent.title,
    path: "/calendario",
});

export default function CalendarioPage() {
    const c = calendarioContent;

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <p className="max-w-3xl py-8 text-base leading-relaxed text-neutral-700 md:py-10 md:text-lg">
                    {c.intro}
                </p>
                <div className="pb-12 md:pb-16">
                    <CalendarList events={c.events} />
                </div>
            </Container>
        </>
    );
}