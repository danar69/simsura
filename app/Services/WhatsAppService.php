<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

/**
 * Service pengirim notifikasi WhatsApp.
 *
 * CATATAN TAHAP PERCOBAAN:
 * - Semua notifikasi diarahkan ke satu nomor uji: 082110741015
 *   (lihat config WA_TEST_NUMBER di .env). Jadi walau warga punya no_hp
 *   berbeda, pesan tetap dikirim ke nomor uji ini.
 * - Driver default = "log": pesan hanya dicatat ke storage/logs/laravel.log
 *   sehingga aplikasi bisa jalan TANPA biaya / TANPA API key dulu.
 * - Saat siap produksi, set WA_DRIVER=fonnte dan isi WA_FONNTE_TOKEN di .env
 *   untuk mengirim pesan WhatsApp sungguhan.
 */
class WhatsAppService
{
    /**
     * Kirim pesan WhatsApp.
     *
     * @param  string  $nomorTujuanAsli  nomor HP warga (untuk pencatatan)
     * @param  string  $pesan            isi pesan
     */
    public function kirim(string $nomorTujuanAsli, string $pesan): bool
    {
        // Tahap percobaan: paksa semua ke nomor uji.
        $nomorUji = config('services.whatsapp.test_number', '082110741015');
        $tujuan   = $this->normalisasiNomor($nomorUji);

        $driver = config('services.whatsapp.driver', 'log');

        if ($driver === 'fonnte') {
            return $this->kirimViaFonnte($tujuan, $pesan, $nomorTujuanAsli);
        }

        // Driver "log" (default) — aman untuk percobaan, tidak perlu API.
        Log::channel('stack')->info('[WA-SIMULASI] Notifikasi WhatsApp', [
            'tujuan_uji'   => $tujuan,
            'tujuan_warga' => $nomorTujuanAsli,
            'pesan'        => $pesan,
        ]);

        return true;
    }

    /**
     * Kirim sungguhan lewat Fonnte (gateway WA populer di Indonesia).
     */
    protected function kirimViaFonnte(string $tujuan, string $pesan, string $nomorAsli): bool
    {
        $token = config('services.whatsapp.fonnte_token');

        if (! $token) {
            Log::warning('[WA] WA_FONNTE_TOKEN belum diisi, pesan tidak terkirim.', [
                'tujuan' => $tujuan,
            ]);
            return false;
        }

        try {
            $response = Http::withHeaders(['Authorization' => $token])
                ->asForm()
                ->post('https://api.fonnte.com/send', [
                    'target'  => $tujuan,
                    'message' => $pesan,
                ]);

            if ($response->successful()) {
                Log::info('[WA] Terkirim via Fonnte', ['tujuan' => $tujuan, 'warga' => $nomorAsli]);
                return true;
            }

            Log::error('[WA] Gagal kirim via Fonnte', [
                'tujuan' => $tujuan,
                'status' => $response->status(),
                'body'   => $response->body(),
            ]);
            return false;
        } catch (\Throwable $e) {
            Log::error('[WA] Exception saat kirim Fonnte: '.$e->getMessage());
            return false;
        }
    }

    /**
     * Ubah 08xxxx => 628xxxx (format internasional Indonesia).
     */
    protected function normalisasiNomor(string $nomor): string
    {
        $nomor = preg_replace('/\D/', '', $nomor); // buang non-digit

        if (str_starts_with($nomor, '0')) {
            return '62'.substr($nomor, 1);
        }
        if (str_starts_with($nomor, '62')) {
            return $nomor;
        }
        return '62'.$nomor;
    }

    /* ==========================================================
     * Template pesan siap pakai
     * ========================================================== */

    public function pesanAkunDisetujui(string $nama): string
    {
        return "Halo {$nama},\n\nKabar baik! Akun Anda di SIMSURA RT telah DISETUJUI oleh Pak/Bu RT. "
            ."Anda sekarang sudah bisa masuk (login) dan mengajukan surat.\n\n"
            ."Silakan login menggunakan NIK, Tanggal Lahir, dan Password yang Anda buat saat mendaftar.\n\n"
            ."Terima kasih.\n- SIMSURA RT";
    }

    public function pesanAkunDitolak(string $nama, ?string $alasan = null): string
    {
        $a = $alasan ? "\n\nAlasan: {$alasan}" : '';
        return "Halo {$nama},\n\nMohon maaf, pendaftaran akun Anda di SIMSURA RT BELUM dapat disetujui.{$a}\n\n"
            ."Silakan hubungi Ketua RT untuk informasi lebih lanjut.\n- SIMSURA RT";
    }

    public function pesanSuratDiterima(string $nama, string $jenis, string $nomor): string
    {
        return "Halo {$nama},\n\nSurat Anda telah DISETUJUI oleh Pak/Bu RT. ✅\n\n"
            ."Jenis Surat : {$jenis}\n"
            ."Nomor Surat : {$nomor}\n\n"
            ."Silakan masuk ke aplikasi SIMSURA RT untuk mengunduh (download) surat dalam bentuk PDF.\n\n"
            ."Terima kasih.\n- SIMSURA RT";
    }

    public function pesanSuratDitolak(string $nama, string $jenis, string $alasan): string
    {
        return "Halo {$nama},\n\nMohon maaf, pengajuan surat Anda DITOLAK oleh Pak/Bu RT. ❌\n\n"
            ."Jenis Surat : {$jenis}\n"
            ."Alasan      : {$alasan}\n\n"
            ."Silakan perbaiki dan ajukan kembali melalui aplikasi SIMSURA RT.\n- SIMSURA RT";
    }
}
