<?php

namespace App\Services;

use App\Models\EmailWriting;
use Illuminate\Database\Eloquent\Collection;

class EmailWritingService
{
    /**
     * Get all email writing lessons ordered by their specified order.
     *
     * @return \Illuminate\Support\Collection
     */
    public function getAllLessons(): \Illuminate\Support\Collection
    {
        $postType = \App\Models\PostType::where('slug', 'email-writing')->first();
        if (!$postType) {
            return collect();
        }

        $articles = \App\Models\Article::where('post_type_id', $postType->id)
            ->orderBy('id', 'asc')
            ->get();

        return $articles->map(function ($article) {
            // Reconstruct the original lesson structure from body
            return [
                'id'    => $article->id,
                'title' => $article->title,
                'main_point' => $article->body,
                'tip'   => null, // included in body
                'avoid_example'   => null,
                'correct_example' => null,
                'order' => $article->id,
            ];
        });
    }
}
