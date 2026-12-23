import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";

import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content/site";
import { footerNavigation } from "@/content/navigation";

export function Footer() {
    const year = new Date().getFullYear();
    const { contact, social, legal, intranet, ui } = siteConfig;

    return (
        <footer className="mt-20 border-t border-neutral-100 bg-white">
            <Container>
                <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Marca + contacto */}
                    <div>
                        <p className="font-display text-lg font-bold text-brand-700">
                            {siteConfig.name}
                        </p>
                        <p className="mt-2 text-sm text-neutral-500">{siteConfig.tagline}</p>

                        <ul className="mt-6 space-y-3 text-sm text-neutral-700">
                            <li className="flex gap-2">
                                <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600" />
                                <span>
                                    <span className="sr-only">{ui.footerAddressLabel}: </span>
                                    {contact.address} — {contact.district}
                                </span>
                            </li>
                            <li className="flex gap-2">
                                <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600" />
                                <span>
                                    <span className="sr-only">{ui.footerPhoneLabel}: </span>
                                    {contact.phone}
                                    {contact.phoneSecondary ? ` / ${contact.phoneSecondary}` : ""}
                                </span>
                            </li>
                            <li className="flex gap-2">
                                <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600" />
                                <span>
                                    <span className="sr-only">{ui.footerEmailLabel}: </span>
                                    {contact.email}
                                </span>
                            </li>
                            <li className="flex gap-2">
                                <Clock aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600" />
                                <span>
                                    <span className="sr-only">{ui.footerScheduleLabel}: </span>
                                    {contact.schedule}
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Columnas de navegación */}
                    {footerNavigation.map((col) => (
                        <div key={col.title}>
                            <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-700">
                                {col.title}
                            </p>
                            <ul className="mt-4 space-y-2 text-sm">
                                {col.items.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="text-neutral-700 transition-colors duration-150 hover:text-brand-700"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Mapa + redes */}
                <div className="grid gap-8 border-t border-neutral-100 py-10 md:grid-cols-2">
                    <div>
                        <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-700">
                            {ui.footerMapTitle}
                        </p>
                        <div className="mt-4 aspect-video w-full overflow-hidden rounded-[var(--radius-card)] border border-neutral-100 bg-neutral-50">
                            {contact.mapEmbedUrl && contact.mapEmbedUrl.startsWith("http") ? (
                                <iframe
                                    title={ui.footerMapTitle}
                                    src={contact.mapEmbedUrl}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="h-full w-full"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center p-4 text-center text-sm text-neutral-500">
                                    [PENDIENTE: mapa de ubicación]
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-700">
                            {ui.footerSocialLabel}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                            {social.facebook && (
                                <SocialLink href={social.facebook} label="Facebook">
                                    <FaFacebookF aria-hidden="true" className="h-5 w-5" />
                                </SocialLink>
                            )}
                            {social.instagram && (
                                <SocialLink href={social.instagram} label="Instagram">
                                    <FaInstagram aria-hidden="true" className="h-5 w-5" />
                                </SocialLink>
                            )}
                            {social.youtube && (
                                <SocialLink href={social.youtube} label="YouTube">
                                    <FaYoutube aria-hidden="true" className="h-5 w-5" />
                                </SocialLink>
                            )}

                        </div>
                    </div>
                </div>

                {/* Legal */}
                <div className="flex flex-col gap-3 border-t border-neutral-100 py-6 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
                    <p>
                        © {year} {siteConfig.name}. {ui.footerRightsPrefix}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            href={legal.privacyPath}
                            className="transition-colors duration-150 hover:text-brand-700"
                        >
                            {ui.footerPrivacyLabel}
                        </Link>
                        {intranet.enabled && intranet.url && (
                            <a
                                href={intranet.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-colors duration-150 hover:text-brand-700"
                            >
                                {ui.footerIntranetLabel}
                                <span className="sr-only"> {ui.externalLinkSr}</span>
                            </a>
                        )}
                    </div>
                </div>
            </Container>
        </footer>
    );
}

function SocialLink({
    href,
    label,
    children,
}: {
    href: string;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-100 text-brand-700 transition-colors duration-150 hover:bg-brand-50"
        >
            {children}
        </a>
    );
}