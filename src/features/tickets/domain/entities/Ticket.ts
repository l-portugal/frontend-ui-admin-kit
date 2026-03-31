export type PrioridadTicket = "Alta" | "Media" | "Baja";
export type EstadoTicket = "Abierto" | "En progreso" | "Resuelto";

export interface Ticket {
  id: number;
  titulo: string;
  cliente: string;
  prioridad: PrioridadTicket;
  estado: EstadoTicket;
  tiempo: string;
}

export const PRIORIDADES: PrioridadTicket[] = ["Alta", "Media", "Baja"];
export const ESTADOS_TICKET: EstadoTicket[] = ["Abierto", "En progreso", "Resuelto"];

export type FiltroEstadoTicket = "todos" | EstadoTicket;
