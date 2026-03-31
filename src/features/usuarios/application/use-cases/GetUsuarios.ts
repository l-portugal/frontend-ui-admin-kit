import type { Usuario } from "../../domain/entities/Usuario";
import type { IUsuarioRepository } from "../../domain/repositories/IUsuarioRepository";

export class GetUsuarios {
  constructor(private readonly repo: IUsuarioRepository) {}

  async execute(): Promise<Usuario[]> {
    return this.repo.getAll();
  }
}
