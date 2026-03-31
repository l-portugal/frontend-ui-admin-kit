import type { Rol } from "../entities/Rol";

export interface CreateRolData {
  nombre: string;
  descripcion: string;
}

export interface UpdateRolData {
  nombre?: string;
  descripcion?: string;
}

export interface IRolRepository {
  getAll(): Promise<Rol[]>;
  getById(id: number): Promise<Rol | null>;
  create(data: CreateRolData): Promise<Rol>;
  update(id: number, data: UpdateRolData): Promise<Rol | null>;
  delete(id: number): Promise<boolean>;
}

