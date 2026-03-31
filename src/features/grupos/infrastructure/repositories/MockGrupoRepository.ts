import type { Grupo, MiembroGrupo } from "../../domain/entities/Grupo";
import type {
  IGrupoRepository,
  CreateGrupoData,
  UpdateGrupoData,
} from "../../domain/repositories/IGrupoRepository";

const initialGrupos: Grupo[] = [
  {
    id: 1,
    nombre: "Ventas",
    roles: ["Operador"],
    miembros: [
      {
        id: 2,
        usuario: "mgonzalez",
        nombre: "María González",
        email: "maria@example.com",
        estado: "Activo",
      },
      {
        id: 5,
        usuario: "ltorres",
        nombre: "Luis Torres",
        email: "luis@example.com",
        estado: "Activo",
      },
    ],
  },
  {
    id: 2,
    nombre: "Soporte",
    roles: ["Soporte", "Operador"],
    miembros: [
      {
        id: 3,
        usuario: "crodriguez",
        nombre: "Carlos Rodríguez",
        email: "carlos@example.com",
        estado: "Activo",
      },
    ],
  },
  {
    id: 3,
    nombre: "Administración",
    roles: ["Administrador"],
    miembros: [
      {
        id: 1,
        usuario: "admin",
        nombre: "Administrador",
        email: "admin@example.com",
        estado: "Activo",
      },
    ],
  },
  {
    id: 4,
    nombre: "Operaciones",
    roles: ["Operador"],
    miembros: [
      {
        id: 2,
        usuario: "mgonzalez",
        nombre: "María González",
        email: "maria@example.com",
        estado: "Activo",
      },
    ],
  },
  {
    id: 5,
    nombre: "Marketing",
    roles: [],
    miembros: [
      {
        id: 4,
        usuario: "amartinez",
        nombre: "Ana Martínez",
        email: "ana@example.com",
        estado: "Inactivo",
      },
    ],
  },
];

export class MockGrupoRepository implements IGrupoRepository {
  private grupos: Grupo[] = initialGrupos.map((g) => ({
    ...g,
    miembros: [...g.miembros],
  }));

  async getAll(): Promise<Grupo[]> {
    return Promise.resolve(
      this.grupos.map((g) => ({ ...g, miembros: [...g.miembros] }))
    );
  }

  async getById(id: number): Promise<Grupo | null> {
    const g = this.grupos.find((x) => x.id === id);
    if (!g) return Promise.resolve(null);
    return Promise.resolve({
      ...g,
      miembros: [...g.miembros],
    });
  }

  async create(data: CreateGrupoData): Promise<Grupo> {
    const nextId = Math.max(0, ...this.grupos.map((g) => g.id)) + 1;
    const nuevo: Grupo = {
      id: nextId,
      nombre: data.nombre,
      roles: data.roles ?? [],
      miembros: [],
    };
    this.grupos.push(nuevo);
    return Promise.resolve({ ...nuevo, miembros: [] });
  }

  async update(id: number, data: UpdateGrupoData): Promise<Grupo | null> {
    const idx = this.grupos.findIndex((g) => g.id === id);
    if (idx === -1) return Promise.resolve(null);
    const prev = this.grupos[idx];
    this.grupos[idx] = {
      ...prev,
      ...data,
      id: prev.id,
      miembros: prev.miembros,
      roles: data.roles ?? prev.roles,
    };
    return Promise.resolve({ ...this.grupos[idx], miembros: [...this.grupos[idx].miembros] });
  }

  async delete(id: number): Promise<boolean> {
    const idx = this.grupos.findIndex((g) => g.id === id);
    if (idx === -1) return Promise.resolve(false);
    this.grupos.splice(idx, 1);
    return Promise.resolve(true);
  }
}
