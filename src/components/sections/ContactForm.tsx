"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useActionState, useEffect, useRef } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactSchema, type ContactFormValues } from "@/lib/validations";
import { sendContactMessage, type ContactActionState } from "@/lib/contact-action";
import { contactoContent } from "@/content/pages/contacto";

const initialState: ContactActionState = { status: "idle", message: "" };

export function ContactForm() {
    const form = contactoContent.form;
    const [state, formAction, isPending] = useActionState(
        sendContactMessage,
        initialState
    );
    const formRef = useRef<HTMLFormElement>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
            website: "",
        },
    });

    // Si el servidor responde éxito, limpia el formulario.
    useEffect(() => {
        if (state.status === "success") {
            reset();
            formRef.current?.reset();
        }
    }, [state.status, reset]);

    // Validación en cliente; si pasa, dispara la Server Action.
    const onSubmit = handleSubmit(() => {
        const formData = new FormData(formRef.current!);
        formAction(formData);
    });

    const fieldBase =
        "w-full rounded-md border border-neutral-200 bg-white px-3 py-2.5 text-base text-neutral-900 placeholder:text-neutral-400 transition-colors duration-150 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200 disabled:opacity-60";

    return (
        <form
            ref={formRef}
            onSubmit={onSubmit}
            action={formAction}
            noValidate
            className="space-y-5"
        >
            {/* Campo trampa antispam: invisible para humanos */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">No completar este campo</label>
                <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
                <Field label={form.labels.name} htmlFor="name" error={errors.name?.message}>
                    <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        placeholder={form.placeholders.name}
                        className={fieldBase}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        {...register("name")}
                    />
                </Field>

                <Field label={form.labels.email} htmlFor="email" error={errors.email?.message}>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder={form.placeholders.email}
                        className={fieldBase}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        {...register("email")}
                    />
                </Field>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
                <Field label={form.labels.phone} htmlFor="phone" error={errors.phone?.message}>
                    <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder={form.placeholders.phone}
                        className={fieldBase}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        {...register("phone")}
                    />
                </Field>

                <Field label={form.labels.subject} htmlFor="subject" error={errors.subject?.message}>
                    <input
                        id="subject"
                        type="text"
                        placeholder={form.placeholders.subject}
                        className={fieldBase}
                        aria-invalid={!!errors.subject}
                        aria-describedby={errors.subject ? "subject-error" : undefined}
                        {...register("subject")}
                    />
                </Field>
            </div>

            <Field label={form.labels.message} htmlFor="message" error={errors.message?.message}>
                <textarea
                    id="message"
                    rows={5}
                    placeholder={form.placeholders.message}
                    className={fieldBase}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    {...register("message")}
                />
            </Field>

            {/* Mensajes de estado */}
            {state.status === "success" && (
                <div
                    role="status"
                    className="flex items-start gap-2 rounded-md border border-brand-200 bg-brand-50 p-3 text-sm text-brand-700"
                >
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>{state.message || form.success}</span>
                </div>
            )}
            {state.status === "error" && (
                <div
                    role="alert"
                    className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                    <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>{state.message || form.error}</span>
                </div>
            )}

            <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
                {isPending ? (
                    <>
                        <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
                        {form.labels.submitting}
                    </>
                ) : (
                    <>
                        <Send aria-hidden="true" className="h-5 w-5" />
                        {form.labels.submit}
                    </>
                )}
            </Button>
        </form>
    );
}

function Field({
    label,
    htmlFor,
    error,
    children,
}: {
    label: string;
    htmlFor: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-neutral-700">
                {label}
            </label>
            {children}
            {error && (
                <p id={`${htmlFor}-error`} className="mt-1.5 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}