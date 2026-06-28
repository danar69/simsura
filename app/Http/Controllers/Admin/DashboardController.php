<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Surat;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $stats = [
            'menunggu'      => Surat::menunggu()->count(),
            'diterima'      => Surat::diterima()->count(),
            'ditolak'       => Surat::ditolak()->count(),
            'total'         => Surat::count(),
            'total_warga'   => User::where('role', 'warga')->count(),
        ];

        $suratMenunggu = Surat::with(['jenisSurat', 'pemohon'])
            ->menunggu()
            ->latest()
            ->take(6)
            ->get()
            ->map(fn ($s) => [
                'id'          => $s->id,
                'pemohon'     => $s->pemohon?->nama,
                'jenis'       => $s->jenisSurat?->nama,
                'icon'        => $s->jenisSurat?->icon,
                'keperluan'   => $s->keperluan,
                'dibuat'      => $s->created_at?->translatedFormat('d F Y, H:i'),
                'diffHumans'  => $s->created_at?->diffForHumans(),
            ]);

        $aktivitasTerakhir = Surat::with(['jenisSurat', 'pemohon'])
            ->whereIn('status', ['diterima', 'ditolak'])
            ->latest('diproses_pada')
            ->take(5)
            ->get()
            ->map(fn ($s) => [
                'id'           => $s->id,
                'pemohon'      => $s->pemohon?->nama,
                'jenis'        => $s->jenisSurat?->nama,
                'status'       => $s->status,
                'status_badge' => $s->statusBadge(),
                'diproses'     => $s->diproses_pada?->translatedFormat('d F Y, H:i'),
            ]);

        return Inertia::render('Admin/Dashboard', [
            'stats'             => $stats,
            'suratMenunggu'     => $suratMenunggu,
            'aktivitasTerakhir' => $aktivitasTerakhir,
        ]);
    }
}
