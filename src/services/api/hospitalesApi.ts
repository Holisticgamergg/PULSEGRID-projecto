import { Hospital } from '../../types';
import { MOCK_HOSPITALES } from '../../constants/mockData';

export async function getHospitales(): Promise<Hospital[]> {
  // Mock: returns local data
  return MOCK_HOSPITALES;
}

export async function patchOcupacionHospital(
  _hospitalId: number,
  _camasOcupadas: number,
): Promise<void> {
  // Mock: simulate a small network delay, always succeeds
  await new Promise((r) => setTimeout(r, 200));
}
