export interface Hospital {
  id: number;
  nombre: string;
  camas_ocupadas: number;
  capacidad_total: number;
}

export type EstadoAmbulancia = 'disponible' | 'en_ruta' | 'fuera_servicio';

export interface Ambulancia {
  id: number;
  codigo: string;
  estado: EstadoAmbulancia;
}

export type TipoIncidente = 'paro_cardiaco' | 'choque' | 'trauma';

export interface WSMessage<T = unknown> {
  event: string;
  timestamp: string;
  payload: T;
}

export interface WSAckPayload {
  success: boolean;
  message: string;
}

export interface WSErrorPayload {
  code: string;
  message: string;
}
