<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortfolioProfile extends Model
{
    protected $fillable = [
        'brand',
        'name',
        'role_en',
        'role_id',
        'location',
        'email',
        'github_url',
        'linkedin_url',
        'instagram_url',
        'whatsapp_url',
        'cv_url',
        'content',
    ];

    protected $casts = [
        'content' => 'array',
    ];
}
