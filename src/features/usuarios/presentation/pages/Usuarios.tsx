import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router";
import { UserCog, Filter, Plus, MoreHorizontal, ChevronDown, ChevronUp, X } from "lucide-react";
import { TablePagination } from "../../../../shared/components/TablePagination";
import { useUsuariosStore } from "../stores/usuariosStore";
import { FILTROS_INICIALES, ROLES, ESTADOS, rolStyles, type FiltrosUsuario } from "../../domain/entities/Usuario";

export function Usuarios() {
  const [paginaActual, setPaginaActual] = useState(1);
  const [porPagina, setPorPagina] = useState(10);
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const [borradorFiltros, setBorradorFiltros] = useState<FiltrosUsuario>({ ...FILTROS_INICIALES });

  const usuarios = useUsuariosStore((s) => s.usuarios);
  const filtros = useUsuariosStore((s) => s.filtros);
  const setFiltros = useUsuariosStore((s) => s.setFiltros);
  const limpiarFiltros = useUsuariosStore((s) => s.limpiarFiltros);
  const fetchUsuarios = useUsuariosStore((s) => s.fetchUsuarios);

  useEffect(() => {
    fetchUsuarios();
  }, [fetchUsuarios]);

  useEffect(() => {
    if (!filtrosAbiertos) return;
    setBorradorFiltros({ ...filtros });
  }, [filtrosAbiertos, filtros]);

  const hayFiltrosActivos = Object.values(filtros).some((v) => v !== "");

  function setBorradorFiltro(campo: keyof FiltrosUsuario, valor: string) {
    setBorradorFiltros((s) => ({ ...s, [campo]: valor }));
  }

  function handleAplicarFiltros() {
    setFiltros({ ...borradorFiltros });
    setPaginaActual(1);
  }

  function handleLimpiarFiltros() {
    limpiarFiltros();
    setBorradorFiltros({ ...FILTROS_INICIALES });
    setPaginaActual(1);
  }

  const usuariosFiltrados = useMemo(() => {
    return usuarios.filter((u) => {
      const coincideNombre =
        !filtros.nombre ||
        u.nombre.toLowerCase().includes(filtros.nombre.toLowerCase());
      const coincideUsuario =
        !filtros.usuario ||
        u.usuario.toLowerCase().includes(filtros.usuario.toLowerCase());
      const coincideEmail =
        !filtros.email ||
        u.email.toLowerCase().includes(filtros.email.toLowerCase());
      const coincideRol = !filtros.rol || u.rol === filtros.rol;
      const coincideEstado = !filtros.estado || u.estado === filtros.estado;
      return (
        coincideNombre &&
        coincideUsuario &&
        coincideEmail &&
        coincideRol &&
        coincideEstado
      );
    });
  }, [usuarios, filtros]);

  const usuariosPaginados = useMemo(() => {
    const inicio = (paginaActual - 1) * porPagina;
    return usuariosFiltrados.slice(inicio, inicio + porPagina);
  }, [usuariosFiltrados, paginaActual, porPagina]);

  const inputClasses =
    "w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500";
  const selectClasses =
    "w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500";
  const labelClasses =
    "block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Usuarios del sistema
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Gestionar cuentas y permisos de acceso
          </p>
        </div>
        <Link
          to="/usuarios/nuevo"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nuevo usuario
        </Link>
      </div>

      {/* Filtros */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <button
          type="button"
          onClick={() => setFiltrosAbiertos(!filtrosAbiertos)}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors rounded-lg"
        >
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filtros
            {hayFiltrosActivos && (
              <span className="px-1.5 py-0.5 text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">
                activos
              </span>
            )}
          </div>
          {filtrosAbiertos ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        {filtrosAbiertos && (
          <div className="px-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className={labelClasses}>Nombre</label>
                <input
                  type="text"
                  value={borradorFiltros.nombre}
                  onChange={(e) => setBorradorFiltro("nombre", e.target.value)}
                  placeholder="Filtrar por nombre..."
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>Usuario</label>
                <input
                  type="text"
                  value={borradorFiltros.usuario}
                  onChange={(e) => setBorradorFiltro("usuario", e.target.value)}
                  placeholder="Filtrar por usuario..."
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>Email</label>
                <input
                  type="text"
                  value={borradorFiltros.email}
                  onChange={(e) => setBorradorFiltro("email", e.target.value)}
                  placeholder="Filtrar por email..."
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>Rol</label>
                <select
                  value={borradorFiltros.rol}
                  onChange={(e) => setBorradorFiltro("rol", e.target.value)}
                  className={selectClasses}
                >
                  <option value="">Todos</option>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClasses}>Estado</label>
                <select
                  value={filtros.estado}
                  onChange={(e) => actualizarFiltro("estado", e.target.value)}
                  className={selectClasses}
                >
                  <option value="">Todos</option>
                  {ESTADOS.map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={handleAplicarFiltros}
                className="px-4 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Aplicar
              </button>
              {hayFiltrosActivos && (
                <button
                  type="button"
                  onClick={handleLimpiarFiltros}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  Limpiar filtros
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Tabla */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Usuario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Rol
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Último acceso
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {usuariosPaginados.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-8 text-center text-sm text-gray-500 dark:text-gray-400"
                  >
                    No se encontraron usuarios con los filtros aplicados.
                  </td>
                </tr>
              ) : (
                usuariosPaginados.map((u) => (
                  <tr
                    key={u.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700/50 rounded-full flex items-center justify-center">
                          <UserCog className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white font-mono">
                          {u.usuario}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {`${u.nombre} ${u.apellido}`.trim()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {u.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          rolStyles[u.rol] ??
                          "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {u.rol}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          u.estado === "Activo"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                        }`}
                      >
                        {u.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {u.ultimoAcceso}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/usuarios/${u.id}`}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Ver detalles
                        </Link>
                        <Link
                          to={`/usuarios/${u.id}/editar`}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Editar
                        </Link>
                        <button
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors"
                          title="Más opciones"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <TablePagination
          total={usuariosFiltrados.length}
          paginaActual={paginaActual}
          porPagina={porPagina}
          onPaginaChange={setPaginaActual}
          onPorPaginaChange={setPorPagina}
        />
      </div>
    </div>
  );
}
