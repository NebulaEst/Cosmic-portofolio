<?php

use App\Http\Controllers\Admin\AdminController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AdminController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminController::class, 'login'])->name('login.submit');
    Route::post('/logout', [AdminController::class, 'logout'])->name('logout');
    Route::get('/messages', [AdminController::class, 'inbox'])->name('inbox');
    Route::patch('/messages/{contactMessage}/status', [AdminController::class, 'updateStatus'])->name('messages.status');
    Route::delete('/messages/{contactMessage}', [AdminController::class, 'destroy'])->name('messages.destroy');
});
