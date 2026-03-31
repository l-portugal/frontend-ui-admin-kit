import type { Rol } from "../../domain/entities/Rol";
import type {
  IRolRepository,
  CreateRolData,
} from "../../domain/repositories/IRolRepository";

export class CreateRol {
  constructor(private readonly repo: IRolRepository) {}

  async execute(data: CreateRolData): Promise<Rol> {
    return this.repo.create(data);
  }
}
