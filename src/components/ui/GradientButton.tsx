import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients, Radius, Spacing, Typography } from '../theme';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  loading?: boolean;
  variant?: 'primary' | 'ghost' | 'danger';
  disabled?: boolean;
}

export function GradientButton({
  title,
  onPress,
  style,
  textStyle,
  loading = false,
  variant = 'primary',
  disabled = false,
}: GradientButtonProps) {
  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        disabled={disabled || loading}
        style={[styles.ghostBtn, style]}
      >
        <Text style={[styles.ghostText, textStyle]}>{title}</Text>
      </TouchableOpacity>
    );
  }

  if (variant === 'danger') {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        disabled={disabled || loading}
        style={[styles.dangerBtn, style]}
      >
        <Text style={[styles.dangerText, textStyle]}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.wrapper, style]}
    >
      <LinearGradient
        colors={disabled ? [Colors.surfaceHigh, Colors.surfaceHighest] : Gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text style={[styles.text, textStyle]}>{title}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: Radius.xl,
    overflow: 'hidden',
  },
  gradient: {
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxl,
  },
  text: {
    ...Typography.headlineSm,
    color: '#fff',
    fontWeight: '700',
  },
  ghostBtn: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostText: {
    ...Typography.bodyMd,
    color: Colors.outline,
  },
  dangerBtn: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerText: {
    ...Typography.bodyMd,
    color: Colors.error,
    fontWeight: '600',
  },
});
