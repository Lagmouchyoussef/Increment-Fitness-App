import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { exercises } from '../data/exercises';
import { COLORS, SHADOWS } from '../constants/theme';

export default function ExerciseDetailsScreen({ route }) {
  const { exerciseId, name } = route.params;
  const exercise = exercises.find((ex) => ex.id === exerciseId) || {};
  const totalSets = exercise.targetSets || 3;

  const [completedSets, setCompletedSets] = useState([true]);

  const toggleSet = (index) => {
    setCompletedSets((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerCard}>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{exercise.muscleGroup || 'Strength'}</Text>
          </View>
          <View style={[styles.badge, styles.badgeNeutral]}>
            <Text style={styles.badgeNeutralText}>
              {exercise.equipment || 'Free Weight'}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>{name}</Text>
        <Text style={styles.idText}>Exercise ID: #{exerciseId}</Text>

        <View style={styles.metricsRow}>
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>{exercise.lastWeight || '—'}</Text>
            <Text style={styles.metricLabel}>Last Weight</Text>
          </View>
          <View style={styles.metricDivider} />
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>
              {totalSets} × {exercise.targetReps || '10'}
            </Text>
            <Text style={styles.metricLabel}>Target</Text>
          </View>
          <View style={styles.metricDivider} />
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>{exercise.difficulty || 'Standard'}</Text>
            <Text style={styles.metricLabel}>Level</Text>
          </View>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Session Sets</Text>
        {Array.from({ length: totalSets }).map((_, idx) => {
          const done = Boolean(completedSets[idx]);
          return (
            <Pressable
              key={idx}
              onPress={() => toggleSet(idx)}
              style={[styles.setRow, done && styles.setRowDone]}
            >
              <Text style={styles.setNumber}>Set {idx + 1}</Text>
              <Text style={styles.setDetails}>
                {exercise.lastWeight || '20 kg'} • {exercise.targetReps || '10'} reps
              </Text>
              <View style={[styles.checkCircle, done && styles.checkCircleDone]}>
                {done && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
              </View>
            </Pressable>
          );
        })}
      </View>

      {exercise.tips && (
        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={20} color={COLORS.amber} />
          <View style={styles.tipBody}>
            <Text style={styles.tipTitle}>Form Cue</Text>
            <Text style={styles.tipText}>{exercise.tips}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  headerCard: {
    backgroundColor: COLORS.navy,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    ...SHADOWS.elevated,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  badgeNeutral: {
    backgroundColor: COLORS.navySoft,
  },
  badgeNeutralText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  idText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: 18,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.navySoft,
    borderRadius: 14,
    paddingVertical: 12,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  metricLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  metricDivider: {
    width: 1,
    height: 26,
    backgroundColor: '#334155',
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
    ...SHADOWS.card,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceMuted,
    marginBottom: 8,
  },
  setRowDone: {
    backgroundColor: COLORS.primaryLight,
  },
  setNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    width: 60,
  },
  setDetails: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  checkCircleDone: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.amberLight,
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  tipBody: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400E',
    marginBottom: 3,
  },
  tipText: {
    fontSize: 13,
    color: '#78350F',
    lineHeight: 19,
  },
});
