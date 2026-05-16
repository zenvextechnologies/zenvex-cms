<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class AiSettingsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $settings = [
            'ai.api_url' => 'https://api.longcat.chat/openai/v1/chat/completions',
            'ai.api_key' => 'ak_2uG3XM4WA50z33g2zs8c82Qx1EX0o',
            'ai.model_name' => 'LongCat-Flash-Chat',
        ];

        foreach ($settings as $key => $value) {
            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        // Also inject into admin menu if a custom one exists
        $appSettings = app(\App\Services\AppSettings::class);
        $customMenu = $appSettings->get('admin.menu');
        
        if ($customMenu && is_array($customMenu)) {
            $updated = false;
            foreach ($customMenu as &$group) {
                if (($group['label'] ?? '') === 'Settings' && isset($group['children'])) {
                    // Check if already exists
                    $exists = false;
                    foreach ($group['children'] as $child) {
                        if (($child['label'] ?? '') === 'AI Settings') {
                            $exists = true;
                            break;
                        }
                    }
                    
                    if (!$exists) {
                        $group['children'][] = [
                            'label' => 'AI Settings',
                            'href' => '/admin/settings/ai',
                            'roles' => ['admin']
                        ];
                        $updated = true;
                    }
                }
            }
            
            if ($updated) {
                $appSettings->set('admin.menu', $customMenu);
            }
        }
    }
}
