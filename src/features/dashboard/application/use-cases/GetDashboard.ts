import type { DashboardStat, ActividadReciente, NodoResumen } from "../../domain/entities/Dashboard";
import type { IDashboardRepository } from "../../domain/repositories/IDashboardRepository";

export interface DashboardData {
  stats: DashboardStat[];
  actividad: ActividadReciente[];
  nodos: NodoResumen[];
}

export class GetDashboard {
  constructor(private readonly repo: IDashboardRepository) {}

  async execute(): Promise<DashboardData> {
    const [stats, actividad, nodos] = await Promise.all([
      this.repo.getStats(),
      this.repo.getActividad(),
      this.repo.getNodos(),
    ]);
    return { stats, actividad, nodos };
  }
}
