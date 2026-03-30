import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { UI } from '../theme/ui';

export default function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background,
    borderRadius: UI.radius.lg,
    padding: 14,
    ...UI.shadow.soft,
  },
});
