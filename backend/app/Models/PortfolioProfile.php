<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortfolioProfile extends Model
{
    protected $fillable = [
    'name',
    'title',
    'tagline',
    'about',
    'profile_image',
    'cv_file',
    'email',
    'phone',
    'location',
    'github_url',
    'linkedin_url',
    'freelancer_url',
];
}
