<?php

declare(strict_types=1);

namespace App\Application\Accounting\ChartOfAccount\Queries;

use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountQueryRepositoryInterface;
use Illuminate\Pagination\LengthAwarePaginator;

/** Read-only use case: tidak menyentuh Entity behavior, langsung ke Query Repository. */
final class GetChartOfAccountListQuery
{
    public function __construct(private readonly ChartOfAccountQueryRepositoryInterface $queryRepository) {}

    public function __invoke(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->queryRepository->paginate($filters, $perPage);
    }
}
