import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Logo({ className }: { className?: string }) {
    return (
        <Link
            href="/"
            className={className}
            aria-label={`${siteConfig.name} — Inicio`}
        >
            <Image
                src="/logo.svg"
                alt={siteConfig.name}
                width={200}
                height={60}
                priority
                className="h-10 w-auto md:h-12"
            />
        </Link>
    );
}