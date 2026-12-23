/**
 * Datos institucionales y de contacto.
 * TODO el texto institucional del sitio sale de aquí o de src/content/pages/.
 * Los valores entre [PENDIENTE: ...] deben reemplazarse con información oficial.
 */

export const siteConfig = {
    name: "Colegio Pre Militarizado Pedro Paulet",
    shortName: "Colegio Pedro Paulet",
    city: "Juliaca",
    region: "Puno",
    country: "Perú",
    tagline: "[PENDIENTE: lema institucional]",
    description:
        "[PENDIENTE: descripción breve del colegio para SEO y presentación.]",

    contact: {
        address: "[PENDIENTE: dirección completa]",
        district: "[PENDIENTE: distrito]",
        phone: "[PENDIENTE: teléfono principal]",
        phoneSecondary: "[PENDIENTE: teléfono secundario]",
        whatsapp: "[PENDIENTE: número de WhatsApp, formato internacional sin +]",
        email: "[PENDIENTE: correo institucional]",
        schedule: "[PENDIENTE: horario de atención]",
        mapEmbedUrl: "[PENDIENTE: URL de embed de Google Maps]",
    },

    social: {
        facebook: "",
        instagram: "",
        youtube: "",
        tiktok: "",
    },

    /** Enlace Intranet: se muestra solo si el flag está activo y hay URL. */
    intranet: {
        enabled: process.env.NEXT_PUBLIC_ENABLE_INTRANET === "true",
        url: process.env.NEXT_PUBLIC_INTRANET_URL ?? "",
    },

    /** Navegación auxiliar del footer. */
    legal: {
        privacyPath: "/politica-de-privacidad",
    },

    /** Textos de interfaz reutilizables (no institucionales). */
    ui: {
        skipToContent: "Saltar al contenido",
        openMenu: "Abrir menú",
        closeMenu: "Cerrar menú",
        mainNavLabel: "Navegación principal",
        mobileNavLabel: "Navegación móvil",
        breadcrumbLabel: "Ruta de navegación",
        whatsappLabel: "Escríbenos por WhatsApp",
        whatsappAriaLabel: "Abrir conversación de WhatsApp",
        footerHeading: "Información de contacto",
        footerScheduleLabel: "Horario de atención",
        footerAddressLabel: "Dirección",
        footerPhoneLabel: "Teléfonos",
        footerEmailLabel: "Correo",
        footerSocialLabel: "Redes sociales",
        footerRightsPrefix: "Todos los derechos reservados.",
        footerPrivacyLabel: "Política de privacidad",
        footerIntranetLabel: "Intranet",
        footerMapTitle: "Ubicación del colegio",
        externalLinkSr: "(se abre en una pestaña nueva)",
    },
} as const;

export type SiteConfig = typeof siteConfig;