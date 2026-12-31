import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Plus, Trash2, Wallet } from 'lucide-react';
import { formatDateID, formatRupiah, getTodayISO } from '../lib/utils';
import type { TransactionItem, TransactionType } from '../types';

interface FinanceViewProps {
  transactions: TransactionItem[];
  onAdd: (input: Omit<TransactionItem, 'id' | 'createdAt'>) => void;
  onDelete: (id: string) => void;
}

const EXPENSE_CATS = ['Makanan', 'Transport', 'Belanja', 'Tagihan', 'Self-care', 'Lainnya'];
const INCOME_CATS = ['Gaji', 'Freelance', 'Bonus', 'Hadiah', 'Lainnya'];

export const FinanceView: React.FC<FinanceViewProps> = ({
  transactions,
  onAdd,
  onDelete,
}) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Makanan');
  const [date, setDate] = useState(getTodayISO());
  const [note, setNote] = useState('');

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType);
    setCategory(nextType === 'expense' ? EXPENSE_CATS[0] : INCOME_CATS[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!title.trim() || !num || num <= 0) return;
    onAdd({
      title: title.trim(),
      amount: num,
      type,
      category,
      date,
      note: note.trim(),
    });
    setTitle('');
    setAmount('');
    setNote('');
  };

  const categories = type === 'expense' ? EXPENSE_CATS : INCOME_CATS;

  return (
    <div className="animate-fade-in space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#2A223D]">Catatan Keuangan</h2>
        <p className="text-xs text-[#72668A]">Pantau pemasukan dan pengeluaranmu dengan tenang</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl bg-gradient-to-br from-[#8B6CE8] to-[#7454D8] p-4 text-white shadow-md shadow-[#8B6CE8]/20">
          <div className="flex items-center gap-2 text-xs text-white/80">
            <Wallet className="h-4 w-4" />
            Saldo Bersih
          </div>
          <p className="mt-1.5 text-xl font-extrabold">{formatRupiah(balance)}</p>
        </div>

        <div className="rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#4FA983]">
            <ArrowDownLeft className="h-4 w-4" />
            Pemasukan
          </div>
          <p className="mt-1.5 text-lg font-bold text-[#2A223D]">{formatRupiah(totalIncome)}</p>
        </div>

        <div className="rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#DF6B83]">
            <ArrowUpRight className="h-4 w-4" />
            Pengeluaran
          </div>
          <p className="mt-1.5 text-lg font-bold text-[#2A223D]">{formatRupiah(totalExpense)}</p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm space-y-3"
      >
        <div className="flex rounded-2xl bg-[#F5F0FF] p-1">
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
              type === 'expense' ? 'bg-white text-[#DF6B83] shadow-sm' : 'text-[#72668A]'
            }`}
          >
            Pengeluaran
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
              type === 'income' ? 'bg-white text-[#4FA983] shadow-sm' : 'text-[#72668A]'
            }`}
          >
            Pemasukan
          </button>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Keterangan (misal: Makan siang)"
            className="rounded-2xl border border-[#E5DCFA] bg-[#FAF7FF] px-4 py-2.5 text-sm outline-none transition focus:border-[#8B6CE8] focus:bg-white"
          />
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Nominal (Rp)"
            className="rounded-2xl border border-[#E5DCFA] bg-[#FAF7FF] px-4 py-2.5 text-sm outline-none transition focus:border-[#8B6CE8] focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-2 text-xs font-medium text-[#584B73] outline-none"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-2 text-xs font-medium text-[#584B73] outline-none"
          />
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Catatan singkat (opsional)"
            className="flex-1 min-w-[140px] rounded-xl border border-[#EDE7FA] bg-[#FAF7FF] px-3 py-2 text-xs outline-none focus:border-[#8B6CE8]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#8B6CE8] px-5 py-2 text-xs font-semibold text-white shadow-md shadow-[#8B6CE8]/25 transition hover:bg-[#7856DF]"
          >
            <Plus className="h-4 w-4" />
            Simpan
          </button>
        </div>
      </form>

      {/* Transaction List */}
      <div className="space-y-2.5">
        {transactions.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#D8C9FB] bg-white/60 p-8 text-center text-sm text-[#72668A]">
            Belum ada catatan transaksi.
          </div>
        ) : (
          transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between gap-3 rounded-3xl border border-[#EDE7FA] bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                    tx.type === 'income'
                      ? 'bg-[#ECFDF5] text-[#4FA983]'
                      : 'bg-[#FFF1F2] text-[#DF6B83]'
                  }`}
                >
                  {tx.type === 'income' ? (
                    <ArrowDownLeft className="h-5 w-5" />
                  ) : (
                    <ArrowUpRight className="h-5 w-5" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#2A223D]">{tx.title}</p>
                  <p className="text-[11px] text-[#72668A]">
                    {tx.category} • {formatDateID(tx.date)}
                    {tx.note ? ` • ${tx.note}` : ''}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`text-sm font-bold ${
                    tx.type === 'income' ? 'text-[#4FA983]' : 'text-[#DF6B83]'
                  }`}
                >
                  {tx.type === 'income' ? '+' : '-'}
                  {formatRupiah(tx.amount)}
                </span>
                <button
                  onClick={() => onDelete(tx.id)}
                  className="rounded-xl p-1.5 text-[#B8A9D4] transition hover:bg-[#FFF1F2] hover:text-[#DF6B83]"
                  aria-label="Hapus transaksi"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
