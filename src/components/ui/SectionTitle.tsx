import { cn } from "@/lib/utils";

export function SectionTitle({
    eyebrow,
    title,
    subtitle,
    align = "left",
    as: Heading = "h2",
    className,
    id,
}: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    align?: "left" | "center";
    as?: "h1" | "h2" | "h3";
    className?: string;
    id?: string;
}) {
    return (
        <div
            className={cn(
                "max-w-2xl",
                align === "center" && "mx-auto text-center",
                className
            )}
        >
            {eyebrow && (
                <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
                    {eyebrow}
                </p>
            )}
            <Heading
                id={id}
                className={cn(
                    "mt-2 font-display font-bold text-brand-700",
                    Heading === "h1" ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
                )}
            >
                {title}
            </Heading>
            {subtitle && (
                <p className="mt-3 text-base text-neutral-500 md:text-lg">{subtitle}</p>
            )}
        </div>
    );
}