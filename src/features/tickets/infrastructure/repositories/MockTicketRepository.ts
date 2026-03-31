import type { Ticket } from "../../domain/entities/Ticket";
import type { ITicketRepository } from "../../domain/repositories/ITicketRepository";

const tickets: Ticket[] = [
  { id: 1247, titulo: "Problema de conectividad", cliente: "Juan Pérez", prioridad: "Alta", estado: "Abierto", tiempo: "Hace 5 min" },
  { id: 1246, titulo: "Solicitud de cambio de plan", cliente: "María González", prioridad: "Media", estado: "En progreso", tiempo: "Hace 1 hora" },
  { id: 1245, titulo: "Facturación incorrecta", cliente: "Carlos Rodríguez", prioridad: "Alta", estado: "Abierto", tiempo: "Hace 2 horas" },
  { id: 1244, titulo: "Velocidad reducida", cliente: "Ana Martínez", prioridad: "Media", estado: "En progreso", tiempo: "Hace 3 horas" },
  { id: 1243, titulo: "Instalación completada", cliente: "Luis Torres", prioridad: "Baja", estado: "Resuelto", tiempo: "Hace 5 horas" },
];

export class MockTicketRepository implements ITicketRepository {
  async getAll(): Promise<Ticket[]> {
    return Promise.resolve([...tickets]);
  }
}
