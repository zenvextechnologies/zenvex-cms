<?php

namespace Database\Seeders;

use Database\Seeders\ArticleSeeder;
use Database\Seeders\Dokkhota\DokkhotaPostTypesSeeder;
use Database\Seeders\Hajj\{HajjArticlesSeeder, HajjCategoriesSeeder, HajjDuasSeeder, HajjIslamSeeder, HajjPagesSeeder, HajjPostTypesSeeder};
use Database\Seeders\NewsSeeder;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::firstOrCreate(['email' => 'admin@bdelection.xyz'], [
            'name'     => 'Super Admin',
            'password' => bcrypt('password'),
            'is_admin' => true,
        ]);

        User::firstOrCreate(['email' => 'asraful2001a@gmail.com'], [
            'name'     => 'Asraful Islam',
            'password' => bcrypt('11X2jXG9jthh4IFI'),
            'is_admin' => true,
        ]);

        $this->call(RoleSeeder::class);

        // ── PostTypes & Taxonomies (must run first) ──────────────────
        // $this->call(HajjPostTypesSeeder::class);
        $this->call(DokkhotaPostTypesSeeder::class);

        // ── Hajj Islamic content ──────────────────────────────────────
        // $this->call(HajjCategoriesSeeder::class);
        // $this->call(HajjArticlesSeeder::class);
        // $this->call(HajjDuasSeeder::class);
        // $this->call(HajjIslamSeeder::class);
        // $this->call(HajjPagesSeeder::class);

        // ── Legacy seeders (now write to Article via PostType) ────────
        // $this->call(NewsSeeder::class);
        $this->call(BdAppsSettingsSeeder::class);
        // $this->call(HajjSeeder::class);
        // $this->call(IslamicContentSeeder::class);
        $this->call(EmailWritingSeeder::class);
        $this->call(EmailTemplateSeeder::class);
        $this->call(InterviewGuideSeeder::class);
        $this->call(DictionarySeeder::class);
        $this->call(QuizQuestionSeeder::class);
        $this->call(JobsSeeder::class);
    }
}
