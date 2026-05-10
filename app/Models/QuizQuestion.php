<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuizQuestion extends Model
{
    use HasFactory;

    protected $fillable = [
        'question',
        'options',
        'correct_answer_index',
        'category',
    ];

    protected $casts = [
        'options' => 'array',
    ];
}
