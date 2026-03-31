import type { Grupo } from "../../domain/entities/Grupo";
import type {
  IGrupoRepository,
  UpdateGrupoData,
} from "../../domain/repositories/IGrupoRepository";

export class UpdateGrupo {
  constructor(private readonly repo: IGrupoRepository) {}

  async execute(id: number, data: UpdateGrupoData): Promise<Grupo | null> {
    return this.repo.update(id, data);
  }
}
