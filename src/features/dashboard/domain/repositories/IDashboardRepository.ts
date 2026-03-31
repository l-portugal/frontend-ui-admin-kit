import type { DashboardStat, ActividadReciente, NodoResumen } from "../entities/Dashboard";

export interface IDashboardRepository {
  getStats(): Promise<DashboardStat[]>;
  getActividad(): Promise<ActividadReciente[]>;
  getNodos(): Promise<NodoResumen[]>;
}
