
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PortfolioProfileController;
use App\Http\Controllers\Api\SkillController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\EducationController;

// Public API
Route::post('/admin/login', [AuthController::class, 'login']);

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/profile', [PortfolioProfileController::class, 'show']);
Route::get('/skills', [SkillController::class, 'index']);
Route::get('/education', [EducationController::class, 'index']);

// Protected Admin API
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/admin/logout', [AuthController::class, 'logout']);
    Route::get('/admin/me', [AuthController::class, 'me']);

    // Profile
    Route::put('/admin/profile', [PortfolioProfileController::class, 'update']);

    // Skills
    Route::post('/admin/skills', [SkillController::class, 'store']);
    Route::put('/admin/skills/{skill}', [SkillController::class, 'update']);
    Route::delete('/admin/skills/{skill}', [SkillController::class, 'destroy']);

    // Projects
    Route::post('/admin/projects', [ProjectController::class, 'store']);
    Route::put('/admin/projects/{project}', [ProjectController::class, 'update']);
    Route::delete('/admin/projects/{project}', [ProjectController::class, 'destroy']);

    // Education
    Route::post('/admin/education', [EducationController::class, 'store']);
    Route::put('/admin/education/{education}', [EducationController::class, 'update']);
    Route::delete('/admin/education/{education}', [EducationController::class, 'destroy']);

});
