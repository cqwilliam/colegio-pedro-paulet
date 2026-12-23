import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/sections/ContactForm";
import { contactoContent } from "@/content/pages/contacto";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: contactoContent.title,
    path: "/contacto",
});

export default function ContactoPage() {
    const c = contactoContent;
    const { contact } = siteConfig;
    const whatsapp = contact.whatsapp;
    const hasWhatsapp = whatsapp && !whatsapp.startsWith("[");
    const whatsappHref = hasWhatsapp
        ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
            "Hola, quisiera información sobre el colegio."
        )}`
        : null;

    return (
        <>
            <PageHeader title={c.title} subtitle={c.subtitle} />
            <Container>
                <p className="max-w-3xl py-8 text-base leading-relaxed text-neutral-700 md:py-10 md:text-lg">
                    {c.intro}
                </p>

                <div className="grid gap-10 pb-12 md:grid-cols-5 md:pb-16">
                    {/* Formulario */}
                    <section className="md:col-span-3">
                        <Card className="p-6 md:p-8">
                            <h2 className="font-display text-xl font-bold text-brand-700">
                                {c.form.title}
                            </h2>
                            <p className="mt-1 text-sm text-neutral-500">{c.form.description}</p>
                            <div className="mt-6">
                                <ContactForm />
                            </div>
                        </Card>
                    </section>

                    {/* Información */}
                    <aside className="md:col-span-2">
                        <Card className="h-full p-6 md:p-8">
                            <h2 className="font-display text-xl font-bold text-brand-700">
                                {c.info.title}
                            </h2>
                            <ul className="mt-6 space-y-4 text-sm text-neutral-700">
                                <li className="flex gap-3">
                                    <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                                    <span>
                                        {contact.address} — {contact.district}
                                    </span>
                                </li>
                                <li className="flex gap-3">
                                    <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                                    <span>
                                        {contact.phone}
                                        {contact.phoneSecondary ? ` / ${contact.phoneSecondary}` : ""}
                                    </span>
                                </li>
                                <li className="flex gap-3">
                                    <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                                    <span>{contact.email}</span>
                                </li>
                                <li className="flex gap-3">
                                    <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                                    <span>{contact.schedule}</span>
                                </li>
                            </ul>

                            {whatsappHref && (
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-brand-700"
                                >
                                    <MessageCircle aria-hidden="true" className="h-5 w-5" />
                                    Escríbenos por WhatsApp
                                </a>
                            )}
                        </Card>
                    </aside>
                </div>
            </Container>
        </>
    );
}