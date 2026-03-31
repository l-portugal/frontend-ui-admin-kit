import type { Nodo, EstadisticaRed } from "../../domain/entities/Red";
import type { IRedRepository } from "../../domain/repositories/IRedRepository";

const nodos: Nodo[] = [
  { id: 1, nombre: "NOC Principal", tipo: "Central", ubicacion: "Centro", estado: "online", carga: 67, clientes: 892 },
  { id: 2, nombre: "NOC Secundario", tipo: "Central", ubicacion: "Norte", estado: "online", carga: 45, clientes: 654 },
  { id: 3, nombre: "Antena Sector A", tipo: "Repetidor", ubicacion: "Este", estado: "online", carga: 78, clientes: 234 },
  { id: 4, nombre: "Antena Sector B", tipo: "Repetidor", ubicacion: "Oeste", estado: "warning", carga: 89, clientes: 321 },
  { id: 5, nombre: "Antena Sector C", tipo: "Repetidor", ubicacion: "Sur", estado: "online", carga: 52, clientes: 189 },
];

const estadisticas: EstadisticaRed[] = [
  { titulo: "Ancho de Banda Total", valor: "10 Gbps", porcentaje: 85, iconName: "Activity" },
  { titulo: "Latencia Promedio", valor: "12ms", porcentaje: 95, iconName: "Signal" },
  { titulo: "Disponibilidad", valor: "99.9%", porcentaje: 99, iconName: "Server" },
  { titulo: "Cobertura", valor: "95%", porcentaje: 95, iconName: "Wifi" },
];

export class MockRedRepository implements IRedRepository {
  async getNodos(): Promise<Nodo[]> {
    return Promise.resolve([...nodos]);
  }

  async getEstadisticas(): Promise<EstadisticaRed[]> {
    return Promise.resolve([...estadisticas]);
  }
}
