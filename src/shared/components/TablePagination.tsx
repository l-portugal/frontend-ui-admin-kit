import { ChevronLeft, ChevronRight } from "lucide-react";

const OPCIONES_POR_PAGINA = [5, 10, 25, 50];

interface TablePaginationProps {
  total: number;
  paginaActual: number;
  porPagina: number;
  onPaginaChange: (pagina: number) => void;
  onPorPaginaChange: (porPagina: number) => void;
}

export function TablePagination({
  total,
  paginaActual,
  porPagina,
  onPaginaChange,
  onPorPaginaChange,
}: TablePaginationProps) {
  const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
  const desde = total === 0 ? 0 : (paginaActual - 1) * porPagina + 1;
  const hasta = Math.min(paginaActual * porPagina, total);

  return (
    <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Mostrando <span className="font-medium text-gray-900 dark:text-white">{desde}</span> a{" "}
          <span className="font-medium text-gray-900 dark:text-white">{hasta}</span> de{" "}
          <span className="font-medium text-gray-900 dark:text-white">{total}</span> resultados
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="por-pagina" className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
            Mostrar:
          </label>
          <select
            id="por-pagina"
            value={porPagina}
            onChange={(e) => {
              onPorPaginaChange(Number(e.target.value));
              onPaginaChange(1);
            }}
            className="px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {OPCIONES_POR_PAGINA.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPaginaChange(Math.max(1, paginaActual - 1))}
          disabled={paginaActual <= 1}
          className="flex items-center gap-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent dark:disabled:hover:bg-transparent"
        >
          <ChevronLeft className="w-4 h-4" />
          Anterior
        </button>
        <button
          type="button"
          onClick={() => onPaginaChange(Math.min(totalPaginas, paginaActual + 1))}
          disabled={paginaActual >= totalPaginas}
          className="flex items-center gap-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent dark:disabled:hover:bg-transparent"
        >
          Siguiente
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
