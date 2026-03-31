import { create } from "zustand";
import type { Usuario } from "../../domain/entities/Usuario";
import { FILTROS_INICIALES, type FiltrosUsuario } from "../../domain/entities/Usuario";
import type { CreateUsuarioData, UpdateUsuarioData } from "../../domain/repositories/IUsuarioRepository";
import { MockUsuarioRepository } from "../../infrastructure/repositories/MockUsuarioRepository";
import { GetUsuarios } from "../../application/use-cases/GetUsuarios";
import { CreateUsuario } from "../../application/use-cases/CreateUsuario";
import { UpdateUsuario } from "../../application/use-cases/UpdateUsuario";

const repo = new MockUsuarioRepository();
const getUsuarios = new GetUsuarios(repo);
const createUsuarioUseCase = new CreateUsuario(repo);
const updateUsuarioUseCase = new UpdateUsuario(repo);

interface UsuariosState {
  usuarios: Usuario[];
  loading: boolean;
  error: string | null;
  filtros: FiltrosUsuario;
  fetchUsuarios: () => Promise<void>;
  createUsuario: (data: CreateUsuarioData) => Promise<Usuario | null>;
  updateUsuario: (id: number, data: UpdateUsuarioData) => Promise<Usuario | null>;
  setFiltros: (filtros: Partial<FiltrosUsuario>) => void;
  limpiarFiltros: () => void;
}

export const useUsuariosStore = create<UsuariosState>((set, get) => ({
  usuarios: [],
  loading: false,
  error: null,
  filtros: { ...FILTROS_INICIALES },

  fetchUsuarios: async () => {
    set({ loading: true, error: null });
    try {
      const list = await getUsuarios.execute();
      set({ usuarios: list });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al cargar usuarios",
      });
    } finally {
      set({ loading: false });
    }
  },

  createUsuario: async (data) => {
    set({ loading: true, error: null });
    try {
      const created = await createUsuarioUseCase.execute(data);
      set((s) => ({ usuarios: [...s.usuarios, created] }));
      return created;
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al crear usuario",
      });
      return null;
    } finally {
      set({ loading: false });
    }
  },

  updateUsuario: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const updated = await updateUsuarioUseCase.execute(id, data);
      if (updated) {
        set((s) => ({
          usuarios: s.usuarios.map((u) => (u.id === id ? updated : u)),
        }));
        return updated;
      }
      return null;
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al actualizar usuario",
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
    set({ filtros: { ...FILTROS_INICIALES } });
  },
}));
