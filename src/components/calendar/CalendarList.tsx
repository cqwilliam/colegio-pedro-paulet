import { CalendarDays } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import type { CalendarEvent } from "@/content/pages/calendario";

const TYPE_STYLE: Record<CalendarEvent["type"], { label: string; className: string }> = {
    academico: { label: "Académico", className: "bg-brand-50 text-brand-700" },
    institucional: { label: "Institucional", className: "bg-accent-400/30 text-neutral-900" },
    feriado: { label: "Feriado", className: "bg-neutral-100 text-neutral-700" },
};

export function CalendarList({ events }: { events: CalendarEvent[] }) {
    const sorted = [...events].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return (
        <ol className="space-y-4">
            {sorted.map((ev) => {
                const style = TYPE_STYLE[ev.type];
                return (
                    <li
                        key={ev.id}
                        className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-card)] sm:flex-row sm:items-start"
                    >
                        <div className="flex min-w-40 items-center gap-2 text-sm font-medium text-brand-700">
                            <CalendarDays aria-hidden="true" className="h-5 w-5" />
                            <time dateTime={ev.date}>{formatDate(ev.date)}</time>
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="font-display text-base font-semibold text-brand-700">
                                    {ev.title}
                                </h2>
                                <span
                                    className={cn(
                                        "rounded-full px-2 py-0.5 text-xs font-medium",
                                        style.className
                                    )}
                                >
                                    {style.label}
                                </span>
                            </div>
                            <p className="mt-1 text-sm text-neutral-600">{ev.description}</p>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}