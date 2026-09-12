<?php

declare(strict_types=1);

namespace App\Application\Accounting\ChartOfAccount\Commands;

use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountRepositoryInterface;

final class DeleteChartOfAccountAction
{
    public function __construct(private readonly ChartOfAccountRepositoryInterface $repository) {}

    public function __invoke(int $id): bool
    {
        // Muat aggregate dulu: titik ekstensi untuk business rule semacam
        // "tidak bisa dihapus jika masih memiliki child record aktif".
        $this->repository->findOrFail($id);

        return $this->repository->delete($id);
    }
}
