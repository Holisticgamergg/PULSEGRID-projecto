import { TipoIncidente } from '../../types';

export async function postSimularIncidente(
  _tipo: TipoIncidente,
  _descripcion = 'Simulación manual',
): Promise<void> {
  // Mock: simulate a small network delay, always succeeds
  await new Promise((r) => setTimeout(r, 500));
}
