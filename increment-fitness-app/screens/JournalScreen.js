import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { exercises } from '../data/exercises';
import { COLORS, SHADOWS } from '../constants/theme';

const FILTERS = ['All', 'Legs', 'Arms'];

export default function JournalScreen({ navigation }) {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredExercises = useMemo(() => {
    if (selectedFilter === 'All') return exercises;
    return exercises.filter((ex) => ex.muscleGroup === selectedFilter);
  }, [selectedFilter]);

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.heroCard}>
              <View style={styles.heroTop}>
                <View>
                  <Text style={styles.heroEyebrow}>TODAY&apos;S SESSION</Text>
                  <Text style={styles.heroTitle}>Strength &amp; Hypertrophy</Text>
                </View>
                <View style={styles.heroBadge}>
                  <Ionicons name="flame" size={16} color={COLORS.primary} />
                  <Text style={styles.heroBadgeText}>Active</Text>
                </View>
              </View>
              <View style={styles.statsRow}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{exercises.length}</Text>
                  <Text style={styles.statLabel}>Exercises</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>14</Text>
                  <Text style={styles.statLabel}>Target Sets</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>45m</Text>
                  <Text style={styles.statLabel}>Est. Time</Text>
                </View>
              </View>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              {FILTERS.map((filter) => {
                const active = selectedFilter === filter;
                return (
                  <Pressable
                    key={filter}
                    onPress={() => setSelectedFilter(filter)}
                    style={[styles.filterPill, active && styles.filterPillActive]}
                  >
                    <Text
                      style={[
                        styles.filterPillText,
                        active && styles.filterPillTextActive,
                      ]}
                    >
                      {filter}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Text style={styles.sectionTitle}>Exercises ({filteredExercises.length})</Text>
          </View>
        }
        renderItem={({ item }) => {
          const isLegs = item.muscleGroup === 'Legs';
          return (
            <Pressable
              onPress={() =>
                navigation.navigate('ExerciseDetails', {
                  exerciseId: item.id,
                  name: item.name,
                })
              }
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: isLegs ? COLORS.primaryLight : COLORS.blueLight },
                ]}
              >
                <Ionicons
                  name="barbell-outline"
                  size={22}
                  color={isLegs ? COLORS.primaryDark : COLORS.blue}
                />
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.exerciseName}>{item.name}</Text>
                <View style={styles.metaRow}>
                  <View
                    style={[
                      styles.muscleTag,
                      { backgroundColor: isLegs ? COLORS.primaryLight : COLORS.blueLight },
                    ]}
                  >
                    <Text
                      style={[
                        styles.muscleTagText,
                        { color: isLegs ? COLORS.primaryDark : COLORS.blue },
                      ]}
                    >
                      {item.muscleGroup}
                    </Text>
                  </View>
                  <Text style={styles.metaText}>
                    {item.targetSets} × {item.targetReps} • {item.lastWeight}
                  </Text>
                </View>
              </View>

              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
  heroCard: {
    backgroundColor: COLORS.navy,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    ...SHADOWS.elevated,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: COLORS.primary,
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.navySoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.navySoft,
    borderRadius: 14,
    paddingVertical: 12,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#334155',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterPillActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterPillText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterPillTextActive: {
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardBody: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  muscleTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  muscleTagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
});
