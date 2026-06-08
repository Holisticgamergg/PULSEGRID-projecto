import { Ambulancia, EstadoAmbulancia } from '../../types';
import { MOCK_AMBULANCIAS } from '../../constants/mockData';

export async function getAmbulancias(): Promise<Ambulancia[]> {
  // Mock: returns local data
  return MOCK_AMBULANCIAS;
}

export async function patchEstadoAmbulancia(
  _ambulanciaId: number,
  _estado: EstadoAmbulancia,
): Promise<void> {
  // Mock: simulate a small network delay, always succeeds
  await new Promise((r) => setTimeout(r, 300));
}
