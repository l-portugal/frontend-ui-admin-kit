import { Settings, User, Globe } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "../../../../app/context/AuthContext";
import { CONFIGURACION_SECCIONES, SISTEMA_INFO } from "../config/sections";

export function Configuracion() {
  const { user } = useAuth();

  if (!user) return null;

  const displayName = `${user.nombre} ${user.apellido}`.trim() || user.username;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Configuración</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Ajustes generales del sistema
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {displayName}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
          </div>
          <Link
            to="/configuracion/perfil"
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
          >
            Editar Perfil
          </Link>
        </div>
      </div>

      {/* Settings Categories */}
      <div className="space-y-4">
        {CONFIGURACION_SECCIONES.map((seccion, index) => {
          const IconComponent = seccion.icono;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {seccion.categoria}
                  </h2>
                </div>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {seccion.opciones.map((opcion, opIndex) => (
                  <div
                    key={opIndex}
                    className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                          {opcion.nombre}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {opcion.descripcion}
                        </p>
                      </div>
                      <Settings className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* System Info */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Información del Sistema
          </h2>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Versión:</span>
            <span className="text-gray-900 dark:text-white">{SISTEMA_INFO.version}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Última actualización:</span>
            <span className="text-gray-900 dark:text-white">{SISTEMA_INFO.ultimaActualizacion}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Base de datos:</span>
            <span className="text-gray-900 dark:text-white">{SISTEMA_INFO.baseDatos}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
