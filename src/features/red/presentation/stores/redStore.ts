import { create } from "zustand";
import type { Nodo, EstadisticaRed } from "../../domain/entities/Red";
import { MockRedRepository } from "../../infrastructure/repositories/MockRedRepository";
import { GetRed } from "../../application/use-cases/GetRed";

const repo = new MockRedRepository();
const getRed = new GetRed(repo);

interface RedState {
  nodos: Nodo[];
  estadisticas: EstadisticaRed[];
  loading: boolean;
  error: string | null;
  fetchRed: () => Promise<void>;
}

export const useRedStore = create<RedState>((set) => ({
  nodos: [],
  estadisticas: [],
  loading: false,
  error: null,

  fetchRed: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getRed.execute();
      set({ nodos: data.nodos, estadisticas: data.estadisticas });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al cargar datos de red",
      });
    } finally {
      set({ loading: false });
    }
  },
}));
