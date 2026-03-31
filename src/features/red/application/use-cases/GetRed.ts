import type { Nodo, EstadisticaRed } from "../../domain/entities/Red";
import type { IRedRepository } from "../../domain/repositories/IRedRepository";

export interface RedData {
  nodos: Nodo[];
  estadisticas: EstadisticaRed[];
}

export class GetRed {
  constructor(private readonly repo: IRedRepository) {}

  async execute(): Promise<RedData> {
    const [nodos, estadisticas] = await Promise.all([
      this.repo.getNodos(),
      this.repo.getEstadisticas(),
    ]);
    return { nodos, estadisticas };
  }
}
