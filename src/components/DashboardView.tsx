import React from 'react';
import {
  CheckCircle2,
  Circle,
  Flame,
  Sparkles,
  Target,
  Wallet,
  BookHeart,
  ArrowRight,
} from 'lucide-react';
import { formatRupiah, getTodayISO } from '../lib/utils';
import type {
  GoalItem,
  HabitItem,
  JournalEntry,
  TabId,
  TodoItem,
  TransactionItem,
} from '../types';

interface DashboardViewProps {
  todos: TodoItem[];
  habits: HabitItem[];
  transactions: TransactionItem[];
  journals: JournalEntry[];
  goals: GoalItem[];
  onToggleTodo: (id: string) => void;
  onToggleHabit: (id: string, date: string) => void;
  onNavigate: (tab: TabId) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  todos,
  habits,
  transactions,
  journals,
  goals,
  onToggleTodo,
  onToggleHabit,
  onNavigate,
}) => {
  const today = getTodayISO();
  const todayTodos = todos.filter((t) => t.dueDate === today || !t.completed).slice(0, 4);
  const completedTodosCount = todos.filter((t) => t.completed).length;

  const doneHabitsToday = habits.filter((h) => h.completedDates.includes(today)).length;

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const latestJournal = journals[0];
  const avgGoalProgress =
    goals.length > 0
      ? Math.round(goals.reduce((acc, g) => acc + g.progress, 0) / goals.length)
      : 0;

  return (
    <div className="animate-fade-in space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#9D82EE] via-[#8B6CE8] to-[#7454D8] p-6 text-white shadow-lg shadow-[#8B6CE8]/25">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-xl" />
        <div className="absolute -bottom-10 left-1/3 h-32 w-32 rounded-full bg-white/10 blur-xl" />
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Ruang Harianmu
            </span>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight">
              Pelan-pelan tapi tertata 💜
            </h2>
            <p className="mt-1 text-sm text-white/85">
              Pantau agenda, kebiasaan baik, keuangan, jurnal, dan impianmu dari HP maupun laptop.
            </p>
          </div>
          <div className="flex shrink-0 gap-2 sm:flex-col sm:items-end">
            <div className="rounded-2xl bg-white/15 px-4 py-2.5 backdrop-blur-sm">
              <p className="text-[11px] uppercase tracking-wider text-white/80">Saldo Saat Ini</p>
              <p className="text-lg font-extrabold">{formatRupiah(balance)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <button
          onClick={() => onNavigate('agenda')}
          className="group rounded-3xl border border-[#EDE7FA] bg-white p-4 text-left shadow-sm transition hover:border-[#CBB8FA] hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F3EEFF] text-[#8B6CE8]">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <ArrowRight className="h-4 w-4 text-[#B79CED] transition group-hover:translate-x-0.5" />
          </div>
          <p className="mt-3 text-xs font-medium text-[#72668A]">Agenda Selesai</p>
          <p className="mt-0.5 text-xl font-bold text-[#2A223D]">
            {completedTodosCount} <span className="text-xs font-normal text-[#72668A]">/ {todos.length}</span>
          </p>
        </button>

        <button
          onClick={() => onNavigate('habits')}
          className="group rounded-3xl border border-[#EDE7FA] bg-white p-4 text-left shadow-sm transition hover:border-[#CBB8FA] hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#FFF6E6] text-[#D99B43]">
              <Flame className="h-5 w-5" />
            </span>
            <ArrowRight className="h-4 w-4 text-[#B79CED] transition group-hover:translate-x-0.5" />
          </div>
          <p className="mt-3 text-xs font-medium text-[#72668A]">Habit Hari Ini</p>
          <p className="mt-0.5 text-xl font-bold text-[#2A223D]">
            {doneHabitsToday} <span className="text-xs font-normal text-[#72668A]">/ {habits.length}</span>
          </p>
        </button>

        <button
          onClick={() => onNavigate('finance')}
          className="group rounded-3xl border border-[#EDE7FA] bg-white p-4 text-left shadow-sm transition hover:border-[#CBB8FA] hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#4FA983]">
              <Wallet className="h-5 w-5" />
            </span>
            <ArrowRight className="h-4 w-4 text-[#B79CED] transition group-hover:translate-x-0.5" />
          </div>
          <p className="mt-3 text-xs font-medium text-[#72668A]">Pengeluaran</p>
          <p className="mt-0.5 text-base font-bold text-[#2A223D] truncate">
            {formatRupiah(totalExpense)}
          </p>
        </button>

        <button
          onClick={() => onNavigate('goals')}
          className="group rounded-3xl border border-[#EDE7FA] bg-white p-4 text-left shadow-sm transition hover:border-[#CBB8FA] hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F3EEFF] text-[#8B6CE8]">
              <Target className="h-5 w-5" />
            </span>
            <ArrowRight className="h-4 w-4 text-[#B79CED] transition group-hover:translate-x-0.5" />
          </div>
          <p className="mt-3 text-xs font-medium text-[#72668A]">Rata-rata Goals</p>
          <p className="mt-0.5 text-xl font-bold text-[#2A223D]">{avgGoalProgress}%</p>
        </button>
      </div>

      {/* Two-column Quick Focus */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Agenda Preview */}
        <div className="rounded-3xl border border-[#EDE7FA] bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold text-[#2A223D]">Fokus Agenda</h3>
            <button
              onClick={() => onNavigate('agenda')}
              className="text-xs font-semibold text-[#8B6CE8] hover:underline"
            >
              Lihat semua
            </button>
          </div>
          {todayTodos.length === 0 ? (
            <p className="rounded-2xl bg-[#FAF7FF] p-4 text-center text-xs text-[#72668A]">
              Belum ada agenda. Yuk tambah tugas pertamamu!
            </p>
          ) : (
            <div className="space-y-2.5">
              {todayTodos.map((todo) => (
                <button
                  key={todo.id}
                  onClick={() => onToggleTodo(todo.id)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-[#F3EEFF] bg-[#FAF7FF]/60 px-3.5 py-2.5 text-left transition hover:bg-[#F3EEFF]/70"
                >
                  {todo.completed ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#8B6CE8]" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-[#B79CED]" />
                  )}
                  <span
                    className={`flex-1 text-sm ${
                      todo.completed ? 'text-[#9B8AB8] line-through' : 'font-medium text-[#2A223D]'
                    }`}
                  >
                    {todo.title}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#72668A] border border-[#EDE7FA]">
                    {todo.category}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Habit & Journal Preview */}
        <div className="space-y-5">
          <div className="rounded-3xl border border-[#EDE7FA] bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold text-[#2A223D]">Ceklis Habit Hari Ini</h3>
              <button
                onClick={() => onNavigate('habits')}
                className="text-xs font-semibold text-[#8B6CE8] hover:underline"
              >
                Kelola
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {habits.slice(0, 6).map((habit) => {
                const done = habit.completedDates.includes(today);
                return (
                  <button
                    key={habit.id}
                    onClick={() => onToggleHabit(habit.id, today)}
                    className={`inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold transition ${
                      done
                        ? 'bg-[#8B6CE8] text-white shadow-sm shadow-[#8B6CE8]/25'
                        : 'border border-[#EDE7FA] bg-[#FAF7FF] text-[#584B73] hover:bg-[#F3EEFF]'
                    }`}
                  >
                    <span>{habit.emoji}</span>
                    <span>{habit.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-[#EDE7FA] bg-white p-5 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-bold text-[#2A223D]">
                <BookHeart className="h-4 w-4 text-[#8B6CE8]" />
                Catatan Jurnal Terbaru
              </h3>
              <button
                onClick={() => onNavigate('journal')}
                className="text-xs font-semibold text-[#8B6CE8] hover:underline"
              >
                Tulis Jurnal
              </button>
            </div>
            {latestJournal ? (
              <div className="rounded-2xl bg-[#FAF7FF] p-3.5 border border-[#F3EEFF]">
                <p className="text-xs font-semibold text-[#8B6CE8] capitalize">
                  Mood: {latestJournal.mood} • {latestJournal.date}
                </p>
                <p className="mt-1 line-clamp-2 text-sm text-[#584B73]">{latestJournal.content}</p>
              </div>
            ) : (
              <p className="text-xs text-[#72668A]">Belum ada catatan jurnal.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
