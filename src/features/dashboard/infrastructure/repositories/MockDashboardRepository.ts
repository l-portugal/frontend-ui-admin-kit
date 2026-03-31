import type { DashboardStat, ActividadReciente, NodoResumen } from "../../domain/entities/Dashboard";
import type { IDashboardRepository } from "../../domain/repositories/IDashboardRepository";

const stats: DashboardStat[] = [
  { name: "Clientes Activos", value: "2,847", change: "+12%", trend: "up", iconName: "Users", color: "blue" },
  { name: "Conexiones Activas", value: "2,691", change: "+8%", trend: "up", iconName: "Wifi", color: "green" },
  { name: "Tickets Abiertos", value: "24", change: "-15%", trend: "down", iconName: "AlertCircle", color: "orange" },
  { name: "Ancho de Banda", value: "85%", change: "+3%", trend: "up", iconName: "TrendingUp", color: "purple" },
];

const actividad: ActividadReciente[] = [
  { id: 1, type: "ticket", message: "Nuevo ticket #1247 - Problema de conectividad", time: "Hace 5 min" },
  { id: 2, type: "client", message: "Cliente nuevo registrado: María González", time: "Hace 15 min" },
  { id: 3, type: "network", message: "Servidor NOC-02 reiniciado correctamente", time: "Hace 1 hora" },
  { id: 4, type: "ticket", message: "Ticket #1243 resuelto", time: "Hace 2 horas" },
];

const nodos: NodoResumen[] = [
  { name: "NOC Principal", status: "online", load: 67 },
  { name: "NOC Secundario", status: "online", load: 45 },
  { name: "Servidor DNS 1", status: "online", load: 32 },
  { name: "Servidor DNS 2", status: "warning", load: 89 },
];

export class MockDashboardRepository implements IDashboardRepository {
  async getStats(): Promise<DashboardStat[]> {
    return Promise.resolve([...stats]);
  }

  async getActividad(): Promise<ActividadReciente[]> {
    return Promise.resolve([...actividad]);
  }

  async getNodos(): Promise<NodoResumen[]> {
    return Promise.resolve([...nodos]);
  }
}
