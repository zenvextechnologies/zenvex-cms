<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EmailWriting extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'main_point',
        'tip',
        'avoid_example',
        'correct_example',
        'order',
    ];
}
