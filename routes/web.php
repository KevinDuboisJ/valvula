<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('/services', function () {
    return Inertia::render('Home');
})->name('services');

Route::get('/work', function () {
    return Inertia::render('Home');
})->name('work');

Route::get('/process', function () {
    return Inertia::render('Home');
})->name('process');

Route::get('/about', function () {
    return Inertia::render('Home');
})->name('about');

Route::get('/insights', function () {
    return Inertia::render('Home');
})->name('insights');

Route::get('/contact', function () {
    return Inertia::render('Home');
})->name('contact');
