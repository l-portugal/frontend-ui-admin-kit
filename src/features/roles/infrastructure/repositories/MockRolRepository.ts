import type { Rol } from "../../domain/entities/Rol";
import type {
  IRolRepository,
  CreateRolData,
  UpdateRolData,
} from "../../domain/repositories/IRolRepository";

const initialRoles: Rol[] = [
  {
    id: 1,
    nombre: "Administrador",
    descripcion:
      "Acceso total al sistema. Gestión de usuarios, roles y configuración.",
  },
  {
    id: 2,
    nombre: "Operador",
    descripcion:
      "Operaciones diarias: clientes, tickets y reportes básicos.",
  },
  {
    id: 3,
    nombre: "Soporte",
    descripcion:
      "Atención de tickets y consultas de clientes. Sin acceso a configuración.",
  },
  {
    id: 4,
    nombre: "Solo lectura",
    descripcion:
      "Consulta de datos. Sin permisos de edición ni eliminación.",
  },
];

export class MockRolRepository implements IRolRepository {
  private roles: Rol[] = [...initialRoles];

  async getAll(): Promise<Rol[]> {
    return Promise.resolve([...this.roles]);
  }

  async getById(id: number): Promise<Rol | null> {
    const r = this.roles.find((x) => x.id === id);
    return Promise.resolve(r ? { ...r } : null);
  }

  async create(data: CreateRolData): Promise<Rol> {
    const nextId = Math.max(0, ...this.roles.map((r) => r.id)) + 1;
    const nuevo: Rol = {
      id: nextId,
      nombre: data.nombre,
      descripcion: data.descripcion,
    };
    this.roles.push(nuevo);
    return Promise.resolve({ ...nuevo });
  }

  async update(id: number, data: UpdateRolData): Promise<Rol | null> {
    const idx = this.roles.findIndex((r) => r.id === id);
    if (idx === -1) return Promise.resolve(null);
    this.roles[idx] = { ...this.roles[idx], ...data };
    return Promise.resolve({ ...this.roles[idx] });
  }

  async delete(id: number): Promise<boolean> {
    const idx = this.roles.findIndex((r) => r.id === id);
    if (idx === -1) return Promise.resolve(false);
    this.roles.splice(idx, 1);
    return Promise.resolve(true);
  }
}
