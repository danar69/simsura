<?php

namespace App\Providers;

use Carbon\Carbon;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Set locale Carbon ke Indonesia agar translatedFormat() menghasilkan Bahasa Indonesia
        Carbon::setLocale('id');
    }
}
