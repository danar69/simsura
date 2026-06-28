<?php

namespace App\Http\Controllers\Warga;

use App\Http\Controllers\Controller;
use App\Models\JenisSurat;
use App\Models\Surat;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SuratController extends Controller
{
    /**
     * Halaman pilih jenis surat.
     */
    public function pilihJenis(): Response
    {
        $jenis = JenisSurat::aktif()
            ->untukWarga()
            ->orderBy('kategori')
            ->orderBy('nama')
            ->get()
            ->groupBy('kategori');

        $kategoriLabel = [
            'keterangan'        => 'Surat Keterangan / Pengantar',
            'pengantar'         => 'Surat Pengantar ke Instansi',
            'izin_pernyataan'   => 'Surat Izin & Pernyataan',
        ];

        $data = collect($kategoriLabel)->map(fn ($label, $kat) => [
            'kategori' => $kat,
            'label'    => $label,
            'items'    => ($jenis[$kat] ?? collect())->values(),
        ])->values();

        return Inertia::render('Warga/Surat/Pilih', [
            'kategori' => $data,
        ]);
    }

    /**
     * Form pembuatan surat (berdasarkan jenis_surat).
     */
    public function create(JenisSurat $jenisSurat): Response
    {
        abort_if(! $jenisSurat->aktif || $jenisSurat->hanya_rt, 404);

        return Inertia::render('Warga/Surat/Create', [
            'jenis' => $jenisSurat,
            'user'  => auth()->user()->only([
                'id', 'nik', 'nama', 'tanggal_lahir', 'tempat_lahir',
                'jenis_kelamin', 'agama', 'status_perkawinan', 'pekerjaan',
                'kewarganegaraan', 'alamat', 'rt', 'rw', 'kelurahan',
                'kecamatan', 'kota', 'provinsi', 'no_hp',
            ]),
        ]);
    }

    /**
     * Simpan pengajuan surat baru.
     */
    public function store(Request $request, JenisSurat $jenisSurat): RedirectResponse
    {
        abort_if(! $jenisSurat->aktif || $jenisSurat->hanya_rt, 404);

        $data = $request->validate([
            'keperluan'      => ['required', 'string', 'max:500'],
            'data_tambahan'  => ['nullable', 'array'],
            'lampiran'       => ['nullable', 'array', 'max:5'],
            'lampiran.*'     => ['file', 'mimes:jpg,jpeg,png,pdf', 'max:2048'], // maks 2MB/berkas
        ], [
            'keperluan.required' => 'Keperluan surat wajib diisi.',
            'lampiran.*.mimes'   => 'Lampiran harus berupa foto (JPG/PNG) atau PDF.',
            'lampiran.*.max'     => 'Ukuran tiap lampiran maksimal 2 MB.',
        ]);

        // Simpan berkas lampiran (jika ada) ke storage/app/public/lampiran
        $lampiran = [];
        if ($request->hasFile('lampiran')) {
            foreach ($request->file('lampiran') as $file) {
                $path = $file->store('lampiran', 'public');
                $lampiran[] = [
                    'nama' => $file->getClientOriginalName(),
                    'path' => $path,
                ];
            }
        }

        Surat::create([
            'user_id'        => $request->user()->id,
            'jenis_surat_id' => $jenisSurat->id,
            'keperluan'      => $data['keperluan'],
            'data_tambahan'  => $data['data_tambahan'] ?? [],
            'lampiran'       => $lampiran,
            'status'         => 'menunggu',
        ]);

        return redirect()->route('warga.surat.index')
            ->with('success', 'Pengajuan surat berhasil dikirim. Silakan tunggu persetujuan dari Pak/Bu RT.');
    }

    /**
     * Daftar riwayat surat warga.
     */
    public function index(Request $request): Response
    {
        $status = $request->query('status');

        $query = Surat::with('jenisSurat')
            ->where('user_id', $request->user()->id)
            ->latest();

        if (in_array($status, ['menunggu', 'diterima', 'ditolak'])) {
            $query->where('status', $status);
        }

        $surat = $query->paginate(10)->withQueryString()->through(fn ($s) => [
            'id'           => $s->id,
            'nomor_surat'  => $s->nomor_surat,
            'jenis'        => $s->jenisSurat?->nama,
            'icon'         => $s->jenisSurat?->icon,
            'keperluan'    => $s->keperluan,
            'status'       => $s->status,
            'status_badge' => $s->statusBadge(),
            'catatan_rt'   => $s->catatan_rt,
            'dibuat'       => $s->created_at?->translatedFormat('d F Y, H:i'),
            'diproses'     => $s->diproses_pada?->translatedFormat('d F Y, H:i'),
        ]);

        return Inertia::render('Warga/Surat/Index', [
            'surat'       => $surat,
            'statusAktif' => $status ?? 'semua',
        ]);
    }

    /**
     * Detail surat (warga hanya bisa lihat miliknya).
     */
    public function show(Request $request, Surat $surat): Response
    {
        abort_if($surat->user_id !== $request->user()->id, 403);

        $surat->load(['jenisSurat', 'pemroses', 'pemohon']);

        return Inertia::render('Warga/Surat/Show', [
            'surat' => $this->transformSurat($surat),
        ]);
    }

    /**
     * Halaman preview / download PDF (hanya yang sudah diterima).
     */
    public function download(Request $request, Surat $surat): Response
    {
        abort_if($surat->user_id !== $request->user()->id, 403);
        abort_if($surat->status !== 'diterima', 403, 'Surat belum disetujui oleh RT.');

        $surat->load(['jenisSurat', 'pemroses', 'pemohon']);

        return Inertia::render('Surat/PdfViewer', [
            'surat' => $this->transformSurat($surat),
        ]);
    }

    /**
     * Transform surat untuk dikirim ke frontend.
     */
    protected function transformSurat(Surat $s): array
    {
        return [
            'id'            => $s->id,
            'nomor_surat'   => $s->nomor_surat,
            'keperluan'     => $s->keperluan,
            'data_tambahan' => $s->data_tambahan,
            'status'        => $s->status,
            'status_badge'  => $s->statusBadge(),
            'catatan_rt'    => $s->catatan_rt,
            'lampiran'      => $s->lampiran_urls,
            'dibuat'        => $s->created_at?->translatedFormat('d F Y, H:i'),
            'diproses'      => $s->diproses_pada?->translatedFormat('d F Y, H:i'),
            'jenis'         => $s->jenisSurat ? [
                'id'        => $s->jenisSurat->id,
                'kode'      => $s->jenisSurat->kode,
                'nama'      => $s->jenisSurat->nama,
                'kategori'  => $s->jenisSurat->kategori,
                'icon'      => $s->jenisSurat->icon,
                'deskripsi' => $s->jenisSurat->deskripsi,
            ] : null,
            'pemohon'       => $s->pemohon ? [
                'nama'              => $s->pemohon->nama,
                'nik'               => $s->pemohon->nik,
                'tempat_lahir'      => $s->pemohon->tempat_lahir,
                'tanggal_lahir'     => $s->pemohon->tanggal_lahir?->translatedFormat('d F Y'),
                'jenis_kelamin'     => $s->pemohon->jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan',
                'agama'             => $s->pemohon->agama,
                'status_perkawinan' => $s->pemohon->status_perkawinan,
                'pekerjaan'         => $s->pemohon->pekerjaan,
                'kewarganegaraan'   => $s->pemohon->kewarganegaraan,
                'alamat'            => $s->pemohon->alamat,
                'rt'                => $s->pemohon->rt,
                'rw'                => $s->pemohon->rw,
                'kelurahan'         => $s->pemohon->kelurahan,
                'kecamatan'         => $s->pemohon->kecamatan,
                'kota'              => $s->pemohon->kota,
                'provinsi'          => $s->pemohon->provinsi,
            ] : null,
            'pemroses'      => $s->pemroses ? [
                'nama' => $s->pemroses->nama,
                'rt'   => $s->pemroses->rt,
                'rw'   => $s->pemroses->rw,
            ] : null,
        ];
    }
}
