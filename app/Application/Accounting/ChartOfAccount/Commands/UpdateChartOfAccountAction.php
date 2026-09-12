<?php

declare(strict_types=1);

namespace App\Application\Accounting\ChartOfAccount\Commands;

use App\Application\Accounting\ChartOfAccount\DTOs\ChartOfAccountDTO;
use App\Domain\Accounting\Entities\ChartOfAccount;
use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountRepositoryInterface;

final class UpdateChartOfAccountAction
{
    public function __construct(private readonly ChartOfAccountRepositoryInterface $repository) {}

    public function __invoke(int $id, ChartOfAccountDTO $dto): ChartOfAccount
    {
        // Muat aggregate dulu agar invariant Entity (bila ada) ikut dicek
        // sebelum persist. Saat ini belum ada behavior, jadi hanya existence check.
        $this->repository->findOrFail($id);

        return $this->repository->update($id, $dto->toArray());
    }
}
