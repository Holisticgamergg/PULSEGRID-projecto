import { Hospital } from '../types';
import { Ambulancia } from '../types';

export const MOCK_HOSPITALES: Hospital[] = [
  { id: 1, nombre: 'Hospital Central Metropolitano', camas_ocupadas: 87, capacidad_total: 120 },
  { id: 2, nombre: 'Hospital del Norte', camas_ocupadas: 42, capacidad_total: 80 },
  { id: 3, nombre: 'Hospital San José', camas_ocupadas: 138, capacidad_total: 150 },
  { id: 4, nombre: 'Clínica del Sur', camas_ocupadas: 12, capacidad_total: 60 },
  { id: 5, nombre: 'Hospital Pediátrico Ángeles', camas_ocupadas: 28, capacidad_total: 45 },
];

export const MOCK_AMBULANCIAS: Ambulancia[] = [
  { id: 1, codigo: 'AMB-001', estado: 'disponible' },
  { id: 2, codigo: 'AMB-002', estado: 'en_ruta' },
  { id: 3, codigo: 'AMB-003', estado: 'fuera_servicio' },
  { id: 4, codigo: 'AMB-004', estado: 'disponible' },
  { id: 5, codigo: 'AMB-005', estado: 'en_ruta' },
  { id: 6, codigo: 'AMB-006', estado: 'disponible' },
];
