import { cn } from "@/lib/utils";

export function Card({
    children,
    className,
    as: Tag = "div",
}: {
    children: React.ReactNode;
    className?: string;
    as?: "div" | "article" | "li";
}) {
    return (
        <Tag
            className={cn(
                "rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)] transition-shadow duration-200",
                "hover:shadow-[var(--shadow-card-hover)]",
                className
            )}
        >
            {children}
        </Tag>
    );
}