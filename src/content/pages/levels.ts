import type { Nivel } from "@/types";

/**
 * Los cuatro niveles usan la misma plantilla (/niveles/[nivel]).
 * Los datos [PENDIENTE] se completan con información oficial.
 */
export const niveles: Nivel[] = [
    {
        slug: "inicial",
        name: "Nivel Inicial",
        shortDescription: "[PENDIENTE: descripción breve del nivel inicial]",
        description: "[PENDIENTE: descripción completa del nivel inicial]",
        image: "[PENDIENTE: public_id Cloudinary]",
        imageAlt: "[PENDIENTE: alt de la imagen del nivel inicial]",
        ages: "[PENDIENTE: edades]",
        highlights: [
            "[PENDIENTE: rasgo del nivel inicial]",
            "[PENDIENTE: rasgo del nivel inicial]",
        ],
    },
    {
        slug: "primaria",
        name: "Nivel Primaria",
        shortDescription: "[PENDIENTE: descripción breve del nivel primaria]",
        description: "[PENDIENTE: descripción completa del nivel primaria]",
        image: "[PENDIENTE: public_id Cloudinary]",
        imageAlt: "[PENDIENTE: alt de la imagen del nivel primaria]",
        ages: "[PENDIENTE: edades]",
        highlights: [
            "[PENDIENTE: rasgo del nivel primaria]",
            "[PENDIENTE: rasgo del nivel primaria]",
        ],
    },
    {
        slug: "secundaria",
        name: "Nivel Secundaria",
        shortDescription: "[PENDIENTE: descripción breve del nivel secundaria]",
        description: "[PENDIENTE: descripción completa del nivel secundaria]",
        image: "[PENDIENTE: public_id Cloudinary]",
        imageAlt: "[PENDIENTE: alt de la imagen del nivel secundaria]",
        ages: "[PENDIENTE: edades]",
        highlights: [
            "[PENDIENTE: rasgo del nivel secundaria]",
            "[PENDIENTE: rasgo del nivel secundaria]",
        ],
    },
    {
        slug: "academias",
        name: "Academias",
        shortDescription: "[PENDIENTE: descripción breve de las academias]",
        description: "[PENDIENTE: descripción completa de las academias]",
        image: "[PENDIENTE: public_id Cloudinary]",
        imageAlt: "[PENDIENTE: alt de la imagen de academias]",
        highlights: [
            "[PENDIENTE: rasgo de academias]",
            "[PENDIENTE: rasgo de academias]",
        ],
    },
];

export const nivelSlugs = niveles.map((n) => n.slug);

export function getNivel(slug: string): Nivel | undefined {
    return niveles.find((n) => n.slug === slug);
}