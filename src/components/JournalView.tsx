import React, { useState } from 'react';
import { BookHeart, Plus, Sparkles, Trash2 } from 'lucide-react';
import { formatDateID, getTodayISO } from '../lib/utils';
import type { JournalEntry, MoodType } from '../types';

interface JournalViewProps {
  journals: JournalEntry[];
  onAdd: (input: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  onDelete: (id: string) => void;
}

const MOODS: { id: MoodType; label: string; emoji: string }[] = [
  { id: 'bahagia', label: 'Bahagia', emoji: '😊' },
  { id: 'tenang', label: 'Tenang', emoji: '😌' },
  { id: 'semangat', label: 'Semangat', emoji: '🤩' },
  { id: 'lelah', label: 'Lelah', emoji: '🥱' },
  { id: 'sedih', label: 'Sedih', emoji: '😔' },
];

export const JournalView: React.FC<JournalViewProps> = ({ journals, onAdd, onDelete }) => {
  const [mood, setMood] = useState<MoodType>('tenang');
  const [date, setDate] = useState(getTodayISO());
  const [gratitude, setGratitude] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onAdd({
      date,
      mood,
      gratitude: gratitude.trim(),
      content: content.trim(),
    });
    setGratitude('');
    setContent('');
  };

  return (
    <div className="animate-fade-in space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#2A223D]">Jurnal & Mood Tracker</h2>
        <p className="text-xs text-[#72668A]">Ruang aman untuk bercerita dan bersyukur setiap hari</p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#EDE7FA] bg-white p-5 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#584B73]">Bagaimana perasaanmu hari ini?</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-1.5 text-xs font-medium text-[#584B73] outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMood(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-semibold transition ${
                mood === m.id
                  ? 'bg-[#8B6CE8] text-white shadow-sm shadow-[#8B6CE8]/25'
                  : 'border border-[#EDE7FA] bg-[#FAF7FF] text-[#584B73] hover:bg-[#F3EEFF]'
              }`}
            >
              <span>{m.emoji}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>

        <div>
          <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#584B73]">
            <Sparkles className="h-3.5 w-3.5 text-[#8B6CE8]" />
            Hal yang disyukuri hari ini
          </label>
          <input
            type="text"
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder="Misal: Bisa minum teh hangat dan kerja dengan fokus..."
            className="w-full rounded-2xl border border-[#E5DCFA] bg-[#FAF7FF] px-4 py-2.5 text-sm outline-none transition focus:border-[#8B6CE8] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#584B73]">
            <BookHeart className="h-3.5 w-3.5 text-[#8B6CE8]" />
            Cerita atau refleksi hari ini
          </label>
          <textarea
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tuliskan isi pikiranmu di sini..."
            className="w-full rounded-2xl border border-[#E5DCFA] bg-[#FAF7FF] p-4 text-sm outline-none transition focus:border-[#8B6CE8] focus:bg-white"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#8B6CE8] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#8B6CE8]/25 transition hover:bg-[#7856DF]"
        >
          <Plus className="h-4 w-4" />
          Simpan Jurnal
        </button>
      </form>

      {/* Entries */}
      <div className="space-y-3">
        {journals.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#D8C9FB] bg-white/60 p-8 text-center text-sm text-[#72668A]">
            Belum ada catatan jurnal.
          </div>
        ) : (
          journals.map((entry) => {
            const moodMeta = MOODS.find((m) => m.id === entry.mood) ?? MOODS[1];
            return (
              <div
                key={entry.id}
                className="rounded-3xl border border-[#EDE7FA] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3EEFF] text-xl">
                      {moodMeta.emoji}
                    </span>
                    <div>
                      <span className="inline-block rounded-full bg-[#F3EEFF] px-2.5 py-0.5 text-[11px] font-bold text-[#6D4CD9]">
                        {moodMeta.label}
                      </span>
                      <p className="mt-0.5 text-xs text-[#72668A]">{formatDateID(entry.date)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onDelete(entry.id)}
                    className="rounded-xl p-2 text-[#B8A9D4] transition hover:bg-[#FFF1F2] hover:text-[#DF6B83]"
                    aria-label="Hapus jurnal"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {entry.gratitude && (
                  <div className="mt-3 rounded-2xl bg-[#FAF7FF] px-3.5 py-2.5 text-xs text-[#584B73] border border-[#F0EAFC]">
                    <span className="font-semibold text-[#8B6CE8]">Syukur: </span>
                    {entry.gratitude}
                  </div>
                )}

                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#2A223D]">
                  {entry.content}
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
