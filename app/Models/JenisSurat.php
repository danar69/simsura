<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class JenisSurat extends Model
{
    use HasFactory;

    protected $table = 'jenis_surat';

    protected $fillable = [
        'kode',
        'nama',
        'kategori',
        'icon',
        'deskripsi',
        'field_tambahan',
        'hanya_rt',
        'aktif',
    ];

    protected $casts = [
        'field_tambahan' => 'array',
        'hanya_rt'       => 'boolean',
        'aktif'          => 'boolean',
    ];

    public function surat(): HasMany
    {
        return $this->hasMany(Surat::class);
    }

    public function scopeAktif($query)
    {
        return $query->where('aktif', true);
    }

    public function scopeUntukWarga($query)
    {
        return $query->where('hanya_rt', false);
    }

    public function scopeInternalRt($query)
    {
        return $query->where('hanya_rt', true);
    }
}
