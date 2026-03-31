import type { Usuario } from "../entities/Usuario";

export interface CreateUsuarioData {
  usuario: string;
  nombre: string;
  apellido: string;
  email: string;
  password?: string;
  rol: string;
  estado: string;
  roles?: string[];
  grupos?: string[];
}

export interface UpdateUsuarioData {
  usuario?: string;
  nombre?: string;
  apellido?: string;
  email?: string;
  password?: string;
  rol?: string;
  estado?: string;
  roles?: string[];
  grupos?: string[];
}

export interface IUsuarioRepository {
  getAll(): Promise<Usuario[]>;
  getById(id: number): Promise<Usuario | null>;
  create(data: CreateUsuarioData): Promise<Usuario>;
  update(id: number, data: UpdateUsuarioData): Promise<Usuario | null>;
  delete(id: number): Promise<boolean>;
}
