<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SkillDomain extends Model
{
    protected $fillable = [
        'code',
        'slug',
        'icon',
        'title_en',
        'title_id',
        'description_en',
        'description_id',
        'items',
        'sort_order',
    ];

    protected $casts = [
        'items' => 'array',
        'sort_order' => 'integer',
    ];
}
