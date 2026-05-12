<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\JobService;
use Illuminate\Http\JsonResponse;

class JobController extends Controller
{
    protected JobService $jobService;

    public function __construct(JobService $jobService)
    {
        $this->jobService = $jobService;
    }

    /**
     * Get all job listings.
     */
    public function index(): JsonResponse
    {
        try {
            $jobs = $this->jobService->getAllJobs();
            
            return response()->json([
                'title'       => 'সেরা চাকরির আপডেট',
                'description' => 'আপনার পছন্দের ক্যাটাগরিতে সেরা চাকরির আপডেট পান প্রতিদিন।',
                'jobs'        => $jobs
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to fetch jobs.'], 500);
        }
    }
}
