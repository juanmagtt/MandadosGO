import React from 'react';
import { View, Text, StyleSheet, Linking } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import { COLORS } from '../theme/colors';
import { useStore } from '../state/store';

export default function MapTrackingScreen() {
  const { currentOrder } = useStore();

  const openRoute = async () => {
    if (!currentOrder) return;
    const origin = encodeURIComponent(currentOrder.pickup);
    const destination = encodeURIComponent(currentOrder.dropoff);
    const url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
    await Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seguimiento en mapa</Text>
      <Text style={styles.subtitle}>Revisa la ruta estimada de tu mandado</Text>

      <Card style={styles.card}>
        <Text style={styles.label}>Origen</Text>
        <Text style={styles.value}>{currentOrder?.pickup ?? 'Sin origen'}</Text>
        <View style={{ height: 8 }} />
        <Text style={styles.label}>Destino</Text>
        <Text style={styles.value}>{currentOrder?.dropoff ?? 'Sin destino'}</Text>
        <View style={{ height: 8 }} />
        <Text style={styles.label}>Estado</Text>
        <Text style={styles.value}>{currentOrder?.status ?? 'Creado'}</Text>
        <View style={{ height: 14 }} />
        <Button title="Abrir ruta en mapa" onPress={openRoute} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface, padding: 18, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '900', color: COLORS.text, marginBottom: 4 },
  subtitle: { marginBottom: 12, color: COLORS.muted, fontWeight: '600' },
  card: { padding: 16 },
  label: { color: COLORS.muted, fontWeight: '700', marginBottom: 4 },
  value: { color: COLORS.text, fontWeight: '700' },
});
