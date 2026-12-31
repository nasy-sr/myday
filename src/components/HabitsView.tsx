import React, { useState } from 'react';
import { Check, Flame, Plus, Trash2 } from 'lucide-react';
import { getLast7Days, getShortDayID, getTodayISO } from '../lib/utils';
import type { HabitItem } from '../types';

interface HabitsViewProps {
  habits: HabitItem[];
  onAdd: (name: string, emoji: string) => void;
  onToggleDate: (id: string, date: string) => void;
  onDelete: (id: string) => void;
}

const EMOJIS = ['✨', '💧', '🧘‍♀️', '📖', '🏃‍♀️', '🥗', '💤', '📝', '🎧', '🌿'];

export const HabitsView: React.FC<HabitsViewProps> = ({
  habits,
  onAdd,
  onToggleDate,
  onDelete,
}) => {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('✨');
  const last7 = getLast7Days();
  const today = getTodayISO();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name.trim(), emoji);
    setName('');
  };

  return (
    <div className="animate-fade-in space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#2A223D]">Habit Tracker</h2>
        <p className="text-xs text-[#72668A]">Bangun kebiasaan kecil yang konsisten setiap hari</p>
      </div>

      {/* Add Habit */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm space-y-3"
      >
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tambah kebiasaan baru (misal: Minum air 2L)"
            className="flex-1 rounded-2xl border border-[#E5DCFA] bg-[#FAF7FF] px-4 py-2.5 text-sm outline-none transition focus:border-[#8B6CE8] focus:bg-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#8B6CE8] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#8B6CE8]/25 transition hover:bg-[#7856DF]"
          >
            <Plus className="h-4 w-4" />
            Tambah
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-[#72668A]">Ikon:</span>
          {EMOJIS.map((em) => (
            <button
              key={em}
              type="button"
              onClick={() => setEmoji(em)}
              className={`rounded-xl px-2.5 py-1 text-base transition ${
                emoji === em ? 'bg-[#E9DFFF] ring-2 ring-[#8B6CE8]' : 'bg-[#FAF7FF] hover:bg-[#F3EEFF]'
              }`}
            >
              {em}
            </button>
          ))}
        </div>
      </form>

      {/* Habits Grid */}
      <div className="space-y-3">
        {habits.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#D8C9FB] bg-white/60 p-8 text-center text-sm text-[#72668A]">
            Belum ada habit yang dilacak. Yuk buat satu!
          </div>
        ) : (
          habits.map((habit) => {
            const totalDone = habit.completedDates.length;
            return (
              <div
                key={habit.id}
                className="rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3EEFF] text-xl">
                      {habit.emoji}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#2A223D]">{habit.name}</h3>
                      <p className="inline-flex items-center gap-1 text-xs text-[#8B6CE8] font-medium">
                        <Flame className="h-3.5 w-3.5" />
                        {totalDone} hari tercatat
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onDelete(habit.id)}
                    className="rounded-xl p-2 text-[#B8A9D4] transition hover:bg-[#FFF1F2] hover:text-[#DF6B83]"
                    aria-label="Hapus habit"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {/* 7-day tracker */}
                <div className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2">
                  {last7.map((dateStr) => {
                    const done = habit.completedDates.includes(dateStr);
                    const isToday = dateStr === today;
                    return (
                      <button
                        key={dateStr}
                        onClick={() => onToggleDate(habit.id, dateStr)}
                        className={`flex flex-col items-center justify-center rounded-2xl py-2 transition ${
                          done
                            ? 'bg-[#8B6CE8] text-white shadow-sm shadow-[#8B6CE8]/25'
                            : isToday
                              ? 'border-2 border-[#B79CED] bg-[#FAF7FF] text-[#584B73]'
                              : 'border border-[#F0EAFC] bg-[#FAF7FF]/60 text-[#8D7FA8] hover:bg-[#F3EEFF]'
                        }`}
                      >
                        <span className="text-[10px] font-medium">{getShortDayID(dateStr)}</span>
                        <span className="mt-0.5 text-xs font-bold">{dateStr.slice(8, 10)}</span>
                        <div className="mt-1 flex h-4 w-4 items-center justify-center">
                          {done ? <Check className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-current opacity-30" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
