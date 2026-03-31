export interface Rol {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface FiltrosRol {
  nombre: string;
}

export const FILTROS_ROLES_INICIALES: FiltrosRol = {
  nombre: "",
};

