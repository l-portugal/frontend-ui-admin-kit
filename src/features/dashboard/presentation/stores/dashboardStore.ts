import { create } from "zustand";
import type { DashboardStat, ActividadReciente, NodoResumen } from "../../domain/entities/Dashboard";
import { MockDashboardRepository } from "../../infrastructure/repositories/MockDashboardRepository";
import { GetDashboard } from "../../application/use-cases/GetDashboard";

const repo = new MockDashboardRepository();
const getDashboard = new GetDashboard(repo);

interface DashboardState {
  stats: DashboardStat[];
  actividad: ActividadReciente[];
  nodos: NodoResumen[];
  loading: boolean;
  error: string | null;
  fetchDashboard: () => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: [],
  actividad: [],
  nodos: [],
  loading: false,
  error: null,

  fetchDashboard: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getDashboard.execute();
      set({ stats: data.stats, actividad: data.actividad, nodos: data.nodos });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al cargar dashboard",
      });
    } finally {
      set({ loading: false });
    }
  },
}));
