import { create } from 'zustand';
import { Ambulancia, EstadoAmbulancia } from '../types';
import { MOCK_AMBULANCIAS } from '../constants/mockData';

interface AmbulanciaStore {
  ambulancias: Ambulancia[];
  isLoading: boolean;
  error: string | null;
  setAmbulancias: (a: Ambulancia[]) => void;
  updateEstado: (id: number, estado: EstadoAmbulancia) => void;
  setLoading: (v: boolean) => void;
  setError: (e: string | null) => void;
}

export const useAmbulanciaStore = create<AmbulanciaStore>((set) => ({
  ambulancias: MOCK_AMBULANCIAS,
  isLoading: false,
  error: null,
  setAmbulancias: (ambulancias) => set({ ambulancias }),
  updateEstado: (id, estado) =>
    set((state) => ({
      ambulancias: state.ambulancias.map((a) =>
        a.id === id ? { ...a, estado } : a,
      ),
    })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
