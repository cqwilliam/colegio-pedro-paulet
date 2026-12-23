"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { getMainNavigation, isActivePath, isItemActive } from "@/lib/navigation";
import { siteConfig } from "@/content/site";

export function MobileMenu() {
    const pathname = usePathname();
    const items = getMainNavigation();
    const [open, setOpen] = useState(false);
    const [expanded, setExpanded] = useState<string | null>(null);
    const panelRef = useRef<HTMLDivElement | null>(null);

    // Cierra al cambiar de ruta
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    // Bloquea scroll y cierra con Escape
    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") setOpen(false);
        }
        document.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    // Foco al abrir
    useEffect(() => {
        if (open) panelRef.current?.focus();
    }, [open]);

    return (
        <div className="lg:hidden">
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={siteConfig.ui.openMenu}
                aria-expanded={open}
                aria-controls="mobile-menu-panel"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-brand-700 transition-colors duration-150 hover:bg-brand-50"
            >
                <Menu aria-hidden="true" className="h-6 w-6" />
            </button>

            {open && (
                <div className="fixed inset-0 z-50 flex">
                    {/* Backdrop */}
                    <button
                        type="button"
                        aria-label={siteConfig.ui.closeMenu}
                        onClick={() => setOpen(false)}
                        className="absolute inset-0 bg-neutral-900/50"
                    />

                    {/* Panel */}
                    <div
                        id="mobile-menu-panel"
                        ref={panelRef}
                        tabIndex={-1}
                        role="dialog"
                        aria-modal="true"
                        aria-label={siteConfig.ui.mobileNavLabel}
                        className="relative ml-auto flex h-full w-[85%] max-w-sm flex-col bg-white shadow-xl outline-none"
                    >
                        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
                            <span className="font-display font-semibold text-brand-700">
                                {siteConfig.shortName}
                            </span>
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label={siteConfig.ui.closeMenu}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-brand-700 transition-colors duration-150 hover:bg-brand-50"
                            >
                                <X aria-hidden="true" className="h-6 w-6" />
                            </button>
                        </div>

                        <nav
                            aria-label={siteConfig.ui.mobileNavLabel}
                            className="flex-1 overflow-y-auto px-2 py-3"
                        >
                            <ul className="flex flex-col">
                                {items.map((item) => (
                                    <MobileMenuItem
                                        key={item.href}
                                        item={item}
                                        pathname={pathname}
                                        expanded={expanded === item.href}
                                        onToggle={() =>
                                            setExpanded((cur) => (cur === item.href ? null : item.href))
                                        }
                                    />
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
            )}
        </div>
    );
}

function MobileMenuItem({
    item,
    pathname,
    expanded,
    onToggle,
}: {
    item: NavItem;
    pathname: string;
    expanded: boolean;
    onToggle: () => void;
}) {
    const hasChildren = !!item.children?.length;
    const active = isItemActive(pathname, item);
    const menuId = `mobile-sub-${item.href.replace(/\W+/g, "-")}`;

    return (
        <li className="border-b border-neutral-100 last:border-b-0">
            {hasChildren ? (
                <>
                    <button
                        type="button"
                        onClick={onToggle}
                        aria-expanded={expanded}
                        aria-controls={menuId}
                        className={cn(
                            "flex w-full items-center justify-between gap-2 px-3 py-3 text-left text-base font-medium transition-colors duration-150",
                            active ? "text-brand-700" : "text-neutral-700 hover:text-brand-700"
                        )}
                    >
                        <span>{item.label}</span>
                        <ChevronDown
                            aria-hidden="true"
                            className={cn(
                                "h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200",
                                expanded && "rotate-180"
                            )}
                        />
                    </button>
                    <div id={menuId} hidden={!expanded} className="pb-2">
                        <ul className="flex flex-col">
                            {item.children!.map((child) => {
                                const childActive = isActivePath(pathname, child.href);
                                return (
                                    <li key={child.href}>
                                        <Link
                                            href={child.href}
                                            aria-current={childActive ? "page" : undefined}
                                            className={cn(
                                                "block px-6 py-2.5 text-sm transition-colors duration-150",
                                                childActive
                                                    ? "bg-brand-50 font-medium text-brand-700"
                                                    : "text-neutral-700 hover:bg-brand-50 hover:text-brand-700"
                                            )}
                                        >
                                            {child.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </>
            ) : (
                <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                        "block px-3 py-3 text-base font-medium transition-colors duration-150",
                        active ? "text-brand-700" : "text-neutral-700 hover:text-brand-700"
                    )}
                >
                    {item.label}
                </Link>
            )}
        </li>
    );
}

import type { NavItem } from "@/content/navigation";