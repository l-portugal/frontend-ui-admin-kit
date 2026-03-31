/** Tipos puros para la feature configuración. Sin imports de React. */

export type PerfilUsuario = {
  username: string;
  nombre: string;
  apellido: string;
  email: string;
};

export type ConfiguracionOpcion = {
  nombre: string;
  descripcion: string;
};

export type ConfiguracionSeccion = {
  categoria: string;
  iconName: string;
  opciones: ConfiguracionOpcion[];
};

export type SistemaInfo = {
  version: string;
  ultimaActualizacion: string;
  baseDatos: string;
};
