import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import Button from '../components/Button';
import Card from '../components/Card';
import { COLORS } from '../theme/colors';
import { useStore } from '../state/store';

type Props = NativeStackScreenProps<RootStackParamList, 'Payments'>;

export default function PaymentsScreen({ navigation }: Props) {
  const { setPayment, markPaid } = useStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pago</Text>
      <Card>
        <Button title="Pagar en efectivo" onPress={() => setPayment('cash')} />
        <View style={{ height: 10 }} />
        <Button title="Pagar con tarjeta" variant="secondary" onPress={() => setPayment('card')} />
        <View style={{ height: 10 }} />
        <Button title="Pagar con wallet" variant="accent" onPress={() => setPayment('wallet')} />
        <View style={{ height: 10 }} />
        <Button title="Pagar con Nequi" variant="secondary" onPress={() => setPayment('nequi')} />
        <View style={{ height: 16 }} />
        <Button
          title="Confirmar pago"
          onPress={() => {
            markPaid();
            navigation.navigate('MapTracking');
          }}
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface, padding: 18, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '900', color: COLORS.text, marginBottom: 12 },
});
