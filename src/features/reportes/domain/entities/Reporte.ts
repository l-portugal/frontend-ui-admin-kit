export type TendenciaReporte = "up" | "down";

export interface StatReporte {
  valor: string;
  etiqueta: string;
  cambio: string;
  tendencia: TendenciaReporte;
  iconName: string;
}

export interface ReporteDisponible {
  nombre: string;
}
