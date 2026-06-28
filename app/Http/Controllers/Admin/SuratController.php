<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\JenisSurat;
use App\Models\Surat;
use App\Services\WhatsAppService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SuratController extends Controller
{
    /**
     * Daftar seluruh surat (dengan filter status).
     */
    public function index(Request $request): Response
    {
        $status = $request->query('status', 'menunggu');

        $query = Surat::with(['jenisSurat', 'pemohon', 'pemroses'])->latest();

        if (in_array($status, ['menunggu', 'diterima', 'ditolak'])) {
            $query->where('status', $status);
        }

        if ($q = $request->query('q')) {
            $query->where(function ($qq) use ($q) {
                $qq->whereHas('pemohon', fn ($u) => $u->where('nama', 'like', "%{$q}%")
                    ->orWhere('nik', 'like', "%{$q}%"))
                   ->orWhere('keperluan', 'like', "%{$q}%")
                   ->orWhere('nomor_surat', 'like', "%{$q}%");
            });
        }

        $surat = $query->paginate(15)->withQueryString()->through(fn ($s) => [
            'id'           => $s->id,
            'nomor_surat'  => $s->nomor_surat,
            'pemohon'      => $s->pemohon?->nama,
            'nik'          => $s->pemohon?->nik,
            'jenis'        => $s->jenisSurat?->nama,
            'icon'         => $s->jenisSurat?->icon,
            'keperluan'    => $s->keperluan,
            'status'       => $s->status,
            'status_badge' => $s->statusBadge(),
            'dibuat'       => $s->created_at?->translatedFormat('d F Y, H:i'),
            'diffHumans'   => $s->created_at?->diffForHumans(),
        ]);

        return Inertia::render('Admin/Surat/Index', [
            'surat'       => $surat,
            'statusAktif' => $status,
            'q'           => $request->query('q', ''),
        ]);
    }

    /**
     * Detail surat.
     */
    public function show(Surat $surat): Response
    {
        $surat->load(['jenisSurat', 'pemohon', 'pemroses']);

        return Inertia::render('Admin/Surat/Show', [
            'surat' => [
                'id'            => $surat->id,
                'nomor_surat'   => $surat->nomor_surat,
                'keperluan'     => $surat->keperluan,
                'data_tambahan' => $surat->data_tambahan,
                'status'        => $surat->status,
                'status_badge'  => $surat->statusBadge(),
                'catatan_rt'    => $surat->catatan_rt,
                'lampiran'      => $surat->lampiran_urls,
                'dibuat'        => $surat->created_at?->translatedFormat('d F Y, H:i'),
                'diproses'      => $surat->diproses_pada?->translatedFormat('d F Y, H:i'),
                'jenis'         => $surat->jenisSurat ? [
                    'nama'      => $surat->jenisSurat->nama,
                    'kategori'  => $surat->jenisSurat->kategori,
                    'icon'      => $surat->jenisSurat->icon,
                    'kode'      => $surat->jenisSurat->kode,
                ] : null,
                'pemohon'       => $surat->pemohon ? [
                    'nama'              => $surat->pemohon->nama,
                    'nik'               => $surat->pemohon->nik,
                    'tempat_lahir'      => $surat->pemohon->tempat_lahir,
                    'tanggal_lahir'     => $surat->pemohon->tanggal_lahir?->translatedFormat('d F Y'),
                    'jenis_kelamin'     => $surat->pemohon->jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan',
                    'agama'             => $surat->pemohon->agama,
                    'pekerjaan'         => $surat->pemohon->pekerjaan,
                    'status_perkawinan' => $surat->pemohon->status_perkawinan,
                    'alamat'            => $surat->pemohon->alamat,
                    'rt'                => $surat->pemohon->rt,
                    'rw'                => $surat->pemohon->rw,
                    'no_hp'             => $surat->pemohon->no_hp,
                ] : null,
                'pemroses'      => $surat->pemroses ? [
                    'nama' => $surat->pemroses->nama,
                ] : null,
            ],
        ]);
    }

    /**
     * Setujui surat (ACC).
     */
    public function terima(Request $request, Surat $surat, WhatsAppService $wa): RedirectResponse
    {
        abort_if($surat->status !== 'menunggu', 422, 'Surat sudah diproses sebelumnya.');

        $data = $request->validate([
            'catatan' => ['nullable', 'string', 'max:500'],
        ]);

        $surat->update([
            'status'        => 'diterima',
            'catatan_rt'    => $data['catatan'] ?? null,
            'diproses_oleh' => $request->user()->id,
            'diproses_pada' => now(),
        ]);

        // Generate nomor surat setelah ACC
        $surat->refresh()->loadMissing(['jenisSurat', 'pemohon']);
        $surat->update(['nomor_surat' => $surat->generateNomorSurat()]);

        // Notifikasi WhatsApp ke warga
        if ($surat->pemohon?->no_hp) {
            $wa->kirim(
                $surat->pemohon->no_hp,
                $wa->pesanSuratDiterima(
                    $surat->pemohon->nama,
                    $surat->jenisSurat?->nama ?? 'Surat',
                    $surat->nomor_surat ?? '-'
                )
            );
        }

        return redirect()->route('admin.surat.index')
            ->with('success', 'Surat disetujui. Notifikasi WhatsApp dikirim & warga dapat mengunduh PDF.');
    }

    /**
     * Tolak surat.
     */
    public function tolak(Request $request, Surat $surat, WhatsAppService $wa): RedirectResponse
    {
        abort_if($surat->status !== 'menunggu', 422, 'Surat sudah diproses sebelumnya.');

        $data = $request->validate([
            'catatan' => ['required', 'string', 'max:500'],
        ], [
            'catatan.required' => 'Alasan penolakan wajib diisi agar warga tahu kenapa ditolak.',
        ]);

        $surat->update([
            'status'        => 'ditolak',
            'catatan_rt'    => $data['catatan'],
            'diproses_oleh' => $request->user()->id,
            'diproses_pada' => now(),
        ]);

        $surat->loadMissing(['jenisSurat', 'pemohon']);

        // Notifikasi WhatsApp ke warga
        if ($surat->pemohon?->no_hp) {
            $wa->kirim(
                $surat->pemohon->no_hp,
                $wa->pesanSuratDitolak(
                    $surat->pemohon->nama,
                    $surat->jenisSurat?->nama ?? 'Surat',
                    $data['catatan']
                )
            );
        }

        return redirect()->route('admin.surat.index')
            ->with('success', 'Surat ditolak dengan catatan. Notifikasi WhatsApp telah dikirim.');
    }

    /* ==========================================================
     * Surat Internal RT (bisa dibuat langsung oleh RT)
     * ========================================================== */

    public function internalIndex(): Response
    {
        $jenis = JenisSurat::aktif()->internalRt()->get();

        $surat = Surat::with(['jenisSurat', 'pemohon'])
            ->whereHas('jenisSurat', fn ($q) => $q->where('hanya_rt', true))
            ->latest()
            ->paginate(10)
            ->through(fn ($s) => [
                'id'           => $s->id,
                'nomor_surat'  => $s->nomor_surat,
                'jenis'        => $s->jenisSurat?->nama,
                'icon'         => $s->jenisSurat?->icon,
                'keperluan'    => $s->keperluan,
                'status'       => $s->status,
                'status_badge' => $s->statusBadge(),
                'dibuat'       => $s->created_at?->translatedFormat('d F Y, H:i'),
            ]);

        return Inertia::render('Admin/Internal/Index', [
            'jenis' => $jenis,
            'surat' => $surat,
        ]);
    }

    public function internalCreate(JenisSurat $jenisSurat): Response
    {
        abort_if(! $jenisSurat->hanya_rt, 404);

        return Inertia::render('Admin/Internal/Create', [
            'jenis' => $jenisSurat,
            'user'  => auth()->user()->only(['id', 'nama', 'rt', 'rw']),
        ]);
    }

    public function internalStore(Request $request, JenisSurat $jenisSurat): RedirectResponse
    {
        abort_if(! $jenisSurat->hanya_rt, 404);

        $data = $request->validate([
            'keperluan'      => ['required', 'string', 'max:500'],
            'data_tambahan'  => ['nullable', 'array'],
        ]);

        $surat = Surat::create([
            'user_id'        => $request->user()->id,
            'jenis_surat_id' => $jenisSurat->id,
            'keperluan'      => $data['keperluan'],
            'data_tambahan'  => $data['data_tambahan'] ?? [],
            'status'         => 'diterima',
            'diproses_oleh'  => $request->user()->id,
            'diproses_pada'  => now(),
        ]);

        $surat->refresh()->loadMissing('jenisSurat');
        $surat->update(['nomor_surat' => $surat->generateNomorSurat()]);

        return redirect()->route('admin.internal.index')
            ->with('success', 'Surat internal RT berhasil dibuat.');
    }
}
