export type EstadoUsuario = "Activo" | "Inactivo";

export interface Usuario {
  id: number;
  usuario: string;
  nombre: string;
  apellido: string;
  email: string;
  rol: string;
  estado: EstadoUsuario;
  ultimoAcceso: string;
  roles?: string[];
  grupos?: string[];
  fechaAlta?: string;
}

export interface FiltrosUsuario {
  nombre: string;
  usuario: string;
  email: string;
  rol: string;
  estado: string;
}

export const ROLES = ["Administrador", "Operador", "Soporte", "Solo lectura"] as const;
export const ESTADOS: EstadoUsuario[] = ["Activo", "Inactivo"];

export const FILTROS_INICIALES: FiltrosUsuario = {
  nombre: "",
  usuario: "",
  email: "",
  rol: "",
  estado: "",
};

export const rolStyles: Record<string, string> = {
  Administrador: "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
  Operador: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  Soporte: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  "Solo lectura": "bg-slate-100 text-slate-700 dark:bg-slate-700/50 dark:text-slate-300",
};
