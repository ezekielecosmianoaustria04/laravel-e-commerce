<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CountryController;
use App\Http\Controllers\DataController;
use App\Http\Controllers\GuestController;
use App\Http\Controllers\PackageController;
use App\Http\Controllers\RegisterController;

Route::get('/', function () {
    return view('welcome');
});

/* Countries: list (anyone), add/rename (admin only) */
Route::get('/api/countries', [CountryController::class, 'index']);
Route::post('/api/countries', [CountryController::class, 'store'])->middleware('admin');

/* Sign up, guest, login, OTP, session, logout */
Route::post('/api/register', [RegisterController::class, 'register']);
Route::post('/api/guest', [GuestController::class, 'guest']);
Route::post('/api/login', [AuthController::class, 'login']);
Route::post('/api/verify_otp', [AuthController::class, 'verifyOtp']);
Route::post('/api/resend_otp', [AuthController::class, 'resendOtp']);
Route::get('/api/session', [AuthController::class, 'session']);
Route::post('/api/logout', [AuthController::class, 'logout']);

/* Packages: public list (anyone), the rest admin only */
Route::get('/api/packages/public', [PackageController::class, 'publicList']);

Route::middleware('admin')->group(function () {
    Route::get('/api/packages', [PackageController::class, 'list']);
    Route::post('/api/packages/save', [PackageController::class, 'save']);
    Route::post('/api/packages/toggle', [PackageController::class, 'toggle']);
    Route::post('/api/packages/delete', [PackageController::class, 'destroy']);

    /* Data viewer (admin only, read-only) */
    Route::get('/api/data/tables', [DataController::class, 'tables']);
    Route::get('/api/data/{table}', [DataController::class, 'show']);
});
