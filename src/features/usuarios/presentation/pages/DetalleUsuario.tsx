import React from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  UserCog,
  Mail,
  Shield,
  Calendar,
  Circle,
  UsersRound,
} from "lucide-react";
import { useUsuariosStore } from "../stores/usuariosStore";
import { rolStyles } from "../../domain/entities/Usuario";

export function DetalleUsuario() {
  const { id } = useParams<{ id: string }>();
  const usuarios = useUsuariosStore((s) => s.usuarios);
  const usuario = id ? usuarios.find((u) => u.id === Number(id)) ?? null : null;

  if (!usuario) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/usuarios"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              aria-label="Volver a usuarios"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Usuario no encontrado
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                El usuario solicitado no existe o fue eliminado.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <Link
            to="/usuarios"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
          >
            Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  const roles = usuario.roles ?? [];
  const grupos = usuario.grupos ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/usuarios"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
            aria-label="Volver a usuarios"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Detalle de usuario
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {`${usuario.nombre} ${usuario.apellido}`.trim()} ({usuario.usuario})
            </p>
          </div>
        </div>
        <Link
          to={`/usuarios/${id}/editar`}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 text-sm font-medium"
        >
          Editar
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700/50 rounded-full flex items-center justify-center">
              <UserCog className="w-8 h-8 text-slate-600 dark:text-slate-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {`${usuario.nombre} ${usuario.apellido}`.trim()}
              </h2>
              <p className="text-sm font-mono text-gray-600 dark:text-gray-400">
                {usuario.usuario}
              </p>
              <span
                className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                  usuario.estado === "Activo"
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                }`}
              >
                {usuario.estado}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              Información general
            </h3>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <UserCog className="w-5 h-5 text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-gray-500 dark:text-gray-400">
                    Usuario (login)
                  </dt>
                  <dd className="text-sm font-mono font-medium text-gray-900 dark:text-white">
                    {usuario.usuario}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-gray-500 dark:text-gray-400">
                    Email
                  </dt>
                  <dd className="text-sm text-gray-900 dark:text-white">
                    {usuario.email}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <dt className="text-xs text-gray-500 dark:text-gray-400">
                    Roles
                  </dt>
                  <dd className="flex flex-wrap gap-1.5 mt-1">
                    {roles.length === 0 ? (
                      <span className="text-sm text-gray-500 dark:text-gray-400 italic">
                        Ninguno
                      </span>
                    ) : (
                      roles.map((rol) => (
                        <span
                          key={rol}
                          className={`inline-block px-2 py-1 text-xs rounded-full ${
                            rolStyles[rol] ??
                            "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {rol}
                        </span>
                      ))
                    )}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <UsersRound className="w-5 h-5 text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <dt className="text-xs text-gray-500 dark:text-gray-400">
                    Grupos
                  </dt>
                  <dd className="flex flex-wrap gap-1.5 mt-1">
                    {grupos.length === 0 ? (
                      <span className="text-sm text-gray-500 dark:text-gray-400 italic">
                        Ninguno
                      </span>
                    ) : (
                      grupos.map((grupo) => (
                        <span
                          key={grupo}
                          className="inline-block px-2 py-1 text-xs rounded-full bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-400"
                        >
                          {grupo}
                        </span>
                      ))
                    )}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Circle className="w-5 h-5 text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-gray-500 dark:text-gray-400">
                    Estado
                  </dt>
                  <dd className="text-sm text-gray-900 dark:text-white">
                    {usuario.estado}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-gray-500 dark:text-gray-400">
                    Último acceso
                  </dt>
                  <dd className="text-sm text-gray-900 dark:text-white">
                    {usuario.ultimoAcceso}
                  </dd>
                </div>
              </div>
              {usuario.fechaAlta && (
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-gray-500 dark:text-gray-400">
                      Fecha de alta
                    </dt>
                    <dd className="text-sm text-gray-900 dark:text-white">
                      {usuario.fechaAlta}
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
