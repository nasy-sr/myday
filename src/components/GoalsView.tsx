import React, { useState } from 'react';
import { Calendar, CheckCircle2, Plus, Target, Trash2 } from 'lucide-react';
import { formatDateID } from '../lib/utils';
import type { GoalItem } from '../types';

interface GoalsViewProps {
  goals: GoalItem[];
  onAdd: (input: Omit<GoalItem, 'id' | 'completed' | 'createdAt'>) => void;
  onUpdateProgress: (id: string, progress: number) => void;
  onDelete: (id: string) => void;
}

const GOAL_CATEGORIES = ['Pengembangan Diri', 'Keuangan', 'Karier', 'Kesehatan', 'Relasi'];

export const GoalsView: React.FC<GoalsViewProps> = ({
  goals,
  onAdd,
  onUpdateProgress,
  onDelete,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Pengembangan Diri');
  const [targetDate, setTargetDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      title: title.trim(),
      category,
      targetDate,
      progress: 0,
    });
    setTitle('');
    setTargetDate('');
  };

  return (
    <div className="animate-fade-in space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#2A223D]">Target & Goals</h2>
        <p className="text-xs text-[#72668A]">Pecah impian jangka panjangmu jadi progres nyata</p>
      </div>

      {/* Add Goal */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm space-y-3"
      >
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Apa target yang ingin kamu capai?"
            className="flex-1 rounded-2xl border border-[#E5DCFA] bg-[#FAF7FF] px-4 py-2.5 text-sm outline-none transition focus:border-[#8B6CE8] focus:bg-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#8B6CE8] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#8B6CE8]/25 transition hover:bg-[#7856DF]"
          >
            <Plus className="h-4 w-4" />
            Tambah Goal
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-1.5 text-xs font-medium text-[#584B73] outline-none"
          >
            {GOAL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-1.5 text-xs text-[#72668A]">
            <span>Target selesai:</span>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-1.5 text-xs font-medium text-[#584B73] outline-none"
            />
          </div>
        </div>
      </form>

      {/* Goals List */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        {goals.length === 0 ? (
          <div className="sm:col-span-2 rounded-3xl border border-dashed border-[#D8C9FB] bg-white/60 p-8 text-center text-sm text-[#72668A]">
            Belum ada target yang dibuat.
          </div>
        ) : (
          goals.map((goal) => (
            <div
              key={goal.id}
              className="rounded-3xl border border-[#EDE7FA] bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F3EEFF] text-[#8B6CE8]">
                      {goal.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-[#4FA983]" />
                      ) : (
                        <Target className="h-5 w-5" />
                      )}
                    </span>
                    <div>
                      <span className="rounded-full bg-[#FAF7FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#8B6CE8] border border-[#EDE7FA]">
                        {goal.category}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onDelete(goal.id)}
                    className="rounded-xl p-1.5 text-[#B8A9D4] transition hover:bg-[#FFF1F2] hover:text-[#DF6B83]"
                    aria-label="Hapus goal"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#2A223D]">{goal.title}</h3>
                {goal.targetDate && (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#72668A]">
                    <Calendar className="h-3.5 w-3.5" />
                    Target: {formatDateID(goal.targetDate)}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#72668A]">Progres</span>
                  <span className="text-[#6D4CD9]">{goal.progress}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F3EEFF]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#B79CED] to-[#8B6CE8] transition-all duration-300"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={goal.progress}
                  onChange={(e) => onUpdateProgress(goal.id, Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#8B6CE8] cursor-pointer"
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
