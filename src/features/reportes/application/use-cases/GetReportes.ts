import type { StatReporte, ReporteDisponible } from "../../domain/entities/Reporte";
import type { IReporteRepository } from "../../domain/repositories/IReporteRepository";

export interface ReportesData {
  stats: StatReporte[];
  reportesDisponibles: ReporteDisponible[];
}

export class GetReportes {
  constructor(private readonly repo: IReporteRepository) {}

  async execute(): Promise<ReportesData> {
    const [stats, reportesDisponibles] = await Promise.all([
      this.repo.getStats(),
      this.repo.getReportesDisponibles(),
    ]);
    return { stats, reportesDisponibles };
  }
}
