// types.ts

export interface DailyData {
  day: string;
  screenTime: number; // hours
  sleepHours: number; // hours
  restingPulse: number; // bpm
  wellnessScore: number; // 0-100
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
}

export interface Counselor {
  id: number;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
}

export interface PersonalizedAdvice {
  title: string;
  description: string;
}

export interface WellnessAnalysis {
  wellnessScore: number;
  scoreRationale: string;
  behavioralSummary: string;
  positiveObservations: string[];
  areasForImprovement: string[];
  personalizedAdvice: PersonalizedAdvice[];
}

export interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
}
