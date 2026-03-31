import { create } from "zustand";
import type { StatReporte, ReporteDisponible } from "../../domain/entities/Reporte";
import { MockReporteRepository } from "../../infrastructure/repositories/MockReporteRepository";
import { GetReportes } from "../../application/use-cases/GetReportes";

const repo = new MockReporteRepository();
const getReportes = new GetReportes(repo);

interface ReportesState {
  stats: StatReporte[];
  reportesDisponibles: ReporteDisponible[];
  loading: boolean;
  error: string | null;
  fetchReportes: () => Promise<void>;
}

export const useReportesStore = create<ReportesState>((set) => ({
  stats: [],
  reportesDisponibles: [],
  loading: false,
  error: null,

  fetchReportes: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getReportes.execute();
      set({ stats: data.stats, reportesDisponibles: data.reportesDisponibles });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al cargar reportes",
      });
    } finally {
      set({ loading: false });
    }
  },
}));
