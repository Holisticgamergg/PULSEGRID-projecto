import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Surface, Text } from 'react-native-paper';
import Slider from '@react-native-community/slider';
import { Hospital } from '../../types';
import { useHospitalesStore } from '../../store/hospitalesStore';

interface Props {
  hospital: Hospital;
}

export function HospitalCard({ hospital }: Props) {
  const updateCamasOcupadas = useHospitalesStore((s) => s.updateCamasOcupadas);

  const [localCamas, setLocalCamas] = useState(hospital.camas_ocupadas);

  useEffect(() => {
    setLocalCamas(hospital.camas_ocupadas);
  }, [hospital.camas_ocupadas]);

  const handleSliderChange = (value: number) => {
    const camas = Math.round(value);
    setLocalCamas(camas);
  };

  const handleSlidingComplete = (value: number) => {
    const camas = Math.round(value);
    updateCamasOcupadas(hospital.id, camas);
  };

  const pct =
    hospital.capacidad_total > 0
      ? Math.round((localCamas / hospital.capacidad_total) * 100)
      : 0;

  const ocupacionColor =
    pct >= 90 ? '#e53935' : pct >= 70 ? '#f9a825' : '#43a047';

  return (
    <Surface style={styles.card} elevation={1}>
      <View style={styles.header}>
        <Text variant="titleSmall" style={styles.nombre} numberOfLines={1}>
          {hospital.nombre}
        </Text>
        <View style={[styles.pctBadge, { backgroundColor: ocupacionColor + '20' }]}>
          <Text variant="bodySmall" style={[styles.pct, { color: ocupacionColor }]}>
            {pct}%
          </Text>
        </View>
      </View>

      <Text variant="bodySmall" style={styles.camasLabel}>
        {localCamas} camas ocupadas de {hospital.capacidad_total}
      </Text>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={hospital.capacidad_total}
        step={1}
        value={localCamas}
        onValueChange={handleSliderChange}
        onSlidingComplete={handleSlidingComplete}
        minimumTrackTintColor={ocupacionColor}
        maximumTrackTintColor="#e0e0e0"
        thumbTintColor={ocupacionColor}
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  nombre: {
    color: '#1a1a2e',
    flex: 1,
    marginRight: 8,
    fontWeight: '600',
  },
  pctBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  pct: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  camasLabel: {
    color: '#757575',
    marginBottom: 6,
  },
  slider: {
    width: '100%',
    height: 36,
  },
});
