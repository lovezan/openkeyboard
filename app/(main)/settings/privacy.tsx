import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { GradientButton } from '../../src/components/ui/GradientButton';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore } from '../../src/stores/useAppStore';

export default function PrivacyDashboardScreen() {
  const { styleMemoryEnabled, usageStatsEnabled, setStyleMemory, setUsageStats } = useAppStore();

  const handleDeleteAll = () => {
    Alert.alert(
      'Delete All Data',
      'This will permanently remove all your data from Lumina. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete Everything', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.title}>Privacy Dashboard</Text>
        <View style={{ width: 22 }} />
      </View>
      <Text style={styles.subtitle}>You're in full control of your data</Text>

      {/* Score card */}
      <GlassCard glow style={styles.scoreCard}>
        <View style={styles.scoreRow}>
          <View style={styles.shieldCircle}>
            <Ionicons name="shield-checkmark" size={32} color={Colors.primary} />
          </View>
          <View style={styles.scoreInfo}>
            <Text style={styles.scoreLabel}>Privacy Score</Text>
            <Text style={styles.scoreValue}>Excellent</Text>
            <Text style={styles.scoreNum}>95 / 100</Text>
          </View>
        </View>
      </GlassCard>

      {/* Never collected */}
      <SectionHeader title="What We Never Collect" />
      <GlassCard style={styles.section}>
        {['Keystrokes or typing history', 'Message content (without your action)', 'Contact info from your device'].map((item) => (
          <View key={item} style={styles.neverRow}>
            <Text style={styles.neverIcon}>✗ </Text>
            <Text style={styles.neverText}>{item}</Text>
          </View>
        ))}
      </GlassCard>

      {/* Opted in */}
      <SectionHeader title="What You've Opted In To" />
      <GlassCard style={styles.section}>
        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleLabel}>Personal Style Memory</Text>
            <Text style={styles.toggleSub}>Learns your writing patterns</Text>
          </View>
          <Switch
            value={styleMemoryEnabled}
            onValueChange={setStyleMemory}
            trackColor={{ false: Colors.surfaceHigh, true: Colors.primaryContainer }}
            thumbColor={styleMemoryEnabled ? Colors.primary : Colors.onSurfaceVariant}
          />
        </View>
        <View style={[styles.toggleRow, { borderBottomWidth: 0 }]}>
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleLabel}>Anonymous Usage Stats</Text>
            <Text style={styles.toggleSub}>Helps improve the product</Text>
          </View>
          <Switch
            value={usageStatsEnabled}
            onValueChange={setUsageStats}
            trackColor={{ false: Colors.surfaceHigh, true: Colors.primaryContainer }}
            thumbColor={usageStatsEnabled ? Colors.primary : Colors.onSurfaceVariant}
          />
        </View>
      </GlassCard>

      {/* Data on device */}
      <SectionHeader title="Data on Your Account" />
      <GlassCard style={styles.section}>
        {[
          { label: 'Saved Rewrites', count: '23 items' },
          { label: 'Persona Profiles', count: '2 profiles' },
          { label: 'Relationship Profiles', count: '2 contacts' },
        ].map((d) => (
          <View key={d.label} style={styles.dataRow}>
            <Text style={styles.dataLabel}>{d.label}</Text>
            <Text style={styles.dataCount}>{d.count}</Text>
            <TouchableOpacity>
              <Text style={styles.dataDelete}>Delete →</Text>
            </TouchableOpacity>
          </View>
        ))}
      </GlassCard>

      {/* Nuclear options */}
      <SectionHeader title="Advanced" />
      <GlassCard style={styles.section}>
        <TouchableOpacity style={styles.deleteStyleRow}>
          <Ionicons name="trash-outline" size={18} color={Colors.onSurface} />
          <View style={styles.deleteStyleInfo}>
            <Text style={styles.deleteStyleLabel}>Delete My Style Profile</Text>
            <Text style={styles.deleteStyleSub}>Clears your learned writing style</Text>
          </View>
        </TouchableOpacity>
      </GlassCard>

      <GradientButton
        title="🗑️ Delete ALL My Data"
        variant="danger"
        onPress={handleDeleteAll}
        style={styles.deleteAllBtn}
      />
      <Text style={styles.deleteAllNote}>Permanently removes everything. Cannot be undone.</Text>

      <Text style={styles.footer}>GDPR · CCPA Compliant · Last updated: March 2026</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  content: { paddingBottom: 60 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: Spacing.xl,
    marginBottom: 4,
  },
  title: { ...Typography.headlineLg, color: Colors.onSurface },
  subtitle: { ...Typography.labelLg, color: Colors.onSurfaceVariant, paddingHorizontal: Spacing.xl, marginBottom: 20 },
  scoreCard: { marginHorizontal: Spacing.xl },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  shieldCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(138,43,226,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreInfo: {},
  scoreLabel: { ...Typography.labelMd, color: Colors.onSurfaceVariant },
  scoreValue: { ...Typography.headlineLg, color: Colors.primary },
  scoreNum: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  section: { marginHorizontal: Spacing.xl, padding: 0, overflow: 'hidden' },
  neverRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceHighest,
  },
  neverIcon: { ...Typography.bodyMd, color: Colors.error, fontWeight: '700' },
  neverText: { ...Typography.bodyMd, color: Colors.onSurface, flex: 1 },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceHighest,
    gap: 12,
  },
  toggleInfo: { flex: 1 },
  toggleLabel: { ...Typography.bodyMd, color: Colors.onSurface },
  toggleSub: { ...Typography.labelSm, color: Colors.onSurfaceVariant, marginTop: 2 },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceHighest,
    gap: 8,
  },
  dataLabel: { ...Typography.bodyMd, color: Colors.onSurface, flex: 1 },
  dataCount: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  dataDelete: { ...Typography.labelLg, color: Colors.primary },
  deleteStyleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  deleteStyleInfo: { flex: 1 },
  deleteStyleLabel: { ...Typography.bodyMd, color: Colors.onSurface },
  deleteStyleSub: { ...Typography.labelSm, color: Colors.onSurfaceVariant, marginTop: 2 },
  deleteAllBtn: { marginHorizontal: Spacing.xl, marginTop: 20 },
  deleteAllNote: { ...Typography.labelSm, color: Colors.error, textAlign: 'center', marginTop: 8, opacity: 0.7 },
  footer: { ...Typography.labelSm, color: Colors.outline, textAlign: 'center', marginTop: 32 },
});
