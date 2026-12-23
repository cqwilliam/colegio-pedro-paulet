export interface GalleryItem {
    id: string;
    image: string;
    alt: string;
}

/**
 * Galería: añade aquí los public_id de Cloudinary o rutas locales.
 * Cada ítem debe tener un alt descriptivo.
 */
export const galeriaContent = {
    title: "Galería",
    subtitle: "[PENDIENTE: subtítulo de la galería]",
    items: [
        {
            id: "foto-1",
            image: "[PENDIENTE: public_id Cloudinary]",
            alt: "[PENDIENTE: descripción de la foto 1]",
        },
    ] satisfies GalleryItem[],
} as const;