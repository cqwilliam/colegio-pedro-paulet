import { cn } from "@/lib/utils";

/** Contenedor tipográfico para textos largos. */
export function Prose({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "max-w-3xl space-y-4 text-base leading-relaxed text-neutral-700 md:text-lg",
                className
            )}
        >
            {children}
        </div>
    );
}