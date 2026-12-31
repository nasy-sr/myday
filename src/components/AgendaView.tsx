import React, { useState } from 'react';
import { Calendar, CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { formatDateID, getTodayISO } from '../lib/utils';
import type { Priority, TodoItem } from '../types';

interface AgendaViewProps {
  todos: TodoItem[];
  onAdd: (input: Omit<TodoItem, 'id' | 'completed' | 'createdAt'>) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const CATEGORIES = ['Pribadi', 'Kerja', 'Kesehatan', 'Belajar', 'Rumah'];

const PRIORITY_STYLE: Record<Priority, { label: string; badge: string }> = {
  high: { label: 'Prioritas', badge: 'bg-[#FFF1F2] text-[#DF6B83]' },
  medium: { label: 'Sedang', badge: 'bg-[#F3EEFF] text-[#8B6CE8]' },
  low: { label: 'Santai', badge: 'bg-[#F5F5F7] text-[#72668A]' },
};

export const AgendaView: React.FC<AgendaViewProps> = ({ todos, onAdd, onToggle, onDelete }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Pribadi');
  const [dueDate, setDueDate] = useState(getTodayISO());
  const [priority, setPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), category, dueDate, priority });
    setTitle('');
  };

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  return (
    <div className="animate-fade-in space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#2A223D]">Agenda & To-Do Harian</h2>
          <p className="text-xs text-[#72668A]">Catat tugasmu biar pikiran lebih ringan</p>
        </div>
        <div className="flex rounded-2xl bg-[#F3EEFF] p-1">
          {(['all', 'active', 'done'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                filter === tab ? 'bg-white text-[#6D4CD9] shadow-sm' : 'text-[#72668A]'
              }`}
            >
              {tab === 'all' ? 'Semua' : tab === 'active' ? 'Aktif' : 'Selesai'}
            </button>
          ))}
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm space-y-3"
      >
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Apa yang perlu dikerjakan hari ini?"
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
        <div className="flex flex-wrap gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-1.5 text-xs font-medium text-[#584B73] outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-1.5 text-xs font-medium text-[#584B73] outline-none"
          >
            <option value="high">Prioritas Tinggi</option>
            <option value="medium">Prioritas Sedang</option>
            <option value="low">Santai</option>
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-1.5 text-xs font-medium text-[#584B73] outline-none"
          />
        </div>
      </form>

      {/* List */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#D8C9FB] bg-white/60 p-8 text-center text-sm text-[#72668A]">
            Belum ada agenda di daftar ini.
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm transition hover:border-[#D3C2FA]"
            >
              <button onClick={() => onToggle(item.id)} className="shrink-0">
                {item.completed ? (
                  <CheckCircle2 className="h-6 w-6 text-[#8B6CE8]" />
                ) : (
                  <Circle className="h-6 w-6 text-[#C4B0F8]" />
                )}
              </button>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-sm font-semibold ${
                    item.completed ? 'text-[#9B8AB8] line-through' : 'text-[#2A223D]'
                  }`}
                >
                  {item.title}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="rounded-full bg-[#FAF7FF] px-2.5 py-0.5 font-medium text-[#72668A] border border-[#EDE7FA]">
                    {item.category}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 font-semibold ${PRIORITY_STYLE[item.priority].badge}`}>
                    {PRIORITY_STYLE[item.priority].label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#8D7FA8]">
                    <Calendar className="h-3 w-3" />
                    {formatDateID(item.dueDate)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onDelete(item.id)}
                className="rounded-xl p-2 text-[#B8A9D4] transition hover:bg-[#FFF1F2] hover:text-[#DF6B83]"
                aria-label="Hapus agenda"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
