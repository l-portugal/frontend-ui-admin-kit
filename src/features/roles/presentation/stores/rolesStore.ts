import { create } from "zustand";
import type { Rol } from "../../domain/entities/Rol";
import { FILTROS_ROLES_INICIALES, type FiltrosRol } from "../../domain/entities/Rol";
import type { CreateRolData, UpdateRolData } from "../../domain/repositories/IRolRepository";
import { MockRolRepository } from "../../infrastructure/repositories/MockRolRepository";
import { GetRoles } from "../../application/use-cases/GetRoles";
import { CreateRol } from "../../application/use-cases/CreateRol";
import { UpdateRol } from "../../application/use-cases/UpdateRol";

const repo = new MockRolRepository();
const getRoles = new GetRoles(repo);
const createRolUseCase = new CreateRol(repo);
const updateRolUseCase = new UpdateRol(repo);

interface RolesState {
  roles: Rol[];
  loading: boolean;
  error: string | null;
  filtros: FiltrosRol;
  fetchRoles: () => Promise<void>;
  createRol: (data: CreateRolData) => Promise<Rol | null>;
  updateRol: (id: number, data: UpdateRolData) => Promise<Rol | null>;
  setFiltros: (filtros: Partial<FiltrosRol>) => void;
  limpiarFiltros: () => void;
}

export const useRolesStore = create<RolesState>((set, get) => ({
  roles: [],
  loading: false,
  error: null,
  filtros: { ...FILTROS_ROLES_INICIALES },

  fetchRoles: async () => {
    set({ loading: true, error: null });
    try {
      const list = await getRoles.execute();
      set({ roles: list });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al cargar roles",
      });
    } finally {
      set({ loading: false });
    }
  },

  createRol: async (data) => {
    set({ loading: true, error: null });
    try {
      const created = await createRolUseCase.execute(data);
      set((s) => ({ roles: [...s.roles, created] }));
      return created;
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al crear rol",
      });
      return null;
    } finally {
      set({ loading: false });
    }
  },

  updateRol: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const updated = await updateRolUseCase.execute(id, data);
      if (updated) {
        set((s) => ({
          roles: s.roles.map((r) => (r.id === id ? updated : r)),
        }));
        return updated;
      }
      return null;
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al actualizar rol",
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
    set({ filtros: { ...FILTROS_ROLES_INICIALES } });
  },
}));
