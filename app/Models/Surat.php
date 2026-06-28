<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class Surat extends Model
{
    use HasFactory;

    protected $table = 'surat';

    protected $fillable = [
        'nomor_surat',
        'user_id',
        'jenis_surat_id',
        'keperluan',
        'data_tambahan',
        'status',
        'catatan_rt',
        'lampiran',
        'diproses_oleh',
        'diproses_pada',
    ];

    protected $casts = [
        'data_tambahan' => 'array',
        'lampiran'      => 'array',
        'diproses_pada' => 'datetime',
    ];

    /* ==========================================================
     * Relasi
     * ========================================================== */

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function pemohon(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function jenisSurat(): BelongsTo
    {
        return $this->belongsTo(JenisSurat::class);
    }

    public function pemroses(): BelongsTo
    {
        return $this->belongsTo(User::class, 'diproses_oleh');
    }

    /* ==========================================================
     * Scopes
     * ========================================================== */

    public function scopeMenunggu($q) { return $q->where('status', 'menunggu'); }
    public function scopeDiterima($q) { return $q->where('status', 'diterima'); }
    public function scopeDitolak($q)  { return $q->where('status', 'ditolak'); }

    /* ==========================================================
     * Util
     * ========================================================== */

    /**
     * Generate nomor surat resmi yang rapi & benar.
     *
     * Format : [NOMOR URUT]/[KODE JENIS]/RT[rt]-RW[rw]/[BULAN ROMAWI]/[TAHUN]
     * Contoh : 001/SKTM/RT001-RW005/VI/2026
     *
     * - Nomor urut DIHITUNG PER TAHUN BERJALAN dan di-reset tiap tahun.
     *   (bukan dari id global, sehingga tidak loncat-loncat).
     * - Bulan ditulis angka Romawi sesuai kaidah penomoran surat dinas.
     */
    public function generateNomorSurat(): string
    {
        $tahun = now()->year;

        // Hitung urutan surat KE-berapa pada tahun ini yang sudah diterbitkan
        // (punya nomor_surat) + 1. Lebih stabil daripada memakai id.
        $jumlahTahunIni = static::whereYear('created_at', $tahun)
            ->whereNotNull('nomor_surat')
            ->where('id', '!=', $this->id)
            ->count();

        $urut  = str_pad($jumlahTahunIni + 1, 3, '0', STR_PAD_LEFT);
        $kode  = $this->jenisSurat?->kode ?? 'SRT';
        $rt    = $this->pemroses?->rt ?? $this->pemohon?->rt ?? '001';
        $rw    = $this->pemroses?->rw ?? $this->pemohon?->rw ?? '005';
        $bulan = $this->bulanRomawi((int) now()->format('n'));

        return "{$urut}/{$kode}/RT{$rt}-RW{$rw}/{$bulan}/{$tahun}";
    }

    protected function bulanRomawi(int $bulan): string
    {
        $romawi = [1=>'I',2=>'II',3=>'III',4=>'IV',5=>'V',6=>'VI',7=>'VII',8=>'VIII',9=>'IX',10=>'X',11=>'XI',12=>'XII'];
        return $romawi[$bulan] ?? (string) $bulan;
    }

    /**
     * URL publik untuk tiap lampiran (agar bisa dilihat/diunduh).
     */
    public function getLampiranUrlsAttribute(): array
    {
        $files = $this->lampiran ?? [];

        return collect($files)->map(fn ($f) => [
            'nama' => $f['nama'] ?? basename($f['path'] ?? ''),
            'url'  => isset($f['path']) ? Storage::url($f['path']) : null,
        ])->filter(fn ($f) => $f['url'])->values()->all();
    }

    public function statusBadge(): array
    {
        return match ($this->status) {
            'menunggu' => ['label' => 'Menunggu',         'class' => 'amber'],
            'diterima' => ['label' => 'Disetujui RT',     'class' => 'emerald'],
            'ditolak'  => ['label' => 'Ditolak RT',       'class' => 'rose'],
            default    => ['label' => ucfirst($this->status), 'class' => 'slate'],
        };
    }
}
