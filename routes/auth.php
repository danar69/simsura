<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\CaptchaController;
use App\Http\Controllers\Auth\RegisteredUserController;
use Illuminate\Support\Facades\Route;

Route::middleware('guest')->group(function () {
    // Login
    Route::get('login',  [AuthenticatedSessionController::class, 'create'])->name('login');

    // throttle:6,1 = maksimal 6 request per 1 menit per IP ke endpoint ini.
    // Ini lapis pertahanan pertama di level route (selain RateLimiter di controller).
    Route::post('login', [AuthenticatedSessionController::class, 'store'])
        ->middleware('throttle:6,1');

    // Pendaftaran mandiri warga
    Route::get('daftar',  [RegisteredUserController::class, 'create'])->name('register');
    Route::post('daftar', [RegisteredUserController::class, 'store'])
        ->middleware('throttle:6,1');

    // Captcha (soal penjumlahan)
    Route::get('captcha', [CaptchaController::class, 'generate'])->name('captcha.generate');
});

Route::middleware('auth')->group(function () {
    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');
});
