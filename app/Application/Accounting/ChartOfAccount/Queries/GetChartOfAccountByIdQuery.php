<?php

declare(strict_types=1);

namespace App\Application\Accounting\ChartOfAccount\Queries;

use App\Domain\Accounting\Entities\ChartOfAccount;
use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountRepositoryInterface;

/** Butuh satu entity utuh (dipakai juga oleh Show/Edit/PDF), karena itu lewat aggregate repository, bukan Query Repository. */
final class GetChartOfAccountByIdQuery
{
    public function __construct(private readonly ChartOfAccountRepositoryInterface $repository) {}

    public function __invoke(int $id): ChartOfAccount
    {
        return $this->repository->findOrFail($id);
    }
}
