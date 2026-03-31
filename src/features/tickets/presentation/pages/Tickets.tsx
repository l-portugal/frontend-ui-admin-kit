import { useEffect, useMemo } from "react";
import { TicketIcon, Clock, AlertCircle, CheckCircle, Plus } from "lucide-react";
import { useTicketsStore } from "../stores/ticketsStore";

export function Tickets() {
  const tickets = useTicketsStore((s) => s.tickets);
  const filtroEstado = useTicketsStore((s) => s.filtroEstado);
  const setFiltroEstado = useTicketsStore((s) => s.setFiltroEstado);
  const fetchTickets = useTicketsStore((s) => s.fetchTickets);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const ticketsFiltrados = useMemo(() => {
    if (filtroEstado === "todos") return tickets;
    return tickets.filter((t) => t.estado === filtroEstado);
  }, [tickets, filtroEstado]);

  const abiertos = tickets.filter((t) => t.estado === "Abierto").length;
  const enProgreso = tickets.filter((t) => t.estado === "En progreso").length;
  const resueltos = tickets.filter((t) => t.estado === "Resuelto").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Tickets de Soporte</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Gestión de solicitudes y reportes
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          Nuevo Ticket
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{abiertos}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Abiertos</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{enProgreso}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">En progreso</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{resueltos}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Resueltos (hoy)</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
              <TicketIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">2.5h</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Tiempo promedio</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex gap-2">
            <button
              onClick={() => setFiltroEstado("todos")}
              className={`px-4 py-2 rounded-lg text-sm ${
                filtroEstado === "todos"
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFiltroEstado("Abierto")}
              className={`px-4 py-2 rounded-lg text-sm ${
                filtroEstado === "Abierto"
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              Abiertos
            </button>
            <button
              onClick={() => setFiltroEstado("En progreso")}
              className={`px-4 py-2 rounded-lg text-sm ${
                filtroEstado === "En progreso"
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              En progreso
            </button>
            <button
              onClick={() => setFiltroEstado("Resuelto")}
              className={`px-4 py-2 rounded-lg text-sm ${
                filtroEstado === "Resuelto"
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              Resueltos
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {ticketsFiltrados.map((ticket) => (
            <div key={ticket.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      #{ticket.id}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        ticket.prioridad === "Alta"
                          ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                          : ticket.prioridad === "Media"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400"
                      }`}
                    >
                      {ticket.prioridad}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        ticket.estado === "Abierto"
                          ? "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400"
                          : ticket.estado === "En progreso"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                          : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                      }`}
                    >
                      {ticket.estado}
                    </span>
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    {ticket.titulo}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Cliente: {ticket.cliente}
                  </p>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">{ticket.tiempo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
