<?php

namespace App\Services;

use App\Models\Dictionary;
use Illuminate\Database\Eloquent\Collection;

class DictionaryService
{
    /**
     * Get all dictionary terms.
     *
     * @return Collection
     */
    public function getAllTerms(): Collection
    {
        return Dictionary::orderBy('word', 'asc')->get();
    }
}
