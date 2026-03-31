export interface Cliente {
  id: number;
  nombre: string;
  email: string;
  plan: string;
  estado: string;
  pago: string;
}

export interface FiltrosCliente {
  nombre: string;
  email: string;
  plan: string;
  estado: string;
  pago: string;
}

export const PLANES = ["Fibra 50MB", "Fibra 100MB", "Fibra 200MB", "Fibra 300MB", "Fibra 500MB"] as const;
export const ESTADOS = ["Activo", "Suspendido"] as const;
export const PAGOS = ["Al día", "Pendiente"] as const;

export const FILTROS_INICIALES: FiltrosCliente = {
  nombre: "",
  email: "",
  plan: "",
  estado: "",
  pago: "",
};
