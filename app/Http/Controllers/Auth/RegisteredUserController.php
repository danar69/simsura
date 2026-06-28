<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Pendaftaran mandiri oleh WARGA.
 *
 * Alur:
 * 1. Warga mengisi data + membuat password unik.
 * 2. Akun masuk database dengan status_akun = 'menunggu'.
 * 3. Akun BARU bisa login setelah Ketua RT menyetujui (ACC) lewat menu Kelola Warga.
 */
class RegisteredUserController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nik'           => ['required', 'string', 'digits:16', Rule::unique('users', 'nik')],
            'nama'          => ['required', 'string', 'max:150'],
            'tanggal_lahir' => ['required', 'date', 'before:today'],
            'jenis_kelamin' => ['required', 'in:L,P'],
            'no_hp'         => ['required', 'string', 'max:20'],
            'alamat'        => ['required', 'string', 'max:500'],
            'password'      => [
                'required',
                'confirmed',
                Password::min(8)
                    ->mixedCase()   // wajib ada huruf besar & kecil
                    ->numbers()     // wajib ada angka
                    ->symbols(),    // wajib ada simbol (!@#$% dll)
            ],
        ], [
            'nik.required'           => 'NIK wajib diisi.',
            'nik.digits'             => 'NIK harus 16 digit angka.',
            'nik.unique'             => 'NIK sudah terdaftar. Silakan login atau hubungi RT.',
            'nama.required'          => 'Nama lengkap wajib diisi.',
            'tanggal_lahir.required' => 'Tanggal lahir wajib diisi.',
            'tanggal_lahir.before'   => 'Tanggal lahir tidak valid.',
            'jenis_kelamin.required' => 'Jenis kelamin wajib dipilih.',
            'no_hp.required'         => 'Nomor HP/WhatsApp wajib diisi.',
            'alamat.required'        => 'Alamat wajib diisi.',
            'password.required'      => 'Password wajib diisi.',
            'password.confirmed'     => 'Konfirmasi password tidak cocok.',
            'password.min'           => 'Password minimal 8 karakter.',
            'password.mixed'         => 'Password harus ada huruf BESAR dan kecil.',
            'password.numbers'       => 'Password harus mengandung angka.',
            'password.symbols'       => 'Password harus mengandung simbol seperti ! @ # $ %.',
        ]);

        User::create([
            'nik'             => $data['nik'],
            'nama'            => $data['nama'],
            'tanggal_lahir'   => $data['tanggal_lahir'],
            'jenis_kelamin'   => $data['jenis_kelamin'],
            'no_hp'           => $data['no_hp'],
            'alamat'          => $data['alamat'],
            'password'        => $data['password'], // otomatis di-hash oleh cast 'hashed'
            'kewarganegaraan' => 'WNI',
            'role'            => 'warga',
            'status_akun'     => 'menunggu', // tunggu ACC RT
        ]);

        return redirect()->route('login')->with(
            'status',
            'Pendaftaran berhasil! Akun Anda menunggu persetujuan Ketua RT. '
            .'Anda akan dapat login setelah disetujui.'
        );
    }
}
