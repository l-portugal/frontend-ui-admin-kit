import type { Usuario } from "../../domain/entities/Usuario";
import type {
  IUsuarioRepository,
  CreateUsuarioData,
  UpdateUsuarioData,
} from "../../domain/repositories/IUsuarioRepository";

const initialUsuarios: Usuario[] = [
  {
    id: 1,
    usuario: "admin",
    nombre: "Administrador",
    apellido: "",
    email: "admin@example.com",
    rol: "Administrador",
    estado: "Activo",
    ultimoAcceso: "Hace 2 min",
    roles: ["Administrador"],
    grupos: ["Administración"],
    fechaAlta: "15 Ene 2024",
  },
  {
    id: 2,
    usuario: "mgonzalez",
    nombre: "María",
    apellido: "González",
    email: "maria@example.com",
    rol: "Operador",
    estado: "Activo",
    ultimoAcceso: "Hace 1 h",
    roles: ["Operador"],
    grupos: ["Ventas", "Operaciones"],
    fechaAlta: "22 Mar 2024",
  },
  {
    id: 3,
    usuario: "crodriguez",
    nombre: "Carlos",
    apellido: "Rodríguez",
    email: "carlos@example.com",
    rol: "Soporte",
    estado: "Activo",
    ultimoAcceso: "Ayer",
    roles: ["Soporte", "Operador"],
    grupos: ["Soporte"],
    fechaAlta: "10 May 2024",
  },
  {
    id: 4,
    usuario: "amartinez",
    nombre: "Ana",
    apellido: "Martínez",
    email: "ana@example.com",
    rol: "Operador",
    estado: "Inactivo",
    ultimoAcceso: "Hace 3 días",
    roles: [],
    grupos: ["Marketing"],
    fechaAlta: "08 Jul 2024",
  },
  {
    id: 5,
    usuario: "ltorres",
    nombre: "Luis",
    apellido: "Torres",
    email: "luis@example.com",
    rol: "Solo lectura",
    estado: "Activo",
    ultimoAcceso: "Hace 30 min",
    roles: ["Solo lectura"],
    grupos: [],
    fechaAlta: "12 Sep 2024",
  },
];

export class MockUsuarioRepository implements IUsuarioRepository {
  private usuarios: Usuario[] = [...initialUsuarios];

  async getAll(): Promise<Usuario[]> {
    return Promise.resolve([...this.usuarios]);
  }

  async getById(id: number): Promise<Usuario | null> {
    const u = this.usuarios.find((x) => x.id === id);
    return Promise.resolve(u ? { ...u } : null);
  }

  async create(data: CreateUsuarioData): Promise<Usuario> {
    const nextId = Math.max(0, ...this.usuarios.map((u) => u.id)) + 1;
    const nuevo: Usuario = {
      id: nextId,
      usuario: data.usuario,
      nombre: data.nombre,
      apellido: data.apellido ?? "",
      email: data.email,
      rol: data.rol,
      estado: data.estado as Usuario["estado"],
      ultimoAcceso: "Nunca",
      roles: data.roles ?? [],
      grupos: data.grupos ?? [],
      fechaAlta: new Date().toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" }),
    };
    this.usuarios.push(nuevo);
    return Promise.resolve({ ...nuevo });
  }

  async update(id: number, data: UpdateUsuarioData): Promise<Usuario | null> {
    const idx = this.usuarios.findIndex((u) => u.id === id);
    if (idx === -1) return Promise.resolve(null);
    const prev = this.usuarios[idx];
    this.usuarios[idx] = {
      ...prev,
      ...data,
      id: prev.id,
      ultimoAcceso: prev.ultimoAcceso,
      roles: data.roles ?? prev.roles ?? [],
      grupos: data.grupos ?? prev.grupos ?? [],
    };
    return Promise.resolve({ ...this.usuarios[idx] });
  }

  async delete(id: number): Promise<boolean> {
    const idx = this.usuarios.findIndex((u) => u.id === id);
    if (idx === -1) return Promise.resolve(false);
    this.usuarios.splice(idx, 1);
    return Promise.resolve(true);
  }
}
