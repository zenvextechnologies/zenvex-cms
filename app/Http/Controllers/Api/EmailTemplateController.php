<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\EmailTemplateService;
use Illuminate\Http\JsonResponse;

class EmailTemplateController extends Controller
{
    protected EmailTemplateService $emailTemplateService;

    public function __construct(EmailTemplateService $emailTemplateService)
    {
        $this->emailTemplateService = $emailTemplateService;
    }

    /**
     * Get all email templates.
     */
    public function index(): JsonResponse
    {
        try {
            $templates = $this->emailTemplateService->getAllTemplates();
            
            return response()->json([
                'title' => 'ইমেল টেমপ্লেট কালেকশন',
                'description' => 'বিভিন্ন প্রফেশনাল ও ব্যক্তিগত প্রয়োজনে ব্যবহারযোগ্য ইমেল টেমপ্লেট',
                'templates' => $templates
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to fetch email templates.'], 500);
        }
    }
}
