import type { Nodo } from "../entities/Red";
import type { EstadisticaRed } from "../entities/Red";

export interface IRedRepository {
  getNodos(): Promise<Nodo[]>;
  getEstadisticas(): Promise<EstadisticaRed[]>;
}
