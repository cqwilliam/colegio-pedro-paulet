import Link from "next/link";
import { cn } from "@/lib/utils";
import { BLOG_CATEGORIES, CATEGORY_LABEL } from "@/lib/blog";
import type { BlogCategory } from "@/types";

export function CategoryFilter({ active }: { active?: BlogCategory }) {
    const base =
        "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150";
    const inactive =
        "border border-neutral-200 text-neutral-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700";
    const activeCls = "bg-brand-600 text-white";

    return (
        <nav aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
            <Link
                href="/blog"
                aria-current={!active ? "page" : undefined}
                className={cn(base, !active ? activeCls : inactive)}
            >
                Todas
            </Link>
            {BLOG_CATEGORIES.map((cat) => {
                const isActive = active === cat;
                return (
                    <Link
                        key={cat}
                        href={`/blog/categoria/${cat}`}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(base, isActive ? activeCls : inactive)}
                    >
                        {CATEGORY_LABEL[cat]}
                    </Link>
                );
            })}
        </nav>
    );
}