import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, Snackbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HospitalCard } from '../features/hospitales/HospitalCard';
import { AmbulanciaCard } from '../features/ambulancias/AmbulanciaCard';
import { IncidentesBotones } from '../features/incidentes/IncidentesBotones';
import { useHospitalesStore } from '../store/hospitalesStore';
import { useAmbulanciaStore } from '../store/ambulanciasStore';
import { useSnackbarStore } from '../store/snackbarStore';

export function DashboardScreen() {
  const { visible, message, hide } = useSnackbarStore();
  const hospitales = useHospitalesStore((s) => s.hospitales);
  const ambulancias = useAmbulanciaStore((s) => s.ambulancias);

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <Text variant="titleLarge" style={styles.title}>
          PulseGrid Simulador
        </Text>
        <View style={styles.demoBadge}>
          <View style={styles.demoDot} />
          <Text variant="labelSmall" style={styles.demoText}>
            Demo Local
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text variant="labelLarge" style={styles.sectionLabel}>
          HOSPITALES
        </Text>
        {hospitales.map((h) => <HospitalCard key={h.id} hospital={h} />)}

        <Text variant="labelLarge" style={[styles.sectionLabel, styles.sectionLabelSpaced]}>
          AMBULANCIAS
        </Text>
        {ambulancias.map((a) => <AmbulanciaCard key={a.id} ambulancia={a} />)}

        <Text variant="labelLarge" style={[styles.sectionLabel, styles.sectionLabelSpaced]}>
          SIMULAR INCIDENTE
        </Text>
        <IncidentesBotones />
      </ScrollView>

      <Snackbar
        visible={visible}
        onDismiss={hide}
        duration={3500}
        style={styles.snackbar}
      >
        {message}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    color: '#d32f2f',
    fontWeight: 'bold',
  },
  demoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
  },
  demoDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#43a047',
  },
  demoText: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionLabel: {
    color: '#757575',
    letterSpacing: 1.2,
    marginBottom: 8,
    fontWeight: '600',
  },
  sectionLabelSpaced: {
    marginTop: 24,
  },
  snackbar: {
    backgroundColor: '#333',
  },
});
