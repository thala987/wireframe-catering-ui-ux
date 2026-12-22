# RasaNusantara Catering — Project Desain UI/UX Pemrograman Web (Topik No. 15)

**Topik:** Sistem Informasi Pemesanan Catering dan Konsumsi  
**Mata Kuliah:** Desain UI/UX / Pemrograman Web — STT Terpadu Nurul Fikri  
**Dosen Pengampu:** Imam Haromain, S.Si., M.Kom  

---

## Ringkasan Fitur & Pemenuhan Syarat Tugas

1. **Desain Wireframe UI/UX (`wireframes.html`)**
   - Terdapat **6 wireframe** (minimal 5) mencakup Frontend & Backend.
   - Bisa langsung dicetak / *screenshot* untuk laporan atau dijadikan acuan membuat frame di Figma.
2. **Frontend — Tailwind CSS (`index.html`, `login.html`)**
   - **Landing Page** responsif bertema catering Indonesia (*RasaNusantara Catering*).
   - **Carousel** banner promosi interaktif (prev/next, indikator titik, auto-slide).
   - **Promosi Produk / Layanan (Gambar, Multimedia, Text):**
     - **Gambar:** Galeri & kartu katalog hidangan (`assets/img/*.svg`).
     - **Multimedia:** Video Promo Interaktif HTML5 Canvas + Audio Jingle Promosi HTML5 (`<audio controls>`).
     - **Text:** Penawaran promo, keunggulan layanan, dan rincian menu.
   - **Form:** Form Pemesanan Catering & Konsumsi dengan kalkulasi total harga otomatis dan sinkronisasi langsung ke Backend AdminLTE via `localStorage`.
   - **Login User (`login.html`):** Halaman Masuk & Daftar Akun lengkap dengan tombol demo Pelanggan dan Admin.
3. **Backend — AdminLTE Bootstrap (`admin/*.html`)**
   - **Dashboard (`admin/index.html`):** Ringkasan total paket, pesanan masuk, pelanggan, estimasi omzet, dan tabel pesanan terbaru.
   - **3 Modul Form CRUD Layanan + 3 Table List Data dengan Pencarian:**
     1. `admin/paket.html` — CRUD Paket Catering + Filter Kategori & Pencarian real-time.
     2. `admin/pesanan.html` — CRUD Pesanan Konsumsi + Filter Status & Pencarian real-time.
     3. `admin/pelanggan.html` — CRUD Data Pelanggan & Instansi + Filter Tipe & Pencarian real-time.

---

## Cara Menjalankan di Komputer

Cukup buka file **`index.html`** dengan browser (Chrome / Edge / Firefox).  
Semua fitur Frontend dan Backend sudah saling terhubung menggunakan `localStorage` di browser.

---

## Panduan Upload ke GitHub (Syarat No. 3)

1. Buat repository baru di GitHub (misalnya: `project-catering-uiux`).
2. Buka terminal/PowerShell di dalam folder `catering-uiux-project`, lalu jalankan:
   ```bash
   git init
   git add .
   git commit -m "Project UAS UI/UX Topik 15 - Sistem Informasi Pemesanan Catering"
   git branch -M main
   git remote add origin https://github.com/USERNAME_KALIAN/project-catering-uiux.git
   git push -u origin main
   ```
3. *(Opsional)* Aktifkan **GitHub Pages** di `Settings -> Pages -> Branch: main / root` supaya website bisa dibuka online lewat URL!

---

## Panduan Video Demo & Laporan (Syarat No. 4 & 5)

1. **Rekam Video Demo (durasi 2–4 menit):**
   - Buka `wireframes.html` (tunjukkan 6 wireframe yang dibuat).
   - Buka `index.html` (tunjukkan Carousel, Video/Audio Promosi, Filter Paket, lalu isi Form Pemesanan dan kirim).
   - Buka `login.html` -> klik **Demo Admin** -> masuk ke `admin/index.html`.
   - Tunjukkan pesanan yang baru dibuat dari Frontend sudah masuk di `admin/pesanan.html`, lalu demokan fitur **Tambah, Edit, Search, dan Hapus** di `paket.html`, `pesanan.html`, dan `pelanggan.html`.
   - Upload video ke YouTube (Unlisted) atau Google Drive.
2. **Buat Laporan Dokumen:**
   - Buka `laporan-template.html` di browser, isi nama anggota kelompok & link GitHub/Video langsung di halaman tersebut, tempelkan screenshot, lalu klik **Cetak / Save as PDF** (atau salin ke Microsoft Word).

hi taluy