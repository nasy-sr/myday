export type Priority = 'low' | 'medium' | 'high';

export interface TodoItem {
  id: string;
  title: string;
  category: string;
  dueDate: string; // YYYY-MM-DD
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export interface HabitItem {
  id: string;
  name: string;
  emoji: string;
  completedDates: string[]; // array of YYYY-MM-DD
  createdAt: string;
}

export type TransactionType = 'income' | 'expense';

export interface TransactionItem {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // YYYY-MM-DD
  note?: string;
  createdAt: string;
}

export type MoodType = 'bahagia' | 'tenang' | 'semangat' | 'lelah' | 'sedih';

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  mood: MoodType;
  gratitude: string;
  content: string;
  createdAt: string;
}

export interface GoalItem {
  id: string;
  title: string;
  category: string;
  targetDate: string;
  progress: number; // 0 - 100
  completed: boolean;
  createdAt: string;
}

export type TabId = 'dashboard' | 'agenda' | 'habits' | 'finance' | 'journal' | 'goals';
