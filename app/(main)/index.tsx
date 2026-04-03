import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { PillChip } from '../../src/components/ui/PillChip';
import { GradientButton } from '../../src/components/ui/GradientButton';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { Colors, Gradients, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore } from '../../src/stores/useAppStore';

const { width } = Dimensions.get('window');
const FREE_LIMIT = 20;

const QUICK_ACTIONS = [
  { icon: '✨', label: 'Rewrite' },
  { icon: '📝', label: 'Fix' },
  { icon: '↔', label: 'Shorten' },
  { icon: '↕', label: 'Expand' },
  { icon: '🌍', label: 'Translate' },
];

const RECENT = [
  { original: "yeah sure whatever works", rewritten: "Sure, that works perfectly for me!", tone: "Friendly" },
  { original: "i need this done asap", rewritten: "Could you please prioritize this? I need it by end of day.", tone: "Professional" },
];

export default function HomeScreen() {
  const { activeTone, setActiveTone, aiUsageToday, subscriptionTier, personas } = useAppStore();
  const usagePct = aiUsageToday / FREE_LIMIT;
  const isNearLimit = aiUsageToday >= 15;

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Top header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning ✦</Text>
          <Text style={styles.subGreeting}>What would you like to write today?</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/(main)/settings/index')} style={styles.avatarBtn}>
          <LinearGradient colors={Gradients.secondary} style={styles.avatar}>
            <Text style={styles.avatarText}>T</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Usage card */}
      <GlassCard style={styles.usageCard} glow={isNearLimit}>
        <View style={styles.usageRow}>
          <View>
            <Text style={styles.usageLabel}>AI Rewrites Today</Text>
            <Text style={styles.usageCount}>
              <Text style={{ color: isNearLimit ? Colors.error : Colors.primary }}>
                {aiUsageToday}
              </Text>
              <Text style={{ color: Colors.onSurfaceVariant }}>/{FREE_LIMIT}</Text>
            </Text>
          </View>
          {subscriptionTier === 'free' ? (
            <TouchableOpacity onPress={() => router.push('/(main)/paywall')}>
              <LinearGradient colors={Gradients.primary} style={styles.proBadge} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                <Text style={styles.proBadgeText}>✦ Go Pro</Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <View style={styles.proActiveBadge}>
              <Text style={styles.proActiveBadgeText}>✦ PRO</Text>
            </View>
          )}
        </View>
        {/* Progress bar */}
        <View style={styles.progressTrack}>
          <LinearGradient
            colors={isNearLimit ? ['#FF6347', '#FF9800'] : Gradients.primary}
            style={[styles.progressFill, { width: `${Math.min(usagePct * 100, 100)}%` }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </View>
        {isNearLimit && (
          <Text style={styles.limitWarning}>⚠️ Approaching daily limit</Text>
        )}
      </GlassCard>

      {/* Quick actions */}
      <SectionHeader title="Quick Actions" style={styles.sectionHeader} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.quickActionsRow}
      >
        {QUICK_ACTIONS.map((a) => (
          <TouchableOpacity key={a.label} style={styles.quickAction} onPress={() => router.push('/(main)/keyboard-preview')}>
            <View style={styles.quickActionIcon}>
              <Text style={styles.quickActionEmoji}>{a.icon}</Text>
            </View>
            <Text style={styles.quickActionLabel}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Active tone */}
      <SectionHeader title="Active Tone" style={styles.sectionHeader} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.toneRow}
      >
        {(['professional', 'friendly', 'casual', 'confident', 'kind'] as const).map((t) => (
          <PillChip
            key={t}
            label={t === activeTone ? `✓ ${t}` : t}
            selected={t === activeTone}
            onPress={() => setActiveTone(t)}
            size="md"
            style={styles.toneChip}
          />
        ))}
        <TouchableOpacity
          style={styles.moreTones}
          onPress={() => router.push('/(main)/tone-selector')}
        >
          <Text style={styles.moreTonesText}>All tones →</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Personas quick row */}
      {personas.length > 0 && (
        <>
          <SectionHeader title="Personas" style={styles.sectionHeader} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.personaRow}>
            {personas.map((p) => (
              <TouchableOpacity key={p.id} style={styles.personaChip} onPress={() => router.push('/(main)/persona/index')}>
                <Text style={styles.personaIcon}>{p.icon}</Text>
                <Text style={styles.personaName}>{p.name}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.personaAdd} onPress={() => router.push('/(main)/persona/create')}>
              <Ionicons name="add" size={20} color={Colors.primary} />
            </TouchableOpacity>
          </ScrollView>
        </>
      )}

      {/* Recent rewrites */}
      <SectionHeader title="Recent Rewrites" style={styles.sectionHeader} />
      {RECENT.map((r, i) => (
        <GlassCard key={i} style={styles.recentCard}>
          <View style={styles.recentToneBadge}>
            <Text style={styles.recentToneText}>{r.tone}</Text>
          </View>
          <Text style={styles.recentOriginal} numberOfLines={1}>
            "{r.original}"
          </Text>
          <Ionicons name="arrow-down" size={14} color={Colors.primary} style={styles.arrow} />
          <Text style={styles.recentRewritten} numberOfLines={2}>
            "{r.rewritten}"
          </Text>
        </GlassCard>
      ))}

      {/* Smart replies CTA */}
      <GradientButton
        title="Try Smart Replies →"
        onPress={() => router.push('/(main)/smart-replies')}
        style={styles.smartBtn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  content: { paddingBottom: 100 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  greeting: { ...Typography.displaySm, color: Colors.onSurface },
  subGreeting: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginTop: 2 },
  avatarBtn: {},
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { ...Typography.headlineSm, color: '#fff' },
  usageCard: { marginHorizontal: Spacing.xl, marginBottom: Spacing.md },
  usageRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  usageLabel: { ...Typography.labelMd, color: Colors.onSurfaceVariant },
  usageCount: { ...Typography.displaySm, marginTop: 2 },
  proBadge: { borderRadius: Radius.pill, paddingHorizontal: 14, paddingVertical: 7 },
  proBadgeText: { ...Typography.labelLg, color: '#fff', fontWeight: '700' },
  proActiveBadge: { backgroundColor: Colors.secondaryContainer, borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 6 },
  proActiveBadgeText: { ...Typography.labelLg, color: Colors.primary, fontWeight: '700' },
  progressTrack: {
    height: 4,
    backgroundColor: Colors.surfaceHighest,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: { height: 4, borderRadius: 2 },
  limitWarning: { ...Typography.labelSm, color: Colors.error, marginTop: 6 },
  sectionHeader: { marginHorizontal: 0 },
  quickActionsRow: { paddingHorizontal: Spacing.xl, gap: 12, paddingBottom: 4 },
  quickAction: { alignItems: 'center', gap: 6 },
  quickActionIcon: {
    width: 52,
    height: 52,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.softGlow,
  },
  quickActionEmoji: { fontSize: 22 },
  quickActionLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  toneRow: { paddingHorizontal: Spacing.xl, gap: 8, paddingBottom: 4 },
  toneChip: {},
  moreTones: {
    height: 34,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreTonesText: { ...Typography.labelLg, color: Colors.primary },
  personaRow: { paddingHorizontal: Spacing.xl, gap: 10 },
  personaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  personaIcon: { fontSize: 16 },
  personaName: { ...Typography.labelLg, color: Colors.onSurface },
  personaAdd: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentCard: { marginHorizontal: Spacing.xl, marginBottom: 10 },
  recentToneBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 8,
  },
  recentToneText: { ...Typography.labelSm, color: Colors.primary },
  recentOriginal: { ...Typography.bodySm, color: Colors.onSurfaceVariant, fontStyle: 'italic' },
  arrow: { marginVertical: 4 },
  recentRewritten: { ...Typography.bodyMd, color: Colors.onSurface },
  smartBtn: { marginHorizontal: Spacing.xl, marginTop: 24 },
});
