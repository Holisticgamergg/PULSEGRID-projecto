import { create } from 'zustand';
import { Hospital } from '../types';
import { MOCK_HOSPITALES } from '../constants/mockData';

interface HospitalesStore {
  hospitales: Hospital[];
  isLoading: boolean;
  error: string | null;
  setHospitales: (h: Hospital[]) => void;
  updateCamasOcupadas: (id: number, camas: number) => void;
  setLoading: (v: boolean) => void;
  setError: (e: string | null) => void;
}

export const useHospitalesStore = create<HospitalesStore>((set) => ({
  hospitales: MOCK_HOSPITALES,
  isLoading: false,
  error: null,
  setHospitales: (hospitales) => set({ hospitales }),
  updateCamasOcupadas: (id, camas_ocupadas) =>
    set((state) => ({
      hospitales: state.hospitales.map((h) =>
        h.id === id ? { ...h, camas_ocupadas } : h,
      ),
    })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
