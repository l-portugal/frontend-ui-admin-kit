import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router";
import { UsersRound, Filter, Plus, ChevronDown, ChevronUp, X } from "lucide-react";
import { TablePagination } from "../../../../shared/components/TablePagination";
import { useGruposStore } from "../stores/gruposStore";
import { FILTROS_GRUPOS_INICIALES, type FiltrosGrupo } from "../../domain/entities/Grupo";

export function Grupos() {
  const [paginaActual, setPaginaActual] = useState(1);
  const [porPagina, setPorPagina] = useState(10);
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const [borradorFiltros, setBorradorFiltros] = useState<FiltrosGrupo>({ ...FILTROS_GRUPOS_INICIALES });

  const grupos = useGruposStore((s) => s.grupos);
  const filtros = useGruposStore((s) => s.filtros);
  const setFiltros = useGruposStore((s) => s.setFiltros);
  const limpiarFiltros = useGruposStore((s) => s.limpiarFiltros);
  const fetchGrupos = useGruposStore((s) => s.fetchGrupos);

  useEffect(() => {
    fetchGrupos();
  }, [fetchGrupos]);

  useEffect(() => {
    if (!filtrosAbiertos) return;
    setBorradorFiltros({ ...filtros });
  }, [filtrosAbiertos, filtros]);

  const hayFiltrosActivos = filtros.nombre !== "";

  function handleAplicarFiltros() {
    setFiltros({ ...borradorFiltros });
    setPaginaActual(1);
  }

  function handleLimpiarFiltros() {
    limpiarFiltros();
    setBorradorFiltros({ ...FILTROS_GRUPOS_INICIALES });
    setPaginaActual(1);
  }

  const gruposFiltrados = useMemo(() => {
    if (!filtros.nombre.trim()) return grupos;
    const term = filtros.nombre.toLowerCase();
    return grupos.filter((g) => g.nombre.toLowerCase().includes(term));
  }, [grupos, filtros.nombre]);

  const gruposPaginados = useMemo(() => {
    const inicio = (paginaActual - 1) * porPagina;
    return gruposFiltrados.slice(inicio, inicio + porPagina);
  }, [gruposFiltrados, paginaActual, porPagina]);

  const inputClasses =
    "w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500";
  const labelClasses =
    "block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Grupos
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Gestionar grupos del sistema
          </p>
        </div>
        <Link
          to="/grupos/nuevo"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nuevo grupo
        </Link>
      </div>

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
                  onChange={(e) => setBorradorFiltros({ nombre: e.target.value })}
                  placeholder="Filtrar por nombre..."
                  className={inputClasses}
                />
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

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {gruposPaginados.length === 0 ? (
                <tr>
                  <td
                    colSpan={2}
                    className="px-6 py-8 text-center text-sm text-gray-500 dark:text-gray-400"
                  >
                    No se encontraron grupos con los filtros aplicados.
                  </td>
                </tr>
              ) : (
                gruposPaginados.map((g) => (
                  <tr
                    key={g.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700/50 rounded-full flex items-center justify-center">
                          <UsersRound className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {g.nombre}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className="flex items-center gap-3">
                        <Link
                          to={`/grupos/${g.id}`}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Ver
                        </Link>
                        <Link
                          to={`/grupos/${g.id}/editar`}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Editar
                        </Link>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <TablePagination
          total={gruposFiltrados.length}
          paginaActual={paginaActual}
          porPagina={porPagina}
          onPaginaChange={setPaginaActual}
          onPorPaginaChange={setPorPagina}
        />
      </div>
    </div>
  );
}
