<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\EmailWriting;

class EmailWritingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $lessons = [
            [
                'title' => 'পাঠ ১: পরিষ্কার এবং নির্দিষ্ট হও (Be Clear and Specific)',
                'main_point' => 'ইমেল না খুলেই যেন বোঝা যায় ভেতরে কী লেখা আছে। গোলমেলে বা সাধারণ কথা না লিখে সরাসরি কাজের কথা লেখো।',
                'tip' => 'সবচেয়ে জরুরি শব্দটি সাবজেক্ট লাইনের একদম শুরুতে রাখার চেষ্টা করো।',
                'avoid_example' => 'আমার কিছু সাহায্য দরকার',
                'correct_example' => 'অনুরোধ: প্রজেক্ট প্রপোজাল রিভিউ',
                'order' => 1
            ],
            [
                'title' => 'পাঠ ২: কী করতে হবে তা বলে দাও (Highlight the Action)',
                'main_point' => 'ইমেলটি পড়ার পর যাকে পাঠাচ্ছো তাকে কী করতে হবে, সেটা সাবজেক্ট লাইনেই বলে দিলে কাজ খুব তাড়াতাড়ি হয়।',
                'tip' => 'থার্ড ব্র্যাকেট [ ] বা কোলন (:) দিয়ে ইমেলটি কী বিষয়ের, তা বুঝিয়ে দিতে পারো (যেমন- [আপডেট], [অ্যাকশন প্রয়োজন])।',
                'avoid_example' => 'মে মাসের রিপোর্ট',
                'correct_example' => '[অ্যাকশন প্রয়োজন]: মে মাসের মার্কেটিং রিপোর্ট দেখা',
                'order' => 2
            ],
            [
                'title' => 'পাঠ ৩: সময়সীমা বা ডেডলাইন (Mention Deadlines)',
                'main_point' => 'যদি কোনো কাজ নির্দিষ্ট সময়ের মধ্যে করতে হয়, তবে তা সাবজেক্ট লাইনে লিখে দিলে সবাই ইমেলটিকে বেশি গুরুত্ব দেয়।',
                'tip' => '"জরুরি" (Urgent) শব্দটি শুধু তখনই ব্যবহার করবে, যখন কাজটা সত্যিই খুব দরকারি। কথায় কথায় এই শব্দ লিখলে ইমেলের গুরুত্ব কমে যায়।',
                'avoid_example' => 'আগামীকালের প্রেজেন্টেশন',
                'correct_example' => 'জরুরি: আগামীকালের প্রেজেন্টেশনের স্লাইড (সময়: বিকেল ৫টা)',
                'order' => 3
            ],
            [
                'title' => 'পাঠ ৪: অতিরিক্ত চিহ্ন বা ভুলগুলো এড়িয়ে চলো (Avoid Spammy Mistakes)',
                'main_point' => 'অকারণে অনেকগুলো বিস্ময়সূচক চিহ্ন (!!!) বা ইংরেজি সব অক্ষর বড় হাতের (ALL CAPS) লিখবে না। এতে ইমেলটি বাতিল বা স্প্যাম (Spam) হিসেবে গণ্য হতে পারে।',
                'tip' => 'সাবজেক্ট লাইনটি স্বাভাবিকভাবে লেখো, কোনো বিজ্ঞাপনের মতো করে নয়।',
                'avoid_example' => 'এখনই পড়ুন!!! খুব দরকারি খবর!!!',
                'correct_example' => 'আপডেট: নতুন নিয়মকানুন প্রকাশ',
                'order' => 4
            ],
            [
                'title' => 'পাঠ ৫: রিপ্লাই (Re:) এবং ফরোয়ার্ড (Fwd:) এর সঠিক ব্যবহার',
                'main_point' => 'অনেক পুরোনো কোনো ইমেলের উত্তর দেওয়ার সময় যদি নতুন কোনো বিষয় নিয়ে কথা শুরু হয়, তবে সাবজেক্ট লাইনটিও বদলে ফেলা উচিত।',
                'tip' => 'সাবজেক্ট লাইনে বারবার "Re: Re: Re:" দেখলে মানুষ বিরক্ত হতে পারে। তাই নতুন কথা হলে সাবজেক্ট লাইন নতুন করে লেখো।',
                'avoid_example' => 'Re: Re: Re: ছুটির আবেদন (অথচ ভেতরে কথা হচ্ছে নতুন প্রজেক্ট নিয়ে)',
                'correct_example' => 'নতুন প্রজেক্ট: ওয়েবসাইট তৈরির প্ল্যান (আগের বিষয়: ছুটির আবেদন)',
                'order' => 5
            ],
            [
                'title' => 'পাঠ ৬: নির্দিষ্ট ব্যক্তির নাম বা পদবি উল্লেখ করা (Mentioning Name or Role)',
                'main_point' => 'একসাথে অনেককে ইমেল পাঠানোর সময় যদি তুমি শুধু একজনের কাছ থেকে উত্তর চাও, তবে সাবজেক্ট লাইনে তার নাম লিখে দাও। এতে সে তাড়াতাড়ি উত্তর দেবে।',
                'tip' => 'নামের আগে \'@\' (অ্যাট) চিহ্ন ব্যবহার করতে পারো, এটি দেখতে সুন্দর লাগে এবং সহজেই চোখে পড়ে।',
                'avoid_example' => 'ডিজাইনের ফাইনাল আপডেট দরকার',
                'correct_example' => '@রফিক ভাই: নতুন লোগো ডিজাইনের ফাইনাল আপডেট',
                'order' => 6
            ],
            [
                'title' => 'পাঠ ৭: ছোট প্রশ্ন করা (Using Simple Questions)',
                'main_point' => 'সাবজেক্ট লাইনে একটি ছোট প্রশ্ন করলে প্রাপক সহজেই বুঝতে পারে যে, তুমি তার কাছে কোনো উত্তর জানতে চাইছো। এতে তাড়াতাড়ি উত্তর পাওয়া যায়।',
                'tip' => 'প্রশ্নটি যেন খুব বড় না হয়। হ্যাঁ/না বা এক কথায় উত্তর দেওয়া যায়, এমন প্রশ্ন হলে সবচেয়ে ভালো।',
                'avoid_example' => 'আগামী সপ্তাহের মিটিং নিয়ে কথা',
                'correct_example' => 'আগামী রোববারের প্রজেক্ট মিটিংয়ের সময় কি ঠিক হয়েছে?',
                'order' => 7
            ],
            [
                'title' => 'পাঠ ৮: কোনো ফাইল বা ছবি থাকলে তা জানানো (Highlight Attached Resources)',
                'main_point' => 'ইমেলের ভেতরে যদি কোনো দরকারি ফাইল, ছবি বা নোট দেওয়া থাকে, তবে তা সাবজেক্ট লাইনেই জানিয়ে দাও। এতে ইমেলটি খুলতে সবার সুবিধা হয়।',
                'tip' => 'থার্ড ব্র্যাকেট [ ] ব্যবহার করে ফাইলের ধরন লিখে দিতে পারো (যেমন- [PDF], [Image], [রিপোর্ট])।',
                'avoid_example' => 'কালকের ক্লাসের পড়া বা ডকুমেন্ট',
                'correct_example' => '[PDF নোট সংযুক্ত]: গত মঙ্গলবারের ক্লাসের লেকচার',
                'order' => 8
            ],
            [
                'title' => 'পাঠ ৯: পাঠানোর আগে বানান চেক করা (Proofreading is Key)',
                'main_point' => 'সাবজেক্ট লাইনে বানান ভুল থাকলে দেখতে খুব খারাপ লাগে। যতই তাড়াহুড়ো থাকুক, ইমেল পাঠানোর আগে সাবজেক্ট লাইনটি অন্তত একবার পড়ে দেখো।',
                'tip' => 'খেয়াল রাখবে, ছোট করে লিখতে গিয়ে কথার আসল অর্থ যেন বদলে না যায়।',
                'avoid_example' => 'মিটিংয়ের সিডিউল পরিবরতন (বানান ভুল ও অগোছালো)',
                'correct_example' => 'আপডেট: আজকের মিটিংয়ের সময় পরিবর্তন',
                'order' => 9
            ],
        ];

        $ewPostType = \App\Models\PostType::firstOrCreate(['slug' => 'email-writing'], [
            'name'        => 'ইমেইল রাইটিং',
            'description' => 'প্রফেশনাল ইমেইল লেখার পাঠ ও কৌশল',
            'icon'        => '✍️',
            'is_active'   => true,
            'sort_order'  => 8,
        ]);

        $ewTaxonomy = \App\Models\Taxonomy::firstOrCreate(['slug' => 'email-writing-category', 'post_type_id' => $ewPostType->id], [
            'name'       => 'পাঠের ধরন',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        $cat = \App\Models\Category::firstOrCreate(
            ['slug' => 'email-subject-writing'],
            [
                'name'        => 'সাবজেক্ট লাইন',
                'taxonomy_id' => $ewTaxonomy->id,
                'is_active'   => true,
            ]
        );

        \App\Models\Article::where('post_type_id', $ewPostType->id)->delete();

        foreach ($lessons as $lesson) {
            $body = $lesson['main_point'];
            if (!empty($lesson['tip'])) {
                $body .= "\n\n<strong>💡 টিপস:</strong> " . $lesson['tip'];
            }
            if (!empty($lesson['avoid_example'])) {
                $body .= "\n\n<strong>❌ এড়িয়ে চলুন:</strong> " . $lesson['avoid_example'];
            }
            if (!empty($lesson['correct_example'])) {
                $body .= "\n\n<strong>✅ সঠিক উদাহরণ:</strong> " . $lesson['correct_example'];
            }

            \App\Models\Article::create([
                'slug'         => \Illuminate\Support\Str::slug('ew-' . substr($lesson['title'], 0, 20) . '-' . $lesson['order']),
                'title'        => $lesson['title'],
                'body'         => nl2br($body),
                'category_id'  => $cat->id,
                'post_type_id' => $ewPostType->id,
                'is_breaking'  => false,
                'published_at' => now(),
                'visibility'   => 'public',
            ]);
        }
    }
}
