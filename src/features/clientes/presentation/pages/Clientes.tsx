import { useState, useMemo, useEffect } from "react";
import { Users, Filter, Plus, ChevronDown, ChevronUp, X } from "lucide-react";
import { TablePagination } from "../../../../shared/components/TablePagination";
import { useClientesStore } from "../stores/clientesStore";
import { FILTROS_INICIALES, PLANES, ESTADOS, PAGOS, type FiltrosCliente } from "../../domain/entities/Cliente";

export function Clientes() {
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const [borradorFiltros, setBorradorFiltros] = useState<FiltrosCliente>({ ...FILTROS_INICIALES });

  const clientes = useClientesStore((s) => s.clientes);
  const filtros = useClientesStore((s) => s.filtros);
  const paginaActual = useClientesStore((s) => s.paginaActual);
  const porPagina = useClientesStore((s) => s.porPagina);
  const setFiltros = useClientesStore((s) => s.setFiltros);
  const limpiarFiltros = useClientesStore((s) => s.limpiarFiltros);
  const setPagina = useClientesStore((s) => s.setPagina);
  const setPorPagina = useClientesStore((s) => s.setPorPagina);
  const fetchClientes = useClientesStore((s) => s.fetchClientes);

  useEffect(() => {
    fetchClientes();
  }, [fetchClientes]);

  useEffect(() => {
    if (!filtrosAbiertos) return;
    setBorradorFiltros({ ...filtros });
  }, [filtrosAbiertos, filtros]);

  function setBorradorFiltro(campo: keyof FiltrosCliente, valor: string) {
    setBorradorFiltros((s) => ({ ...s, [campo]: valor }));
  }

  function handleAplicarFiltros() {
    setFiltros({ ...borradorFiltros });
  }

  function handleLimpiarFiltros() {
    limpiarFiltros();
    setBorradorFiltros({ ...FILTROS_INICIALES });
  }

  const hayFiltrosActivos = Object.values(filtros).some((v) => v !== "");

  const clientesFiltrados = useMemo(() => {
    return clientes.filter((c) => {
      const coincideNombre = !filtros.nombre || c.nombre.toLowerCase().includes(filtros.nombre.toLowerCase());
      const coincideEmail = !filtros.email || c.email.toLowerCase().includes(filtros.email.toLowerCase());
      const coincidePlan = !filtros.plan || c.plan === filtros.plan;
      const coincideEstado = !filtros.estado || c.estado === filtros.estado;
      const coincidePago = !filtros.pago || c.pago === filtros.pago;
      return coincideNombre && coincideEmail && coincidePlan && coincideEstado && coincidePago;
    });
  }, [clientes, filtros]);

  const clientesPaginados = useMemo(() => {
    const inicio = (paginaActual - 1) * porPagina;
    return clientesFiltrados.slice(inicio, inicio + porPagina);
  }, [clientesFiltrados, paginaActual, porPagina]);

  const inputClasses = "w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500";
  const selectClasses = "w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500";
  const labelClasses = "block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Clientes</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Gestión de clientes del ISP
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          Nuevo Cliente
        </button>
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
          {filtrosAbiertos ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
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
                <label className={labelClasses}>Plan</label>
                <select
                  value={borradorFiltros.plan}
                  onChange={(e) => setBorradorFiltro("plan", e.target.value)}
                  className={selectClasses}
                >
                  <option value="">Todos</option>
                  {PLANES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClasses}>Estado</label>
                <select
                  value={borradorFiltros.estado}
                  onChange={(e) => setBorradorFiltro("estado", e.target.value)}
                  className={selectClasses}
                >
                  <option value="">Todos</option>
                  {ESTADOS.map((e) => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClasses}>Pago</label>
                <select
                  value={borradorFiltros.pago}
                  onChange={(e) => setBorradorFiltro("pago", e.target.value)}
                  className={selectClasses}
                >
                  <option value="">Todos</option>
                  {PAGOS.map((p) => (
                    <option key={p} value={p}>{p}</option>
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
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Plan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Pago
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {clientesPaginados.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                    No se encontraron clientes con los filtros aplicados.
                  </td>
                </tr>
              ) : (
                clientesPaginados.map((cliente) => (
                  <tr key={cliente.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {cliente.nombre}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {cliente.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {cliente.plan}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          cliente.estado === "Activo"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                        }`}
                      >
                        {cliente.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          cliente.pago === "Al día"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                        }`}
                      >
                        {cliente.pago}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-blue-600 dark:text-blue-400 hover:underline">
                        Ver detalles
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <TablePagination
          total={clientesFiltrados.length}
          paginaActual={paginaActual}
          porPagina={porPagina}
          onPaginaChange={setPagina}
          onPorPaginaChange={setPorPagina}
        />
      </div>
    </div>
  );
}
