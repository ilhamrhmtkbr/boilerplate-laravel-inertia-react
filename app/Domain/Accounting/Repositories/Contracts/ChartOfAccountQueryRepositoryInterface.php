<?php

declare(strict_types=1);

namespace App\Domain\Accounting\Repositories\Contracts;

use Illuminate\Pagination\LengthAwarePaginator;

/**
 * Read-side contract: search/filter/sort/pagination.
 * Dipisah dari ChartOfAccountRepositoryInterface karena read path tidak perlu
 * memuat aggregate atau menjaga invariant — murni data retrieval.
 */
interface ChartOfAccountQueryRepositoryInterface
{
    public function paginate(array $filters = [], int $perPage = 15): LengthAwarePaginator;
    public function findAll(array $filters = []): array;
}
