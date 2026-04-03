import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { GradientButton } from '../../src/components/ui/GradientButton';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore } from '../../src/stores/useAppStore';

const STEPS = [
  { step: 1, instruction: 'Open iPhone Settings', icon: 'settings-outline' },
  { step: 2, instruction: 'Tap General → Keyboard → Keyboards', icon: 'chevron-forward' },
  { step: 3, instruction: "Tap 'Add New Keyboard' → Select Lumina", icon: 'add-circle-outline' },
  { step: 4, instruction: 'Tap Lumina → Toggle Allow Full Access ✓', icon: 'toggle' },
];

const PRIVACY_POINTS = [
  'We NEVER log your keystrokes',
  'AI only sees text you explicitly select',
  'You can delete all your data anytime',
];

export default function EnableKeyboardScreen() {
  const [step, setStep] = useState(2);
  const { setKeyboardEnabled, setOnboardingComplete } = useAppStore();

  const handleEnabled = () => {
    setKeyboardEnabled(true);
    setOnboardingComplete(true);
    router.replace('/(main)');
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.onSurface} />
        </TouchableOpacity>

        {/* Progress dots */}
        <View style={styles.progressRow}>
          {[1, 2, 3].map((i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === step && styles.dotActive,
              ]}
            />
          ))}
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Title */}
      <Text style={styles.headline}>Enable Full Access</Text>
      <Text style={styles.subtitle}>
        Lumina needs network access to run AI. Here's exactly what that means.
      </Text>

      {/* Setup Steps */}
      <GlassCard glow style={styles.stepsCard}>
        {STEPS.map(({ step: s, instruction, icon }, i) => (
          <View key={s} style={styles.stepRow}>
            {/* Timeline */}
            <View style={styles.timelineColumn}>
              <View style={styles.stepDot}>
                <Text style={styles.stepNum}>{s}</Text>
              </View>
              {i < STEPS.length - 1 && <View style={styles.connector} />}
            </View>
            <Text style={styles.stepText}>{instruction}</Text>
          </View>
        ))}
      </GlassCard>

      {/* Privacy commitment */}
      <GlassCard style={styles.privacyCard}>
        <View style={styles.privacyHeader}>
          <Ionicons name="shield-checkmark" size={20} color={Colors.primary} />
          <Text style={styles.privacyTitle}>Your Privacy, Guaranteed</Text>
        </View>
        {PRIVACY_POINTS.map((p) => (
          <View key={p} style={styles.privacyRow}>
            <Text style={styles.check}>✓ </Text>
            <Text style={styles.privacyText}>{p}</Text>
          </View>
        ))}
      </GlassCard>

      {/* CTA */}
      <View style={styles.ctaSection}>
        <GradientButton
          title="I've Enabled It →"
          onPress={handleEnabled}
          style={styles.cta}
        />
        <GradientButton
          title="Skip for now"
          variant="ghost"
          onPress={() => {
            setOnboardingComplete(true);
            router.replace('/(main)');
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  content: { paddingBottom: 48, paddingHorizontal: Spacing.xl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    marginBottom: 24,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  progressRow: { flexDirection: 'row', gap: 8 },
  dot: {
    width: 28,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.surfaceHigh,
  },
  dotActive: {
    backgroundColor: Colors.primaryContainer,
    ...Shadows.purpleGlow,
  },
  headline: {
    ...Typography.displaySm,
    color: Colors.onSurface,
    marginBottom: 8,
  },
  subtitle: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
    marginBottom: 24,
  },
  stepsCard: { marginBottom: 16, gap: 0, padding: 20 },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 0,
  },
  timelineColumn: {
    alignItems: 'center',
    width: 36,
    marginRight: 12,
  },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNum: {
    ...Typography.labelLg,
    color: '#fff',
    fontWeight: '700',
  },
  connector: {
    width: 2,
    height: 32,
    backgroundColor: Colors.outlineVariant,
    marginVertical: 2,
  },
  stepText: {
    ...Typography.bodyMd,
    color: Colors.onSurface,
    flex: 1,
    paddingTop: 4,
    lineHeight: 20,
    paddingBottom: 16,
  },
  privacyCard: { marginBottom: 24 },
  privacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  privacyTitle: {
    ...Typography.headlineSm,
    color: Colors.primary,
  },
  privacyRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  check: {
    ...Typography.bodyMd,
    color: Colors.primary,
    fontWeight: '700',
  },
  privacyText: {
    ...Typography.bodyMd,
    color: Colors.onSurface,
    flex: 1,
  },
  ctaSection: { gap: 8 },
  cta: { width: '100%' },
});
