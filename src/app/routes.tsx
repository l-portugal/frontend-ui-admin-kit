import { createBrowserRouter, redirect } from "react-router";
import { Layout } from "../shared/layout/Layout";
import { Dashboard } from "../features/dashboard/presentation/pages/Dashboard";
import { Clientes } from "../features/clientes/presentation/pages/Clientes";
import { Tickets } from "../features/tickets/presentation/pages/Tickets";
import { Red } from "../features/red/presentation/pages/Red";
import { Reportes } from "../features/reportes/presentation/pages/Reportes";
import { Configuracion } from "../features/configuracion/presentation/pages/Configuracion";
import { Perfil } from "../features/configuracion/presentation/pages/Perfil";
import { Apariencia } from "../features/configuracion/presentation/pages/Apariencia";
import { Usuarios } from "../features/usuarios/presentation/pages/Usuarios";
import { AltaUsuario } from "../features/usuarios/presentation/pages/AltaUsuario";
import { DetalleUsuario } from "../features/usuarios/presentation/pages/DetalleUsuario";
import { EditarUsuario } from "../features/usuarios/presentation/pages/EditarUsuario";
import { Roles } from "../features/roles/presentation/pages/Roles";
import { AltaRol } from "../features/roles/presentation/pages/AltaRol";
import { EditarRol } from "../features/roles/presentation/pages/EditarRol";
import { Grupos } from "../features/grupos/presentation/pages/Grupos";
import { AltaGrupo } from "../features/grupos/presentation/pages/AltaGrupo";
import { DetalleGrupo } from "../features/grupos/presentation/pages/DetalleGrupo";
import { EditarGrupo } from "../features/grupos/presentation/pages/EditarGrupo";
import { NotFound } from "../pages/NotFound";
import { Login } from "../features/auth/presentation/pages/Login";
import { OlvideContrasena } from "../features/auth/presentation/pages/OlvideContrasena";
import { requireAuth, requireGuest } from "./guards/authGuard";

export const router = createBrowserRouter([
  {
    path: "/login",
    loader: requireGuest,
    Component: Login,
  },
  { path: "/olvide-contrasena", Component: OlvideContrasena },
  {
    path: "/",
    loader: requireAuth,
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "clientes", Component: Clientes },
      { path: "tickets", Component: Tickets },
      { path: "red", Component: Red },
      { path: "reportes", Component: Reportes },
      { path: "perfil", loader: () => { throw redirect("/configuracion/perfil"); } },
      { path: "configuracion", Component: Configuracion },
      { path: "configuracion/apariencia", Component: Apariencia },
      { path: "configuracion/perfil", Component: Perfil },
      { path: "usuarios", Component: Usuarios },
      { path: "usuarios/nuevo", Component: AltaUsuario },
      { path: "usuarios/:id/editar", Component: EditarUsuario },
      { path: "usuarios/:id", Component: DetalleUsuario },
      { path: "roles", Component: Roles },
      { path: "roles/nuevo", Component: AltaRol },
      { path: "roles/:id/editar", Component: EditarRol },
      { path: "grupos", Component: Grupos },
      { path: "grupos/nuevo", Component: AltaGrupo },
      { path: "grupos/:id/editar", Component: EditarGrupo },
      { path: "grupos/:id", Component: DetalleGrupo },
      { path: "*", Component: NotFound },
    ],
  },
]);
