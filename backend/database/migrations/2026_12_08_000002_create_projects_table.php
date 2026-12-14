<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('code', 16)->default('01');
            $table->string('category', 32)->index();
            $table->string('category_label_en');
            $table->string('category_label_id');
            $table->string('badge_label')->nullable();
            $table->string('title');
            $table->string('repo_name')->nullable();
            $table->text('summary_en');
            $table->text('summary_id');
            $table->text('overview_en');
            $table->text('overview_id');
            $table->json('tech_stack');
            $table->json('architecture_en');
            $table->json('architecture_id');
            $table->string('visual_theme', 48)->default('nebula-grid');
            $table->string('github_url');
            $table->string('demo_url')->nullable();
            $table->boolean('is_featured')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
