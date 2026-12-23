"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
    id: string;
    title: string;
    content: React.ReactNode;
}

export function Accordion({
    items,
    defaultOpenId,
    className,
}: {
    items: AccordionItem[];
    defaultOpenId?: string;
    className?: string;
}) {
    const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);
    const baseId = useId();

    return (
        <div className={cn("divide-y divide-neutral-100 rounded-md border border-neutral-100 bg-white", className)}>
            {items.map((item) => {
                const isOpen = openId === item.id;
                const triggerId = `${baseId}-trigger-${item.id}`;
                const panelId = `${baseId}-panel-${item.id}`;
                return (
                    <div key={item.id}>
                        <h3 className="m-0">
                            <button
                                id={triggerId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpenId(isOpen ? null : item.id)}
                                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left font-medium text-brand-700 transition-colors duration-150 hover:bg-brand-50"
                            >
                                <span>{item.title}</span>
                                <ChevronDown
                                    aria-hidden="true"
                                    className={cn(
                                        "h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200",
                                        isOpen && "rotate-180"
                                    )}
                                />
                            </button>
                        </h3>
                        <div
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            hidden={!isOpen}
                            className="px-4 pb-4 text-neutral-700"
                        >
                            {item.content}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}