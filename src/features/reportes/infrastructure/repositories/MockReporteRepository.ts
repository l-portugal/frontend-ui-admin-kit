import type { StatReporte, ReporteDisponible } from "../../domain/entities/Reporte";
import type { IReporteRepository } from "../../domain/repositories/IReporteRepository";

const stats: StatReporte[] = [
  { valor: "$45,231", etiqueta: "Ingresos del mes", cambio: "+15.3%", tendencia: "up", iconName: "TrendingUp" },
  { valor: "2,847", etiqueta: "Nuevos clientes", cambio: "+8.2%", tendencia: "up", iconName: "BarChart3" },
  { valor: "98.5%", etiqueta: "Tasa de retención", cambio: "-2.4%", tendencia: "down", iconName: "Calendar" },
];

const reportesDisponibles: ReporteDisponible[] = [
  { nombre: "Reporte de Facturación" },
  { nombre: "Reporte de Servicios" },
  { nombre: "Análisis de Tickets" },
  { nombre: "Performance de Red" },
  { nombre: "Satisfacción del Cliente" },
  { nombre: "Reporte de Incidentes" },
];

export class MockReporteRepository implements IReporteRepository {
  async getStats(): Promise<StatReporte[]> {
    return Promise.resolve([...stats]);
  }

  async getReportesDisponibles(): Promise<ReporteDisponible[]> {
    return Promise.resolve([...reportesDisponibles]);
  }
}
