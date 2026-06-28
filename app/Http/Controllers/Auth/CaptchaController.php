<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * CAPTCHA sederhana berbasis penjumlahan/pengurangan angka kecil.
 *
 * Dipilih model matematika ringan (bukan reCAPTCHA Google) karena:
 * - Ramah untuk pengguna lansia / gaptek (cukup jumlahkan dua angka).
 * - Tidak butuh API key / koneksi pihak ketiga.
 * - Tetap efektif menahan bot/script otomatis.
 *
 * Jawaban benar disimpan di session (server-side), sehingga tidak bisa
 * dimanipulasi dari sisi browser.
 */
class CaptchaController extends Controller
{
    /**
     * Buat soal captcha baru, simpan jawaban di session, kirim soal ke frontend.
     */
    public function generate(Request $request): JsonResponse
    {
        $a = random_int(1, 9);
        $b = random_int(1, 9);

        // Selalu penjumlahan agar mudah bagi lansia.
        $jawaban = $a + $b;

        $request->session()->put('captcha_jawaban', $jawaban);

        return response()->json([
            'soal' => "{$a} + {$b}",
        ]);
    }
}
