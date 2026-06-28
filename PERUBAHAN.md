# 📋 Catatan Perubahan SIMSURA (Perbaikan Sistem Login & Fitur)

Dokumen ini menjelaskan semua perbaikan yang ditambahkan. Baca bagian
**"Cara Menjalankan"** di bawah agar fitur baru langsung aktif.

---

## ✅ Ringkasan yang Diperbaiki

| No | Permintaan | Status |
|----|-----------|--------|
| 1 | Pendaftaran warga (NIK + tgl lahir + password unik), aktif setelah di-ACC RT | ✅ |
| 2 | Akun RT dibuat langsung dari database (file SQL disediakan) | ✅ |
| 3 | CAPTCHA saat login | ✅ |
| 4 | Throttle (pembatasan percobaan) pada login | ✅ |
| 5 | Notifikasi WhatsApp ke warga saat surat di-ACC/ditolak (nomor uji 082110741015) | ✅ |
| 6 | Tanda tangan sementara di surat | ✅ |
| 7 | Penomoran surat yang rapi & benar | ✅ |
| 8 | Lampiran berkas pada surat (jika diperlukan) | ✅ |
| 9 | Perbaikan UI ramah lansia 50+ | ✅ |

---

## 1) Pendaftaran Warga + Password Unik

- Halaman baru: **`/daftar`** (tertaut dari halaman Login & Welcome).
- Warga mengisi NIK, nama, tanggal lahir, no HP/WA, alamat, dan **membuat password**.
- Aturan password (ditampilkan dengan centang langsung agar mudah diikuti):
  minimal **8 karakter**, ada **huruf besar**, **huruf kecil**, **angka**, dan **simbol** (`! @ # $ %`).
- Setelah daftar, akun masuk database dengan status **`menunggu`**.
- Akun **baru bisa login setelah Ketua RT menyetujui (ACC)** lewat menu
  **Data Warga → tab "Menunggu Persetujuan"**.
- RT juga masih bisa menambah warga manual; warga yang ditambah RT langsung **aktif**.

## 2) Akun RT Dibuat Langsung di Database

- Disediakan file: **`database/sql/buat_akun_rt.sql`**.
- **Penting:** kolom `password` harus berisi **hash bcrypt**, bukan teks biasa.
  Cara membuat hash (lihat komentar di dalam file SQL):
  ```bash
  php artisan tinker
  >>> echo bcrypt('Rt@2026!');
  ```
  Salin hasil `$2y$...` ke file SQL, lalu jalankan di MySQL.
- Atau cukup pakai **seeder** (sudah otomatis membuat akun RT, lihat akun demo di bawah).

## 3) CAPTCHA Saat Login

- Memakai **CAPTCHA penjumlahan sederhana** (contoh: `3 + 5 = ?`).
- Dipilih model ini (bukan reCAPTCHA Google) karena **ramah lansia** dan
  **tidak butuh API key**. Jawaban benar disimpan di server (session), jadi
  tidak bisa dicurangi dari browser. Ada tombol 🔄 untuk ganti soal.

## 4) Throttle (Pembatasan Percobaan Login) — PENJELASAN

**Apa itu throttle?** "Throttle" = pembatasan jumlah percobaan dalam waktu tertentu.

**Kenapa penting?** Tanpa throttle, orang/robot bisa mencoba menebak
password **ribuan kali per menit** (disebut serangan *brute force*).
Throttle membuat percobaan ke-sekian otomatis ditolak sementara.

**Apa yang dulu hilang?** Login bawaan Laravel Breeze sudah punya pembatasan
ini. Tapi karena controller login-nya diganti manual, fungsi itu ikut hilang.

**Yang sekarang ditambahkan (dua lapis):**
1. **Di level route** (`routes/auth.php`): `->middleware('throttle:6,1')`
   → maksimal **6 permintaan per 1 menit** dari satu alamat (IP).
2. **Di level controller** (`AuthenticatedSessionController`): memakai
   `RateLimiter`. Setelah **5 kali salah** (kombinasi NIK + IP), login dikunci
   sementara dan menampilkan pesan *"Silakan tunggu X detik"*. Begitu login
   berhasil, hitungan otomatis di-reset.

Hasilnya: menebak password jadi sangat lambat dan tidak praktis bagi penyerang,
tapi tidak mengganggu warga biasa yang hanya sesekali salah ketik.

## 5) Notifikasi WhatsApp

- Saat **akun disetujui/ditolak** dan saat **surat di-ACC/ditolak**, sistem
  mengirim pesan WhatsApp.
- **Tahap percobaan:** semua pesan diarahkan ke **`082110741015`**
  (diatur di `.env` → `WA_TEST_NUMBER`).
- Default `WA_DRIVER=log` → pesan **dicatat ke `storage/logs/laravel.log`**
  (tanpa biaya, tanpa API). Cek log untuk melihat isi pesan yang "terkirim".
- Untuk WA sungguhan nanti: set `WA_DRIVER=fonnte` dan isi `WA_FONNTE_TOKEN`
  (gateway [Fonnte](https://fonnte.com)). Tidak ada kode lain yang perlu diubah.

## 6) Tanda Tangan Sementara

- Pada PDF surat (file `resources/js/Pages/Surat/PdfViewer.jsx`) kini ada
  **stempel "DISETUJUI SECARA ELEKTRONIK"** berisi nama RT, tanggal proses,
  dan kode verifikasi (nomor surat).
- Ini **tanda tangan sementara** sampai TTD/cap asli tersedia. Saat sudah ada
  gambar TTD asli, tinggal ganti bagian stempel tersebut dengan `<Image>`.

## 7) Penomoran Surat yang Benar

- Format baru: **`001/SKTM/RT001-RW005/VI/2026`**
  (urut / kode jenis / RT-RW / bulan Romawi / tahun).
- Nomor urut **dihitung per tahun berjalan dan reset tiap tahun** (tidak lagi
  memakai `id` global yang membuat nomor loncat-loncat).
- Bulan ditulis **angka Romawi** sesuai kaidah penomoran surat dinas.

## 8) Lampiran Berkas

- Saat membuat surat, warga bisa **melampirkan foto/scan/PDF** (mis. KTP, KK).
- Maksimal **5 berkas**, tiap berkas maks **2 MB**, format **JPG/PNG/PDF**.
- RT dapat membuka lampiran dari halaman detail surat.
- **Wajib jalankan `php artisan storage:link`** agar berkas bisa dibuka.

## 9) UI Ramah Lansia (50+)

- **Pengatur ukuran huruf A / A+ / A++** di bilah atas (tersimpan otomatis).
- **Tombol "Bantuan" mengambang** berisi panduan langkah demi langkah.
- Teks & tombol diperbesar, label jelas, tombol lihat/sembunyikan password,
  serta indikator syarat password dengan tanda centang.

---

## 🚀 Cara Menjalankan (setelah menerima perubahan ini)

```bash
# 1. Install ulang dependency (jika perlu)
composer install
npm install

# 2. Pastikan .env sudah ada & terisi (lihat WA_* di bagian bawah .env.example)
cp .env.example .env        # jika belum ada
php artisan key:generate    # jika APP_KEY masih kosong

# 3. Migrasi ulang database + data demo (PERHATIAN: --fresh menghapus data lama)
php artisan migrate:fresh --seed

# 4. Aktifkan penyimpanan lampiran
php artisan storage:link

# 5. Jalankan (2 terminal)
php artisan serve
npm run dev
```

---

## 🔑 Akun Demo (setelah seeder)

**Admin / RT** — password sudah di-set langsung (poin 2):
- NIK: `3201010101800001` · Tgl Lahir: `1980-01-01` · **Password: `Rt@2026!`**

**Warga** (semua sudah aktif, no HP diarahkan ke nomor uji):
- NIK: `3201010202900001` · Tgl Lahir: `1990-02-02` · **Password: `Warga@2026!`**
- (warga demo lain juga memakai password `Warga@2026!`)

> Catatan: ganti password ini sebelum dipakai sungguhan.
