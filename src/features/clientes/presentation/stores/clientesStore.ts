import { create } from "zustand";
import type { Cliente } from "../../domain/entities/Cliente";
import { FILTROS_INICIALES, type FiltrosCliente } from "../../domain/entities/Cliente";
import { MockClienteRepository } from "../../infrastructure/repositories/MockClienteRepository";
import { GetClientes } from "../../application/use-cases/GetClientes";

const repo = new MockClienteRepository();
const getClientes = new GetClientes(repo);

interface ClientesState {
  clientes: Cliente[];
  loading: boolean;
  error: string | null;
  filtros: FiltrosCliente;
  paginaActual: number;
  porPagina: number;
  fetchClientes: () => Promise<void>;
  setFiltro: (campo: keyof FiltrosCliente, valor: string) => void;
  setFiltros: (filtros: FiltrosCliente) => void;
  limpiarFiltros: () => void;
  setPagina: (pagina: number) => void;
  setPorPagina: (porPagina: number) => void;
}

export const useClientesStore = create<ClientesState>((set) => ({
  clientes: [],
  loading: false,
  error: null,
  filtros: { ...FILTROS_INICIALES },
  paginaActual: 1,
  porPagina: 10,

  fetchClientes: async () => {
    set({ loading: true, error: null });
    try {
      const list = await getClientes.execute();
      set({ clientes: list });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al cargar clientes",
      });
    } finally {
      set({ loading: false });
    }
  },

  setFiltro: (campo, valor) => {
    set((s) => ({
      filtros: { ...s.filtros, [campo]: valor },
      paginaActual: 1,
    }));
  },

  setFiltros: (filtros) => {
    set({ filtros: { ...filtros }, paginaActual: 1 });
  },

  limpiarFiltros: () => {
    set({ filtros: { ...FILTROS_INICIALES }, paginaActual: 1 });
  },

  setPagina: (pagina) => set({ paginaActual: pagina }),
  setPorPagina: (porPagina) => set({ porPagina, paginaActual: 1 }),
}));
