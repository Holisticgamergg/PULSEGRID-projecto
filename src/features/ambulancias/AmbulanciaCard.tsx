import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Surface, Text, Button } from 'react-native-paper';
import { Ambulancia, EstadoAmbulancia } from '../../types';
import {
  ESTADOS_AMBULANCIA,
  ESTADO_AMBULANCIA_LABELS,
} from '../../constants';
import { patchEstadoAmbulancia } from '../../services/api/ambulanciasApi';
import { useAmbulanciaStore } from '../../store/ambulanciasStore';
import { useSnackbarStore } from '../../store/snackbarStore';

const ESTADO_COLORS: Record<EstadoAmbulancia, string> = {
  disponible: '#43a047',
  en_ruta: '#f9a825',
  fuera_servicio: '#e53935',
};

interface Props {
  ambulancia: Ambulancia;
}

export function AmbulanciaCard({ ambulancia }: Props) {
  const updateEstado = useAmbulanciaStore((s) => s.updateEstado);
  const showSnackbar = useSnackbarStore((s) => s.show);
  const [pending, setPending] = useState(false);

  const handleEstadoChange = async (nuevoEstado: EstadoAmbulancia) => {
    if (nuevoEstado === ambulancia.estado || pending) return;
    setPending(true);
    const prevEstado = ambulancia.estado;
    // Optimistic update
    updateEstado(ambulancia.id, nuevoEstado);
    try {
      await patchEstadoAmbulancia(ambulancia.id, nuevoEstado);
      showSnackbar(`✓ ${ambulancia.codigo} → ${ESTADO_AMBULANCIA_LABELS[nuevoEstado]}`);
    } catch {
      updateEstado(ambulancia.id, prevEstado);
      showSnackbar(`✗ No se pudo cambiar el estado de ${ambulancia.codigo}`);
    } finally {
      setPending(false);
    }
  };

  return (
    <Surface style={styles.card} elevation={1}>
      <View style={styles.header}>
        <Text variant="titleSmall" style={styles.codigo}>
          {ambulancia.codigo}
        </Text>
        <View style={[
          styles.estadoChip,
          { backgroundColor: ESTADO_COLORS[ambulancia.estado] + '20' },
        ]}>
          <View style={[styles.chipDot, { backgroundColor: ESTADO_COLORS[ambulancia.estado] }]} />
          <Text
            variant="labelSmall"
            style={[styles.estadoText, { color: ESTADO_COLORS[ambulancia.estado] }]}
          >
            {ESTADO_AMBULANCIA_LABELS[ambulancia.estado]}
          </Text>
        </View>
      </View>

      <View style={styles.botones}>
        {ESTADOS_AMBULANCIA.map((estado) => (
          <Button
            key={estado}
            mode={ambulancia.estado === estado ? 'contained' : 'outlined'}
            onPress={() => handleEstadoChange(estado)}
            disabled={pending}
            compact
            style={styles.boton}
            labelStyle={styles.botonLabel}
            buttonColor={
              ambulancia.estado === estado
                ? ESTADO_COLORS[estado]
                : undefined
            }
            textColor={
              ambulancia.estado === estado
                ? '#ffffff'
                : ESTADO_COLORS[estado]
            }
          >
            {ESTADO_AMBULANCIA_LABELS[estado]}
          </Button>
        ))}
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  codigo: {
    color: '#1a1a2e',
    fontWeight: 'bold',
  },
  estadoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 5,
  },
  chipDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  estadoText: {
    fontWeight: 'bold',
  },
  botones: {
    flexDirection: 'row',
    gap: 6,
  },
  boton: {
    flex: 1,
    borderRadius: 8,
  },
  botonLabel: {
    fontSize: 10,
  },
});
