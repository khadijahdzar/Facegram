<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('users')) {
            Schema::table('users', function (Blueprint $table) {
                if (!Schema::hasColumn('users', 'username')) {
                    $table->string('username')->nullable()->unique();
                }
                if (!Schema::hasColumn('users', 'is_private')) {
                    $table->boolean('is_private')->default(false);
                }
            });
        }

        if (Schema::hasTable('posts')) {
            Schema::table('posts', function (Blueprint $table) {
                if (!Schema::hasColumn('posts', 'user_id')) {
                    $table->foreignId('user_id')->nullable()->constrained()->cascadeOnDelete();
                }
                if (!Schema::hasColumn('posts', 'caption')) {
                    $table->text('caption')->nullable();
                }
                if (!Schema::hasColumn('posts', 'image_path')) {
                    $table->string('image_path')->nullable();
                }
            });
        }

        if (Schema::hasTable('follows')) {
            Schema::table('follows', function (Blueprint $table) {
                if (!Schema::hasColumn('follows', 'follower_id')) {
                    $table->foreignId('follower_id')->nullable()->constrained('users')->cascadeOnDelete();
                }
                if (!Schema::hasColumn('follows', 'following_id')) {
                    $table->foreignId('following_id')->nullable()->constrained('users')->cascadeOnDelete();
                }
                if (!Schema::hasColumn('follows', 'status')) {
                    $table->enum('status', ['pending', 'accepted'])->default('accepted');
                }
            });
        }
    }

    public function down(): void
    {
        // This migration repairs an already-created development schema.
    }
};
