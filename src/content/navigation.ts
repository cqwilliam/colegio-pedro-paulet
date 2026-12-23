import type { LucideIcon } from "lucide-react";
import {
    Home,
    Building2,
    GraduationCap,
    Layers,
    ClipboardCheck,
    Newspaper,
    Mail,
} from "lucide-react";

export interface NavItem {
    label: string;
    href: string;
    icon?: LucideIcon;
    children?: NavItem[];
    /** Si es true, solo se muestra cuando siteConfig.intranet.enabled */
    requiresIntranet?: boolean;
}

/**
 * Menú principal del sitio.
 * Todo el header (escritorio y móvil) se genera desde aquí.
 */
export const mainNavigation: NavItem[] = [
    { label: "Inicio", href: "/", icon: Home },
    {
        label: "Conócenos",
        href: "/conocenos",
        icon: Building2,
        children: [
            { label: "Quiénes somos", href: "/conocenos/quienes-somos" },
            { label: "Misión y visión", href: "/conocenos/mision-vision" },
            { label: "Valores", href: "/conocenos/valores" },
            { label: "Servicios", href: "/conocenos/servicios" },
            { label: "Plana docente", href: "/conocenos/plana-docente" },
        ],
    },
    {
        label: "Propuesta educativa",
        href: "/propuesta-educativa",
        icon: GraduationCap,
    },
    {
        label: "Niveles",
        href: "/niveles",
        icon: Layers,
        children: [
            { label: "Inicial", href: "/niveles/inicial" },
            { label: "Primaria", href: "/niveles/primaria" },
            { label: "Secundaria", href: "/niveles/secundaria" },
            { label: "Academias", href: "/niveles/academias" },
        ],
    },
    {
        label: "Admisión",
        href: "/admision",
        icon: ClipboardCheck,
        children: [
            { label: "Requisitos", href: "/admision/requisitos" },
            { label: "Matrículas", href: "/admision/matriculas" },
            { label: "Medios de pago", href: "/admision/medios-de-pago" },
            { label: "Preguntas frecuentes", href: "/admision/preguntas-frecuentes" },
        ],
    },
    {
        label: "Blog",
        href: "/blog",
        icon: Newspaper,
        children: [
            { label: "Noticias", href: "/blog" },
            { label: "Actividades", href: "/blog/categoria/actividades" },
            { label: "Comunicados", href: "/blog/categoria/comunicados" },
            { label: "Galería", href: "/galeria" },
            { label: "Calendario escolar", href: "/calendario" },
        ],
    },
    { label: "Contacto", href: "/contacto", icon: Mail },
];

/** Enlaces del footer (columnas). */
export const footerNavigation: { title: string; items: NavItem[] }[] = [
    {
        title: "El colegio",
        items: [
            { label: "Quiénes somos", href: "/conocenos/quienes-somos" },
            { label: "Propuesta educativa", href: "/propuesta-educativa" },
            { label: "Niveles", href: "/niveles" },
            { label: "Plana docente", href: "/conocenos/plana-docente" },
        ],
    },
    {
        title: "Admisión",
        items: [
            { label: "Requisitos", href: "/admision/requisitos" },
            { label: "Matrículas", href: "/admision/matriculas" },
            { label: "Medios de pago", href: "/admision/medios-de-pago" },
            { label: "Preguntas frecuentes", href: "/admision/preguntas-frecuentes" },
        ],
    },
    {
        title: "Comunidad",
        items: [
            { label: "Noticias", href: "/blog" },
            { label: "Galería", href: "/galeria" },
            { label: "Calendario escolar", href: "/calendario" },
            { label: "Contacto", href: "/contacto" },
        ],
    },
];