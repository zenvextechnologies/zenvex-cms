<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\InterviewGuideService;
use Illuminate\Http\JsonResponse;

class InterviewGuideController extends Controller
{
    protected InterviewGuideService $interviewGuideService;

    public function __construct(InterviewGuideService $interviewGuideService)
    {
        $this->interviewGuideService = $interviewGuideService;
    }

    /**
     * Get all interview guide steps.
     */
    public function index(): JsonResponse
    {
        try {
            $steps = $this->interviewGuideService->getAllSteps();
            
            return response()->json([
                'title' => 'ইন্টারভিউ গাইড',
                'description' => 'ইন্টারভিউয়ের শুরু থেকে শেষ পর্যন্ত সম্পূর্ণ প্রস্তুতি চেকলিস্ট এবং টিপস',
                'steps' => $steps
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to fetch interview guide steps.'], 500);
        }
    }
}
