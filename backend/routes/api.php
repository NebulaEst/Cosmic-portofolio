<?php

use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\PortfolioController;
use Illuminate\Support\Facades\Route;

Route::get('/health', [PortfolioController::class, 'health']);
Route::get('/portfolio', [PortfolioController::class, 'index']);
Route::get('/profile', [PortfolioController::class, 'profile']);
Route::get('/projects', [PortfolioController::class, 'projects']);
Route::get('/skills', [PortfolioController::class, 'skills']);

Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:contact');
