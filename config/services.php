<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Konfigurasi WhatsApp (notifikasi ke warga)
    |--------------------------------------------------------------------------
    |
    | driver       : "log" (default, aman utk percobaan, hanya catat ke log)
    |                atau "fonnte" (kirim WA sungguhan via gateway Fonnte).
    | test_number  : nomor uji yang menerima SEMUA notifikasi selama percobaan.
    | fonnte_token : token API Fonnte (diisi saat sudah produksi).
    |
    */
    'whatsapp' => [
        'driver'       => env('WA_DRIVER', 'log'),
        'test_number'  => env('WA_TEST_NUMBER', '082110741015'),
        'fonnte_token' => env('WA_FONNTE_TOKEN'),
    ],

];
