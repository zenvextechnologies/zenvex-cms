<?php

namespace Database\Seeders\Dokkhota;

use App\Models\PostType;
use App\Models\Taxonomy;
use Illuminate\Database\Seeder;

class DokkhotaPostTypesSeeder extends Seeder
{
    public function run(): void
    {
        // ─── 1. Dictionary ───────────────────────────────────────────
        $dict = PostType::firstOrCreate(['slug' => 'dictionary'], [
            'name'        => 'ডিকশনারি',
            'description' => 'ফ্রিল্যান্সিং ও টেক শব্দকোষ',
            'icon'        => '📚',
            'is_active'   => true,
            'sort_order'  => 7,
        ]);
        Taxonomy::firstOrCreate(['slug' => 'dictionary-category', 'post_type_id' => $dict->id], [
            'name'       => 'ক্যাটাগরি',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        // ─── 2. Email Writing ────────────────────────────────────────
        $emailWriting = PostType::firstOrCreate(['slug' => 'email-writing'], [
            'name'        => 'ইমেইল রাইটিং',
            'description' => 'প্রফেশনাল ইমেইল লেখার পাঠ ও কৌশল',
            'icon'        => '✍️',
            'is_active'   => true,
            'sort_order'  => 8,
        ]);
        Taxonomy::firstOrCreate(['slug' => 'email-writing-category', 'post_type_id' => $emailWriting->id], [
            'name'       => 'পাঠের ধরন',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        // ─── 3. Interview Guide ──────────────────────────────────────
        $interview = PostType::firstOrCreate(['slug' => 'interview-guide'], [
            'name'        => 'ইন্টারভিউ গাইড',
            'description' => 'ইন্টারভিউ প্রস্তুতি প্রশ্ন ও উত্তর',
            'icon'        => '💼',
            'is_active'   => true,
            'sort_order'  => 8,
        ]);
        Taxonomy::firstOrCreate(['slug' => 'interview-category', 'post_type_id' => $interview->id], [
            'name'       => 'ইন্টারভিউ টপিক',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        // ─── 4. Email Template ───────────────────────────────────────
        $email = PostType::firstOrCreate(['slug' => 'email-template'], [
            'name'        => 'ইমেইল টেমপ্লেট',
            'description' => 'প্রফেশনাল ইমেইল টেমপ্লেট',
            'icon'        => '📧',
            'is_active'   => true,
            'sort_order'  => 9,
        ]);
        Taxonomy::firstOrCreate(['slug' => 'email-category', 'post_type_id' => $email->id], [
            'name'       => 'টেমপ্লেটের ধরন',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        // ─── 5. Quiz ──────────────────────────────────────────────────
        $quiz = PostType::firstOrCreate(['slug' => 'quiz-question'], [
            'name'        => 'কুইজ প্রশ্ন',
            'description' => 'দক্ষতা যাচাই কুইজ',
            'icon'        => '🎯',
            'is_active'   => true,
            'sort_order'  => 10,
        ]);
        Taxonomy::firstOrCreate(['slug' => 'quiz-category', 'post_type_id' => $quiz->id], [
            'name'       => 'কুইজ ক্যাটাগরি',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        // ─── 6. Jobs ──────────────────────────────────────────────────
        $jobs = PostType::firstOrCreate(['slug' => 'jobs'], [
            'name'        => 'চাকরি',
            'description' => 'সেরা চাকরির আপডেট',
            'icon'        => '💼',
            'is_active'   => true,
            'sort_order'  => 11,
        ]);
        Taxonomy::firstOrCreate(['slug' => 'job-category', 'post_type_id' => $jobs->id], [
            'name'       => 'চাকরির ধরন',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        $this->command->info('✅ Dokkhota PostTypes & Taxonomies seeded.');
    }
}
