<?php

use App\Presentation\Http\Controllers\Inertia\Auth\AuthInertiaController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/auth/login', [AuthInertiaController::class, 'loginPage'])->name('loginPage');

Route::get('/', function () {
    return INertia::render('Index', []);
});
