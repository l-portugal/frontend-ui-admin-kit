import type { ComponentType } from "react";
import { Users, Wifi, AlertCircle, TrendingUp, Activity, Server } from "lucide-react";

export const DASHBOARD_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  Users,
  Wifi,
  AlertCircle,
  TrendingUp,
  Activity,
  Server,
};

const colorMap: Record<string, { bg: string; text: string }> = {
  blue: { bg: "bg-blue-100 dark:bg-blue-900/20", text: "text-blue-600 dark:text-blue-400" },
  green: { bg: "bg-green-100 dark:bg-green-900/20", text: "text-green-600 dark:text-green-400" },
  orange: { bg: "bg-orange-100 dark:bg-orange-900/20", text: "text-orange-600 dark:text-orange-400" },
  purple: { bg: "bg-purple-100 dark:bg-purple-900/20", text: "text-purple-600 dark:text-purple-400" },
};

export function getStatColorClasses(color: string): { bg: string; text: string } {
  return colorMap[color] ?? colorMap.blue;
}
