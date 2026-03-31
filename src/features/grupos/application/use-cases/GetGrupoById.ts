import type { Grupo } from "../../domain/entities/Grupo";
import type { IGrupoRepository } from "../../domain/repositories/IGrupoRepository";

export class GetGrupoById {
  constructor(private readonly repo: IGrupoRepository) {}

  async execute(id: number): Promise<Grupo | null> {
    return this.repo.getById(id);
  }
}
