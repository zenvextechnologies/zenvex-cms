<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('subscribers', function (Blueprint $table) {
            if (!Schema::hasColumn('subscribers', 'xp')) {
                $table->unsignedBigInteger('xp')->default(0)->after('avatar_path');
            }
            if (!Schema::hasColumn('subscribers', 'badges_count')) {
                $table->unsignedInteger('badges_count')->default(0)->after('xp');
            }
            if (!Schema::hasColumn('subscribers', 'streak')) {
                $table->unsignedInteger('streak')->default(0)->after('badges_count');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('subscribers', function (Blueprint $table) {
            $table->dropColumn(['xp', 'badges_count', 'streak']);
        });
    }
};
