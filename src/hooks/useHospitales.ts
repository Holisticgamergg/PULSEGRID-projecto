import { useCallback } from 'react';
import { getHospitales } from '../services/api/hospitalesApi';
import { useHospitalesStore } from '../store/hospitalesStore';

export function useHospitales() {
  const { hospitales, isLoading, error, setHospitales, setLoading, setError } =
    useHospitalesStore();

  const fetchHospitales = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getHospitales();
      setHospitales(data);
    } catch {
      setError('No se pudo cargar la lista de hospitales');
    } finally {
      setLoading(false);
    }
  }, [setHospitales, setLoading, setError]);

  return { hospitales, isLoading, error, fetchHospitales };
}
