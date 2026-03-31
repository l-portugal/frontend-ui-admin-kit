import { create } from "zustand";
import type { Grupo } from "../../domain/entities/Grupo";
import { FILTROS_GRUPOS_INICIALES, type FiltrosGrupo } from "../../domain/entities/Grupo";
import type { CreateGrupoData, UpdateGrupoData } from "../../domain/repositories/IGrupoRepository";
import { MockGrupoRepository } from "../../infrastructure/repositories/MockGrupoRepository";
import { GetGrupos } from "../../application/use-cases/GetGrupos";
import { CreateGrupo } from "../../application/use-cases/CreateGrupo";
import { UpdateGrupo } from "../../application/use-cases/UpdateGrupo";

const repo = new MockGrupoRepository();
const getGrupos = new GetGrupos(repo);
const createGrupoUseCase = new CreateGrupo(repo);
const updateGrupoUseCase = new UpdateGrupo(repo);

interface GruposState {
  grupos: Grupo[];
  loading: boolean;
  error: string | null;
  filtros: FiltrosGrupo;
  fetchGrupos: () => Promise<void>;
  createGrupo: (data: CreateGrupoData) => Promise<Grupo | null>;
  updateGrupo: (id: number, data: UpdateGrupoData) => Promise<Grupo | null>;
  setFiltros: (filtros: Partial<FiltrosGrupo>) => void;
  limpiarFiltros: () => void;
}

export const useGruposStore = create<GruposState>((set, get) => ({
  grupos: [],
  loading: false,
  error: null,
  filtros: { ...FILTROS_GRUPOS_INICIALES },

  fetchGrupos: async () => {
    set({ loading: true, error: null });
    try {
      const list = await getGrupos.execute();
      set({ grupos: list });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al cargar grupos",
      });
    } finally {
      set({ loading: false });
    }
  },

  createGrupo: async (data) => {
    set({ loading: true, error: null });
    try {
      const created = await createGrupoUseCase.execute(data);
      set((s) => ({ grupos: [...s.grupos, created] }));
      return created;
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al crear grupo",
      });
      return null;
    } finally {
      set({ loading: false });
    }
  },

  updateGrupo: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const updated = await updateGrupoUseCase.execute(id, data);
      if (updated) {
        set((s) => ({
          grupos: s.grupos.map((g) => (g.id === id ? updated : g)),
        }));
        return updated;
      }
      return null;
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al actualizar grupo",
      });
      return null;
    } finally {
      set({ loading: false });
    }
  },

  setFiltros: (filtros) => {
    set((s) => ({ filtros: { ...s.filtros, ...filtros } }));
  },

  limpiarFiltros: () => {
    set({ filtros: { ...FILTROS_GRUPOS_INICIALES } });
  },
}));
