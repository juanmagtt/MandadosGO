import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { COLORS } from '../theme/colors';
import { useStore } from '../state/store';
import { loginRequest } from '../services/api';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    if (loading) return;

    if (!email.trim() || !password.trim()) {
      Alert.alert('Validación', 'Debes ingresar email y contraseña');
      return;
    }

    setLoading(true);
    try {
      const response = await loginRequest({
        email: email.trim().toLowerCase(),
        password: password.trim(),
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

      navigation.replace('Home');
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message : 'No se pudo iniciar sesión';
      const lower = rawMessage.toLowerCase();

      const friendlyMessage =
        lower.includes('credenciales inválidas') || lower.includes('credenciales invalidas')
          ? 'Correo o contraseña incorrectos.'
          : rawMessage;

      Alert.alert('Error de inicio de sesión', friendlyMessage);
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
      <Text style={styles.title}>Iniciar sesión</Text>
      <Card style={styles.card}>
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="correo@ejemplo.com"
          keyboardType="email-address"
        />
        <View style={{ height: 10 }} />
        <Input
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          placeholder="********"
          secureTextEntry
        />
        <View style={{ height: 16 }} />
        <Button title={loading ? 'Entrando...' : 'Entrar'} onPress={onLogin} disabled={loading} />
        <View style={{ height: 8 }} />
        <Button title="Crear cuenta" variant="ghost" onPress={() => navigation.navigate('Register')} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    padding: 18,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  brandIcon: { fontSize: 24 },
  brandText: { fontSize: 22, fontWeight: '900', color: COLORS.primary },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: 14,
  },
  card: {
    padding: 16,
  },
});
