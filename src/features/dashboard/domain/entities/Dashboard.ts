export type TrendDashboard = "up" | "down";
export type StatusNodo = "online" | "warning" | "offline";

export interface DashboardStat {
  name: string;
  value: string;
  change: string;
  trend: TrendDashboard;
  iconName: string;
  color: string;
}

export interface ActividadReciente {
  id: number;
  type: string;
  message: string;
  time: string;
}

export interface NodoResumen {
  name: string;
  status: StatusNodo;
  load: number;
}
