<?php

namespace App\Services;

use App\Models\EmailTemplate;
use Illuminate\Database\Eloquent\Collection;

class EmailTemplateService
{
    /**
     * Get all email templates ordered by their specified order.
     *
     * @return Collection
     */
    public function getAllTemplates(): Collection
    {
        return EmailTemplate::orderBy('order', 'asc')->get();
    }
}
