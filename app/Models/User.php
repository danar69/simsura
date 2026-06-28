<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'nik',
        'nama',
        'tanggal_lahir',
        'tempat_lahir',
        'jenis_kelamin',
        'agama',
        'status_perkawinan',
        'pekerjaan',
        'kewarganegaraan',
        'alamat',
        'rt',
        'rw',
        'kelurahan',
        'kecamatan',
        'kota',
        'provinsi',
        'no_hp',
        'role',
        'password',
        'status_akun',
        'catatan_akun',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_lahir' => 'date',
            'password'      => 'hashed', // otomatis di-hash saat di-set
        ];
    }

    /* ==========================================================
     * Relasi
     * ========================================================== */

    public function surat(): HasMany
    {
        return $this->hasMany(Surat::class, 'user_id');
    }

    public function suratDiproses(): HasMany
    {
        return $this->hasMany(Surat::class, 'diproses_oleh');
    }

    /* ==========================================================
     * Helper role & status
     * ========================================================== */

    public function isRt(): bool
    {
        return $this->role === 'rt';
    }

    public function isWarga(): bool
    {
        return $this->role === 'warga';
    }

    public function akunAktif(): bool
    {
        return $this->status_akun === 'aktif';
    }
}
