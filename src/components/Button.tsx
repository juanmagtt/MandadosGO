import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from '../theme/colors';
import { UI } from '../theme/ui';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  style?: ViewStyle;
  disabled?: boolean;
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  style,
  disabled,
}: Props) {
  const bg =
    variant === 'primary'
      ? COLORS.primary
      : variant === 'secondary'
        ? COLORS.secondary
        : variant === 'accent'
          ? COLORS.accent
          : 'transparent';

  const textColor = variant === 'ghost' ? COLORS.text : variant === 'accent' ? '#0B1220' : '#fff';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bg, opacity: disabled ? 0.5 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
        variant !== 'ghost' ? UI.shadow.soft : null,
        style,
      ]}
    >
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 54,
    borderRadius: UI.radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  text: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});
