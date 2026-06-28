<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => fn () => $request->user() ? [
                    'id'     => $request->user()->id,
                    'nik'    => $request->user()->nik,
                    'nama'   => $request->user()->nama,
                    'role'   => $request->user()->role,
                    'rt'     => $request->user()->rt,
                    'rw'     => $request->user()->rw,
                    'no_hp'  => $request->user()->no_hp,
                    'alamat' => $request->user()->alamat,
                ] : null,
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error'   => fn () => $request->session()->get('error'),
            ],
            'appName' => config('app.name'),
        ]);
    }
}
