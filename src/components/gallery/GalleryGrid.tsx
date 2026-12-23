"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { GalleryItem } from "@/content/pages/galeria";
// import type { GalleryItem } from "@/content/pages/galeria";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    useEffect(() => {
        if (openIndex === null) return;
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") setOpenIndex(null);
            if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % items.length));
            if (e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
        }
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            document.removeEventListener("keydown", onKey);
        };
    }, [openIndex, items.length]);

    return (
        <>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, i) => (
                    <li key={item.id}>
                        <button
                            type="button"
                            onClick={() => setOpenIndex(i)}
                            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] bg-neutral-50 shadow-[var(--shadow-card)] focus-visible:outline-none"
                            aria-label={`Ampliar imagen: ${item.alt}`}
                        >
                            <Image
                                src={item.image}
                                alt={item.alt}
                                fill
                                loading="lazy"
                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                            />
                        </button>
                    </li>
                ))}
            </ul>

            {openIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Visor de imágenes"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/90 p-4"
                >
                    <button
                        type="button"
                        onClick={() => setOpenIndex(null)}
                        aria-label="Cerrar visor"
                        className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
                    >
                        <X aria-hidden="true" className="h-6 w-6" />
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                            setOpenIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length))
                        }
                        aria-label="Imagen anterior"
                        className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 sm:left-4"
                    >
                        <ChevronLeft aria-hidden="true" className="h-6 w-6" />
                    </button>

                    <figure className="relative flex max-h-[85vh] w-full max-w-4xl flex-col items-center">
                        <div className="relative aspect-[4/3] w-full">
                            <Image
                                src={items[openIndex]!.image}
                                alt={items[openIndex]!.alt}
                                fill
                                sizes="(min-width: 1024px) 1024px, 100vw"
                                className="object-contain"
                                priority
                            />
                        </div>
                        <figcaption className="mt-3 text-center text-sm text-white/90">
                            {items[openIndex]!.alt}
                        </figcaption>
                    </figure>

                    <button
                        type="button"
                        onClick={() =>
                            setOpenIndex((i) => (i === null ? i : (i + 1) % items.length))
                        }
                        aria-label="Imagen siguiente"
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 sm:right-4"
                    >
                        <ChevronRight aria-hidden="true" className="h-6 w-6" />
                    </button>
                </div>
            )}
        </>
    );
}