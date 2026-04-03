import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { GradientButton } from '../../src/components/ui/GradientButton';
import { PillChip } from '../../src/components/ui/PillChip';
import { Colors, Gradients, Typography, Spacing, Radius, Shadows } from '../../src/theme';

const { width, height } = Dimensions.get('window');

const FEATURES = ['✨ Rewrite', '🎭 Tone Modes', '💬 Smart Reply', '🧠 Style Memory'];

export default function WelcomeScreen() {
  return (
    <LinearGradient colors={['#0E0E0E', '#1a0a2e', '#131313']} style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Wordmark */}
        <View style={styles.wordmarkRow}>
          <Text style={styles.spark}>✦ </Text>
          <Text style={styles.wordmark}>LUMINA</Text>
        </View>

        {/* Hero Illustration */}
        <View style={styles.heroContainer}>
          {/* Glow rings */}
          <View style={styles.glowRing3} />
          <View style={styles.glowRing2} />
          <View style={styles.glowRing1} />

          {/* Keyboard visual */}
          <View style={styles.keyboardPreview}>
            <View style={styles.keyboardGlow} />
            <View style={styles.kbRow}>
              {['Q','W','E','R','T','Y'].map((k) => (
                <View key={k} style={styles.heroKey}>
                  <Text style={styles.heroKeyText}>{k}</Text>
                </View>
              ))}
            </View>
            <View style={styles.kbRow}>
              {['A','S','D','F','G','H'].map((k) => (
                <View key={k} style={styles.heroKey}>
                  <Text style={styles.heroKeyText}>{k}</Text>
                </View>
              ))}
            </View>
            {/* AI toolbar row */}
            <View style={styles.aiToolbar}>
              <LinearGradient
                colors={['rgba(138,43,226,0.7)', 'rgba(93,53,135,0.4)']}
                style={styles.aiToolbarGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.aiToolbarText}>✨  Rewrite  ·  Fix  ·  Shorten  ·  Expand</Text>
              </LinearGradient>
            </View>
          </View>

          {/* Floating particles */}
          {[...Array(8)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.particle,
                {
                  top: 20 + (i * 28) % 160,
                  left: (i * 47) % (width - 60) + 10,
                  opacity: 0.3 + (i % 3) * 0.15,
                  width: 3 + (i % 3),
                  height: 3 + (i % 3),
                },
              ]}
            />
          ))}
        </View>

        {/* Headline */}
        <Text style={styles.headline}>Write Like You Mean It</Text>
        <Text style={styles.subtitle}>
          AI that rewrites, refines tone, and replies intelligently — without ever leaving your app.
        </Text>

        {/* Feature chips */}
        <View style={styles.chipsRow}>
          {FEATURES.map((f) => (
            <PillChip key={f} label={f} style={styles.chip} />
          ))}
        </View>

        {/* CTA */}
        <View style={styles.ctaSection}>
          <GradientButton
            title="Get Started — It's Free"
            onPress={() => router.push('/(onboarding)/enable-keyboard')}
            style={styles.ctaBtn}
          />
          <TouchableOpacity
            onPress={() => router.replace('/(main)')}
            style={styles.signInRow}
          >
            <Text style={styles.signInText}>Already have an account? </Text>
            <Text style={styles.signInLink}>Sign in</Text>
          </TouchableOpacity>
          <Text style={styles.footnote}>No card required · Cancel anytime</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: {
    paddingBottom: 48,
    alignItems: 'center',
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 64,
    marginBottom: 8,
  },
  spark: { ...Typography.displaySm, color: Colors.primary },
  wordmark: {
    ...Typography.displayMd,
    color: Colors.primary,
    letterSpacing: 6,
    fontSize: 22,
  },
  heroContainer: {
    width: width,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
    position: 'relative',
  },
  glowRing1: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(138,43,226,0.08)',
  },
  glowRing2: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(138,43,226,0.04)',
  },
  glowRing3: {
    position: 'absolute',
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: 'rgba(138,43,226,0.02)',
  },
  keyboardPreview: {
    width: width - 48,
    backgroundColor: Colors.surfaceDim,
    borderRadius: Radius.xl,
    padding: 10,
    gap: 6,
    ...Shadows.purpleGlow,
  },
  keyboardGlow: {
    position: 'absolute',
    bottom: -20,
    left: '20%',
    right: '20%',
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(138,43,226,0.2)',
  },
  kbRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  heroKey: {
    width: 38,
    height: 32,
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.key,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroKeyText: {
    ...Typography.keySm,
    color: Colors.keyText,
  },
  aiToolbar: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    marginTop: 4,
  },
  aiToolbarGradient: {
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.lg,
  },
  aiToolbarText: {
    ...Typography.labelSm,
    color: Colors.primary,
    fontWeight: '600',
  },
  particle: {
    position: 'absolute',
    borderRadius: 10,
    backgroundColor: Colors.primary,
  },
  headline: {
    ...Typography.displayMd,
    color: Colors.onSurface,
    textAlign: 'center',
    marginTop: 24,
    paddingHorizontal: Spacing.xxl,
  },
  subtitle: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
    paddingHorizontal: Spacing.xxxl,
    lineHeight: 22,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: Spacing.xxl,
    marginBottom: 32,
  },
  chip: { marginBottom: 4 },
  ctaSection: {
    width: '100%',
    paddingHorizontal: Spacing.xxl,
    gap: 12,
  },
  ctaBtn: { width: '100%' },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 4,
  },
  signInText: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  signInLink: { ...Typography.labelLg, color: Colors.primary, fontWeight: '600' },
  footnote: {
    ...Typography.labelSm,
    color: Colors.outline,
    textAlign: 'center',
    marginTop: 4,
  },
});
