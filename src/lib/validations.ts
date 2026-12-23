import { z } from "zod";

/** Esquema del formulario de contacto (se reutiliza en cliente y servidor). */
export const contactSchema = z.object({
    name: z.string().trim().min(2, "Ingresa tu nombre completo").max(100),
    email: z.string().trim().email("Correo electrónico inválido").max(150),
    phone: z
        .string()
        .trim()
        .max(20, "Teléfono demasiado largo")
        .optional()
        .or(z.literal("")),
    subject: z.string().trim().min(3, "Ingresa un asunto").max(150),
    message: z.string().trim().min(10, "El mensaje es demasiado corto").max(2000),
    /** Campo trampa antispam: debe quedar vacío. */
    website: z.string().max(0, "Spam detectado").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactSchema>;