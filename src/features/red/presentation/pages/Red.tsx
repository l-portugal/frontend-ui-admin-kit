import { useEffect } from "react";
import { Network, Server, Wifi, MapPin } from "lucide-react";
import { useRedStore } from "../stores/redStore";
import { RED_ICONS } from "../config/redIcons";

export function Red() {
  const nodos = useRedStore((s) => s.nodos);
  const estadisticas = useRedStore((s) => s.estadisticas);
  const fetchRed = useRedStore((s) => s.fetchRed);

  useEffect(() => {
    fetchRed();
  }, [fetchRed]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Red e Infraestructura</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Monitoreo y gestión de la red
        </p>
      </div>

      {/* Network Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {estadisticas.map((stat, index) => {
          const IconComponent = RED_ICONS[stat.iconName];
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  {IconComponent && (
                    <IconComponent className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  )}
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-1">
                {stat.valor}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{stat.titulo}</p>
              <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    stat.porcentaje > 90
                      ? "bg-green-500"
                      : stat.porcentaje > 70
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${stat.porcentaje}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Network Map */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Network className="w-5 h-5" />
            Topología de Red
          </h2>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {nodos.map((nodo) => (
              <div
                key={nodo.id}
                className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        nodo.estado === "online"
                          ? "bg-green-500"
                          : nodo.estado === "warning"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    />
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        {nodo.nombre}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{nodo.tipo}</p>
                    </div>
                  </div>
                  {nodo.tipo === "Central" ? (
                    <Server className="w-5 h-5 text-gray-400" />
                  ) : (
                    <Wifi className="w-5 h-5 text-gray-400" />
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {nodo.ubicacion}
                    </span>
                    <span className="text-gray-900 dark:text-white font-medium">
                      {nodo.clientes} clientes
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600 dark:text-gray-400">Carga</span>
                      <span className="text-gray-900 dark:text-white font-medium">{nodo.carga}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          nodo.carga > 80
                            ? "bg-red-500"
                            : nodo.carga > 60
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }`}
                        style={{ width: `${nodo.carga}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
