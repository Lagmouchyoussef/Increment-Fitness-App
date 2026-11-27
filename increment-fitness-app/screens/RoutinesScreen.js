import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../constants/theme';

const ROUTINES = [
  {
    id: 'r1',
    title: 'Lower Body Strength',
    focus: 'Quads • Glutes • Hamstrings',
    exercisesCount: 5,
    duration: '50 min',
    level: 'Intermediate',
    color: COLORS.primary,
    bg: COLORS.primaryLight,
  },
  {
    id: 'r2',
    title: 'Upper Body Hypertrophy',
    focus: 'Chest • Back • Arms',
    exercisesCount: 6,
    duration: '55 min',
    level: 'Intermediate',
    color: COLORS.blue,
    bg: COLORS.blueLight,
  },
  {
    id: 'r3',
    title: 'Full Body Express',
    focus: 'Compound Movements',
    exercisesCount: 4,
    duration: '35 min',
    level: 'Beginner',
    color: COLORS.amber,
    bg: COLORS.amberLight,
  },
];

export default function RoutinesScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>My Routines</Text>
      <Text style={styles.pageSubtitle}>
        Structured training splits tailored to your goals.
      </Text>

      {ROUTINES.map((routine) => (
        <View key={routine.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: routine.bg }]}>
              <Ionicons name="fitness-outline" size={22} color={routine.color} />
            </View>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{routine.level}</Text>
            </View>
          </View>

          <Text style={styles.routineTitle}>{routine.title}</Text>
          <Text style={styles.routineFocus}>{routine.focus}</Text>

          <View style={styles.footerRow}>
            <View style={styles.metaItem}>
              <Ionicons name="list-outline" size={15} color={COLORS.textSecondary} />
              <Text style={styles.metaText}>{routine.exercisesCount} exercises</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={15} color={COLORS.textSecondary} />
              <Text style={styles.metaText}>{routine.duration}</Text>
            </View>
          </View>
        </View>
      ))}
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
    paddingBottom: 28,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 18,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelBadge: {
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  levelText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  routineTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  routineFocus: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },
  footerRow: {
    flexDirection: 'row',
    gap: 18,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceMuted,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
});
