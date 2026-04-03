import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { Colors, Gradients, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore, ToneMode } from '../../src/stores/useAppStore';

const TONE_BADGES: Record<ToneMode, string> = {
  professional: '💼 Formal',
  friendly: '😊 Friendly',
  romantic: '❤️ Romantic',
  playful: '😄 Playful',
  apologetic: '🙏 Apologetic',
  persuasive: '💪 Persuasive',
  kind: '✨ Kind',
  formal: '🎩 Formal',
  confident: '😎 Confident',
  casual: '🌊 Casual',
};

export default function RelationshipsScreen() {
  const { relationships } = useAppStore();

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.title}>Relationship Profiles</Text>
        <TouchableOpacity>
          <Ionicons name="add" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>
      <Text style={styles.subtitle}>AI adapts its tone based on who you're writing to</Text>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {relationships.map((r, i) => (
          <GlassCard key={r.id} style={[styles.card, i === 0 && styles.activeCard]}>
            <View style={styles.cardRow}>
              {/* Avatar */}
              <LinearGradient colors={Gradients.secondary} style={styles.avatar}>
                <Text style={styles.avatarText}>{r.initial}</Text>
              </LinearGradient>

              {/* Info */}
              <View style={styles.info}>
                <Text style={styles.nickname}>{r.nickname}</Text>
                <View style={styles.toneBadge}>
                  <Text style={styles.toneText}>{TONE_BADGES[r.tone]}</Text>
                </View>
                <Text style={styles.notes} numberOfLines={1}>{r.notes}</Text>
              </View>

              {/* Active badge */}
              {i === 0 && (
                <View style={styles.activeBadge}>
                  <Text style={styles.activeText}>Active ✓</Text>
                </View>
              )}
              <Ionicons name="chevron-forward" size={16} color={Colors.outline} style={styles.chevron} />
            </View>
          </GlassCard>
        ))}

        {/* Add new */}
        <TouchableOpacity style={styles.addCard}>
          <Ionicons name="person-add-outline" size={24} color={Colors.primary} />
          <Text style={styles.addCardText}>Add Relationship Profile</Text>
        </TouchableOpacity>

        <View style={styles.proNote}>
          <Ionicons name="star" size={14} color={Colors.primary} />
          <Text style={styles.proNoteText}>PRO feature · Unlimited profiles</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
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
  list: { paddingHorizontal: Spacing.xl, paddingBottom: 100, gap: 12 },
  card: {},
  activeCard: { ...Shadows.purpleGlow },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarText: { ...Typography.headlineSm, color: '#fff' },
  info: { flex: 1 },
  nickname: { ...Typography.headlineSm, color: Colors.onSurface },
  toneBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 4,
    marginBottom: 4,
  },
  toneText: { ...Typography.labelSm, color: Colors.primary },
  notes: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  activeBadge: {
    backgroundColor: 'rgba(76,175,80,0.15)',
    borderRadius: Radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  activeText: { ...Typography.labelSm, color: '#4CAF50', fontWeight: '700' },
  chevron: { marginLeft: 4 },
  addCard: {
    height: 72,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    flexDirection: 'row',
  },
  addCardText: { ...Typography.bodyMd, color: Colors.primary },
  proNote: { flexDirection: 'row', alignItems: 'center', gap: 6, justifyContent: 'center', marginTop: 8 },
  proNoteText: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
});
