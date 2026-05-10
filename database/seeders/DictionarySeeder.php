<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Dictionary;

class DictionarySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $techCategory = 'প্রযুক্তি ও ইন্টারনেট';
        $designCategory = 'গ্রাফিক্স ও ডিজাইন';
        $marketingCategory = 'মার্কেটিং ও ফ্রিল্যান্সিং';
        $skillsCategory = 'প্রফেশনাল স্কিলস';

        $terms = [
            // Group 1: Technology & Internet
            ['word' => 'Hardware', 'meaning' => 'হার্ডওয়্যার', 'explanation' => 'কম্পিউটারের যে অংশগুলো ধরা বা ছোঁয়া যায় (যেমন- মাউস)।', 'category' => $techCategory],
            ['word' => 'Software', 'meaning' => 'সফটওয়্যার', 'explanation' => 'কম্পিউটারের ভেতরে থাকা অদৃশ্য প্রোগ্রাম যা কাজ করতে সাহায্য করে।', 'category' => $techCategory],
            ['word' => 'Algorithm', 'meaning' => 'কাজের ধাপ', 'explanation' => 'কোনো সমস্যা সমাধানের ধাপে ধাপে সাজানো নির্দেশাবলী।', 'category' => $techCategory],
            ['word' => 'Database', 'meaning' => 'তথ্যভাণ্ডার', 'explanation' => 'যেখানে অনেক তথ্য ডিজিটালভাবে সুন্দর করে গুছিয়ে রাখা হয়।', 'category' => $techCategory],
            ['word' => 'Cloud', 'meaning' => 'ক্লাউড', 'explanation' => 'ইন্টারনেটে থাকা কোনো বড় স্টোরেজ যেখানে ফাইল জমা রাখা যায়।', 'category' => $techCategory],
            ['word' => 'Encryption', 'meaning' => 'তথ্য গোপন করা', 'explanation' => 'তথ্যকে এমন কোডে বদলে ফেলা যেন পাসওয়ার্ড ছাড়া কেউ না পড়ে।', 'category' => $techCategory],
            ['word' => 'Open Source', 'meaning' => 'উন্মুক্ত সফটওয়্যার', 'explanation' => 'যে কোড সবাই ফ্রিতে দেখতে এবং ব্যবহার করতে পারে।', 'category' => $techCategory],
            ['word' => 'Cache', 'meaning' => 'ক্যাশ', 'explanation' => 'দ্রুত কাজ করার জন্য অস্থায়ীভাবে জমা রাখা ফাইল।', 'category' => $techCategory],
            ['word' => 'Cookie', 'meaning' => 'কুকি', 'explanation' => 'কোনো ওয়েবসাইট আপনার পছন্দ-অপছন্দ মনে রাখার জন্য ছোট ফাইল।', 'category' => $techCategory],
            ['word' => 'Domain', 'meaning' => 'ডোমেইন', 'explanation' => 'একটি ওয়েবসাইটের নাম (যেমন- google.com)।', 'category' => $techCategory],
            ['word' => 'Hosting', 'meaning' => 'হোস্টিং', 'explanation' => 'ইন্টারনেটে ওয়েবসাইট রাখার জন্য প্রয়োজনীয় জায়গা বা কম্পিউটার।', 'category' => $techCategory],
            ['word' => 'Bug', 'meaning' => 'ত্রুটি', 'explanation' => 'সফটওয়্যারের ভেতর কোনো ভুল যা কাজ করতে বাধা দেয়।', 'category' => $techCategory],
            ['word' => 'VPN', 'meaning' => 'ভিপিএন', 'explanation' => 'ইন্টারনেটে আপনার অবস্থান গোপন রেখে নিরাপদে ব্রাউজ করার মাধ্যম।', 'category' => $techCategory],
            ['word' => 'URL', 'meaning' => 'লিংক', 'explanation' => 'ইন্টারনেটে কোনো ফাইলের ঠিকানা।', 'category' => $techCategory],
            ['word' => 'Bandwidth', 'meaning' => 'ব্যান্ডউইথ', 'explanation' => 'নির্দিষ্ট সময়ে কত দ্রুত ইন্টারনেট দিয়ে তথ্য আদান-প্রদান করা যায়।', 'category' => $techCategory],
            ['word' => 'Framework', 'meaning' => 'কাজের কাঠামো', 'explanation' => 'সফটওয়্যার তৈরির জন্য আগে থেকে তৈরি করা কিছু কোডের সেট।', 'category' => $techCategory],
            ['word' => 'IP Address', 'meaning' => 'আইপি ঠিকানা', 'explanation' => 'ইন্টারনেটে প্রতিটি ডিভাইসের জন্য আলাদা একটি পরিচিতি নম্বর।', 'category' => $techCategory],
            ['word' => 'Beta', 'meaning' => 'বেটা ভার্সন', 'explanation' => 'কোনো অ্যাপ বা সফটওয়্যারের পরীক্ষামূলক সংস্করণ।', 'category' => $techCategory],
            ['word' => 'Firewall', 'meaning' => 'প্রতিরক্ষা দেয়াল', 'explanation' => 'কম্পিউটারকে ভাইরাস বা হ্যাকার থেকে বাঁচানোর একটি সিস্টেম।', 'category' => $techCategory],
            ['word' => 'Server', 'meaning' => 'সার্ভার', 'explanation' => 'একটি কেন্দ্রীয় কম্পিউটার যা অন্য কম্পিউটারকে তথ্য সরবরাহ করে।', 'category' => $techCategory],

            // Group 2: Graphics & Design
            ['word' => 'Typography', 'meaning' => 'টাইপোগ্রাফি', 'explanation' => 'অক্ষরের স্টাইল এবং সাজানোর শিল্প।', 'category' => $designCategory],
            ['word' => 'Vector', 'meaning' => 'ভেক্টর', 'explanation' => 'এমন ডিজাইন যা বড় করলে বা জুম করলে ঘোলা হয় না।', 'category' => $designCategory],
            ['word' => 'Raster', 'meaning' => 'রাস্টার', 'explanation' => 'পিক্সেল দিয়ে তৈরি ছবি যা বেশি জুম করলে ঘোলা হয়ে যায়।', 'category' => $designCategory],
            ['word' => 'Color Palette', 'meaning' => 'রঙের সেট', 'explanation' => 'একটি ডিজাইনে কোন কোন রং ব্যবহার হবে তার তালিকা।', 'category' => $designCategory],
            ['word' => 'Layout', 'meaning' => 'নকশার বিন্যাস', 'explanation' => 'একটি পেজের কোথায় কী থাকবে তার পরিকল্পনা।', 'category' => $designCategory],
            ['word' => 'Grid', 'meaning' => 'গ্রিড', 'explanation' => 'ডিজাইন সমান ও সোজা রাখার জন্য কিছু কাল্পনিক দাগ।', 'category' => $designCategory],
            ['word' => 'Contrast', 'meaning' => 'বৈপরীত্য', 'explanation' => 'হালকা ও গাঢ় রঙের পার্থক্য যা কোনো অংশকে ফুটিয়ে তোলে।', 'category' => $designCategory],
            ['word' => 'Minimalism', 'meaning' => 'অল্পতে সুন্দর', 'explanation' => 'খুব অল্প জিনিস ব্যবহার করে সাধারণ অথচ সুন্দর ডিজাইন করা।', 'category' => $designCategory],
            ['word' => 'Iconography', 'meaning' => 'আইকন শিল্প', 'explanation' => 'ছোট ছোট চিহ্ন বা ছবির মাধ্যমে কোনো কিছু বোঝানো।', 'category' => $designCategory],
            ['word' => 'Gradient', 'meaning' => 'রঙের মিশ্রণ', 'explanation' => 'এক রঙের সাথে অন্য রঙের হালকাভাবে মিশে যাওয়া।', 'category' => $designCategory],
            ['word' => 'Opacity', 'meaning' => 'স্বচ্ছতা', 'explanation' => 'একটি জিনিস কতটুকু স্বচ্ছ বা ঘন তা বোঝায়।', 'category' => $designCategory],
            ['word' => 'Saturation', 'meaning' => 'রঙের উজ্জ্বলতা', 'explanation' => 'একটি রং কতটুকু গাঢ় বা হালকা হবে তার মাপ।', 'category' => $designCategory],
            ['word' => 'Mockup', 'meaning' => 'নমুনা ডিজাইন', 'explanation' => 'আসল জিনিসের ওপর ডিজাইনটা কেমন দেখাবে তার ছবি।', 'category' => $designCategory],
            ['word' => 'Resolution', 'meaning' => 'স্বচ্ছতা', 'explanation' => 'একটি ছবি বা স্ক্রিন কতটুকু পরিষ্কার দেখাবে তার পরিমাণ।', 'category' => $designCategory],
            ['word' => 'Alignment', 'meaning' => 'সারিবদ্ধ করা', 'explanation' => 'লেখা বা ছবিকে এক লাইনে সোজা করে সাজানো।', 'category' => $designCategory],
            ['word' => 'Negative Space', 'meaning' => 'ফাঁকা জায়গা', 'explanation' => 'ডিজাইনের চারপাশের খালি জায়গা যা চোখের শান্তি দেয়।', 'category' => $designCategory],
            ['word' => 'Branding', 'meaning' => 'ব্র্যান্ডিং', 'explanation' => 'কোনো কোম্পানিকে মানুষ কীভাবে চিনবে তা তৈরি করা।', 'category' => $designCategory],
            ['word' => 'Moodboard', 'meaning' => 'আইডিয়া বোর্ড', 'explanation' => 'কোনো ডিজাইন শুরুর আগে ছবি বা রঙের সংগ্রহ যা থেকে আইডিয়া পাওয়া যায়।', 'category' => $designCategory],
            ['word' => 'Visual Hierarchy', 'meaning' => 'ভিজ্যুয়াল গুরুত্ব', 'explanation' => 'ডিজাইনের কোন অংশ আগে দেখা উচিত তা স্থির করা।', 'category' => $designCategory],
            // Note: The prompt had Resolution twice (Resolution - স্বচ্ছতা and Resolution - রেজোলিউশন). Let's keep the more standard one.
            ['word' => 'Resolution', 'meaning' => 'রেজোলিউশন', 'explanation' => 'ছবির স্বচ্ছতা বা ডিটেইলস।', 'category' => $designCategory],

            // Group 3: Marketing & Freelancing
            ['word' => 'SEO', 'meaning' => 'এসইও', 'explanation' => 'ওয়েবসাইটকে গুগলের শুরুর দিকে দেখানোর কৌশল।', 'category' => $marketingCategory],
            ['word' => 'Keyword', 'meaning' => 'মূল শব্দ', 'explanation' => 'যা দিয়ে মানুষ ইন্টারনেটে কিছু খুঁজে থাকে।', 'category' => $marketingCategory],
            ['word' => 'Engagement', 'meaning' => 'সম্পৃক্ততা', 'explanation' => 'একটি পোস্টে মানুষ কতটুকু লাইক, কমেন্ট বা শেয়ার করলো।', 'category' => $marketingCategory],
            ['word' => 'Reach', 'meaning' => 'কতজনের কাছে পৌঁছালো', 'explanation' => 'মোট কতজন মানুষ আপনার পোস্টটি দেখেছে।', 'category' => $marketingCategory],
            ['word' => 'Impression', 'meaning' => 'ইমপ্রেশন', 'explanation' => 'একটি পোস্ট কতবার মানুষের স্ক্রিনে দেখা গেছে।', 'category' => $marketingCategory],
            ['word' => 'Conversion', 'meaning' => 'লক্ষ্য পূরণ', 'explanation' => 'কোনো বিজ্ঞাপন দেখে মানুষ যখন পণ্যটি কিনে ফেলে।', 'category' => $marketingCategory],
            ['word' => 'Analytics', 'meaning' => 'তথ্য বিশ্লেষণ', 'explanation' => 'অ্যাপ বা ওয়েবসাইট থেকে পাওয়া তথ্য নিয়ে গবেষণা করা।', 'category' => $marketingCategory],
            ['word' => 'KPI', 'meaning' => 'মূল লক্ষ্য', 'explanation' => 'একটি কাজ কতটুকু সফল হলো তা মাপার পদ্ধতি।', 'category' => $marketingCategory],
            ['word' => 'Niche', 'meaning' => 'নির্দিষ্ট ক্ষেত্র', 'explanation' => 'বিশেষ কোনো এক শ্রেণির মানুষের জন্য কাজ করা।', 'category' => $marketingCategory],
            ['word' => 'Gig', 'meaning' => 'গিগ', 'explanation' => 'ফ্রিল্যান্সিংয়ে কোনো একটি নির্দিষ্ট কাজের প্রস্তাব।', 'category' => $marketingCategory],
            ['word' => 'Outsourcing', 'meaning' => 'আউটসোর্সিং', 'explanation' => 'নিজের কোম্পানির কাজ বাইরের কাউকে দিয়ে করিয়ে নেওয়া।', 'category' => $marketingCategory],
            ['word' => 'Bidding', 'meaning' => 'বিডিং', 'explanation' => 'কাজের অর্ডার পাওয়ার জন্য নিজের পারিশ্রমিক ও সময় জানানো।', 'category' => $marketingCategory],
            ['word' => 'Deadline', 'meaning' => 'শেষ সময়', 'explanation' => 'কোনো কাজ জমা দেওয়ার সবশেষ সময়।', 'category' => $marketingCategory],
            ['word' => 'Cold Email', 'meaning' => 'অপরিচিতকে ইমেল', 'explanation' => 'আগে থেকে চেনা নেই এমন কাউকে কাজের জন্য ইমেল করা।', 'category' => $marketingCategory],
            ['word' => 'Call to Action', 'meaning' => 'কাজ করার আহ্বান', 'explanation' => 'বাটন বা লেখা যা গ্রাহককে কিছু করতে বলে (যেমন- \'Buy Now\')।', 'category' => $marketingCategory],
            ['word' => 'Spam', 'meaning' => 'স্প্যাম', 'explanation' => 'বিরক্তিকর বা অযাচিত মেসেজ যা ইমেলে আসে।', 'category' => $marketingCategory],
            ['word' => 'Influencer', 'meaning' => 'প্রভাবশালী ব্যক্তি', 'explanation' => 'যার কথা বা কাজ অনেক মানুষকে প্রভাবিত করতে পারে।', 'category' => $marketingCategory],
            ['word' => 'Brand Identity', 'meaning' => 'ব্র্যান্ডের পরিচিতি', 'explanation' => 'লোগো, কালার বা ভাষা যা দিয়ে একটি ব্র্যান্ডকে চেনা যায়।', 'category' => $marketingCategory],
            ['word' => 'Lead', 'meaning' => 'সম্ভাব্য গ্রাহক', 'explanation' => 'যে মানুষটি আপনার সার্ভিস বা পণ্য কিনতে আগ্রহী হতে পারে।', 'category' => $marketingCategory],
            ['word' => 'Copywriting', 'meaning' => 'বিজ্ঞাপন লিখন', 'explanation' => 'বিক্রির উদ্দেশ্যে কোনো আকর্ষণীয় কথা বা লেখা।', 'category' => $marketingCategory],

            // Group 4: Professional Skills
            ['word' => 'Soft Skills', 'meaning' => 'আচরণের দক্ষতা', 'explanation' => 'অন্যের সাথে ভালোভাবে মেশা বা কথা বলার ক্ষমতা।', 'category' => $skillsCategory],
            ['word' => 'Hard Skills', 'meaning' => 'কারিগরি দক্ষতা', 'explanation' => 'কোনো নির্দিষ্ট কাজ করার প্র্যাকটিক্যাল জ্ঞান (যেমন- কোডিং)।', 'category' => $skillsCategory],
            ['word' => 'Leadership', 'meaning' => 'নেতৃত্ব', 'explanation' => 'একদল মানুষকে সামনের দিকে এগিয়ে নিয়ে যাওয়ার ক্ষমতা।', 'category' => $skillsCategory],
            ['word' => 'Teamwork', 'meaning' => 'দলগত কাজ', 'explanation' => 'সবাই মিলে একসাথে কোনো সাধারণ লক্ষ্য পূরণে কাজ করা।', 'category' => $skillsCategory],
            ['word' => 'Critical Thinking', 'meaning' => 'সূক্ষ্ম বিচার', 'explanation' => 'কোনো বিষয়ে গভীরভাবে চিন্তা করে সঠিক সিদ্ধান্ত নেওয়া।', 'category' => $skillsCategory],
            ['word' => 'Empathy', 'meaning' => 'সহমর্মিতা', 'explanation' => 'অন্য মানুষের দুঃখ বা পরিস্থিতি নিজের মন দিয়ে অনুভব করা।', 'category' => $skillsCategory],
            ['word' => 'Ethics', 'meaning' => 'নৈতিকতা', 'explanation' => 'কোনো কাজে কোনটি সঠিক আর কোনটি ভুল তা মেনে চলা।', 'category' => $skillsCategory],
            ['word' => 'Startup', 'meaning' => 'স্টার্টআপ', 'explanation' => 'নতুন কোনো আইডিয়া নিয়ে গড়ে ওঠা ছোট কোম্পানি।', 'category' => $skillsCategory],
            ['word' => 'Networking', 'meaning' => 'পরিচিতি বৃদ্ধি', 'explanation' => 'পেশাদার জগতের মানুষের সাথে সুসম্পর্ক তৈরি করা।', 'category' => $skillsCategory],
            ['word' => 'Time Management', 'meaning' => 'সময় ব্যবস্থাপনা', 'explanation' => 'কোন কাজ কখন করবেন তা সুন্দর করে গুছিয়ে রাখা।', 'category' => $skillsCategory],
            ['word' => 'Pitch', 'meaning' => 'আইডিয়া শোনানো', 'explanation' => 'নিজের আইডিয়া বা ব্যবসার কথা সংক্ষেপে বিনিয়োগকারীকে বলা।', 'category' => $skillsCategory],
            ['word' => 'Mentor', 'meaning' => 'পরামর্শদাতা', 'explanation' => 'অভিজ্ঞ কোনো ব্যক্তি যিনি আপনাকে পথ চলতে সাহায্য করেন।', 'category' => $skillsCategory],
            ['word' => 'Feedback', 'meaning' => 'মতামত', 'explanation' => 'আপনার কাজ কেমন হয়েছে তা অন্য কেউ জানালে।', 'category' => $skillsCategory],
            ['word' => 'Negotiation', 'meaning' => 'দরাদরি', 'explanation' => 'কোনো বিষয়ে দুই পক্ষ মিলে একটি সাধারণ সমঝোতায় আসা।', 'category' => $skillsCategory],
            ['word' => 'Resilience', 'meaning' => 'ঘুরে দাঁড়ানো', 'explanation' => 'কঠিন সময়ে ভেঙে না পড়ে আবার চেষ্টা করা।', 'category' => $skillsCategory],
            ['word' => 'Innovation', 'meaning' => 'উদ্ভাবন', 'explanation' => 'পুরোনো কোনো কিছু নতুন বা আরও উন্নত উপায়ে করা।', 'category' => $skillsCategory],
            ['word' => 'Integrity', 'meaning' => 'সততা', 'explanation' => 'কেউ না দেখলেও সব সময় সত্য পথে চলা।', 'category' => $skillsCategory],
            ['word' => 'Active Listening', 'meaning' => 'মন দিয়ে শোনা', 'explanation' => 'অন্যের কথা শুধু শোনা নয়, বরং পুরোপুরি বোঝা।', 'category' => $skillsCategory],
            ['word' => 'Problem Solving', 'meaning' => 'সমস্যা সমাধান', 'explanation' => 'কোনো বিপদে পড়লে মাথা ঠাণ্ডা রেখে সমাধান বের করা।', 'category' => $skillsCategory],
            ['word' => 'Work-Life Balance', 'meaning' => 'কাজের ভারসাম্য', 'explanation' => 'কাজ এবং ব্যক্তিগত জীবনের মাঝে সামঞ্জস্য বজায় রাখা।', 'category' => $skillsCategory],
        ];

        $dictPostType = \App\Models\PostType::firstOrCreate(['slug' => 'dictionary'], [
            'name'        => 'ডিকশনারি',
            'description' => 'ফ্রিল্যান্সিং ও টেক শব্দকোষ',
            'icon'        => '📚',
            'is_active'   => true,
            'sort_order'  => 7,
        ]);

        $dictTaxonomy = \App\Models\Taxonomy::firstOrCreate(['slug' => 'dictionary-category', 'post_type_id' => $dictPostType->id], [
            'name'       => 'ক্যাটাগরি',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        // Clean up old dictionary items if they exist
        \App\Models\Article::where('post_type_id', $dictPostType->id)->delete();

        foreach ($terms as $term) {
            $cat = \App\Models\Category::firstOrCreate(
                ['slug' => \Illuminate\Support\Str::slug($term['category'])],
                [
                    'name'        => $term['category'],
                    'taxonomy_id' => $dictTaxonomy->id,
                    'is_active'   => true,
                ]
            );

            \App\Models\Article::firstOrCreate(
                ['slug' => \Illuminate\Support\Str::slug('dict-' . $term['word'])],
                [
                    'title'        => $term['word'],
                    'excerpt'      => $term['meaning'],
                    'body'         => $term['explanation'],
                    'category_id'  => $cat->id,
                    'post_type_id' => $dictPostType->id,
                    'is_breaking'  => false,
                    'published_at' => now(),
                    'visibility'   => 'public',
                ]
            );
        }
    }
}
