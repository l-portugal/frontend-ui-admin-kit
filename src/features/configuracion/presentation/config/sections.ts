import type { ComponentType } from "react";
import { User, Bell, Shield, Database } from "lucide-react";
import { appVersion } from "../../../../app/config";

export type ConfiguracionSeccionItem = {
  categoria: string;
  icono: ComponentType<{ className?: string }>;
  opciones: { nombre: string; descripcion: string }[];
};

export const CONFIGURACION_SECCIONES: ConfiguracionSeccionItem[] = [
  {
    categoria: "Cuenta",
    icono: User,
    opciones: [
      { nombre: "Perfil de usuario", descripcion: "Actualiza tu información personal" },
      { nombre: "Cambiar contraseña", descripcion: "Modifica tu contraseña de acceso" },
      { nombre: "Sesiones activas", descripcion: "Gestiona tus sesiones abiertas" },
    ],
  },
  {
    categoria: "Notificaciones",
    icono: Bell,
    opciones: [
      { nombre: "Alertas de sistema", descripcion: "Configura las alertas del sistema" },
      { nombre: "Notificaciones por email", descripcion: "Gestiona las notificaciones por correo" },
      { nombre: "Alertas de red", descripcion: "Configura las alertas de infraestructura" },
    ],
  },
  {
    categoria: "Seguridad",
    icono: Shield,
    opciones: [
      { nombre: "Autenticación de dos factores", descripcion: "Activa la verificación en dos pasos" },
      { nombre: "Registro de actividad", descripcion: "Revisa el historial de accesos" },
      { nombre: "Permisos de usuario", descripcion: "Gestiona los roles y permisos" },
    ],
  },
  {
    categoria: "Sistema",
    icono: Database,
    opciones: [
      { nombre: "Respaldo de datos", descripcion: "Configura las copias de seguridad" },
      { nombre: "Logs del sistema", descripcion: "Accede a los registros del sistema" },
      { nombre: "Mantenimiento", descripcion: "Programa tareas de mantenimiento" },
    ],
  },
];

export const SISTEMA_INFO = {
  version: appVersion,
  ultimaActualizacion: "23 Feb 2026",
  baseDatos: "PostgreSQL 14.2",
} as const;
