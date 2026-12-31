import React, { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  BookHeart,
  CheckSquare,
  Cloud,
  CloudOff,
  Download,
  Flame,
  LayoutDashboard,
  LogOut,
  RefreshCw,
  Sparkles,
  Target,
  Wallet,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import { useLifeData } from './hooks/useLifeData';
import { AuthModal } from './components/AuthModal';
import { DashboardView } from './components/DashboardView';
import { AgendaView } from './components/AgendaView';
import { HabitsView } from './components/HabitsView';
import { FinanceView } from './components/FinanceView';
import { JournalView } from './components/JournalView';
import { GoalsView } from './components/GoalsView';
import type { TabId } from './types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Beranda', icon: LayoutDashboard },
  { id: 'agenda', label: 'Agenda', icon: CheckSquare },
  { id: 'habits', label: 'Habit', icon: Flame },
  { id: 'finance', label: 'Keuangan', icon: Wallet },
  { id: 'journal', label: 'Jurnal', icon: BookHeart },
  { id: 'goals', label: 'Goals', icon: Target },
];

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    void supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const data = useLifeData(user);

  return (
    <div className="min-h-screen bg-[#FAF7FF] text-[#2A223D] flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r border-[#EDE7FA] bg-white/90 backdrop-blur-md p-5">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A88BEB] to-[#7B5CE0] text-white shadow-md shadow-[#8B6CE8]/25">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-[#2A223D]">Life Digital</h1>
            <p className="text-[11px] font-medium text-[#8B6CE8]">Soft Purple Edition</p>
          </div>
        </div>

        <nav className="mt-8 flex-1 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#8B6CE8] text-white shadow-md shadow-[#8B6CE8]/25'
                    : 'text-[#675A82] hover:bg-[#F3EEFF] hover:text-[#4F3B87]'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-2.5 border-t border-[#F0EAFC] pt-4">
          {installPrompt && (
            <button
              onClick={handleInstall}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#D8C9FB] bg-[#F3EEFF] px-3 py-2.5 text-xs font-bold text-[#6D4CD9] transition hover:bg-[#E9DFFF]"
            >
              <Download className="h-4 w-4" />
              Install ke Perangkat
            </button>
          )}

          {user ? (
            <div className="rounded-2xl bg-[#FAF7FF] p-3 border border-[#EDE7FA]">
              <p className="truncate text-xs font-semibold text-[#2A223D]">{user.email}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4FA983]">
                  <Cloud className="h-3.5 w-3.5" />
                  Cloud Aktif
                </span>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#DF6B83] hover:underline"
                >
                  <LogOut className="h-3 w-3" />
                  Keluar
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setAuthOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-2.5 text-xs font-semibold text-[#584B73] transition hover:bg-[#F3EEFF]"
            >
              <CloudOff className="h-4 w-4 text-[#8B6CE8]" />
              {isSupabaseConfigured ? 'Masuk untuk Sync Cloud' : 'Mode Lokal (Setup Cloud)'}
            </button>
          )}
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 md:pl-64 pb-24 md:pb-10">
        {/* Top Bar (Mobile + Status) */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#EDE7FA] bg-[#FAF7FF]/85 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-2.5 md:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A88BEB] to-[#7B5CE0] text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-[#2A223D]">Life Digital</h1>
              <p className="text-[10px] font-medium text-[#8B6CE8]">
                {data.isCloud ? 'Tersinkronisasi' : 'Mode Lokal'}
              </p>
            </div>
          </div>

          <div className="hidden md:block">
            <p className="text-xs font-semibold text-[#72668A]">
              {new Intl.DateTimeFormat('id-ID', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              }).format(new Date())}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {installPrompt && (
              <button
                onClick={handleInstall}
                className="md:hidden inline-flex items-center gap-1 rounded-xl bg-[#F3EEFF] px-2.5 py-1.5 text-[11px] font-bold text-[#6D4CD9]"
              >
                <Download className="h-3.5 w-3.5" />
                Install
              </button>
            )}

            <button
              onClick={() => void data.refresh()}
              className="rounded-xl border border-[#EDE7FA] bg-white p-2 text-[#72668A] transition hover:bg-[#F3EEFF] hover:text-[#6D4CD9]"
              title="Segarkan data"
            >
              <RefreshCw className={`h-4 w-4 ${data.syncing ? 'animate-spin text-[#8B6CE8]' : ''}`} />
            </button>

            <button
              onClick={() => (user ? void handleLogout() : setAuthOpen(true))}
              className="md:hidden inline-flex items-center gap-1.5 rounded-xl border border-[#EDE7FA] bg-white px-3 py-1.5 text-xs font-semibold text-[#584B73]"
            >
              {user ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-[#4FA983]" />
                  <span>Keluar</span>
                </>
              ) : (
                <>
                  <CloudOff className="h-3.5 w-3.5 text-[#8B6CE8]" />
                  <span>Sync</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto max-w-4xl px-4 py-6 sm:px-8">
          {data.loading ? (
            <div className="space-y-4">
              <div className="h-36 animate-pulse rounded-3xl bg-[#EDE7FA]/60" />
              <div className="grid grid-cols-2 gap-3.5">
                <div className="h-28 animate-pulse rounded-3xl bg-[#EDE7FA]/60" />
                <div className="h-28 animate-pulse rounded-3xl bg-[#EDE7FA]/60" />
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <DashboardView
                  todos={data.todos}
                  habits={data.habits}
                  transactions={data.transactions}
                  journals={data.journals}
                  goals={data.goals}
                  onToggleTodo={data.toggleTodo}
                  onToggleHabit={data.toggleHabitDate}
                  onNavigate={setActiveTab}
                />
              )}
              {activeTab === 'agenda' && (
                <AgendaView
                  todos={data.todos}
                  onAdd={data.addTodo}
                  onToggle={data.toggleTodo}
                  onDelete={data.deleteTodo}
                />
              )}
              {activeTab === 'habits' && (
                <HabitsView
                  habits={data.habits}
                  onAdd={data.addHabit}
                  onToggleDate={data.toggleHabitDate}
                  onDelete={data.deleteHabit}
                />
              )}
              {activeTab === 'finance' && (
                <FinanceView
                  transactions={data.transactions}
                  onAdd={data.addTransaction}
                  onDelete={data.deleteTransaction}
                />
              )}
              {activeTab === 'journal' && (
                <JournalView
                  journals={data.journals}
                  onAdd={data.addJournal}
                  onDelete={data.deleteJournal}
                />
              )}
              {activeTab === 'goals' && (
                <GoalsView
                  goals={data.goals}
                  onAdd={data.addGoal}
                  onUpdateProgress={data.updateGoalProgress}
                  onDelete={data.deleteGoal}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation (Android PWA feel) */}
      <nav className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-around border-t border-[#EDE7FA] bg-white/95 px-2 py-2 backdrop-blur-md md:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 rounded-2xl px-2.5 py-1.5 transition ${
                active ? 'text-[#8B6CE8]' : 'text-[#8D7FA8]'
              }`}
            >
              <div
                className={`rounded-xl p-1 transition ${
                  active ? 'bg-[#F3EEFF]' : ''
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span className={`text-[10px] ${active ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}

export default App;
