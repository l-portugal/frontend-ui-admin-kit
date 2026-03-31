import type { Grupo } from "../../domain/entities/Grupo";
import type {
  IGrupoRepository,
  CreateGrupoData,
} from "../../domain/repositories/IGrupoRepository";

export class CreateGrupo {
  constructor(private readonly repo: IGrupoRepository) {}

  async execute(data: CreateGrupoData): Promise<Grupo> {
    return this.repo.create(data);
  }
}
