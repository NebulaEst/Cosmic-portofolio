<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'slug',
        'code',
        'category',
        'category_label_en',
        'category_label_id',
        'badge_label',
        'title',
        'repo_name',
        'summary_en',
        'summary_id',
        'overview_en',
        'overview_id',
        'tech_stack',
        'architecture_en',
        'architecture_id',
        'visual_theme',
        'github_url',
        'demo_url',
        'is_featured',
        'sort_order',
    ];

    protected $casts = [
        'tech_stack' => 'array',
        'architecture_en' => 'array',
        'architecture_id' => 'array',
        'is_featured' => 'boolean',
        'sort_order' => 'integer',
    ];
}
