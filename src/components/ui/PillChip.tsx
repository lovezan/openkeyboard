import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Radius, Typography } from '../theme';

interface PillChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  size?: 'sm' | 'md' | 'lg';
}

export function PillChip({ label, selected = false, onPress, style, size = 'md' }: PillChipProps) {
  const heights = { sm: 28, md: 34, lg: 40 };
  const fontSize = size === 'sm' ? 11 : size === 'lg' ? 14 : 12;

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.chip,
        { height: heights[size] },
        selected ? styles.selected : styles.unselected,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          { fontSize },
          selected ? styles.selectedText : styles.unselectedText,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: Colors.secondaryContainer,
  },
  unselected: {
    backgroundColor: Colors.surfaceLow,
  },
  label: {
    fontWeight: '600',
  },
  selectedText: {
    color: Colors.primary,
  },
  unselectedText: {
    color: Colors.onSurfaceVariant,
  },
});
