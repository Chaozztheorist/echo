import type { DailyData, Counselor, Quest } from './types';

export const MOCK_DATA: DailyData[] = [
  { day: 'Day 1', screenTime: 8, sleepHours: 6, restingPulse: 75, wellnessScore: 55 },
  { day: 'Day 2', screenTime: 9, sleepHours: 5.5, restingPulse: 78, wellnessScore: 48 },
  { day: 'Day 3', screenTime: 6, sleepHours: 7, restingPulse: 72, wellnessScore: 75 },
  { day: 'Day 4', screenTime: 7, sleepHours: 7.5, restingPulse: 68, wellnessScore: 82 },
  { day: 'Day 5', screenTime: 5, sleepHours: 8, restingPulse: 65, wellnessScore: 90 },
  { day: 'Day 6', screenTime: 8.5, sleepHours: 6.5, restingPulse: 76, wellnessScore: 60 },
];

export const MOCK_COUNSELORS: Counselor[] = [
  {
    id: 1,
    name: 'Dr. Evelyn Reed',
    specialty: 'Cognitive Behavioral Therapy (CBT)',
    bio: 'Specializing in stress and anxiety management with over 10 years of experience helping clients build resilience.',
    imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Dr. Marcus Thorne',
    specialty: 'Mindfulness & Burnout Prevention',
    bio: 'Expert in mindfulness-based stress reduction (MBSR) for professionals experiencing burnout and work-related stress.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Dr. Lena Petrova',
    specialty: 'Sleep & Performance Psychology',
    bio: 'Dedicated to helping individuals optimize their sleep patterns to enhance mental and physical performance.',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
  },
];

export const STARTER_QUESTS: Omit<Quest, 'id' | 'isCompleted'>[] = [
    { title: 'Mindful Morning', description: 'Start your day with a 5-minute meditation.' },
    { title: 'Hydration Helper', description: 'Drink 8 glasses of water today.' },
    { title: 'Quick Stretch', description: 'Take a 5-minute stretching break.' },
    { title: 'Screen-Free Meal', description: 'Eat one meal without looking at a screen.' },
    { title: 'Gratitude Moment', description: 'Write down one thing you\'re grateful for.' },
    { title: 'Fresh Air Walk', description: 'Take a 15-minute walk outside.' },
    { title: 'Connect with Someone', description: 'Call or message a friend or family member.' },
    { title: 'Tidy Up', description: 'Spend 10 minutes decluttering a small space.' },
    { title: 'Read a Chapter', description: 'Read a few pages from a book.' },
    { title: 'Mindful Listening', description: 'Listen to a song without any distractions.' },
];