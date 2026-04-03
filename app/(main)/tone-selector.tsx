import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ToneCard } from '../../src/components/ui/ToneCard';
import { GradientButton } from '../../src/components/ui/GradientButton';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore, ToneMode } from '../../src/stores/useAppStore';

const TONES: { mode: ToneMode; emoji: string; name: string; description: string }[] = [
  { mode: 'professional', emoji: '💼', name: 'Professional', description: 'Clear and confident' },
  { mode: 'friendly', emoji: '😊', name: 'Friendly', description: 'Warm and approachable' },
  { mode: 'romantic', emoji: '❤️', name: 'Romantic', description: 'Tender and heartfelt' },
  { mode: 'playful', emoji: '😄', name: 'Playful', description: 'Fun and light' },
  { mode: 'apologetic', emoji: '🙏', name: 'Apologetic', description: 'Sincere and humble' },
  { mode: 'persuasive', emoji: '💪', name: 'Persuasive', description: 'Bold and compelling' },
  { mode: 'kind', emoji: '✨', name: 'Kind', description: 'Gentle and empathetic' },
  { mode: 'formal', emoji: '🎩', name: 'Formal', description: 'Polished and structured' },
  { mode: 'confident', emoji: '😎', name: 'Confident', description: 'Direct and assured' },
  { mode: 'casual', emoji: '🌊', name: 'Casual', description: 'Easy and relaxed' },
];

export default function ToneSelectorScreen() {
  const { activeTone, setActiveTone } = useAppStore();

  const handleApply = () => {
    router.back();
  };

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.title}>Choose Your Tone</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* Active badge */}
      <View style={styles.activeBadgeRow}>
        <View style={styles.activeBadge}>
          <Text style={styles.activeBadgeText}>
            Active: {TONES.find((t) => t.mode === activeTone)?.emoji} {' '}
            {TONES.find((t) => t.mode === activeTone)?.name}
          </Text>
        </View>
      </View>

      {/* Grid */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.grid}
      >
        {Array.from({ length: Math.ceil(TONES.length / 2) }, (_, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {TONES.slice(rowIdx * 2, rowIdx * 2 + 2).map((tone) => (
              <ToneCard
                key={tone.mode}
                emoji={tone.emoji}
                name={tone.name}
                description={tone.description}
                selected={activeTone === tone.mode}
                onPress={() => setActiveTone(tone.mode)}
                style={styles.card}
              />
            ))}
          </View>
        ))}
      </ScrollView>

      {/* Apply button */}
      <View style={styles.applySection}>
        <GradientButton
          title={`Apply ${TONES.find((t) => t.mode === activeTone)?.emoji} ${TONES.find((t) => t.mode === activeTone)?.name} Tone`}
          onPress={handleApply}
          style={{ width: '100%' }}
        />
      </View>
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
    paddingBottom: Spacing.md,
  },
  title: { ...Typography.headlineLg, color: Colors.onSurface },
  activeBadgeRow: { paddingHorizontal: Spacing.xl, marginBottom: 16 },
  activeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  activeBadgeText: { ...Typography.labelLg, color: Colors.primary },
  grid: { paddingHorizontal: Spacing.xl, paddingBottom: 120, gap: 10 },
  row: { flexDirection: 'row', gap: 10 },
  card: { flex: 1 },
  applySection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.xl,
    paddingBottom: 36,
    backgroundColor: Colors.surfaceLowest,
  },
});
