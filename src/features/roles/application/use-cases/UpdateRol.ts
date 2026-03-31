import type { Rol } from "../../domain/entities/Rol";
import type {
  IRolRepository,
  UpdateRolData,
} from "../../domain/repositories/IRolRepository";

export class UpdateRol {
  constructor(private readonly repo: IRolRepository) {}

  async execute(id: number, data: UpdateRolData): Promise<Rol | null> {
    return this.repo.update(id, data);
  }
}
