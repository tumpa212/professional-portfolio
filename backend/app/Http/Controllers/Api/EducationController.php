<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Education;
use Illuminate\Http\Request;

class EducationController extends Controller
{
    // Public: Show published education records
    public function index()
    {
        $education = Education::orderBy('sort_order')
            ->orderBy('start_year', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $education,
        ]);
    }

    // Admin: Add education
    public function store(Request $request)
    {
        $validated = $request->validate([
            'degree' => 'required|string|max:255',
            'institution' => 'required|string|max:255',
            'department' => 'nullable|string|max:255',
            'result' => 'nullable|string|max:100',
            'start_year' => 'nullable|integer|min:1900|max:2100',
            'end_year' => 'nullable|integer|min:1900|max:2100',
            'description' => 'nullable|string',
            'sort_order' => 'nullable|integer',
        ]);

        $education = Education::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Education added successfully!',
            'data' => $education,
        ], 201);
    }

    // Admin: Update education
    public function update(Request $request, Education $education)
    {
        $validated = $request->validate([
            'degree' => 'required|string|max:255',
            'institution' => 'required|string|max:255',
            'department' => 'nullable|string|max:255',
            'result' => 'nullable|string|max:100',
            'start_year' => 'nullable|integer|min:1900|max:2100',
            'end_year' => 'nullable|integer|min:1900|max:2100',
            'description' => 'nullable|string',
            'sort_order' => 'nullable|integer',
        ]);

        $education->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Education updated successfully!',
            'data' => $education,
        ]);
    }

    // Admin: Delete education
    public function destroy(Education $education)
    {
        $education->delete();

        return response()->json([
            'success' => true,
            'message' => 'Education deleted successfully!',
        ]);
    }
}
