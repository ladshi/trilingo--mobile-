import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '../theme/designSystem';

export default function LessonScreen() {
  const lessons = [
    {
      id: 1,
      title: 'Basic Greetings',
      description: 'Learn essential greetings and introductions',
      level: 'Beginner',
      color: ['#FF9A8B', '#FF6B9D'],
      icon: 'hand-left-outline'
    },
    {
      id: 2,
      title: 'Numbers & Counting',
      description: 'Master numbers from 1 to 100',
      level: 'Beginner',
      color: ['#43BCCD', '#5DD3A1'],
      icon: 'calculator-outline'
    },
    {
      id: 3,
      title: 'Family Vocabulary',
      description: 'Words for family members and relationships',
      level: 'Beginner',
      color: ['#6A8EFF', '#8A6BFF'],
      icon: 'people-outline'
    },
    {
      id: 4,
      title: 'Food & Dining',
      description: 'Restaurant vocabulary and ordering food',
      level: 'Intermediate',
      color: ['#FFB366', '#FF8C42'],
      icon: 'restaurant-outline'
    },
    {
      id: 5,
      title: 'Travel Essentials',
      description: 'Airport, hotel, and transportation phrases',
      level: 'Intermediate',
      color: ['#FF6B6B', '#FF4757'],
      icon: 'airplane-outline'
    },
    {
      id: 6,
      title: 'Business Communication',
      description: 'Professional language and email writing',
      level: 'Advanced',
      color: ['#4ECDC4', '#26D0CE'],
      icon: 'briefcase-outline'
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return '#4CAF50';
      case 'Intermediate': return '#FF9800';
      case 'Advanced': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#43BCCD', '#FF6B9D', '#FFB366']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Language Lessons</Text>
          <Text style={styles.headerSubtitle}>Master new skills step by step</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {lessons.map((lesson) => (
          <TouchableOpacity key={lesson.id} style={styles.lessonCard}>
            <LinearGradient
              colors={lesson.color}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.lessonGradient}
            >
              <View style={styles.lessonContent}>
                <View style={styles.iconContainer}>
                  <Ionicons name={lesson.icon as any} size={32} color={colors.white} />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  <Text style={styles.lessonDescription}>{lesson.description}</Text>
                  <View style={styles.levelContainer}>
                    <Text style={[styles.levelText, { color: getLevelColor(lesson.level) }]}>
                      {lesson.level}
                    </Text>
                  </View>
                </View>
                <View style={styles.arrowContainer}>
                  <Ionicons name="chevron-forward" size={24} color={colors.white} />
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: spacing.xs,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    opacity: 0.9,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  lessonCard: {
    marginBottom: spacing.md,
    borderRadius: 15,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  lessonGradient: {
    padding: spacing.lg,
  },
  lessonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: spacing.xs,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  lessonDescription: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.9,
    marginBottom: spacing.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  levelContainer: {
    alignSelf: 'flex-start',
  },
  levelText: {
    fontSize: 12,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  arrowContainer: {
    marginLeft: spacing.sm,
  },
  bottomSpacing: {
    height: spacing.xl,
  },
});

export default LessonScreen;
