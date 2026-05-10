<?php

namespace App\Services;

use App\Models\Dictionary;
use Illuminate\Database\Eloquent\Collection;

class DictionaryService
{
    /**
     * Get all dictionary terms.
     *
     * @return \Illuminate\Support\Collection
     */
    public function getAllTerms(): \Illuminate\Support\Collection
    {
        $postType = \App\Models\PostType::where('slug', 'dictionary')->first();
        if (!$postType) {
            return collect();
        }
        
        $articles = \App\Models\Article::with('category')
            ->where('post_type_id', $postType->id)
            ->orderBy('title', 'asc')
            ->get();
            
        // Map to original Dictionary structure
        return $articles->map(function($article) {
            return [
                'word' => $article->title,
                'meaning' => $article->excerpt,
                'explanation' => $article->body,
                'category' => $article->category ? $article->category->name : 'General',
            ];
        });
    }
}
