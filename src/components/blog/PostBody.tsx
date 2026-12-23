import { MDXRemote } from "next-mdx-remote/rsc";

/**
 * Renderiza el contenido MDX de una entrada como Server Component.
 * Se usa next-mdx-remote/rsc para no depender de @next/mdx en rutas dinámicas.
 */
export function PostBody({ source }: { source: string }) {
    return (
        <div className="prose-custom max-w-none space-y-4 text-base leading-relaxed text-neutral-700 md:text-lg">
            <MDXRemote
                source={source}
                components={{
                    h2: (props) => (
                        <h2 className="mt-8 font-display text-2xl font-bold text-brand-700" {...props} />
                    ),
                    h3: (props) => (
                        <h3 className="mt-6 font-display text-xl font-semibold text-brand-700" {...props} />
                    ),
                    p: (props) => <p className="mt-4" {...props} />,
                    ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6" {...props} />,
                    ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6" {...props} />,
                    a: (props) => (
                        <a
                            className="font-medium text-brand-700 underline underline-offset-2 hover:text-brand-600"
                            {...props}
                        />
                    ),
                    blockquote: (props) => (
                        <blockquote
                            className="mt-6 border-l-4 border-brand-300 bg-brand-50 px-4 py-2 italic text-neutral-700"
                            {...props}
                        />
                    ),
                }}
            />
        </div>
    );
}