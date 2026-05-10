<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InterviewGuide extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'content',
        'tips',
        'order',
    ];
}
