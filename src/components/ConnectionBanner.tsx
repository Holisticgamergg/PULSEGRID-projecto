import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useConexionStore } from '../store/conexionStore';

export function ConnectionBanner() {
  const isConnected = useConexionStore((s) => s.isConnected);
  const isConnecting = useConexionStore((s) => s.isConnecting);

  if (isConnected) {
    return (
      <View style={[styles.banner, styles.connected]}>
        <View style={[styles.dot, styles.dotConnected]} />
        <Text variant="labelSmall" style={styles.textConnected}>
          Conectado
        </Text>
      </View>
    );
  }

  if (isConnecting) {
    return (
      <View style={[styles.banner, styles.connecting]}>
        <View style={[styles.dot, styles.dotConnecting]} />
        <Text variant="labelSmall" style={styles.textConnecting}>
          Conectando…
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.banner, styles.disconnected]}>
      <View style={[styles.dot, styles.dotDisconnected]} />
      <Text variant="labelSmall" style={styles.textDisconnected}>
        Sin conexión — Simulación deshabilitada
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    gap: 8,
  },
  connected: {
    backgroundColor: '#1b5e20',
  },
  connecting: {
    backgroundColor: '#e65100',
  },
  disconnected: {
    backgroundColor: '#b71c1c',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotConnected: { backgroundColor: '#69f0ae' },
  dotConnecting: { backgroundColor: '#ffd54f' },
  dotDisconnected: { backgroundColor: '#ff8a80' },
  textConnected: { color: '#c8e6c9' },
  textConnecting: { color: '#ffe0b2' },
  textDisconnected: { color: '#ffcdd2' },
});
