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
        Schema::create('email_writings', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('main_point');
            $table->text('tip');
            $table->text('avoid_example');
            $table->text('correct_example');
            $table->integer('order')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('email_writings');
    }
};
