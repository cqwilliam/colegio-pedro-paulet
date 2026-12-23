import { mainNavigation, type NavItem } from "@/content/navigation";
import { siteConfig } from "@/content/site";

/** Devuelve true si `pathname` coincide con `href` o cuelga de él. */
export function isActivePath(pathname: string, href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}

/** Un item está activo si él o alguno de sus hijos lo está. */
export function isItemActive(pathname: string, item: NavItem): boolean {
    if (isActivePath(pathname, item.href)) return true;
    return item.children?.some((c) => isActivePath(pathname, c.href)) ?? false;
}

/** Filtra items que requieren intranet según la configuración. */
export function filterNavItems(items: NavItem[]): NavItem[] {
    return items
        .filter((item) => !item.requiresIntranet || siteConfig.intranet.enabled)
        .map((item) => ({
            ...item,
            children: item.children ? filterNavItems(item.children) : undefined,
        }));
}

/** Menú principal ya filtrado por flags. */
export function getMainNavigation(): NavItem[] {
    return filterNavItems(mainNavigation);
}