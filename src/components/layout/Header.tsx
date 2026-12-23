import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { DesktopMenu } from "@/components/layout/DesktopMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Header() {
    return (
        <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
            <Container>
                <div className="flex h-16 items-center justify-between gap-4 md:h-20">
                    <Logo />
                    <div className="flex items-center gap-2">
                        <DesktopMenu />
                        <MobileMenu />
                    </div>
                </div>
            </Container>
        </header>
    );
}