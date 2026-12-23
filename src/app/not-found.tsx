import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
    return (
        <Container>
            <section className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
                <p className="text-6xl font-bold text-brand-600">404</p>
                <h1 className="mt-4 text-2xl font-semibold text-brand-700">
                    Página no encontrada
                </h1>
                <p className="mt-2 max-w-md text-neutral-500">
                    La página que buscas no existe o fue movida.
                </p>
                <Link
                    href="/"
                    className="mt-8 rounded-md bg-brand-600 px-5 py-3 font-medium text-white transition-colors duration-200 hover:bg-brand-700"
                >
                    Volver al inicio
                </Link>
            </section>
        </Container>
    );
}