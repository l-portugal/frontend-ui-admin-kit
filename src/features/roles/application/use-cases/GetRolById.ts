import type { Rol } from "../../domain/entities/Rol";
import type { IRolRepository } from "../../domain/repositories/IRolRepository";

export class GetRolById {
  constructor(private readonly repo: IRolRepository) {}

  async execute(id: number): Promise<Rol | null> {
    return this.repo.getById(id);
  }
}
