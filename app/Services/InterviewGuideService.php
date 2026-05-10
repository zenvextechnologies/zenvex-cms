<?php

namespace App\Services;

use App\Models\InterviewGuide;
use Illuminate\Database\Eloquent\Collection;

class InterviewGuideService
{
    /**
     * Get all interview guide steps ordered by their specified order.
     *
     * @return \Illuminate\Support\Collection
     */
    public function getAllSteps(): \Illuminate\Support\Collection
    {
        $postType = \App\Models\PostType::where('slug', 'interview-guide')->first();
        if (!$postType) {
            return collect();
        }

        $articles = \App\Models\Article::where('post_type_id', $postType->id)
            ->orderBy('id', 'asc')
            ->get();
            
        // Map to original InterviewGuide structure
        return $articles->map(function($article) {
            return [
                'id' => $article->id,
                'title' => $article->title,
                'content' => $article->body,
                'tips' => null, // Included in body now
                'order' => $article->id,
            ];
        });
    }
}
