<?php

use App\Http\Controllers\Admin\DashboardController as AdminDashboard;
use App\Http\Controllers\Admin\SuratController as AdminSurat;
use App\Http\Controllers\Admin\WargaController as AdminWarga;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Warga\DashboardController as WargaDashboard;
use App\Http\Controllers\Warga\SuratController as WargaSurat;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Landing
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    if (auth()->check()) {
        return redirect(auth()->user()->isRt()
            ? route('admin.dashboard')
            : route('warga.dashboard'));
    }
    return Inertia::render('Welcome');
})->name('welcome');

/*
|--------------------------------------------------------------------------
| Auth routes (login / logout) -- diatur di routes/auth.php
|--------------------------------------------------------------------------
*/
require __DIR__.'/auth.php';

/*
|--------------------------------------------------------------------------
| Profile
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {
    Route::get('/profil',  [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profil',[ProfileController::class, 'update'])->name('profile.update');
});

/*
|--------------------------------------------------------------------------
| WARGA
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:warga'])
    ->prefix('warga')
    ->name('warga.')
    ->group(function () {

        Route::get('/', [WargaDashboard::class, 'index'])->name('dashboard');

        // Daftar pengajuan surat
        Route::get('surat',                     [WargaSurat::class, 'index'])->name('surat.index');
        Route::get('surat/pilih',               [WargaSurat::class, 'pilihJenis'])->name('surat.pilih');
        Route::get('surat/buat/{jenisSurat}',   [WargaSurat::class, 'create'])->name('surat.create');
        Route::post('surat/buat/{jenisSurat}',  [WargaSurat::class, 'store'])->name('surat.store');
        Route::get('surat/{surat}',             [WargaSurat::class, 'show'])->name('surat.show');
        Route::get('surat/{surat}/cetak',       [WargaSurat::class, 'download'])->name('surat.download');
    });

/*
|--------------------------------------------------------------------------
| ADMIN / RT
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:rt'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {

        Route::get('/', [AdminDashboard::class, 'index'])->name('dashboard');

        // Pengajuan surat dari warga
        Route::get('surat',                   [AdminSurat::class, 'index'])->name('surat.index');
        Route::get('surat/{surat}',           [AdminSurat::class, 'show'])->name('surat.show');
        Route::post('surat/{surat}/terima',   [AdminSurat::class, 'terima'])->name('surat.terima');
        Route::post('surat/{surat}/tolak',    [AdminSurat::class, 'tolak'])->name('surat.tolak');

        // Surat internal RT (undangan, pengumuman, edaran)
        Route::get('internal',                         [AdminSurat::class, 'internalIndex'])->name('internal.index');
        Route::get('internal/buat/{jenisSurat}',       [AdminSurat::class, 'internalCreate'])->name('internal.create');
        Route::post('internal/buat/{jenisSurat}',      [AdminSurat::class, 'internalStore'])->name('internal.store');

        // Kelola warga
        Route::post('warga/{warga}/setujui', [AdminWarga::class, 'setujui'])->name('warga.setujui');
        Route::post('warga/{warga}/tolak',   [AdminWarga::class, 'tolak'])->name('warga.tolak');
        Route::resource('warga', AdminWarga::class)->except(['show']);
    });
