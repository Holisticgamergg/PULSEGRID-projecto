import { create } from 'zustand';

interface SnackbarStore {
  visible: boolean;
  message: string;
  show: (message: string) => void;
  hide: () => void;
}

export const useSnackbarStore = create<SnackbarStore>((set) => ({
  visible: false,
  message: '',
  show: (message) => set({ visible: true, message }),
  hide: () => set({ visible: false }),
}));
