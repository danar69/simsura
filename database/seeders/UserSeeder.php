<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // ======================= ADMIN / RT =======================
        // Akun RT dibuat LANGSUNG dari database (bukan via pendaftaran).
        // Password unik: Rt@2026!  (huruf besar + angka + simbol)
        User::updateOrCreate(
            ['nik' => '3201010101800001'],
            [
                'nama'              => 'H. Suryanto, S.Sos',
                'tanggal_lahir'     => '1980-01-01',
                'tempat_lahir'      => 'Jakarta',
                'jenis_kelamin'     => 'L',
                'agama'             => 'Islam',
                'status_perkawinan' => 'Kawin',
                'pekerjaan'         => 'Ketua RT',
                'kewarganegaraan'   => 'WNI',
                'alamat'            => 'Jl. Mawar No. 1',
                'rt'                => '001',
                'rw'                => '005',
                'kelurahan'         => 'Bintara Jaya',
                'kecamatan'         => 'Bekasi Barat',
                'kota'              => 'Bekasi',
                'provinsi'          => 'Jawa Barat',
                'no_hp'             => '082110741015',
                'role'              => 'rt',
                'status_akun'       => 'aktif',
                'password'          => 'Rt@2026!', // otomatis di-hash oleh cast 'hashed'
            ],
        );

        // ======================= WARGA DEMO =======================
        $warga = [
            [
                'nik' => '3201010202900001', 'nama' => 'Budi Santoso', 'tanggal_lahir' => '1990-02-02',
                'tempat_lahir' => 'Bandung', 'jenis_kelamin' => 'L', 'agama' => 'Islam',
                'status_perkawinan' => 'Kawin', 'pekerjaan' => 'Karyawan Swasta',
                'alamat' => 'Jl. Mawar No. 12', 'no_hp' => '081234560001',
            ],
            [
                'nik' => '3201010303950001', 'nama' => 'Siti Aminah', 'tanggal_lahir' => '1995-03-03',
                'tempat_lahir' => 'Jakarta', 'jenis_kelamin' => 'P', 'agama' => 'Islam',
                'status_perkawinan' => 'Belum Kawin', 'pekerjaan' => 'Guru',
                'alamat' => 'Jl. Melati No. 5', 'no_hp' => '081234560002',
            ],
            [
                'nik' => '3201010404850001', 'nama' => 'Ahmad Hidayat', 'tanggal_lahir' => '1985-04-04',
                'tempat_lahir' => 'Surabaya', 'jenis_kelamin' => 'L', 'agama' => 'Islam',
                'status_perkawinan' => 'Kawin', 'pekerjaan' => 'Wiraswasta',
                'alamat' => 'Jl. Kenanga No. 8', 'no_hp' => '081234560003',
            ],
            [
                'nik' => '3201010505750001', 'nama' => 'Dewi Lestari', 'tanggal_lahir' => '1975-05-05',
                'tempat_lahir' => 'Semarang', 'jenis_kelamin' => 'P', 'agama' => 'Kristen',
                'status_perkawinan' => 'Kawin', 'pekerjaan' => 'Ibu Rumah Tangga',
                'alamat' => 'Jl. Anggrek No. 3', 'no_hp' => '081234560004',
            ],
            [
                'nik' => '3201010606650001', 'nama' => 'Bapak Sugeng', 'tanggal_lahir' => '1965-06-06',
                'tempat_lahir' => 'Yogyakarta', 'jenis_kelamin' => 'L', 'agama' => 'Islam',
                'status_perkawinan' => 'Kawin', 'pekerjaan' => 'Pensiunan',
                'alamat' => 'Jl. Dahlia No. 7', 'no_hp' => '081234560005',
            ],
        ];

        foreach ($warga as $w) {
            User::updateOrCreate(
                ['nik' => $w['nik']],
                array_merge($w, [
                    'kewarganegaraan' => 'WNI',
                    'rt'              => '001',
                    'rw'              => '005',
                    'kelurahan'       => 'Bintara Jaya',
                    'kecamatan'       => 'Bekasi Barat',
                    'kota'            => 'Bekasi',
                    'provinsi'        => 'Jawa Barat',
                    'role'            => 'warga',
                    'status_akun'     => 'aktif',
                    'no_hp'           => '082110741015', // nomor uji (tahap percobaan)
                    'password'        => 'Warga@2026!', // otomatis di-hash oleh cast 'hashed'
                ]),
            );
        }
    }
}
