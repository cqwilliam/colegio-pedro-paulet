"use server";

import { Resend } from "resend";
import { contactSchema } from "@/lib/validations";
import { siteConfig } from "@/content/site";

export interface ContactActionState {
    status: "idle" | "success" | "error";
    message: string;
}

export async function sendContactMessage(
    _prevState: ContactActionState,
    formData: FormData
): Promise<ContactActionState> {
    const raw = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        subject: formData.get("subject"),
        message: formData.get("message"),
        website: formData.get("website"),
    };

    // Validación en el servidor (misma que en cliente)
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
        const firstError =
            parsed.error.flatten().fieldErrors
                ? Object.values(parsed.error.flatten().fieldErrors)[0]?.[0]
                : undefined;
        return {
            status: "error",
            message: firstError ?? "Revisa los campos del formulario.",
        };
    }

    // Campo trampa: si viene lleno, fingimos éxito sin enviar.
    if (parsed.data.website) {
        return { status: "success", message: "Mensaje enviado." };
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_EMAIL_TO;
    const from = process.env.CONTACT_EMAIL_FROM;

    if (!apiKey || !to || !from) {
        console.error("Faltan variables de entorno de Resend.");
        return {
            status: "error",
            message: "El formulario no está configurado. Inténtalo más tarde.",
        };
    }

    try {
        const resend = new Resend(apiKey);
        const { name, email, phone, subject, message } = parsed.data;

        const { error } = await resend.emails.send({
            from,
            to,
            replyTo: email,
            subject: `[Web] ${subject}`,
            text: [
                `Nombre: ${name}`,
                `Correo: ${email}`,
                `Teléfono: ${phone || "No indicado"}`,
                "",
                "Mensaje:",
                message,
                "",
                `— Enviado desde ${siteConfig.name}`,
            ].join("\n"),
        });

        if (error) {
            console.error("Resend error:", error);
            return {
                status: "error",
                message: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
            };
        }

        return {
            status: "success",
            message: "¡Gracias! Hemos recibido tu mensaje y te responderemos pronto.",
        };
    } catch (err) {
        console.error("Error inesperado enviando contacto:", err);
        return {
            status: "error",
            message: "Ocurrió un error inesperado. Inténtalo de nuevo.",
        };
    }
}