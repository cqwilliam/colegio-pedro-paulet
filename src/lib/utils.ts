import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combina clases Tailwind resolviendo conflictos. */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/** Formatea una fecha ISO a texto legible en español (es-PE). */
export function formatDate(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return new Intl.DateTimeFormat("es-PE", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}