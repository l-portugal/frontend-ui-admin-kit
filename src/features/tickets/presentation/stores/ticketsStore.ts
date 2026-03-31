import { create } from "zustand";
import type { Ticket } from "../../domain/entities/Ticket";
import type { FiltroEstadoTicket } from "../../domain/entities/Ticket";
import { MockTicketRepository } from "../../infrastructure/repositories/MockTicketRepository";
import { GetTickets } from "../../application/use-cases/GetTickets";

const repo = new MockTicketRepository();
const getTickets = new GetTickets(repo);

interface TicketsState {
  tickets: Ticket[];
  loading: boolean;
  error: string | null;
  filtroEstado: FiltroEstadoTicket;
  fetchTickets: () => Promise<void>;
  setFiltroEstado: (filtro: FiltroEstadoTicket) => void;
}

export const useTicketsStore = create<TicketsState>((set) => ({
  tickets: [],
  loading: false,
  error: null,
  filtroEstado: "todos",

  fetchTickets: async () => {
    set({ loading: true, error: null });
    try {
      const list = await getTickets.execute();
      set({ tickets: list });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al cargar tickets",
      });
    } finally {
      set({ loading: false });
    }
  },

  setFiltroEstado: (filtro) => set({ filtroEstado: filtro }),
}));
