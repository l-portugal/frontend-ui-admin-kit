import type { Cliente } from "../../domain/entities/Cliente";
import type { IClienteRepository } from "../../domain/repositories/IClienteRepository";

const clientes: Cliente[] = [
  { id: 1, nombre: "Juan Pérez", email: "juan@example.com", plan: "Fibra 100MB", estado: "Activo", pago: "Al día" },
  { id: 2, nombre: "María González", email: "maria@example.com", plan: "Fibra 300MB", estado: "Activo", pago: "Al día" },
  { id: 3, nombre: "Carlos Rodríguez", email: "carlos@example.com", plan: "Fibra 50MB", estado: "Suspendido", pago: "Pendiente" },
  { id: 4, nombre: "Ana Martínez", email: "ana@example.com", plan: "Fibra 500MB", estado: "Activo", pago: "Al día" },
  { id: 5, nombre: "Luis Torres", email: "luis@example.com", plan: "Fibra 200MB", estado: "Activo", pago: "Al día" },
  { id: 6, nombre: "Luis Torres", email: "luis@example.com", plan: "Fibra 200MB", estado: "Activo", pago: "Al día" },
  { id: 7, nombre: "Luis Torres", email: "luis@example.com", plan: "Fibra 200MB", estado: "Activo", pago: "Al día" },
  { id: 8, nombre: "Luis Torres", email: "luis@example.com", plan: "Fibra 200MB", estado: "Activo", pago: "Al día" },
  { id: 9, nombre: "Luis Torres", email: "luis@example.com", plan: "Fibra 200MB", estado: "Activo", pago: "Al día" },
  { id: 10, nombre: "Luis Torres", email: "luis@example.com", plan: "Fibra 200MB", estado: "Activo", pago: "Al día" },
  { id: 11, nombre: "Luis Torres", email: "luis@example.com", plan: "Fibra 200MB", estado: "Activo", pago: "Al día" },
];

export class MockClienteRepository implements IClienteRepository {
  async getAll(): Promise<Cliente[]> {
    return Promise.resolve([...clientes]);
  }
}
