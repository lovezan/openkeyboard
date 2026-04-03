import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Radius, Shadows } from '../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  glow?: boolean;
  variant?: 'default' | 'low' | 'high';
}

export function GlassCard({ children, style, glow = false, variant = 'default' }: GlassCardProps) {
  const bgMap = {
    default: Colors.surfaceContainer,
    low: Colors.surfaceLow,
    high: Colors.surfaceHigh,
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: bgMap[variant] },
        glow && Shadows.purpleGlow,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    padding: 16,
    overflow: 'hidden',
  },
});
