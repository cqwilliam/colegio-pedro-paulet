export interface CalendarEvent {
    id: string;
    date: string; // ISO 8601
    title: string;
    description: string;
    type: "academico" | "institucional" | "feriado";
}

export const calendarioContent = {
    title: "Calendario escolar",
    subtitle: "[PENDIENTE: subtítulo del calendario escolar]",
    intro: "[PENDIENTE: texto introductorio del calendario escolar.]",
    events: [
        {
            id: "ev-1",
            date: "2027-03-01",
            title: "[PENDIENTE: evento 1]",
            description: "[PENDIENTE: descripción del evento 1]",
            type: "institucional",
        },
        {
            id: "ev-2",
            date: "2027-03-15",
            title: "[PENDIENTE: evento 2]",
            description: "[PENDIENTE: descripción del evento 2]",
            type: "academico",
        },
    ] satisfies CalendarEvent[],
} as const;