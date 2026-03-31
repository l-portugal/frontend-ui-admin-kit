import type { Grupo } from "../../domain/entities/Grupo";
import type { IGrupoRepository } from "../../domain/repositories/IGrupoRepository";

export class GetGrupos {
  constructor(private readonly repo: IGrupoRepository) {}

  async execute(): Promise<Grupo[]> {
    return this.repo.getAll();
  }
}
