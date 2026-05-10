<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\DictionaryService;
use Illuminate\Http\JsonResponse;

class DictionaryController extends Controller
{
    protected DictionaryService $dictionaryService;

    public function __construct(DictionaryService $dictionaryService)
    {
        $this->dictionaryService = $dictionaryService;
    }

    /**
     * Get all dictionary terms.
     */
    public function index(): JsonResponse
    {
        try {
            $terms = $this->dictionaryService->getAllTerms();
            
            return response()->json([
                'title' => 'ব্যবহারিক অভিধান',
                'description' => 'ফ্রিল্যান্সিং, ডিজাইন, এবং আইটি জগতের পরিচিত শব্দগুলোর সহজ বাংলা ব্যাখ্যা',
                'terms' => $terms
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to fetch dictionary terms.'], 500);
        }
    }
}
