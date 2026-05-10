<?php

namespace App\Services;

use App\Models\Article;
use App\Models\Category;
use App\Models\PostType;

class QuizService
{
    private function getPostType(): ?PostType
    {
        return PostType::where('slug', 'quiz-question')->first();
    }

    /**
     * Get all unique categories for quiz questions.
     */
    public function getCategories(): \Illuminate\Support\Collection
    {
        $postType = $this->getPostType();
        if (!$postType) {
            return collect();
        }

        return Category::whereHas('articles', function ($q) use ($postType) {
            $q->where('post_type_id', $postType->id);
        })->pluck('name');
    }

    /**
     * Get questions by category or all if no category specified.
     */
    public function getQuestionsByCategory(?string $category = null): \Illuminate\Support\Collection
    {
        $postType = $this->getPostType();
        if (!$postType) {
            return collect();
        }

        $query = Article::where('post_type_id', $postType->id)->with('category');

        if ($category) {
            $query->whereHas('category', fn($q) => $q->where('name', $category));
        }

        $articles = $query->inRandomOrder()->take(10)->get();

        return $this->mapArticlesToQuestions($articles);
    }

    /**
     * Get a daily mix of questions.
     */
    public function getDailyQuiz(): \Illuminate\Support\Collection
    {
        $postType = $this->getPostType();
        if (!$postType) {
            return collect();
        }

        $articles = Article::where('post_type_id', $postType->id)
            ->inRandomOrder()
            ->take(15)
            ->get();

        return $this->mapArticlesToQuestions($articles);
    }

    /**
     * Map Article models to the original QuizQuestion structure.
     */
    private function mapArticlesToQuestions(\Illuminate\Database\Eloquent\Collection $articles): \Illuminate\Support\Collection
    {
        return $articles->map(function (Article $article) {
            $blocks = $article->body_blocks ?? [];
            return [
                'id'                   => $article->id,
                'question'             => $article->title,
                'options'              => $blocks['options'] ?? [],
                'correct_answer_index' => $blocks['correct_answer_index'] ?? 0,
                'category'             => $article->category?->name ?? 'General',
            ];
        });
    }
}
