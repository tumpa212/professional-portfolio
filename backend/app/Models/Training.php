<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Training extends Model
{
    protected $fillable = [
        'title', 'organization', 'duration',
        'year', 'description', 'certificate_url',
    ];
}
