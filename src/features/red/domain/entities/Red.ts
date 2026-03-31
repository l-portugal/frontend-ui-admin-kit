export type EstadoNodo = "online" | "warning" | "offline";

export interface Nodo {
  id: number;
  nombre: string;
  tipo: string;
  ubicacion: string;
  estado: EstadoNodo;
  carga: number;
  clientes: number;
}

export interface EstadisticaRed {
  titulo: string;
  valor: string;
  porcentaje: number;
  iconName: string;
}
