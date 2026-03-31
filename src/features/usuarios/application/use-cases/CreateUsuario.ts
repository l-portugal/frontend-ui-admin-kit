import type { Usuario } from "../../domain/entities/Usuario";
import type {
  IUsuarioRepository,
  CreateUsuarioData,
} from "../../domain/repositories/IUsuarioRepository";

export class CreateUsuario {
  constructor(private readonly repo: IUsuarioRepository) {}

  async execute(data: CreateUsuarioData): Promise<Usuario> {
    return this.repo.create(data);
  }
}
