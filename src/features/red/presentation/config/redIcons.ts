import type { ComponentType } from "react";
import { Activity, Signal, Server, Wifi } from "lucide-react";

export const RED_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  Activity,
  Signal,
  Server,
  Wifi,
};
