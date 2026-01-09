
export enum GoalCategory {
  FINANCIAL = 'financial',
  HEALTH = 'health',
  EDUCATION = 'education',
  BUSINESS = 'business',
  FAMILY = 'family'
}

export enum Difficulty {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export interface Milestone {
  id: string;
  title: string;
  duration_weeks: number;
  tasks: string[];
  resources: string[];
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  difficulty: Difficulty;
  timeline_months: number;
  milestones: Milestone[];
  progress: number;
  streak: number;
  created_at: string;
}

export interface Habit {
  id: string;
  name: string;
  trigger: string; // The existing routine (e.g., "After I drink chai")
  time?: string;
  location?: string;
  streak: number;
  lastCompleted?: string; // ISO Date
  completedToday: boolean;
  history: string[]; // List of ISO dates
}

export interface Language {
  code: 'en' | 'sw';
  name: string;
}

export interface AIResponse {
  goal: string;
  category: string;
  timeline_months: number;
  milestones: {
    title: string;
    duration_weeks: number;
    tasks: string[];
    resources: string[];
  }[];
}
