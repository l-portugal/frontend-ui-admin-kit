import { NavLink } from "react-router";
import { 
  LayoutDashboard, 
  Users, 
  TicketIcon, 
  Network, 
  BarChart3, 
  Settings,
  Wifi,
  Server,
  Activity,
  UserPlus,
  UserCheck,
  MessageSquare,
  AlertCircle,
  TrendingUp,
  FileText,
  User,
  Shield,
  UsersRound,
  Palette
} from "lucide-react";
import { useState } from "react";

interface MenuItem {
  name: string;
  icon: React.ElementType;
  path: string;
  subItems?: SubMenuItem[];
}

interface SubMenuItem {
  name: string;
  icon: React.ElementType;
  path: string;
}

const menuItems: MenuItem[] = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    name: "Clientes",
    icon: Users,
    path: "/clientes",
    subItems: [
      { name: "Lista de Clientes", icon: UserCheck, path: "/clientes?view=lista" },
      { name: "Nuevo Cliente", icon: UserPlus, path: "/clientes?view=nuevo" },
    ],
  },
  {
    name: "Tickets",
    icon: TicketIcon,
    path: "/tickets",
    subItems: [
      { name: "Activos", icon: AlertCircle, path: "/tickets?status=activos" },
      { name: "Resueltos", icon: MessageSquare, path: "/tickets?status=resueltos" },
    ],
  },
  {
    name: "Red",
    icon: Network,
    path: "/red",
    subItems: [
      { name: "Infraestructura", icon: Server, path: "/red?view=infraestructura" },
      { name: "Monitoreo", icon: Activity, path: "/red?view=monitoreo" },
      { name: "Cobertura", icon: Wifi, path: "/red?view=cobertura" },
    ],
  },
  {
    name: "Reportes",
    icon: BarChart3,
    path: "/reportes",
    subItems: [
      { name: "Estadísticas", icon: TrendingUp, path: "/reportes?view=estadisticas" },
      { name: "Exportar", icon: FileText, path: "/reportes?view=exportar" },
    ],
  },
  {
    name: "Usuarios",
    icon: User,
    path: "/usuarios",
    subItems: [
      { name: "Usuarios", icon: Users, path: "/usuarios" },
      { name: "Roles", icon: Shield, path: "/roles" },
      { name: "Grupos", icon: UsersRound, path: "/grupos" },
    ],
  },
  {
    name: "Configuración",
    icon: Settings,
    path: "/configuracion",
    subItems: [
      { name: "Configuración", icon: Settings, path: "/configuracion" },
      { name: "Apariencia", icon: Palette, path: "/configuracion/apariencia" },
      { name: "Permisos", icon: Shield, path: "/permisos" },
      { name: "Auditoría", icon: Shield, path: "/auditoria" },
      { name: "Sesiones", icon: Shield, path: "/sesiones" },
      { name: "Notificaciones", icon: Shield, path: "/notificaciones" },
      { name: "Alertas", icon: Shield, path: "/alertas" },
      { name: "Logs", icon: Shield, path: "/logs" },
      { name: "Mantenimiento", icon: Shield, path: "/mantenimiento" },
    ],
  },
];

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Dashboard");

  const selectedItem = menuItems.find(item => item.name === selectedCategory);

  const handleCategoryChange = (categoryName: string) => {
    setSelectedCategory(categoryName);
    // Si el segundo menú está oculto, mostrarlo al cambiar de categoría
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  return (
    <div className="flex bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      {/* Primera columna - Solo iconos (siempre visible) */}
      <aside className="w-16 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        {/* Navigation Icons */}
        <nav className="flex-1 py-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleCategoryChange(item.name)}
                  className={`w-full h-12 flex items-center justify-center transition-colors relative ${
                    selectedCategory === item.name
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                  title={item.name}
                >
                  <item.icon className="w-5 h-5" />
                  {selectedCategory === item.name && (
                    <div className="absolute left-0 w-1 h-8 bg-blue-600 dark:bg-blue-400 rounded-r"></div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Segunda columna - Opciones detalladas (contraíble) */}
      <aside className={`${isOpen ? 'w-56' : 'w-0'} flex flex-col transition-all duration-300 overflow-hidden`}>
        {/* Opciones de la categoría */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          {/* Nombre de la categoría */}
          <div className="px-3 pb-3 mb-2 border-b border-gray-200 dark:border-gray-700">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              {selectedCategory}
            </span>
          </div>

          {selectedItem?.subItems && selectedItem.subItems.length > 0 ? (
            <ul className="space-y-1">
              {selectedItem.subItems.map((subItem) => {
                const hasChildRoute = selectedItem.subItems!.some(
                  (other) => other.path !== subItem.path && other.path.startsWith(subItem.path + "/"),
                );
                return (
                  <li key={subItem.name}>
                    <NavLink
                      to={subItem.path}
                      end={hasChildRoute}
                      onClick={() => {
                        if (window.innerWidth < 1024) setIsOpen(false);
                      }}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors whitespace-nowrap ${
                          isActive
                            ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        }`
                      }
                    >
                      <subItem.icon className="w-4 h-4 flex-shrink-0" />
                      <span>{subItem.name}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          ) : (
            <NavLink
              to={selectedItem?.path || "/"}
              end={selectedItem?.path === "/"}
              onClick={() => {
                if (window.innerWidth < 1024) setIsOpen(false);
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`
              }
            >
              {selectedItem && <selectedItem.icon className="w-4 h-4 flex-shrink-0" />}
              <span>Vista principal</span>
            </NavLink>
          )}
        </nav>
      </aside>
    </div>
  );
}