<?php

declare(strict_types=1);

namespace App\Domain\Accounting\Repositories\Contracts;

use App\Domain\Accounting\Entities\ChartOfAccount;

/**
 * Write-side / aggregate-loading contract.
 * Dipakai oleh Command (Create/Update/Delete) dan oleh use case yang
 * butuh satu entity utuh (mis. Show/Edit). Untuk list/pagination lihat
 * ChartOfAccountQueryRepositoryInterface — read path tidak lewat sini.
 */
interface ChartOfAccountRepositoryInterface
{
    public function findById(int $id): ?ChartOfAccount;
    public function findOrFail(int $id): ChartOfAccount;
    public function create(array $data): ChartOfAccount;
    public function update(int $id, array $data): ChartOfAccount;
    public function delete(int $id): bool;
    public function exists(int $id): bool;
}
