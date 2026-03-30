import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat</Text>
      <Text style={styles.subtitle}>Pantalla base de chat con mensajero</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface, alignItems: 'center', justifyContent: 'center', padding: 18 },
  title: { fontSize: 24, fontWeight: '900', color: COLORS.text },
  subtitle: { marginTop: 8, color: COLORS.muted, fontWeight: '600' },
});
