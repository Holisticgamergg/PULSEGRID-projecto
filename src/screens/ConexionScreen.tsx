import { useEffect } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { ServerConfigForm } from '../features/conexion/ServerConfigForm';
import { storageService } from '../services/storage/storageService';
import { useConexionStore } from '../store/conexionStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Conexion'>;

export function ConexionScreen({ navigation }: Props) {
  const setServerUrl = useConexionStore((s) => s.setServerUrl);

  useEffect(() => {
    storageService.loadServerUrl().then((saved) => {
      if (saved) setServerUrl(saved);
    });
  }, [setServerUrl]);

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <ServerConfigForm
          onConnected={() => navigation.replace('Dashboard')}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
});
