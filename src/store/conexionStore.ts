import { create } from 'zustand';

interface ConexionStore {
  serverUrl: string;
  isConnected: boolean;
  isConnecting: boolean;
  setServerUrl: (url: string) => void;
  setConnected: (v: boolean) => void;
  setConnecting: (v: boolean) => void;
  reset: () => void;
}

export const useConexionStore = create<ConexionStore>((set) => ({
  serverUrl: 'http://demo-local',
  isConnected: true,
  isConnecting: false,
  setServerUrl: (serverUrl) => set({ serverUrl }),
  setConnected: (isConnected) => set({ isConnected, isConnecting: false }),
  setConnecting: (isConnecting) => set({ isConnecting }),
  reset: () =>
    set({ serverUrl: 'http://demo-local', isConnected: true, isConnecting: false }),
}));
