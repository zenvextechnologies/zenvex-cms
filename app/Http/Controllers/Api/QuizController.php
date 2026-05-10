<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\QuizService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    protected QuizService $quizService;

    public function __construct(QuizService $quizService)
    {
        $this->quizService = $quizService;
    }

    /**
     * Get quiz categories.
     */
    public function categories(): JsonResponse
    {
        return response()->json([
            'categories' => $this->quizService->getCategories()
        ]);
    }

    /**
     * Get questions for a specific quiz (either 'daily' or a specific category).
     */
    public function questions(Request $request): JsonResponse
    {
        $type = $request->query('type');
        
        if ($type === 'daily') {
            $questions = $this->quizService->getDailyQuiz();
        } else {
            $category = $request->query('category');
            $questions = $this->quizService->getQuestionsByCategory($category);
        }

        return response()->json([
            'questions' => $questions
        ]);
    }
}
