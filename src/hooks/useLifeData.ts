import { useCallback, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { generateId, getTodayISO } from '../lib/utils';
import type {
  GoalItem,
  HabitItem,
  JournalEntry,
  TodoItem,
  TransactionItem,
} from '../types';

const STORAGE_KEY = 'life_digital_local_data_v1';

interface LocalStore {
  todos: TodoItem[];
  habits: HabitItem[];
  transactions: TransactionItem[];
  journals: JournalEntry[];
  goals: GoalItem[];
}

function getDefaultData(): LocalStore {
  const today = getTodayISO();
  return {
    todos: [
      {
        id: generateId(),
        title: 'Rapikan meja kerja & rencanakan minggu ini',
        category: 'Pribadi',
        dueDate: today,
        priority: 'high',
        completed: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        title: 'Minum air putih 2 liter',
        category: 'Kesehatan',
        dueDate: today,
        priority: 'medium',
        completed: true,
        createdAt: new Date().toISOString(),
      },
    ],
    habits: [
      {
        id: generateId(),
        name: 'Olahraga / Stretching 15 menit',
        emoji: '🧘‍♀️',
        completedDates: [today],
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        name: 'Membaca buku 10 halaman',
        emoji: '📖',
        completedDates: [],
        createdAt: new Date().toISOString(),
      },
    ],
    transactions: [
      {
        id: generateId(),
        title: 'Gaji / Pemasukan Utama',
        amount: 3500000,
        type: 'income',
        category: 'Gaji',
        date: today,
        note: 'Contoh pemasukan awal',
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        title: 'Kopi & Sarapan',
        amount: 35000,
        type: 'expense',
        category: 'Makanan',
        date: today,
        note: 'Matcha latte',
        createdAt: new Date().toISOString(),
      },
    ],
    journals: [
      {
        id: generateId(),
        date: today,
        mood: 'tenang',
        gratitude: 'Bersyukur hari ini bisa mulai menata hidup lebih rapi.',
        content: 'Mulai pakai Life Digital versiku sendiri dengan tema ungu soft yang adem di mata.',
        createdAt: new Date().toISOString(),
      },
    ],
    goals: [
      {
        id: generateId(),
        title: 'Dana Darurat 10 Juta',
        category: 'Keuangan',
        targetDate: '2026-12-31',
        progress: 40,
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

function loadLocalStore(): LocalStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const defaults = getDefaultData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
    return JSON.parse(raw) as LocalStore;
  } catch {
    return getDefaultData();
  }
}

export function useLifeData(user: User | null) {
  const isCloud = Boolean(isSupabaseConfigured && supabase && user);

  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [habits, setHabits] = useState<HabitItem[]>([]);
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [goals, setGoals] = useState<GoalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  const persistLocal = useCallback((next: Partial<LocalStore>) => {
    const current = loadLocalStore();
    const merged: LocalStore = { ...current, ...next };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  }, []);

  const fetchAll = useCallback(async () => {
    setSyncing(true);
    if (!isCloud || !supabase || !user) {
      const local = loadLocalStore();
      setTodos(local.todos);
      setHabits(local.habits);
      setTransactions(local.transactions);
      setJournals(local.journals);
      setGoals(local.goals);
      setLoading(false);
      setSyncing(false);
      return;
    }

    try {
      const [tRes, hRes, txRes, jRes, gRes] = await Promise.all([
        supabase.from('todos').select('*').order('created_at', { ascending: false }),
        supabase.from('habits').select('*').order('created_at', { ascending: true }),
        supabase.from('transactions').select('*').order('date', { ascending: false }),
        supabase.from('journals').select('*').order('date', { ascending: false }),
        supabase.from('goals').select('*').order('created_at', { ascending: false }),
      ]);

      if (tRes.data) {
        setTodos(
          tRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            category: r.category,
            dueDate: r.due_date,
            priority: r.priority,
            completed: r.completed,
            createdAt: r.created_at,
          }))
        );
      }
      if (hRes.data) {
        setHabits(
          hRes.data.map((r) => ({
            id: r.id,
            name: r.name,
            emoji: r.emoji,
            completedDates: r.completed_dates ?? [],
            createdAt: r.created_at,
          }))
        );
      }
      if (txRes.data) {
        setTransactions(
          txRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            amount: Number(r.amount),
            type: r.type,
            category: r.category,
            date: r.date,
            note: r.note ?? '',
            createdAt: r.created_at,
          }))
        );
      }
      if (jRes.data) {
        setJournals(
          jRes.data.map((r) => ({
            id: r.id,
            date: r.date,
            mood: r.mood,
            gratitude: r.gratitude ?? '',
            content: r.content,
            createdAt: r.created_at,
          }))
        );
      }
      if (gRes.data) {
        setGoals(
          gRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            category: r.category,
            targetDate: r.target_date ?? '',
            progress: Number(r.progress),
            completed: r.completed,
            createdAt: r.created_at,
          }))
        );
      }
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  }, [isCloud, user]);

  useEffect(() => {
    void fetchAll();
  }, [fetchAll]);

  // Auto-refresh when switching back to browser tab or Android app
  useEffect(() => {
    const onFocus = () => {
      if (isCloud) void fetchAll();
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [isCloud, fetchAll]);

  // --- TODOS ---
  const addTodo = async (input: Omit<TodoItem, 'id' | 'completed' | 'createdAt'>) => {
    const item: TodoItem = {
      ...input,
      id: generateId(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    const next = [item, ...todos];
    setTodos(next);

    if (isCloud && supabase && user) {
      await supabase.from('todos').insert({
        id: item.id,
        user_id: user.id,
        title: item.title,
        category: item.category,
        due_date: item.dueDate,
        priority: item.priority,
        completed: item.completed,
      });
    } else {
      persistLocal({ todos: next });
    }
  };

  const toggleTodo = async (id: string) => {
    const target = todos.find((t) => t.id === id);
    if (!target) return;
    const completed = !target.completed;
    const next = todos.map((t) => (t.id === id ? { ...t, completed } : t));
    setTodos(next);

    if (isCloud && supabase) {
      await supabase.from('todos').update({ completed }).eq('id', id);
    } else {
      persistLocal({ todos: next });
    }
  };

  const deleteTodo = async (id: string) => {
    const next = todos.filter((t) => t.id !== id);
    setTodos(next);

    if (isCloud && supabase) {
      await supabase.from('todos').delete().eq('id', id);
    } else {
      persistLocal({ todos: next });
    }
  };

  // --- HABITS ---
  const addHabit = async (name: string, emoji: string) => {
    const item: HabitItem = {
      id: generateId(),
      name,
      emoji,
      completedDates: [],
      createdAt: new Date().toISOString(),
    };
    const next = [...habits, item];
    setHabits(next);

    if (isCloud && supabase && user) {
      await supabase.from('habits').insert({
        id: item.id,
        user_id: user.id,
        name: item.name,
        emoji: item.emoji,
        completed_dates: item.completedDates,
      });
    } else {
      persistLocal({ habits: next });
    }
  };

  const toggleHabitDate = async (id: string, date: string) => {
    const target = habits.find((h) => h.id === id);
    if (!target) return;
    const exists = target.completedDates.includes(date);
    const completedDates = exists
      ? target.completedDates.filter((d) => d !== date)
      : [...target.completedDates, date];
    const next = habits.map((h) => (h.id === id ? { ...h, completedDates } : h));
    setHabits(next);

    if (isCloud && supabase) {
      await supabase.from('habits').update({ completed_dates: completedDates }).eq('id', id);
    } else {
      persistLocal({ habits: next });
    }
  };

  const deleteHabit = async (id: string) => {
    const next = habits.filter((h) => h.id !== id);
    setHabits(next);

    if (isCloud && supabase) {
      await supabase.from('habits').delete().eq('id', id);
    } else {
      persistLocal({ habits: next });
    }
  };

  // --- TRANSACTIONS ---
  const addTransaction = async (input: Omit<TransactionItem, 'id' | 'createdAt'>) => {
    const item: TransactionItem = {
      ...input,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    const next = [item, ...transactions];
    setTransactions(next);

    if (isCloud && supabase && user) {
      await supabase.from('transactions').insert({
        id: item.id,
        user_id: user.id,
        title: item.title,
        amount: item.amount,
        type: item.type,
        category: item.category,
        date: item.date,
        note: item.note ?? '',
      });
    } else {
      persistLocal({ transactions: next });
    }
  };

  const deleteTransaction = async (id: string) => {
    const next = transactions.filter((tx) => tx.id !== id);
    setTransactions(next);

    if (isCloud && supabase) {
      await supabase.from('transactions').delete().eq('id', id);
    } else {
      persistLocal({ transactions: next });
    }
  };

  // --- JOURNALS ---
  const addJournal = async (input: Omit<JournalEntry, 'id' | 'createdAt'>) => {
    const item: JournalEntry = {
      ...input,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    const next = [item, ...journals];
    setJournals(next);

    if (isCloud && supabase && user) {
      await supabase.from('journals').insert({
        id: item.id,
        user_id: user.id,
        date: item.date,
        mood: item.mood,
        gratitude: item.gratitude,
        content: item.content,
      });
    } else {
      persistLocal({ journals: next });
    }
  };

  const deleteJournal = async (id: string) => {
    const next = journals.filter((j) => j.id !== id);
    setJournals(next);

    if (isCloud && supabase) {
      await supabase.from('journals').delete().eq('id', id);
    } else {
      persistLocal({ journals: next });
    }
  };

  // --- GOALS ---
  const addGoal = async (input: Omit<GoalItem, 'id' | 'completed' | 'createdAt'>) => {
    const item: GoalItem = {
      ...input,
      id: generateId(),
      completed: input.progress >= 100,
      createdAt: new Date().toISOString(),
    };
    const next = [item, ...goals];
    setGoals(next);

    if (isCloud && supabase && user) {
      await supabase.from('goals').insert({
        id: item.id,
        user_id: user.id,
        title: item.title,
        category: item.category,
        target_date: item.targetDate,
        progress: item.progress,
        completed: item.completed,
      });
    } else {
      persistLocal({ goals: next });
    }
  };

  const updateGoalProgress = async (id: string, progress: number) => {
    const clamped = Math.max(0, Math.min(100, progress));
    const completed = clamped >= 100;
    const next = goals.map((g) => (g.id === id ? { ...g, progress: clamped, completed } : g));
    setGoals(next);

    if (isCloud && supabase) {
      await supabase.from('goals').update({ progress: clamped, completed }).eq('id', id);
    } else {
      persistLocal({ goals: next });
    }
  };

  const deleteGoal = async (id: string) => {
    const next = goals.filter((g) => g.id !== id);
    setGoals(next);

    if (isCloud && supabase) {
      await supabase.from('goals').delete().eq('id', id);
    } else {
      persistLocal({ goals: next });
    }
  };

  return {
    isCloud,
    loading,
    syncing,
    refresh: fetchAll,
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    habits,
    addHabit,
    toggleHabitDate,
    deleteHabit,
    transactions,
    addTransaction,
    deleteTransaction,
    journals,
    addJournal,
    deleteJournal,
    goals,
    addGoal,
    updateGoalProgress,
    deleteGoal,
  };
}
