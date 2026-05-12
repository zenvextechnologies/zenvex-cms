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

    /**
     * Complete a quiz and update subscriber stats.
     */
    public function complete(Request $request)
    {
        $msisdn = (string) $request->session()->get('msisdn', '');
        
        if ($msisdn === '') {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $subscriber = \App\Models\Subscriber::where('msisdn', $msisdn)->first();
        if (!$subscriber) {
            \Log::warning('Subscriber not found for msisdn', ['msisdn' => $msisdn]);
            return response()->json(['error' => 'Subscriber not found'], 404);
        }

        $xpEarned = $request->input('xp', 10); // Default 10 XP
        $subscriber->xp += $xpEarned;
        
        // Simple streak logic: increment if they finished a quiz today
        // For a real streak, you'd check last_quiz_at
        $subscriber->streak += 1; 

        // Badge logic: every 1000 XP gives a badge (just as an example)
        $newBadges = floor($subscriber->xp / 100);
        if ($newBadges > $subscriber->badges_count) {
            $subscriber->badges_count = $newBadges;
        }

        $subscriber->save();

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'Stats updated');
        }

        return response()->json([
            'status' => 'success',
            'stats' => [
                'xp' => $subscriber->xp,
                'badges_count' => $subscriber->badges_count,
                'streak' => $subscriber->streak,
            ]
        ]);
    }
}
