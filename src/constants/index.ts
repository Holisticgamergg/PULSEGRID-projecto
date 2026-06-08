import { EstadoAmbulancia, TipoIncidente } from '../types';

export const WS_EVENTS = {
  HOSPITAL_OCUPACION: 'hospital.ocupacion.actualizada',
  AMBULANCIA_ESTADO: 'ambulancia.estado.actualizado',
  INCIDENTE_SIMULADO: 'incidente.simulado',
  ACK: 'ack',
  ERROR: 'error',
} as const;

export const ESTADOS_AMBULANCIA: EstadoAmbulancia[] = [
  'disponible',
  'en_ruta',
  'fuera_servicio',
];

export const ESTADO_AMBULANCIA_LABELS: Record<EstadoAmbulancia, string> = {
  disponible: 'Disponible',
  en_ruta: 'En Ruta',
  fuera_servicio: 'Fuera de Servicio',
};

export const TIPOS_INCIDENTE: TipoIncidente[] = [
  'paro_cardiaco',
  'choque',
  'trauma',
];

export const INCIDENTE_LABELS: Record<TipoIncidente, string> = {
  paro_cardiaco: 'Paro Cardiaco',
  choque: 'Choque',
  trauma: 'Trauma',
};

export const WS_RECONNECT_DELAYS = [1000, 2000, 4000, 8000, 16000];
export const WS_MAX_RETRIES = 5;

// 100ms = max 10 events/second per slider
export const SLIDER_THROTTLE_MS = 100;
