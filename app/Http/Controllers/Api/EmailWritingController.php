<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\EmailWritingService;
use Illuminate\Http\JsonResponse;

class EmailWritingController extends Controller
{
    protected EmailWritingService $emailWritingService;

    public function __construct(EmailWritingService $emailWritingService)
    {
        $this->emailWritingService = $emailWritingService;
    }

    /**
     * Get all email writing lessons.
     */
    public function index(): JsonResponse
    {
        try {
            $lessons = $this->emailWritingService->getAllLessons();
            
            return response()->json([
                'title' => 'প্রফেশনাল ইমেল রাইটিং',
                'progress' => 45, // can make this dynamic later
                'sections' => $lessons
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to fetch email writing lessons.'], 500);
        }
    }
}
