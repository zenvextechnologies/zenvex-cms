<?php

namespace App\Services;

use App\Models\EmailTemplate;
use Illuminate\Database\Eloquent\Collection;

class EmailTemplateService
{
    /**
     * Get all email templates ordered by their specified order.
     *
     * @return \Illuminate\Support\Collection
     */
    public function getAllTemplates(): \Illuminate\Support\Collection
    {
        $postType = \App\Models\PostType::where('slug', 'email-template')->first();
        if (!$postType) {
            return collect();
        }

        $articles = \App\Models\Article::where('post_type_id', $postType->id)
            ->orderBy('id', 'asc')
            ->get();
            
        // Map to original EmailTemplate structure
        return $articles->map(function($article) {
            // Extract subject from body if it starts with "<strong>Subject:</strong> "
            $body = $article->body;
            $subject = $article->title; // Fallback to title
            
            // Clean up the body if we added Subject to it in the seeder
            $bodyText = strip_tags($body);
            if (str_starts_with(trim($bodyText), 'Subject:')) {
                $parts = explode("\n\n", trim($bodyText), 2);
                if (count($parts) > 1) {
                    $subject = trim(str_replace('Subject:', '', $parts[0]));
                    $body = trim($parts[1]);
                }
            }

            return [
                'id' => $article->id,
                'title' => $article->title,
                'description' => $article->excerpt,
                'subject' => $subject,
                'body' => $body,
                'order' => $article->id,
            ];
        });
    }
}
