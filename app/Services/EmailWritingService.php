<?php

namespace App\Services;

use App\Models\EmailWriting;
use Illuminate\Database\Eloquent\Collection;

class EmailWritingService
{
    /**
     * Get all email writing lessons ordered by their specified order.
     *
     * @return Collection
     */
    public function getAllLessons(): Collection
    {
        return EmailWriting::orderBy('order', 'asc')->get();
    }
}
