import React, { useState } from 'react';
import { Cloud, Lock, Mail, Sparkles, X } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setMessage(null);

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage({ type: 'success', text: 'Berhasil masuk! Data cloud sedang disinkronkan.' });
        setTimeout(() => onClose(), 800);
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage({
          type: 'success',
          text: 'Akun berhasil dibuat! Cek email untuk verifikasi (atau langsung login jika konfirmasi dimatikan).',
        });
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Terjadi kesalahan saat autentikasi.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A223D]/40 p-4 backdrop-blur-sm">
      <div className="animate-fade-in relative w-full max-w-md rounded-3xl border border-[#EDE7FA] bg-white p-6 shadow-2xl shadow-[#8B6CE8]/15">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[#72668A] transition hover:bg-[#F3EEFF]"
          aria-label="Tutup"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F3EEFF] text-[#8B6CE8]">
            <Cloud className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#2A223D]">Sinkronisasi Cloud</h3>
            <p className="text-xs text-[#72668A]">Hubungkan data HP Android & Web Laptop</p>
          </div>
        </div>

        {!isSupabaseConfigured ? (
          <div className="space-y-3 rounded-2xl bg-[#FAF7FF] p-4 text-sm text-[#584B73] border border-[#EDE7FA]">
            <p className="font-semibold text-[#2A223D] flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#8B6CE8]" />
              Mode Lokal Aktif
            </p>
            <p className="text-xs leading-relaxed">
              Aplikasi saat ini berjalan di <strong>Mode Lokal</strong> (data tersimpan di browser ini).
              Untuk menyinkronkan data antara HP Android dan Laptop secara real-time:
            </p>
            <ol className="list-decimal pl-4 text-xs space-y-1 text-[#72668A]">
              <li>Buat project gratis di <strong>supabase.com</strong>.</li>
              <li>Jalankan isi file <code className="rounded bg-[#EDE7FA] px-1">supabase/schema.sql</code> di SQL Editor.</li>
              <li>Salin <code className="rounded bg-[#EDE7FA] px-1">.env.example</code> ke <code className="rounded bg-[#EDE7FA] px-1">.env.local</code> dan isi URL + Anon Key-nya.</li>
            </ol>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex rounded-2xl bg-[#F5F0FF] p-1">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
                  mode === 'login' ? 'bg-white text-[#6D4CD9] shadow-sm' : 'text-[#72668A]'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
                  mode === 'register' ? 'bg-white text-[#6D4CD9] shadow-sm' : 'text-[#72668A]'
                }`}
              >
                Daftar Akun
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#584B73]">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[#9B8AB8]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kamu@email.com"
                  className="w-full rounded-2xl border border-[#E5DCFA] bg-[#FAF7FF] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#8B6CE8] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#584B73]">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#9B8AB8]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-2xl border border-[#E5DCFA] bg-[#FAF7FF] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#8B6CE8] focus:bg-white"
                />
              </div>
            </div>

            {message && (
              <div
                className={`rounded-2xl px-3.5 py-2.5 text-xs font-medium ${
                  message.type === 'error'
                    ? 'bg-[#FFF1F2] text-[#C94A65]'
                    : 'bg-[#ECFDF5] text-[#2F8562]'
                }`}
              >
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-[#8B6CE8] py-3 text-sm font-semibold text-white shadow-md shadow-[#8B6CE8]/25 transition hover:bg-[#7856DF] disabled:opacity-60"
            >
              {loading ? 'Memproses...' : mode === 'login' ? 'Masuk & Sinkronkan' : 'Buat Akun Pribadi'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
