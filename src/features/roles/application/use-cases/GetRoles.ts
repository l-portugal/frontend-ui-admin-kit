import type { Rol } from "../../domain/entities/Rol";
import type { IRolRepository } from "../../domain/repositories/IRolRepository";

export class GetRoles {
  constructor(private readonly repo: IRolRepository) {}

  async execute(): Promise<Rol[]> {
    return this.repo.getAll();
  }
}
