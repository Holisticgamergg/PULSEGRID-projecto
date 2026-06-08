import { useCallback } from 'react';
import { getAmbulancias } from '../services/api/ambulanciasApi';
import { useAmbulanciaStore } from '../store/ambulanciasStore';

export function useAmbulancias() {
  const { ambulancias, isLoading, error, setAmbulancias, setLoading, setError } =
    useAmbulanciaStore();

  const fetchAmbulancias = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAmbulancias();
      setAmbulancias(data);
    } catch {
      setError('No se pudo cargar la lista de ambulancias');
    } finally {
      setLoading(false);
    }
  }, [setAmbulancias, setLoading, setError]);

  return { ambulancias, isLoading, error, fetchAmbulancias };
}
