-- ============================================================
-- BUAT AKUN RT (ADMIN) LANGSUNG DI MySQL
-- ============================================================
--
-- Akun RT TIDAK didaftarkan lewat halaman pendaftaran. Dibuat langsung
-- di database oleh pengelola, sesuai permintaan.
--
-- PENTING soal PASSWORD:
-- Kolom `password` HARUS berisi hash bcrypt (bukan teks biasa), karena
-- aplikasi memverifikasi dengan Hash::check(). Menulis password polos
-- di sini TIDAK akan bisa dipakai login.
--
-- CARA PALING AMAN membuat hash (pilih salah satu):
--
--   (A) Lewat terminal Laravel (paling mudah & pasti benar):
--       php artisan tinker
--       >>> echo bcrypt('Rt@2026!');
--       -- salin hasil string $2y$... lalu tempel di bagian VALUES password di bawah.
--
--   (B) Lewat PHP biasa:
--       php -r "echo password_hash('Rt@2026!', PASSWORD_BCRYPT);"
--
-- Contoh hasil hash (CONTOH SAJA — JANGAN dipakai, buat hash Anda sendiri):
--   $2y$12$abcdefghijklmnopqrstuv0123456789ABCDEFGHIJKLMNOPQRSTUV
--
-- Ganti:
--   - NIK, nama, tanggal lahir sesuai data RT asli
--   - 'GANTI_DENGAN_HASH_BCRYPT' dengan hash dari langkah (A)/(B)
-- ============================================================

INSERT INTO `users` (
    `nik`, `nama`, `tanggal_lahir`, `tempat_lahir`, `jenis_kelamin`,
    `agama`, `status_perkawinan`, `pekerjaan`, `kewarganegaraan`, `alamat`,
    `rt`, `rw`, `kelurahan`, `kecamatan`, `kota`, `provinsi`,
    `no_hp`, `role`, `password`, `status_akun`, `created_at`, `updated_at`
) VALUES (
    '3201010101800001',                 -- NIK RT
    'H. Suryanto, S.Sos',               -- Nama RT
    '1980-01-01',                       -- Tanggal lahir (YYYY-MM-DD)
    'Jakarta',                          -- Tempat lahir
    'L',                                -- Jenis kelamin: L / P
    'Islam',                            -- Agama
    'Kawin',                            -- Status perkawinan
    'Ketua RT',                         -- Pekerjaan
    'WNI',                              -- Kewarganegaraan
    'Jl. Mawar No. 1',                  -- Alamat
    '001',                              -- RT
    '005',                              -- RW
    'Bintara Jaya',                     -- Kelurahan/Desa
    'Bekasi Barat',                     -- Kecamatan
    'Bekasi',                           -- Kota/Kabupaten
    'Jawa Barat',                       -- Provinsi
    '082110741015',                     -- No HP/WhatsApp
    'rt',                               -- ROLE = rt (admin)
    'GANTI_DENGAN_HASH_BCRYPT',         -- <-- TEMPEL HASH bcrypt di sini
    'aktif',                            -- status_akun = aktif
    NOW(), NOW()
);

-- ============================================================
-- Jika akun RT sudah ada dan hanya ingin GANTI PASSWORD:
-- ============================================================
-- UPDATE `users`
-- SET `password` = 'GANTI_DENGAN_HASH_BCRYPT'
-- WHERE `nik` = '3201010101800001' AND `role` = 'rt';
