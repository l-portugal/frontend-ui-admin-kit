import type { Cliente } from "../../domain/entities/Cliente";
import type { IClienteRepository } from "../../domain/repositories/IClienteRepository";

export class GetClientes {
  constructor(private readonly repo: IClienteRepository) {}

  async execute(): Promise<Cliente[]> {
    return this.repo.getAll();
  }
}
