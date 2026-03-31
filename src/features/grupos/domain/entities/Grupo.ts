export interface MiembroGrupo {
  id: number;
  usuario: string;
  nombre: string;
  email: string;
  estado: string;
}

export interface Grupo {
  id: number;
  nombre: string;
  roles: string[];
  miembros: MiembroGrupo[];
}

export interface FiltrosGrupo {
  nombre: string;
}

export const FILTROS_GRUPOS_INICIALES: FiltrosGrupo = {
  nombre: "",
};

export const ROLES = [
  { value: "Administrador", label: "Administrador" },
  { value: "Operador", label: "Operador" },
  { value: "Soporte", label: "Soporte" },
  { value: "Solo lectura", label: "Solo lectura" },
];

export const rolStyles: Record<string, string> = {
  Administrador: "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
  Operador: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  Soporte: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  "Solo lectura": "bg-slate-100 text-slate-700 dark:bg-slate-700/50 dark:text-slate-300",
};
