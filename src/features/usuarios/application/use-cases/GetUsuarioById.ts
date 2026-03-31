import type { Usuario } from "../../domain/entities/Usuario";
import type { IUsuarioRepository } from "../../domain/repositories/IUsuarioRepository";

export class GetUsuarioById {
  constructor(private readonly repo: IUsuarioRepository) {}

  async execute(id: number): Promise<Usuario | null> {
    return this.repo.getById(id);
  }
}
