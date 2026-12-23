import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary" | "accent" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
    primary:
        "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800",
    secondary:
        "border border-brand-600 bg-white text-brand-700 hover:bg-brand-50 active:bg-brand-100",
    accent:
        "bg-accent-500 text-neutral-900 hover:bg-accent-600 active:bg-accent-600",
    ghost:
        "text-brand-700 hover:bg-brand-50 active:bg-brand-100",
};

const sizes: Record<Size, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-6 py-3 text-lg",
};

interface CommonProps {
    variant?: Variant;
    size?: Size;
    className?: string;
    children: React.ReactNode;
}

type ButtonAsLink = CommonProps &
    Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children"> & {
        href: string;
    };

type ButtonAsButton = CommonProps &
    Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
        href?: undefined;
    };

export function Button(props: ButtonAsLink | ButtonAsButton) {
    const { variant = "primary", size = "md", className, children } = props;
    const classes = cn(base, variants[variant], sizes[size], className);

    if (props.href !== undefined) {
        const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
        return (
            <Link className={classes} {...rest}>
                {children}
            </Link>
        );
    }

    const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } = props;
    return (
        <button className={classes} {...rest}>
            {children}
        </button>
    );
}