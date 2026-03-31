import type { Grupo } from "../entities/Grupo";

export interface CreateGrupoData {
  nombre: string;
  roles?: string[];
}

export interface UpdateGrupoData {
  nombre?: string;
  roles?: string[];
}

export interface IGrupoRepository {
  getAll(): Promise<Grupo[]>;
  getById(id: number): Promise<Grupo | null>;
  create(data: CreateGrupoData): Promise<Grupo>;
  update(id: number, data: UpdateGrupoData): Promise<Grupo | null>;
  delete(id: number): Promise<boolean>;
}
