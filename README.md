# Life Digital — Ruang Pribadimu (Soft Purple Edition)

Aplikasi produktivitas pribadi bernuansa **ungu soft** (*lavender & lilac*) yang bisa dibuka lewat **Web di Laptop** sekaligus di-install sebagai **Aplikasi Android (PWA)**, dengan data yang saling terhubung (*real-time sync*) melalui **Supabase**.

## Fitur Utama
1. **Beranda (Dashboard):** Ringkasan saldo keuangan, agenda fokus, habit hari ini, dan jurnal terbaru.
2. **Agenda & To-Do Harian:** Kategori, tingkat prioritas, tanggal jatuh tempo, dan filter status.
3. **Habit Tracker:** Pelacakan kebiasaan 7 hari terakhir dengan ikon emoji pilihan.
4. **Catatan Keuangan:** Pemasukan, pengeluaran, saldo bersih, kategori, dan catatan.
5. **Jurnal Harian & Mood Tracker:** Catat suasana hati (*mood*), rasa syukur (*gratitude*), dan refleksi harian.
6. **Target / Goals:** Pelacak target jangka panjang dengan slider progres 0–100%.

---

## Cara Menjalankan di Lokal (Laptop)
```bash
npm install
npm run dev
```
> Secara default, jika Supabase belum dikonfigurasi, aplikasi otomatis berjalan dalam **Mode Lokal** (tersimpan di `localStorage`).

---

## Cara Mengaktifkan Sinkronisasi HP Android ↔ Laptop (Supabase)
1. Buat akun & project gratis di [supabase.com](https://supabase.com).
2. Buka menu **SQL Editor → New Query**, lalu salin dan jalankan seluruh isi file `supabase/schema.sql`.
3. Buka **Project Settings → API**, salin **Project URL** dan **anon public key**.
4. Salin `.env.example` menjadi `.env.local` dan isi nilainya:
   ```env
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
5. Deploy gratis ke **Vercel** / **Netlify** / **Cloudflare Pages** (jangan lupa masukkan 2 environment variable di atas di dashboard hosting).
6. Buka URL hasil deploy di:
   - **Laptop:** Langsung gunakan lewat browser.
   - **HP Android (Chrome):** Buka URL → ketuk menu titik tiga (`⋮`) → **Tambahkan ke layar utama / Install App**. Aplikasi akan terpasang dengan ikon sendiri di Home Screen dan datanya otomatis sinkron dengan laptop setelah login dengan akun yang sama!
