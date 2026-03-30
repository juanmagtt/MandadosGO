import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import Card from '../components/Card';
import { useStore } from '../state/store';

export default function ProfileScreen() {
  const { user } = useStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Card>
        <Text style={styles.label}>Nombre</Text>
        <Text style={styles.value}>{user?.name ?? '-'}</Text>
        <View style={{ height: 8 }} />
        <Text style={styles.label}>Teléfono</Text>
        <Text style={styles.value}>{user?.phone ?? '-'}</Text>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface, padding: 18 },
  title: { fontSize: 26, fontWeight: '900', color: COLORS.text, marginBottom: 12 },
  label: { color: COLORS.muted, fontWeight: '700' },
  value: { color: COLORS.text, fontSize: 16, fontWeight: '800', marginTop: 4 },
});
