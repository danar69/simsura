# 📄 SIMSURA - Sistem Manajemen Surat RT

Sistem Internal Pelayanan Surat Menyurat RT menggunakan **Laravel Breeze + React + Inertia.js + Tailwind CSS + MySQL**.

Dirancang dengan UI **ramah untuk semua usia** (termasuk generasi boomer) — font besar, tombol jelas, kontras tinggi, dan alur sederhana.

---

## 🎯 Fitur Utama

### Untuk Warga
- Login dengan **NIK + Tanggal Lahir** (tanpa perlu hafal password)
- Membuat 20+ jenis surat:
  - Surat Keterangan / Pengantar (Domisili, SKTM, Kelahiran, Kematian, Belum Menikah, Berkelakuan Baik, SKU, Pindah/Datang)
  - Surat Pengantar (Kelurahan, KTP/KK, Akta, SKCK, Nikah KUA, Beasiswa)
  - Surat Izin & Pernyataan (Keramaian, Ahli Waris, Tidak Sengketa, Kepemilikan)
- Riwayat semua surat yang pernah diajukan
- Download PDF setelah di-ACC RT

### Untuk RT (Admin)
- Dashboard dengan statistik
- ACC / Tolak pengajuan surat warga
- Kirim surat internal RT (Undangan Rapat, Pengumuman, Edaran)
- Riwayat semua surat yang di-ACC/Tolak
- Kelola data warga

### Teknologi
- **Backend**: Laravel 11 + MySQL
- **Frontend**: React 18 + Inertia.js + Tailwind CSS 3
- **Auth**: Laravel Breeze (modified untuk login NIK + Tanggal Lahir)
- **PDF**: `@react-pdf/renderer`

---

## 🚀 Instalasi

### 1. Persyaratan
- PHP >= 8.2
- Composer
- Node.js >= 18
- MySQL >= 5.7 (atau MariaDB)

### 2. Clone & Install Dependencies

```bash
# Extract ZIP / masuk ke folder proyek
cd surat-rt

# Install dependencies PHP
composer install

# Install dependencies Node
npm install
```

### 3. Konfigurasi Environment

```bash
# Copy file .env
cp .env.example .env

# Generate APP_KEY
php artisan key:generate
```

Edit file `.env`, sesuaikan database:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=simsura_rt
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Setup Database

```bash
# Buat database di MySQL
# mysql -u root -p
# CREATE DATABASE simsura_rt;

# Jalankan migrasi + seeder (otomatis bikin akun demo)
php artisan migrate --seed

# Link storage (untuk file PDF)
php artisan storage:link
```

### 5. Jalankan Aplikasi

Buka **2 terminal** berbeda:

**Terminal 1 – Backend:**
```bash
php artisan serve
```

**Terminal 2 – Frontend (Vite):**
```bash
npm run dev
```

Buka browser: `http://localhost:8000`

---

## 🔑 Akun Demo

Seeder otomatis membuat akun-akun berikut:

### Admin / RT
- **NIK**: `3201010101800001`
- **Tanggal Lahir**: `1980-01-01`

### Warga
- **NIK**: `3201010202900001` | **Tgl Lahir**: `1990-02-02` (Budi Santoso)
- **NIK**: `3201010303950001` | **Tgl Lahir**: `1995-03-03` (Siti Aminah)
- **NIK**: `3201010404850001` | **Tgl Lahir**: `1985-04-04` (Ahmad Hidayat)

---

## 📁 Struktur Proyek

```
surat-rt/
├── app/
│   ├── Http/Controllers/      # Controller (Auth, Surat, Dashboard)
│   ├── Models/                # Eloquent Models (User, Surat, JenisSurat)
│   └── Http/Requests/         # Form Requests
├── database/
│   ├── migrations/            # Skema tabel
│   └── seeders/               # Data awal (user demo, jenis surat)
├── resources/
│   ├── js/
│   │   ├── Components/        # Komponen React reusable
│   │   ├── Layouts/           # Layout Warga & Admin
│   │   └── Pages/             # Halaman-halaman aplikasi
│   └── css/app.css            # Tailwind CSS
├── routes/
│   ├── web.php                # Route utama
│   └── auth.php               # Route autentikasi
└── public/                    # Entry point + asset
```

---

## 🎨 Desain UI

Sistem dirancang agar **mudah digunakan oleh semua kalangan**:

- ✅ Font **besar** dan jelas (default 17px+)
- ✅ Tombol **ukuran besar** dengan label jelas (bukan cuma icon)
- ✅ **Kontras tinggi** warna background vs teks
- ✅ Navigasi **linear** tanpa menu bertingkat dalam
- ✅ Pesan sukses / error yang jelas dalam Bahasa Indonesia
- ✅ Konfirmasi sebelum aksi penting (ACC / Tolak / Hapus)

---

## 🛠️ Troubleshooting

### Error "Vite manifest not found"
```bash
npm run build
# atau pastikan `npm run dev` sedang jalan
```

### Error migrasi
Pastikan database sudah dibuat di MySQL sebelum `php artisan migrate`.

### Port sudah dipakai
```bash
php artisan serve --port=8001
```

---

## 📝 Lisensi

MIT — Bebas digunakan untuk keperluan RT/RW, Kelurahan, atau instansi lain.
