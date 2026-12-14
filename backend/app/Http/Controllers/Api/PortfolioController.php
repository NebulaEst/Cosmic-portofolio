<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PortfolioProfile;
use App\Models\Project;
use App\Models\SkillDomain;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PortfolioController extends Controller
{
    public function health(): JsonResponse
    {
        $dbOk = false;
        try {
            DB::connection()->getPdo();
            $dbOk = true;
        } catch (\Throwable) {
            $dbOk = false;
        }

        return response()->json([
            'status' => $dbOk ? 'ok' : 'degraded',
            'service' => 'RAFLY. Portfolio Laravel API',
            'database' => $dbOk ? 'connected' : 'unavailable',
            'timestamp' => now()->toIso8601String(),
        ], $dbOk ? 200 : 503);
    }

    public function index(): JsonResponse
    {
        $profile = PortfolioProfile::query()->first();
        $projects = Project::query()->orderBy('sort_order')->orderBy('id')->get();
        $skills = SkillDomain::query()->orderBy('sort_order')->orderBy('id')->get();

        return response()->json([
            'profile' => $profile,
            'projects' => $projects,
            'skills' => $skills,
        ]);
    }

    public function profile(): JsonResponse
    {
        return response()->json([
            'data' => PortfolioProfile::query()->first(),
        ]);
    }

    public function projects(Request $request): JsonResponse
    {
        $query = Project::query()->orderBy('sort_order')->orderBy('id');

        if ($request->filled('category') && $request->string('category')->toString() !== 'all') {
            $query->where('category', $request->string('category')->toString());
        }

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        return response()->json([
            'data' => $query->get(),
        ]);
    }

    public function skills(): JsonResponse
    {
        return response()->json([
            'data' => SkillDomain::query()->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }
}
