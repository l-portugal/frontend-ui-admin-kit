import React, { useState, useMemo, useEffect } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, UsersRound, Shield, User } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../shared/components/ui/tabs";
import { TablePagination } from "../../../../shared/components/TablePagination";
import { useGruposStore } from "../stores/gruposStore";
import { rolStyles } from "../../domain/entities/Grupo";

export function DetalleGrupo() {
  const { id } = useParams<{ id: string }>();
  const grupos = useGruposStore((s) => s.grupos);
  const fetchGrupos = useGruposStore((s) => s.fetchGrupos);
  const grupo = id ? grupos.find((g) => g.id === Number(id)) ?? null : null;

  const [paginaActual, setPaginaActual] = useState(1);
  const [porPagina, setPorPagina] = useState(10);

  useEffect(() => {
    if (grupos.length === 0) fetchGrupos();
  }, [grupos.length, fetchGrupos]);

  const miembrosPaginados = useMemo(() => {
    if (!grupo) return [];
    const inicio = (paginaActual - 1) * porPagina;
    return grupo.miembros.slice(inicio, inicio + porPagina);
  }, [grupo, paginaActual, porPagina]);

  if (!grupo) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/grupos"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              aria-label="Volver a grupos"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Grupo no encontrado
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                El grupo solicitado no existe o fue eliminado.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <Link
            to="/grupos"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
          >
            Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/grupos"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
            aria-label="Volver a grupos"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Detalle de grupo
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {grupo.nombre}
            </p>
          </div>
        </div>
        <Link
          to={`/grupos/${id}/editar`}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 text-sm font-medium"
        >
          Editar
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <Tabs defaultValue="general" className="w-full">
          <div className="border-b border-gray-200 dark:border-gray-700 px-6 pt-4">
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="general">Información general</TabsTrigger>
              <TabsTrigger value="miembros">Miembros</TabsTrigger>
            </TabsList>
          </div>
          <div className="p-6">
            <TabsContent value="general" className="mt-0">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700/50 rounded-full flex items-center justify-center shrink-0">
                  <UsersRound className="w-8 h-8 text-slate-600 dark:text-slate-400" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {grupo.nombre}
                  </h2>
                  <dl className="mt-3 space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-gray-400 dark:text-gray-500 shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">
                        {grupo.roles.length}{" "}
                        {grupo.roles.length === 1 ? "rol" : "roles"} asignado
                        {grupo.roles.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400 dark:text-gray-500 shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">
                        {grupo.miembros.length}{" "}
                        {grupo.miembros.length === 1 ? "miembro" : "miembros"}
                      </span>
                    </div>
                  </dl>
                  <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Roles
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {grupo.roles.length === 0 ? (
                        <span className="text-sm text-gray-500 dark:text-gray-400 italic">
                          Ninguno
                        </span>
                      ) : (
                        grupo.roles.map((rol) => (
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
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="miembros" className="mt-0">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">
                Miembros del grupo
              </h3>
              {grupo.miembros.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Este grupo no tiene miembros.
                </p>
              ) : (
                <>
                  <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                    <table className="w-full">
                      <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Nombre completo
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Usuario (login)
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Email
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Estado
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {miembrosPaginados.map((m) => (
                          <tr
                            key={m.id}
                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                          >
                            <td className="px-4 py-3 text-sm">
                              <Link
                                to={`/usuarios/${m.id}`}
                                className="text-blue-600 dark:text-blue-400 hover:underline font-medium text-gray-900 dark:text-white"
                              >
                                {m.nombre}
                              </Link>
                            </td>
                            <td className="px-4 py-3 text-sm font-mono text-gray-600 dark:text-gray-400">
                              {m.usuario}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                              {m.email}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              <span
                                className={`inline-block px-2 py-0.5 text-xs rounded-full ${
                                  m.estado === "Activo"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                    : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                                }`}
                              >
                                {m.estado}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <TablePagination
                    total={grupo.miembros.length}
                    paginaActual={paginaActual}
                    porPagina={porPagina}
                    onPaginaChange={setPaginaActual}
                    onPorPaginaChange={setPorPagina}
                  />
                </>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
