<?php

namespace App\Http\Controllers\Warga;

use App\Http\Controllers\Controller;
use App\Models\Surat;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $stats = [
            'total'     => Surat::where('user_id', $user->id)->count(),
            'menunggu'  => Surat::where('user_id', $user->id)->menunggu()->count(),
            'diterima'  => Surat::where('user_id', $user->id)->diterima()->count(),
            'ditolak'   => Surat::where('user_id', $user->id)->ditolak()->count(),
        ];

        $suratTerbaru = Surat::with('jenisSurat')
            ->where('user_id', $user->id)
            ->latest()
            ->take(5)
            ->get()
            ->map(fn ($s) => [
                'id'           => $s->id,
                'nomor_surat'  => $s->nomor_surat,
                'jenis'        => $s->jenisSurat?->nama,
                'icon'         => $s->jenisSurat?->icon,
                'keperluan'    => $s->keperluan,
                'status'       => $s->status,
                'status_badge' => $s->statusBadge(),
                'dibuat'       => $s->created_at?->translatedFormat('d F Y, H:i'),
            ]);

        return Inertia::render('Warga/Dashboard', [
            'stats'        => $stats,
            'suratTerbaru' => $suratTerbaru,
        ]);
    }
}
