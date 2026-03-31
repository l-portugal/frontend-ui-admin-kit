import { useEffect } from "react";
import { BarChart3, TrendingUp, Download } from "lucide-react";
import { useReportesStore } from "../stores/reportesStore";
import { REPORTE_ICONS } from "../config/reporteIcons";

export function Reportes() {
  const stats = useReportesStore((s) => s.stats);
  const reportesDisponibles = useReportesStore((s) => s.reportesDisponibles);
  const fetchReportes = useReportesStore((s) => s.fetchReportes);

  useEffect(() => {
    fetchReportes();
  }, [fetchReportes]);

  const iconStyles: Record<string, string> = {
    TrendingUp: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    BarChart3: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    Calendar: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Reportes y Análisis</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Estadísticas y métricas del sistema
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="w-4 h-4" />
          Exportar Reporte
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = REPORTE_ICONS[stat.iconName];
          const style = iconStyles[stat.iconName] ?? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400";
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${style}`}>
                  {IconComponent && <IconComponent className="w-6 h-6" />}
                </div>
                <span
                  className={`text-sm font-medium ${
                    stat.tendencia === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.cambio}
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-1">
                {stat.valor}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.etiqueta}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Ingresos Mensuales
          </h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50 rounded-lg">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-sm text-gray-500 dark:text-gray-400">Gráfico de barras</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Crecimiento de Clientes
          </h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50 rounded-lg">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-sm text-gray-500 dark:text-gray-400">Gráfico de líneas</p>
            </div>
          </div>
        </div>
      </div>

      {/* Report Categories */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Reportes Disponibles
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reportesDisponibles.map((reporte, index) => (
              <button
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
              >
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {reporte.nombre}
                </span>
                <Download className="w-4 h-4 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
