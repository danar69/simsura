<?php

namespace Database\Seeders;

use App\Models\JenisSurat;
use Illuminate\Database\Seeder;

class JenisSuratSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            /* ==============================================================
             * KETERANGAN / PENGANTAR (kategori: keterangan)
             * ============================================================== */
            [
                'kode' => 'SKP',  'nama' => 'Surat Keterangan / Pengantar',
                'kategori' => 'keterangan', 'icon' => '📄',
                'deskripsi' => 'Surat pengantar umum untuk berbagai keperluan dari RT.',
            ],
            [
                'kode' => 'SKD',  'nama' => 'Surat Keterangan Domisili',
                'kategori' => 'keterangan', 'icon' => '🏠',
                'deskripsi' => 'Keterangan bahwa warga benar berdomisili di wilayah RT.',
            ],
            [
                'kode' => 'SKTM', 'nama' => 'Surat Keterangan Tidak Mampu (SKTM)',
                'kategori' => 'keterangan', 'icon' => '🤝',
                'deskripsi' => 'Keterangan kondisi ekonomi kurang mampu untuk bantuan/keringanan.',
                'field_tambahan' => [
                    ['name' => 'penghasilan',      'label' => 'Penghasilan per Bulan', 'type' => 'text'],
                    ['name' => 'tanggungan',       'label' => 'Jumlah Tanggungan',     'type' => 'number'],
                ],
            ],
            [
                'kode' => 'SKK',  'nama' => 'Surat Keterangan Kelahiran',
                'kategori' => 'keterangan', 'icon' => '👶',
                'deskripsi' => 'Pengantar untuk pengurusan akta kelahiran anak.',
                'field_tambahan' => [
                    ['name' => 'nama_anak',         'label' => 'Nama Anak',              'type' => 'text'],
                    ['name' => 'jenis_kelamin_anak','label' => 'Jenis Kelamin',          'type' => 'select', 'options' => ['Laki-laki', 'Perempuan']],
                    ['name' => 'tempat_lahir_anak', 'label' => 'Tempat Lahir Anak',      'type' => 'text'],
                    ['name' => 'tanggal_lahir_anak','label' => 'Tanggal Lahir Anak',     'type' => 'date'],
                    ['name' => 'nama_ibu',          'label' => 'Nama Ibu',               'type' => 'text'],
                ],
            ],
            [
                'kode' => 'SKM',  'nama' => 'Surat Keterangan Kematian',
                'kategori' => 'keterangan', 'icon' => '🕊️',
                'deskripsi' => 'Pengantar untuk pengurusan akta kematian.',
                'field_tambahan' => [
                    ['name' => 'nama_almarhum',     'label' => 'Nama Almarhum/ah',       'type' => 'text'],
                    ['name' => 'tanggal_meninggal', 'label' => 'Tanggal Meninggal',      'type' => 'date'],
                    ['name' => 'tempat_meninggal',  'label' => 'Tempat Meninggal',       'type' => 'text'],
                    ['name' => 'sebab',             'label' => 'Sebab Meninggal',        'type' => 'text'],
                ],
            ],
            [
                'kode' => 'SKBM', 'nama' => 'Surat Keterangan Belum Menikah',
                'kategori' => 'keterangan', 'icon' => '💍',
                'deskripsi' => 'Keterangan status belum pernah menikah.',
            ],
            [
                'kode' => 'SKBB', 'nama' => 'Surat Keterangan Berkelakuan Baik',
                'kategori' => 'keterangan', 'icon' => '⭐',
                'deskripsi' => 'Keterangan bahwa warga berkelakuan baik di lingkungan RT.',
            ],
            [
                'kode' => 'SKU',  'nama' => 'Surat Keterangan Usaha (SKU)',
                'kategori' => 'keterangan', 'icon' => '🏪',
                'deskripsi' => 'Keterangan bahwa warga memiliki usaha di wilayah RT.',
                'field_tambahan' => [
                    ['name' => 'nama_usaha',   'label' => 'Nama Usaha',        'type' => 'text'],
                    ['name' => 'jenis_usaha',  'label' => 'Jenis Usaha',       'type' => 'text'],
                    ['name' => 'alamat_usaha', 'label' => 'Alamat Usaha',      'type' => 'textarea'],
                    ['name' => 'mulai_usaha',  'label' => 'Usaha Sejak Tahun', 'type' => 'text'],
                ],
            ],
            [
                'kode' => 'SKPD', 'nama' => 'Surat Keterangan Pindah / Datang',
                'kategori' => 'keterangan', 'icon' => '🚚',
                'deskripsi' => 'Keterangan perpindahan penduduk keluar/masuk wilayah RT.',
                'field_tambahan' => [
                    ['name' => 'jenis',         'label' => 'Jenis',                 'type' => 'select', 'options' => ['Pindah Keluar', 'Pindah Masuk']],
                    ['name' => 'alamat_tujuan', 'label' => 'Alamat Tujuan/Asal',    'type' => 'textarea'],
                    ['name' => 'alasan',        'label' => 'Alasan Pindah',         'type' => 'text'],
                ],
            ],

            /* ==============================================================
             * PENGANTAR (kategori: pengantar)
             * ============================================================== */
            [
                'kode' => 'SPKL', 'nama' => 'Surat Pengantar ke Kelurahan/Instansi',
                'kategori' => 'pengantar', 'icon' => '🏛️',
                'deskripsi' => 'Pengantar untuk diteruskan ke Kelurahan atau instansi lain.',
                'field_tambahan' => [
                    ['name' => 'tujuan_instansi', 'label' => 'Tujuan Instansi', 'type' => 'text'],
                ],
            ],
            [
                'kode' => 'SPKK', 'nama' => 'Surat Pengantar KTP / KK',
                'kategori' => 'pengantar', 'icon' => '🪪',
                'deskripsi' => 'Pengantar untuk pembuatan/perubahan KTP atau KK.',
                'field_tambahan' => [
                    ['name' => 'jenis_pengurusan', 'label' => 'Jenis Pengurusan', 'type' => 'select', 'options' => ['Pembuatan Baru KTP', 'Perubahan Data KTP', 'Pembuatan KK Baru', 'Perubahan Data KK']],
                ],
            ],
            [
                'kode' => 'SPAK', 'nama' => 'Surat Pengantar Pembuatan Akta',
                'kategori' => 'pengantar', 'icon' => '📜',
                'deskripsi' => 'Pengantar pembuatan akta (kelahiran, kematian, nikah, dll).',
                'field_tambahan' => [
                    ['name' => 'jenis_akta', 'label' => 'Jenis Akta', 'type' => 'select', 'options' => ['Akta Kelahiran', 'Akta Kematian', 'Akta Nikah', 'Akta Cerai']],
                ],
            ],
            [
                'kode' => 'SPSK', 'nama' => 'Surat Pengantar SKCK (ke Kepolisian)',
                'kategori' => 'pengantar', 'icon' => '👮',
                'deskripsi' => 'Pengantar ke kepolisian untuk pembuatan SKCK.',
            ],
            [
                'kode' => 'SPNK', 'nama' => 'Surat Pengantar Nikah (ke KUA)',
                'kategori' => 'pengantar', 'icon' => '💒',
                'deskripsi' => 'Pengantar pernikahan untuk diteruskan ke KUA.',
                'field_tambahan' => [
                    ['name' => 'nama_calon_pasangan', 'label' => 'Nama Calon Pasangan', 'type' => 'text'],
                    ['name' => 'tanggal_nikah',       'label' => 'Rencana Tanggal Nikah','type' => 'date'],
                ],
            ],
            [
                'kode' => 'SPBS', 'nama' => 'Surat Pengantar Beasiswa',
                'kategori' => 'pengantar', 'icon' => '🎓',
                'deskripsi' => 'Pengantar untuk keperluan pengajuan beasiswa.',
                'field_tambahan' => [
                    ['name' => 'nama_sekolah',   'label' => 'Nama Sekolah/PT',    'type' => 'text'],
                    ['name' => 'program_studi',  'label' => 'Program Studi/Jurusan','type' => 'text'],
                    ['name' => 'penyelenggara',  'label' => 'Penyelenggara Beasiswa','type' => 'text'],
                ],
            ],

            /* ==============================================================
             * IZIN & PERNYATAAN (kategori: izin_pernyataan)
             * ============================================================== */
            [
                'kode' => 'SIK',  'nama' => 'Surat Izin Keramaian / Hajatan',
                'kategori' => 'izin_pernyataan', 'icon' => '🎉',
                'deskripsi' => 'Permohonan izin mengadakan acara/hajatan di wilayah RT.',
                'field_tambahan' => [
                    ['name' => 'jenis_acara',    'label' => 'Jenis Acara',    'type' => 'text'],
                    ['name' => 'tanggal_acara',  'label' => 'Tanggal Acara',  'type' => 'date'],
                    ['name' => 'jam_mulai',      'label' => 'Jam Mulai',      'type' => 'time'],
                    ['name' => 'jam_selesai',    'label' => 'Jam Selesai',    'type' => 'time'],
                    ['name' => 'lokasi_acara',   'label' => 'Lokasi Acara',   'type' => 'textarea'],
                    ['name' => 'jumlah_tamu',    'label' => 'Perkiraan Jumlah Tamu', 'type' => 'number'],
                ],
            ],
            [
                'kode' => 'SPAW', 'nama' => 'Surat Pernyataan Ahli Waris',
                'kategori' => 'izin_pernyataan', 'icon' => '⚖️',
                'deskripsi' => 'Pernyataan sebagai ahli waris yang sah.',
                'field_tambahan' => [
                    ['name' => 'nama_pewaris',    'label' => 'Nama Pewaris',         'type' => 'text'],
                    ['name' => 'tanggal_meninggal','label' => 'Tanggal Meninggal',   'type' => 'date'],
                    ['name' => 'hubungan',        'label' => 'Hubungan dengan Pewaris','type' => 'text'],
                ],
            ],
            [
                'kode' => 'SPTS', 'nama' => 'Surat Pernyataan Tidak Sengketa Tanah',
                'kategori' => 'izin_pernyataan', 'icon' => '🗺️',
                'deskripsi' => 'Pernyataan bahwa tanah tidak dalam sengketa.',
                'field_tambahan' => [
                    ['name' => 'lokasi_tanah',  'label' => 'Lokasi Tanah',        'type' => 'textarea'],
                    ['name' => 'luas_tanah',    'label' => 'Luas Tanah (m²)',     'type' => 'text'],
                    ['name' => 'no_sertifikat', 'label' => 'Nomor Sertifikat',    'type' => 'text'],
                ],
            ],
            [
                'kode' => 'SPK',  'nama' => 'Surat Pernyataan Kepemilikan',
                'kategori' => 'izin_pernyataan', 'icon' => '🔑',
                'deskripsi' => 'Pernyataan kepemilikan barang/aset tertentu.',
                'field_tambahan' => [
                    ['name' => 'jenis_barang',     'label' => 'Jenis Barang/Aset',    'type' => 'text'],
                    ['name' => 'detail_barang',    'label' => 'Detail (merek/no.seri)', 'type' => 'textarea'],
                ],
            ],

            /* ==============================================================
             * INTERNAL RT (kategori: internal, hanya_rt: true)
             * ============================================================== */
            [
                'kode' => 'SUR',  'nama' => 'Surat Undangan Rapat Warga',
                'kategori' => 'internal', 'icon' => '📢', 'hanya_rt' => true,
                'deskripsi' => 'Undangan rapat warga RT.',
                'field_tambahan' => [
                    ['name' => 'tanggal_rapat', 'label' => 'Tanggal Rapat',    'type' => 'date'],
                    ['name' => 'jam_rapat',     'label' => 'Jam Rapat',        'type' => 'time'],
                    ['name' => 'tempat',        'label' => 'Tempat',           'type' => 'text'],
                    ['name' => 'agenda',        'label' => 'Agenda Rapat',     'type' => 'textarea'],
                ],
            ],
            [
                'kode' => 'SPM',  'nama' => 'Surat Pemberitahuan / Pengumuman',
                'kategori' => 'internal', 'icon' => '📣', 'hanya_rt' => true,
                'deskripsi' => 'Pemberitahuan atau pengumuman resmi RT untuk warga.',
                'field_tambahan' => [
                    ['name' => 'isi_pengumuman', 'label' => 'Isi Pengumuman', 'type' => 'textarea'],
                ],
            ],
            [
                'kode' => 'SED',  'nama' => 'Surat Edaran',
                'kategori' => 'internal', 'icon' => '✉️', 'hanya_rt' => true,
                'deskripsi' => 'Surat edaran resmi RT untuk seluruh warga.',
                'field_tambahan' => [
                    ['name' => 'perihal',   'label' => 'Perihal',   'type' => 'text'],
                    ['name' => 'isi',       'label' => 'Isi Edaran','type' => 'textarea'],
                ],
            ],
        ];

        foreach ($data as $row) {
            JenisSurat::updateOrCreate(
                ['kode' => $row['kode']],
                array_merge([
                    'hanya_rt'       => false,
                    'field_tambahan' => null,
                    'aktif'          => true,
                ], $row)
            );
        }
    }
}
