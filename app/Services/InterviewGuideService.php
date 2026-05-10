<?php

namespace App\Services;

use App\Models\InterviewGuide;
use Illuminate\Database\Eloquent\Collection;

class InterviewGuideService
{
    /**
     * Get all interview guide steps ordered by their specified order.
     *
     * @return Collection
     */
    public function getAllSteps(): Collection
    {
        return InterviewGuide::orderBy('order', 'asc')->get();
    }
}
