import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { Colors, Gradients, Typography, Spacing, Radius } from '../../src/theme';
import { useAppStore } from '../../src/stores/useAppStore';

function SettingsRow({
  icon, label, value, onPress, danger = false, toggle = false, toggleValue = false, onToggle,
}: {
  icon: string; label: string; value?: string; onPress?: () => void;
  danger?: boolean; toggle?: boolean; toggleValue?: boolean; onToggle?: (v: boolean) => void;
}) {
  return (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={toggle ? 1 : 0.7}>
      <Text style={styles.settingIcon}>{icon}</Text>
      <Text style={[styles.settingLabel, danger && styles.settingLabelDanger]}>{label}</Text>
      <View style={styles.settingRight}>
        {value && <Text style={styles.settingValue}>{value}</Text>}
        {toggle && (
          <Switch
            value={toggleValue}
            onValueChange={onToggle}
            trackColor={{ false: Colors.surfaceHigh, true: Colors.primaryContainer }}
            thumbColor={toggleValue ? Colors.primary : Colors.onSurfaceVariant}
          />
        )}
        {!toggle && <Ionicons name="chevron-forward" size={16} color={Colors.outline} />}
      </View>
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const { subscriptionTier, styleMemoryEnabled, usageStatsEnabled, setStyleMemory, setUsageStats, personas, relationships } = useAppStore();

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Settings</Text>

      {/* Profile card */}
      <GlassCard glow style={styles.profileCard}>
        <View style={styles.profileRow}>
          <LinearGradient colors={Gradients.secondary} style={styles.avatar}>
            <Text style={styles.avatarText}>T</Text>
          </LinearGradient>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Talib A.</Text>
            <Text style={styles.profileEmail}>talib@example.com</Text>
          </View>
          <LinearGradient colors={Gradients.primary} style={styles.proBadge} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            <Text style={styles.proBadgeText}>✦ {subscriptionTier === 'pro' ? 'PRO' : 'FREE'}</Text>
          </LinearGradient>
        </View>
      </GlassCard>

      {/* Keyboard */}
      <SectionHeader title="Keyboard" />
      <GlassCard style={styles.section}>
        <SettingsRow icon="🎨" label="Theme" value="Dark Obsidian" onPress={() => {}} />
        <SettingsRow icon="🔊" label="Haptic Feedback" toggle toggleValue onToggle={() => {}} />
        <SettingsRow icon="📝" label="Quick Actions" value="Customize" onPress={() => {}} />
        <SettingsRow icon="🌐" label="Default Tone" value="Professional" onPress={() => router.push('/(main)/tone-selector')} />
      </GlassCard>

      {/* AI Intelligence */}
      <SectionHeader title="AI Intelligence" />
      <GlassCard style={styles.section}>
        <SettingsRow icon="🧠" label="Style Memory" toggle toggleValue={styleMemoryEnabled} onToggle={setStyleMemory} />
        <SettingsRow icon="👤" label="Personas" value={`${personas.length} saved`} onPress={() => router.push('/(main)/persona/index')} />
        <SettingsRow icon="💝" label="Relationship Profiles" value={`${relationships.length} contacts`} onPress={() => router.push('/(main)/relationships/index')} />
      </GlassCard>

      {/* Account */}
      <SectionHeader title="Account" />
      <GlassCard style={styles.section}>
        <SettingsRow icon="🔔" label="Notifications" value="On" onPress={() => {}} />
        <SettingsRow
          icon="⭐"
          label="Subscription"
          value={subscriptionTier === 'pro' ? 'Lumina Pro' : 'Free tier'}
          onPress={() => router.push('/(main)/paywall')}
        />
        <SettingsRow icon="📊" label="Usage Stats" value="847 rewrites" onPress={() => {}} />
      </GlassCard>

      {/* Privacy */}
      <SectionHeader title="Privacy & Data" />
      <GlassCard style={styles.section}>
        <SettingsRow icon="🛡️" label="Privacy Dashboard" onPress={() => router.push('/(main)/settings/privacy')} />
        <SettingsRow icon="📋" label="Usage Stats Collection" toggle toggleValue={usageStatsEnabled} onToggle={setUsageStats} />
        <SettingsRow icon="🗑️" label="Delete All My Data" danger onPress={() => {}} />
        <SettingsRow icon="📄" label="Privacy Policy" onPress={() => {}} />
      </GlassCard>

      {/* Support */}
      <SectionHeader title="Support" />
      <GlassCard style={styles.section}>
        <SettingsRow icon="💬" label="Send Feedback" onPress={() => {}} />
        <SettingsRow icon="🌟" label="Rate Lumina" onPress={() => {}} />
      </GlassCard>

      <Text style={styles.version}>Lumina v1.0.0 · Built with ✦</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  content: { paddingBottom: 120 },
  title: { ...Typography.displaySm, color: Colors.onSurface, paddingTop: 60, paddingHorizontal: Spacing.xl, marginBottom: 16 },
  profileCard: { marginHorizontal: Spacing.xl },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...Typography.headlineSm, color: '#fff' },
  profileInfo: { flex: 1 },
  profileName: { ...Typography.headlineSm, color: Colors.onSurface },
  profileEmail: { ...Typography.labelLg, color: Colors.onSurfaceVariant, marginTop: 2 },
  proBadge: { borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 6 },
  proBadgeText: { ...Typography.labelLg, color: '#fff', fontWeight: '700' },
  section: { marginHorizontal: Spacing.xl, padding: 0, overflow: 'hidden' },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceHighest,
  },
  settingIcon: { fontSize: 18, width: 30 },
  settingLabel: { ...Typography.bodyMd, color: Colors.onSurface, flex: 1 },
  settingLabelDanger: { color: Colors.error },
  settingRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  settingValue: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  version: { ...Typography.labelSm, color: Colors.outline, textAlign: 'center', marginTop: 32 },
});
