import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import { COLORS } from '../theme/colors';
import { OrderService, useStore } from '../state/store';

type Props = NativeStackScreenProps<RootStackParamList, 'NewOrder'>;

export default function NewOrderScreen({ navigation }: Props) {
  const { createOrder } = useStore();
  const [service, setService] = useState<OrderService>('Hacer mandado');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [notes, setNotes] = useState('');

  const openRouteInMaps = async () => {
    if (!pickup.trim() || !dropoff.trim()) return;
    const origin = encodeURIComponent(pickup.trim());
    const destination = encodeURIComponent(dropoff.trim());
    const url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
    await Linking.openURL(url);
  };

  const submit = () => {
    const order = createOrder({
      service,
      pickup: pickup || 'Punto de recogida',
      dropoff: dropoff || 'Punto de entrega',
      notes,
      price: 15000,
    });
    if (order) navigation.navigate('Payments');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Nuevo pedido</Text>
      <Card>
        <Input label="Servicio" value={service} onChangeText={(t) => setService((t as OrderService) || 'Hacer mandado')} />
        <View style={{ height: 10 }} />
        <Input label="Recoger en" value={pickup} onChangeText={setPickup} placeholder="Dirección de recogida" />
        <View style={{ height: 10 }} />
        <Input label="Entregar en" value={dropoff} onChangeText={setDropoff} placeholder="Dirección de entrega" />
        <View style={{ height: 8 }} />
        <Button title="Ver ruta en mapa" variant="secondary" onPress={openRouteInMaps} />
        <View style={{ height: 10 }} />
        <Input label="Notas" value={notes} onChangeText={setNotes} placeholder="Instrucciones para el mensajero" />
        <View style={{ height: 16 }} />
        <Button title="Continuar a pago" onPress={submit} />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: COLORS.surface, flexGrow: 1 },
  title: { fontSize: 26, fontWeight: '900', color: COLORS.text, marginBottom: 12 },
});
