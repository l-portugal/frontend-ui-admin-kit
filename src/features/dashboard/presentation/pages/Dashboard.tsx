import { useEffect } from "react";
import { useDashboardStore } from "../stores/dashboardStore";
import { DASHBOARD_ICONS, getStatColorClasses } from "../config/dashboard";

export function Dashboard() {
  const stats = useDashboardStore((s) => s.stats);
  const actividad = useDashboardStore((s) => s.actividad);
  const nodos = useDashboardStore((s) => s.nodos);
  const fetchDashboard = useDashboardStore((s) => s.fetchDashboard);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Vista general de operaciones
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const IconComponent = DASHBOARD_ICONS[stat.iconName];
          const colors = getStatColorClasses(stat.color);
          return (
            <div
              key={stat.name}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors.bg}`}>
                  {IconComponent && <IconComponent className={`w-6 h-6 ${colors.text}`} />}
                </div>
                <span
                  className={`text-sm font-medium ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.name}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              {DASHBOARD_ICONS.Activity && (
                <DASHBOARD_ICONS.Activity className="w-5 h-5" />
              )}
              Actividad Reciente
            </h2>
          </div>
          <div className="p-6">
            <ul className="space-y-4">
              {actividad.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-600 mt-2" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 dark:text-white">{item.message}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Network Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              {DASHBOARD_ICONS.Server && (
                <DASHBOARD_ICONS.Server className="w-5 h-5" />
              )}
              Estado de la Red
            </h2>
          </div>
          <div className="p-6">
            <ul className="space-y-4">
              {nodos.map((node, index) => (
                <li key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        node.status === "online"
                          ? "bg-green-500"
                          : node.status === "warning"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    />
                    <span className="text-sm text-gray-900 dark:text-white">{node.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          node.load > 80
                            ? "bg-red-500"
                            : node.load > 60
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }`}
                        style={{ width: `${node.load}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600 dark:text-gray-400 w-10">
                      {node.load}%
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
