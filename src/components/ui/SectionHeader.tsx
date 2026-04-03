import React from 'react';
import { Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Typography, Spacing } from '../theme';

interface SectionHeaderProps {
  title: string;
  style?: ViewStyle;
}

export function SectionHeader({ title, style }: SectionHeaderProps) {
  return (
    <Text style={[styles.header, style as any]}>{title.toUpperCase()}</Text>
  );
}

const styles = StyleSheet.create({
  header: {
    ...Typography.labelMd,
    color: Colors.onSurfaceVariant,
    marginTop: Spacing.xl,
    marginBottom: Spacing.sm,
    marginHorizontal: Spacing.xl,
  },
});
