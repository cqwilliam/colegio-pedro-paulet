import type { StatItem } from "@/types";

export const homeContent = {
    hero: {
        eyebrow: "[PENDIENTE: etiqueta superior, p. ej. Formación pre militarizada]",
        title: "[PENDIENTE: título principal de portada]",
        subtitle: "[PENDIENTE: lema o frase breve de portada]",
        primaryCta: { label: "Admisión", href: "/admision/requisitos" },
        secondaryCta: { label: "Contáctanos", href: "/contacto" },
        image: "[PENDIENTE: public_id de Cloudinary para la portada]",
        imageAlt: "[PENDIENTE: texto alternativo de la portada]",
    },

    presentation: {
        title: "Nuestro colegio",
        body: "[PENDIENTE: presentación breve del colegio, 2–3 párrafos.]",
        cta: { label: "Conócenos", href: "/conocenos/quienes-somos" },
    },

    stats: {
        title: "El colegio en cifras",
        items: [
            { value: "[PENDIENTE]", label: "Años de experiencia" },
            { value: "[PENDIENTE]", label: "Estudiantes" },
            { value: "[PENDIENTE]", label: "Docentes" },
            { value: "[PENDIENTE]", label: "Niveles educativos" },
        ] as StatItem[],
    },

    levels: {
        title: "Niveles y academias",
        subtitle: "[PENDIENTE: subtítulo de la sección de niveles]",
        cta: { label: "Ver niveles", href: "/niveles" },
    },

    proposal: {
        title: "Propuesta educativa y formación pre militar",
        body: "[PENDIENTE: descripción de la propuesta educativa y del enfoque pre militar.]",
        bullets: [
            "[PENDIENTE: rasgo 1 de la propuesta]",
            "[PENDIENTE: rasgo 2 de la propuesta]",
            "[PENDIENTE: rasgo 3 de la propuesta]",
            "[PENDIENTE: rasgo 4 de la propuesta]",
        ],
        cta: { label: "Conocer la propuesta", href: "/propuesta-educativa" },
    },

    news: {
        title: "Últimas noticias",
        cta: { label: "Ver todas", href: "/blog" },
    },

    cta: {
        title: "[PENDIENTE: título del llamado a matrícula]",
        body: "[PENDIENTE: texto breve del llamado a matrícula.]",
        primary: { label: "Iniciar admisión", href: "/admision/requisitos" },
        secondary: { label: "Contáctanos", href: "/contacto" },
    },
} as const;