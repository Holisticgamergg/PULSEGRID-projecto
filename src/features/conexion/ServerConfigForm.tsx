import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, TextInput, Button, HelperText } from 'react-native-paper';
import { useConexionStore } from '../../store/conexionStore';
import { storageService } from '../../services/storage/storageService';
import { normalizeHttpUrl } from '../../utils/url';

interface Props {
  onConnected: () => void;
}

export function ServerConfigForm({ onConnected }: Props) {
  const { serverUrl, setServerUrl } = useConexionStore();

  const [address, setAddress] = useState(
    serverUrl.replace(/^https?:\/\//, '') || '',
  );
  const [addressError, setAddressError] = useState('');

  const handleConnect = async () => {
    if (!address.trim()) {
      setAddressError('Ingresá la dirección del servidor');
      return;
    }
    setAddressError('');

    const httpUrl = normalizeHttpUrl(address.trim());
    setServerUrl(httpUrl);
    await storageService.saveServerUrl(httpUrl);
    onConnected();
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        PulseGrid
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Simulador de Hardware
      </Text>

      <View style={styles.form}>
        <TextInput
          label="Servidor (IP:puerto)"
          value={address}
          onChangeText={setAddress}
          placeholder="192.168.1.100:8080"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          mode="outlined"
          style={styles.input}
          error={!!addressError}
        />
        {!!addressError && (
          <HelperText type="error">{addressError}</HelperText>
        )}

        <Button
          mode="contained"
          onPress={handleConnect}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Conectar
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  title: {
    color: '#e53935',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    color: '#9fa8da',
    textAlign: 'center',
    marginBottom: 32,
  },
  form: {
    gap: 4,
  },
  input: {
    backgroundColor: '#1a1e3c',
  },
  button: {
    marginTop: 16,
  },
  buttonContent: {
    paddingVertical: 6,
  },
});
