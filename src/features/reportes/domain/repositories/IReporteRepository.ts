import type { StatReporte } from "../entities/Reporte";
import type { ReporteDisponible } from "../entities/Reporte";

export interface IReporteRepository {
  getStats(): Promise<StatReporte[]>;
  getReportesDisponibles(): Promise<ReporteDisponible[]>;
}
