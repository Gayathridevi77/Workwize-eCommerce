<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ItemController;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PurchaseController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

// Route::get('/test', function (Request $request) {
//     return response()->json(['message' => 'Hello World!']);
// });

Route::apiResource('purchases', PurchaseController::class)->only('index', 'store')->middleware(['auth:sanctum']);

Route::apiResource('items', ItemController::class)->only(['index', 'show']);
Route::apiResource('items', ItemController::class)->only([
    'store', 'update', 'destroy'
])->middleware(['auth:sanctum', 'ability:is-supplier']);

Route::apiResource('register', RegisterController::class)->only('store');
Route::apiResource('login', AuthController::class)->only('store');

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
