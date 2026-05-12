<?php

namespace App\Services;

use App\Models\Article;
use App\Models\PostType;
use Illuminate\Support\Collection;

class JobService
{
    /**
     * Get all job listings.
     *
     * @return Collection
     */
    public function getAllJobs(): Collection
    {
        $postType = PostType::where('slug', 'jobs')->first();
        if (!$postType) {
            return collect();
        }

        $articles = Article::with('category')
            ->where('post_type_id', $postType->id)
            ->where('visibility', 'public')
            ->whereNotNull('published_at')
            ->orderByDesc('is_breaking') // is_hot first
            ->orderByDesc('published_at')
            ->get();

        return $articles->map(function ($article) {
            // Strip tags because TinyMCE might wrap the JSON in <p> tags
            $jsonBody = strip_tags($article->body);
            $data = json_decode($jsonBody, true) ?? [];

            $link = $data['link'] ?? '';
            if ($link && !preg_match('~^(?:f|ht)tps?://~i', $link)) {
                $link = 'https://' . $link;
            }
            
            return [
                'id'       => $article->id,
                'title'    => $article->title,
                'company'  => $article->excerpt,
                'location' => $data['location'] ?? '',
                'type'     => $data['type'] ?? '',
                'salary'   => $data['salary'] ?? '',
                'deadline' => $data['deadline'] ?? '',
                'is_hot'   => (bool) $article->is_breaking,
                'tags'     => $data['tags'] ?? [],
                'link'     => $link,
                'category' => $article->category?->name,
            ];
        });
    }
}
