import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { TipoIncidente } from '../../types';
import { TIPOS_INCIDENTE, INCIDENTE_LABELS } from '../../constants';
import { postSimularIncidente } from '../../services/api/incidentesApi';
import { useSnackbarStore } from '../../store/snackbarStore';

const INCIDENTE_ICONS: Record<TipoIncidente, string> = {
  paro_cardiaco: '🫀',
  choque: '🚗',
  trauma: '🚑',
};

export function IncidentesBotones() {
  const showSnackbar = useSnackbarStore((s) => s.show);
  const [pendingTipo, setPendingTipo] = useState<TipoIncidente | null>(null);

  const handleSimular = async (tipo: TipoIncidente) => {
    if (pendingTipo !== null) return;
    setPendingTipo(tipo);
    try {
      await postSimularIncidente(tipo);
      showSnackbar(`✓ Incidente "${INCIDENTE_LABELS[tipo]}" enviado`);
    } catch {
      showSnackbar(`✗ No se pudo simular: ${INCIDENTE_LABELS[tipo]}`);
    } finally {
      setPendingTipo(null);
    }
  };

  return (
    <View style={styles.container}>
      {TIPOS_INCIDENTE.map((tipo) => (
        <Button
          key={tipo}
          mode="contained"
          onPress={() => handleSimular(tipo)}
          disabled={pendingTipo !== null}
          loading={pendingTipo === tipo}
          style={styles.boton}
          contentStyle={styles.botonContent}
          buttonColor="#d32f2f"
          textColor="#ffffff"
          icon={() => null}
        >
          {INCIDENTE_ICONS[tipo]}  {INCIDENTE_LABELS[tipo]}
        </Button>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  boton: {
    borderRadius: 10,
  },
  botonContent: {
    paddingVertical: 6,
  },
});
