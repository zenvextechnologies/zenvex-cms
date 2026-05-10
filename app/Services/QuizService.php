<?php

namespace App\Services;

use App\Models\QuizQuestion;

class QuizService
{
    /**
     * Get all unique categories.
     */
    public function getCategories()
    {
        return QuizQuestion::select('category')->distinct()->pluck('category');
    }

    /**
     * Get questions by category or all if no category specified.
     */
    public function getQuestionsByCategory($category = null)
    {
        $query = QuizQuestion::query();
        if ($category) {
            $query->where('category', $category);
        }
        return $query->inRandomOrder()->take(10)->get(); // Fetch 10 random questions for a quiz session
    }

    /**
     * Get a daily mix of questions
     */
    public function getDailyQuiz()
    {
        return QuizQuestion::inRandomOrder()->take(15)->get(); // 15 random questions from anywhere
    }
}
