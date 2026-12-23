"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";

export function WhatsAppButton() {
    const number = siteConfig.contact.whatsapp;
    const isPlaceholder = !number || number.startsWith("[");
    if (isPlaceholder) return null;

    const href = `https://wa.me/${number}?text=${encodeURIComponent(
        "Hola, quisiera información sobre el colegio."
    )}`;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={siteConfig.ui.whatsappAriaLabel}
            className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-[var(--shadow-card-hover)] transition-transform duration-200 hover:scale-105 hover:bg-brand-700 focus-visible:outline-none"
        >
            <MessageCircle aria-hidden="true" className="h-7 w-7" />
        </a>
    );
}