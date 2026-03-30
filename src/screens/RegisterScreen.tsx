import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { COLORS } from '../theme/colors';
import { registerRequest } from '../services/api';
import { useStore } from '../state/store';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { login } = useStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onRegister = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Validación', 'Nombre, email y contraseña son obligatorios');
      return;
    }

    try {
      setLoading(true);
      const response = await registerRequest({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim() || undefined,
        password: password.trim(),
        role: 'CLIENTE',
      });

      login(
        {
          id: response.user.id,
          name: response.user.fullName,
          email: response.user.email,
          phone: response.user.phone ?? undefined,
          role: response.user.role,
        },
        {
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
        }
      );

      Alert.alert('Éxito', 'Cuenta creada correctamente');
      navigation.replace('Home');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo registrar';
      Alert.alert('Error', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.brandRow}>
        <Text style={styles.brandIcon}>🛵</Text>
        <Text style={styles.brandText}>MandadosGo</Text>
      </View>
      <Text style={styles.title}>Registro</Text>
      <Card style={styles.card}>
        <Input label="Nombre completo" value={fullName} onChangeText={setFullName} placeholder="Juan Pérez" />
        <View style={{ height: 10 }} />
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="correo@ejemplo.com"
          keyboardType="email-address"
        />
        <View style={{ height: 10 }} />
        <Input label="Teléfono (opcional)" value={phone} onChangeText={setPhone} placeholder="3001234567" keyboardType="phone-pad" />
        <View style={{ height: 10 }} />
        <Input label="Contraseña" value={password} onChangeText={setPassword} placeholder="********" secureTextEntry />
        <View style={{ height: 16 }} />
        <Button title={loading ? 'Creando...' : 'Crear cuenta'} onPress={onRegister} />
        <View style={{ height: 8 }} />
        <Button title="Volver a login" variant="ghost" onPress={() => navigation.goBack()} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface, alignItems: 'center', justifyContent: 'center', padding: 18 },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  brandIcon: { fontSize: 24 },
  brandText: { fontSize: 22, fontWeight: '900', color: COLORS.primary },
  title: { fontSize: 26, fontWeight: '900', color: COLORS.text },
  card: {
    marginTop: 12,
    padding: 16,
  },
});
