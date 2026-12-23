<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PostControllers;
use App\Http\Controllers\FollowController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->group(function () {
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/posts', [PostController::class, 'store']);
        Route::get('/posts', [PostController::class, 'index']);      // feed
        Route::delete('/posts/{id}', [PostController::class, 'destroy']);

        Route::post('/users/{username}/follow', [FollowController::class, 'follow']);
        Route::delete('/users/{username}/unfollow', [FollowController::class, 'unfollow']);
        Route::get('/following', [FollowController::class, 'following']);
    });
});