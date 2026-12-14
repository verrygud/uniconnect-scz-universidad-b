<?php

use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

// Todas estas rutas llevan el prefijo /api (configurado en bootstrap/app.php)
Route::get('/', fn () => response()->json([
    'university' => 'Universidad B',
    'framework' => 'Laravel ' . app()->version(),
    'database' => 'MySQL',
    'status' => 'running',
]));

Route::get('/students', [StudentController::class, 'index']);
Route::get('/students/code/{studentCode}', [StudentController::class, 'showByCode']);
Route::get('/students/status/{academicStatus}', [StudentController::class, 'byStatus'])->whereNumber('academicStatus');
Route::get('/students/{id}', [StudentController::class, 'show'])->whereNumber('id');
Route::post('/students', [StudentController::class, 'store']);
