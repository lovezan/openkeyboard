import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Radius, Typography, Spacing } from '../theme';
import { Shadows } from '../theme';

interface ToneCardProps {
  emoji: string;
  name: string;
  description: string;
  selected: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export function ToneCard({ emoji, name, description, selected, onPress, style }: ToneCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.card, selected && styles.selectedCard, style]}
    >
      {selected && (
        <View style={styles.checkBadge}>
          <Text style={styles.checkText}>✓</Text>
        </View>
      )}
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.name, selected && styles.selectedName]}>{name}</Text>
      <Text style={styles.desc} numberOfLines={1}>{description}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    flex: 1,
    minHeight: 90,
    position: 'relative',
    overflow: 'hidden',
  },
  selectedCard: {
    backgroundColor: Colors.secondaryContainer,
    ...Shadows.purpleGlow,
  },
  checkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '700',
  },
  emoji: {
    fontSize: 24,
    marginBottom: 6,
  },
  name: {
    ...Typography.titleMd,
    color: Colors.onSurface,
    marginBottom: 2,
  },
  selectedName: {
    color: Colors.primary,
  },
  desc: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
  },
});
