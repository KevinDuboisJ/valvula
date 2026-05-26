<?php

use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => config('app.name'),
        'framework' => 'Laravel',
        'timestamp' => now()->toISOString(),
    ]);
})->name('api.health');
