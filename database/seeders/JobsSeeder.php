<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Category;
use App\Models\PostType;
use App\Models\Taxonomy;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class JobsSeeder extends Seeder
{
    public function run(): void
    {
        $postType = PostType::where('slug', 'jobs')->first();
        if (!$postType) return;

        $taxonomy = Taxonomy::where('slug', 'job-category')->where('post_type_id', $postType->id)->first();
        if (!$taxonomy) return;

        $jobs = [
            [
                'title' => 'সিনিয়র ফ্রন্টএন্ড ডেভেলপার',
                'company' => 'টেকভ্যালি সলিউশনস',
                'location' => 'ঢাকা, বাংলাদেশ (রিমোট)',
                'type' => 'ফুল-টাইম',
                'salary' => '৳৮০,০০০ - ৳১,২০,০০০ /মাস',
                'deadline' => '১৫ মে, ২০২৪',
                'is_hot' => true,
                'tags' => ['React', 'Vue', 'Tailwind'],
                'link' => 'https://www.facebook.com',
                'category' => 'সফটওয়্যার ডেভেলপমেন্ট'
            ],
            [
                'title' => 'ইউআই/ইউএক্স ডিজাইনার',
                'company' => 'ক্রিয়েটিভ স্টুডিও',
                'location' => 'বনানী, ঢাকা',
                'type' => 'ফুল-টাইম',
                'salary' => 'আলোচনা সাপেক্ষে',
                'deadline' => '২০ মে, ২০২৪',
                'is_hot' => false,
                'tags' => ['Figma', 'Prototyping', 'User Research'],
                'link' => '',
                'category' => 'ডিজাইন'
            ],
            [
                'title' => 'কন্টেন্ট রাইটার (বাংলা)',
                'company' => 'ডিজিটাল নিউজ মিডিয়া',
                'location' => 'মিরপুর, ঢাকা',
                'type' => 'পার্ট-টাইম',
                'salary' => '৳২০,০০০ - ৳৩০,০০০ /মাস',
                'deadline' => '১০ মে, ২০২৪',
                'is_hot' => false,
                'tags' => ['SEO', 'Copywriting', 'Journalism'],
                'link' => '',
                'category' => 'রাইটিং ও মার্কেটিং'
            ],
        ];

        foreach ($jobs as $job) {
            $category = Category::firstOrCreate(
                ['slug' => Str::slug($job['category']), 'taxonomy_id' => $taxonomy->id],
                ['name' => $job['category'], 'is_active' => true]
            );

            Article::updateOrCreate(
                ['slug' => Str::slug($job['title'] . '-' . $job['company'])],
                [
                    'post_type_id' => $postType->id,
                    'category_id'  => $category->id,
                    'title'        => $job['title'],
                    'excerpt'      => $job['company'],
                    'is_breaking'  => $job['is_hot'],
                    'published_at' => now(),
                    'visibility'   => 'public',
                    'body'         => json_encode([
                        'location' => $job['location'],
                        'type'     => $job['type'],
                        'salary'   => $job['salary'],
                        'deadline' => $job['deadline'],
                        'tags'     => $job['tags'],
                        'link'     => $job['link'],
                    ], JSON_UNESCAPED_UNICODE),
                ]
            );
        }
    }
}
