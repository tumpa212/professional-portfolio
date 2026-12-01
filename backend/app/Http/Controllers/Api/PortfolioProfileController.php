<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\PortfolioProfile;

class PortfolioProfileController extends Controller
{
    // Public profile information
    public function show()
    {
        $profile = PortfolioProfile::first();

        return response()->json([
            'success' => true,
            'data' => $profile,
        ]);
    }

    // Update admin profile information
    public function update(Request $request)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'title' => 'nullable|string|max:255',
            'tagline' => 'nullable|string|max:255',
            'about' => 'nullable|string',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:30',
            'location' => 'nullable|string|max:255',
            'github_url' => 'nullable|url|max:2048',
            'linkedin_url' => 'nullable|url|max:2048',
            'freelancer_url' => 'nullable|url|max:2048',

            // Cloudinary image URL
            'profile_image' => 'nullable|url|max:2048',
        ]);

        $profile = PortfolioProfile::first();

        if (!$profile) {
            $profile = PortfolioProfile::create([
                'name' => 'Sharmin Nahar Tumpa',
            ]);
        }

        $profile->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Profile updated successfully!',
            'data' => $profile->fresh(),
        ]);
    }
}
