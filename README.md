<p align="center">
  <img src="public/icon.svg" width="96" alt="Ikon Aplikasi Life Digital" />
</p>

<h1 align="center">Life Digital</h1>

<p align="center">
  <strong>Ruang produktivitas pribadi bernuansa ungu soft — atur agenda, kebiasaan, keuangan, jurnal, dan target hidupmu dari HP Android maupun Web Laptop dalam satu data yang saling terhubung.</strong>
</p>

<p align="center">
  <b>Web App & Android PWA (v1.0.0)</b> ·
  Android & Desktop Browser ·
  Real-Time Cloud Sync
</p>

---

## Kenapa pakai Life Digital?

Sering merasa catatan agenda, pengeluaran, kebiasaan baik, dan jurnal tersebar di banyak aplikasi berbeda? **Life Digital** menyatukan semuanya dalam satu ruang pribadi yang tenang, estetik bernuansa **ungu soft (*lavender & lilac*)**, dan langsung sinkron antara HP Android dan browser laptop.

- **Satu akun untuk HP Android & Web Laptop** — Catat di HP saat di luar, lanjutkan atau pantau dari browser laptop tanpa perlu kirim ulang data.
- **Install langsung di Android (PWA)** — Tanpa ribet instalasi berat; cukup buka dari Chrome Android dan ketuk *Tambahkan ke Layar Utama*, tampil layar penuh layaknya aplikasi Android.
- **Nuansa Ungu Soft yang hangat & nyaman di mata** — Dirancang dengan palet lavender lembut agar aktivitas mencatat terasa ringan dan menyenangkan setiap hari.
- **Agenda & To-Do Harian** — Kelola daftar tugas dengan kategori (*Pribadi, Kerja, Kesehatan, Belajar, Rumah*), tingkat prioritas, dan tanggal jatuh tempo.
- **Habit Tracker 7 Hari** — Bangun konsistensi kebiasaan baik dengan ceklis visual 7 hari terakhir dan pilihan ikon emoji favoritmu.
- **Catatan Keuangan Pribadi** — Pantau pemasukan, pengeluaran, dan saldo bersih secara otomatis lengkap dengan kategori dan catatan singkat.
- **Jurnal Harian & Mood Tracker** — Ruang aman untuk mencatat suasana hati (*Bahagia, Tenang, Semangat, Lelah, Sedih*), rasa syukur (*gratitude*), dan refleksi harian.
- **Target & Goals** — Pecah impian jangka panjang menjadi progres nyata dengan slider pencapaian 0–100%.

---

## Yang Ada di v1.0.0

- **Beranda (Dashboard) Terpadu** — Ringkasan saldo keuangan, jumlah agenda selesai, ceklis cepat habit hari ini, rata-rata progres goals, dan cuplikan jurnal terbaru dalam satu layar.
- **Mode Lokal & Mode Cloud Fleksibel** — Langsung bisa dicoba secara offline di browser (*Mode Lokal*), atau hubungkan ke **Supabase** untuk sinkronisasi real-time lintas perangkat.
- **Privasi Data Terjaga (Row Level Security)** — Saat terhubung ke cloud, setiap data terkunci oleh akun pribadimu sehingga hanya kamu yang bisa melihat dan mengubahnya.
- **Tampilan Adaptif (Mobile & Desktop)** — Navigasi *bottom bar* yang nyaman di jempol untuk layar HP, dan *sidebar* rapi untuk layar laptop.

> [!IMPORTANT]
> **Tips penggunaan & privasi:** Gunakan akun email pribadimu saat mengaktifkan **Sinkronisasi Cloud**, dan pastikan tidak membagikan file `.env.local` berisi *API key* ke publik. Jika digunakan secara pribadi/komersial, setiap pengguna cukup masuk dengan akun masing-masing.

---

## Cara mulai (kurang dari 2 menit)

1. **Buka tautan aplikasi** di browser laptop atau Chrome HP Android.
2. **Untuk HP Android:** Ketuk menu titik tiga (`⋮`) di Chrome → pilih **Tambahkan ke layar utama / Install App** agar muncul sebagai ikon aplikasi di *Home Screen*.
3. **Masuk ke menu Sync / Akun** (opsional untuk sinkronisasi lintas perangkat) lalu daftar atau masuk menggunakan email pribadimu.
4. **Selesai!** Semua agenda, habit, transaksi keuangan, jurnal, dan goals yang kamu catat di HP otomatis muncul di web laptop.

<details>
<summary><strong>Untuk pengembang · Arsitektur, Setup Supabase & Deploy</strong></summary>

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons.
- **PWA**: `vite-plugin-pwa` (`manifest.webmanifest`, *auto-update service worker*, ikon vektor adaptif).
- **Database & Auth**: Supabase PostgreSQL dengan Row Level Security (`supabase/schema.sql`).

### Menjalankan secara lokal

```bash
npm install
npm run dev
```

### Mengaktifkan Sinkronisasi Cloud (Supabase)

1. Buat project gratis di [supabase.com](https://supabase.com).
2. Buka **SQL Editor → New Query**, lalu jalankan seluruh isi `supabase/schema.sql`.
3. Salin `.env.example` menjadi `.env.local`, lalu isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
4. Deploy ke **Vercel**, **Netlify**, atau **Cloudflare Pages** dan masukkan kedua *Environment Variables* tersebut di dashboard hosting.

</details>

---

<p align="center">
  Suka dengan Life Digital? Beri bintang ⭐ di repositori ini:
  <a href="https://github.com/nasy-sr/life-digital-app">github.com/nasy-sr/life-digital-app</a>
</p>

<p align="center">
  <sub>© 2026 <strong>nasy-sr</strong>. All rights reserved.</sub>
</p>
