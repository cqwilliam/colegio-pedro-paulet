"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { getMainNavigation, isActivePath, isItemActive } from "@/lib/navigation";
import type { NavItem } from "@/content/navigation";

const CLOSE_DELAY = 120;

export function DesktopMenu() {
    const pathname = usePathname();
    const items = getMainNavigation();
    const [openLabel, setOpenLabel] = useState<string | null>(null);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const navRef = useRef<HTMLElement | null>(null);

    // Cierra con Escape y al hacer clic fuera.
    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") setOpenLabel(null);
        }
        function onClick(e: MouseEvent) {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setOpenLabel(null);
            }
        }
        document.addEventListener("keydown", onKey);
        document.addEventListener("mousedown", onClick);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("mousedown", onClick);
        };
    }, []);

    // Al cambiar de ruta, cierra.
    useEffect(() => {
        setOpenLabel(null);
    }, [pathname]);

    function open(label: string) {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setOpenLabel(label);
    }
    function scheduleClose() {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(() => setOpenLabel(null), CLOSE_DELAY);
    }

    return (
        <nav
            ref={navRef}
            aria-label="Navegación principal"
            className="hidden lg:block"
        >
            <ul className="flex items-center gap-1">
                {items.map((item) => (
                    <DesktopMenuItem
                        key={item.href}
                        item={item}
                        active={isItemActive(pathname, item)}
                        open={openLabel === item.href}
                        onOpen={() => open(item.href)}
                        onScheduleClose={scheduleClose}
                        onToggle={() =>
                            setOpenLabel((cur) => (cur === item.href ? null : item.href))
                        }
                    />
                ))}
            </ul>
        </nav>
    );
}

function DesktopMenuItem({
    item,
    active,
    open,
    onOpen,
    onScheduleClose,
    onToggle,
}: {
    item: NavItem;
    active: boolean;
    open: boolean;
    onOpen: () => void;
    onScheduleClose: () => void;
    onToggle: () => void;
}) {
    const hasChildren = !!item.children?.length;
    const menuId = `menu-${item.href.replace(/\W+/g, "-")}`;
    const linkClasses = cn(
        "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150",
        active
            ? "bg-brand-50 text-brand-700"
            : "text-neutral-700 hover:bg-brand-50 hover:text-brand-700"
    );

    if (!hasChildren) {
        return (
            <li>
                <Link href={item.href} className={linkClasses} aria-current={active ? "page" : undefined}>
                    {item.label}
                </Link>
            </li>
        );
    }

    return (
        <li
            className="relative"
            onMouseEnter={onOpen}
            onMouseLeave={onScheduleClose}
        >
            <button
                type="button"
                className={linkClasses}
                aria-haspopup="true"
                aria-expanded={open}
                aria-controls={menuId}
                onClick={onToggle}
                onFocus={onOpen}
            >
                {item.label}
                <ChevronDown
                    aria-hidden="true"
                    className={cn("h-4 w-4 transition-transform duration-150", open && "rotate-180")}
                />
            </button>

            {open && (
                <ul
                    id={menuId}
                    className="absolute left-0 top-full z-50 mt-1 min-w-56 rounded-md border border-neutral-100 bg-white p-1.5 shadow-[var(--shadow-card-hover)]"
                >
                    {item.children!.map((child) => {
                        const childActive = isActivePath(usePathname(), child.href);
                        return (
                            <li key={child.href}>
                                <Link
                                    href={child.href}
                                    aria-current={childActive ? "page" : undefined}
                                    className={cn(
                                        "block rounded-md px-3 py-2 text-sm transition-colors duration-150",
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
            )}
        </li>
    );
}