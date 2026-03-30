import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { COLORS } from '../theme/colors';
import { useStore } from '../state/store';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { user, logout } = useStore();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.brandRow}>
        <Text style={styles.brandIcon}>🛵</Text>
        <Text style={styles.brandText}>MandadosGo</Text>
      </View>
      <Text style={styles.title}>Hola, {user?.name ?? 'Usuario'}</Text>
      <Text style={styles.subtitle}>¿Qué necesitas hoy?</Text>

      <View style={styles.grid}>
        <ServiceCard
          title="Hacer mandado"
          subtitle="Compras y diligencias"
          icon="cart"
          color="#FFD166"
          onPress={() => navigation.navigate('NewOrder')}
        />
        <ServiceCard
          title="Enviar paquete"
          subtitle="Entrega rápida"
          icon="cube"
          color="#90E0EF"
          onPress={() => navigation.navigate('NewOrder')}
        />
      </View>

      <View style={{ height: 12 }} />
      <Button title="Historial" variant="secondary" onPress={() => navigation.navigate('History')} />
      <View style={{ height: 10 }} />
      <Button title="Perfil" variant="accent" onPress={() => navigation.navigate('Profile')} />
      <View style={{ height: 10 }} />
      <Button
        title="Cerrar sesión"
        variant="ghost"
        onPress={() => {
          logout();
          navigation.replace('Login');
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: COLORS.surface,
    flexGrow: 1,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  brandIcon: { fontSize: 24 },
  brandText: { fontSize: 22, fontWeight: '900', color: COLORS.primary },
  title: { fontSize: 28, fontWeight: '900', color: COLORS.text },
  subtitle: { marginTop: 6, color: COLORS.muted, fontWeight: '700', marginBottom: 14 },
  grid: { flexDirection: 'row', gap: 12 },
});
