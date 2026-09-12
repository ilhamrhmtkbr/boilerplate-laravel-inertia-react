<?php

declare(strict_types=1);

namespace App\Application\Accounting\ChartOfAccount\Commands;

use App\Application\Accounting\ChartOfAccount\DTOs\ChartOfAccountDTO;
use App\Domain\Accounting\Entities\ChartOfAccount;
use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountRepositoryInterface;

/**
 * Orchestration murni: belum ada domain rule untuk creation ChartOfAccount.
 * Ketika ada invariant (mis. uniqueness lintas aggregate, default state,
 * dsb.), tempatkan di sini sebagai langkah orchestration, atau di Entity
 * bila merupakan invariant milik Entity itu sendiri.
 */
final class CreateChartOfAccountAction
{
    public function __construct(private readonly ChartOfAccountRepositoryInterface $repository) {}

    public function __invoke(ChartOfAccountDTO $dto): ChartOfAccount
    {
        return $this->repository->create($dto->toArray());
    }
}
