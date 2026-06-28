<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Tampilkan halaman login.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'status' => session('status'),
        ]);
    }

    /**
     * Proses login: NIK + Tanggal Lahir + Password + Captcha.
     */
    public function store(Request $request): RedirectResponse
    {
        // 1) Validasi input
        $credentials = $request->validate([
            'nik'           => ['required', 'string', 'digits:16'],
            'tanggal_lahir' => ['required', 'date'],
            'password'      => ['required', 'string'],
            'captcha'       => ['required'],
        ], [
            'nik.required'           => 'NIK wajib diisi.',
            'nik.digits'             => 'NIK harus 16 digit angka.',
            'tanggal_lahir.required' => 'Tanggal lahir wajib diisi.',
            'tanggal_lahir.date'     => 'Format tanggal lahir tidak valid.',
            'password.required'      => 'Password wajib diisi.',
            'captcha.required'       => 'Jawaban penjumlahan wajib diisi.',
        ]);

        // 2) Cek CAPTCHA (jawaban tersimpan di session)
        $jawabanBenar = $request->session()->get('captcha_jawaban');
        if ((string) $request->input('captcha') !== (string) $jawabanBenar) {
            throw ValidationException::withMessages([
                'captcha' => 'Jawaban penjumlahan salah. Silakan coba lagi.',
            ]);
        }

        // 3) THROTTLE — batasi percobaan login agar tidak bisa di-brute force.
        //    Kunci limiter dibuat dari NIK + alamat IP supaya spesifik.
        $throttleKey = Str::lower($credentials['nik']).'|'.$request->ip();

        if (RateLimiter::tooManyAttempts($throttleKey, 5)) {
            $detik = RateLimiter::availableIn($throttleKey);
            throw ValidationException::withMessages([
                'nik' => "Terlalu banyak percobaan login. Silakan tunggu {$detik} detik lalu coba lagi.",
            ]);
        }

        // 4) Cari user berdasar NIK + tanggal lahir
        $user = User::where('nik', $credentials['nik'])
            ->whereDate('tanggal_lahir', $credentials['tanggal_lahir'])
            ->first();

        // 5) Verifikasi password (gunakan hash). Jika salah, catat percobaan.
        if (! $user || ! Hash::check($credentials['password'], (string) $user->password)) {
            RateLimiter::hit($throttleKey, 60); // hitung 1 percobaan, decay 60 detik

            throw ValidationException::withMessages([
                'nik' => 'NIK, tanggal lahir, atau password salah. Silakan periksa kembali.',
            ]);
        }

        // 6) Cek status akun (warga baru harus sudah di-ACC RT)
        if ($user->isWarga() && $user->status_akun !== 'aktif') {
            $pesan = match ($user->status_akun) {
                'menunggu' => 'Akun Anda masih menunggu persetujuan dari Ketua RT. Mohon ditunggu.',
                'ditolak'  => 'Pendaftaran akun Anda ditolak. Silakan hubungi Ketua RT.',
                default    => 'Akun Anda belum aktif.',
            };
            throw ValidationException::withMessages(['nik' => $pesan]);
        }

        // 7) Sukses — bersihkan limiter & captcha, login.
        RateLimiter::clear($throttleKey);
        $request->session()->forget('captcha_jawaban');

        Auth::login($user, $request->boolean('remember'));
        $request->session()->regenerate();

        return redirect()->intended(
            $user->isRt() ? route('admin.dashboard') : route('warga.dashboard')
        );
    }

    /**
     * Logout.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
