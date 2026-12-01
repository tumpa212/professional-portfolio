<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProjectController extends Controller
{
    // Show published projects publicly
    public function index()
    {
        $projects = Project::where('is_published', true)
            ->orderBy('sort_order')
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $projects
        ]);
    }

    // Add project
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|url|max:2048',
            'technologies' => 'nullable|array',
            'technologies.*' => 'string|max:100',
            'github_url' => 'nullable|url|max:2048',
            'live_url' => 'nullable|url|max:2048',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . Str::lower(Str::random(6));

        $project = Project::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Project added successfully.',
            'data' => $project
        ], 201);
    }

    // Update project
    public function update(Request $request, Project $project)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|url|max:2048',
            'technologies' => 'nullable|array',
            'technologies.*' => 'string|max:100',
            'github_url' => 'nullable|url|max:2048',
            'live_url' => 'nullable|url|max:2048',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        if ($validated['title'] !== $project->title) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . Str::lower(Str::random(6));
        }

        $project->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Project updated successfully.',
            'data' => $project
        ]);
    }

    // Delete project
    public function destroy(Project $project)
    {
        $project->delete();

        return response()->json([
            'success' => true,
            'message' => 'Project deleted successfully.'
        ]);
    }
}
