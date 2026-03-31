import type { Usuario } from "../../domain/entities/Usuario";
import type {
  IUsuarioRepository,
  UpdateUsuarioData,
} from "../../domain/repositories/IUsuarioRepository";

export class UpdateUsuario {
  constructor(private readonly repo: IUsuarioRepository) {}

  async execute(id: number, data: UpdateUsuarioData): Promise<Usuario | null> {
    return this.repo.update(id, data);
  }
}
