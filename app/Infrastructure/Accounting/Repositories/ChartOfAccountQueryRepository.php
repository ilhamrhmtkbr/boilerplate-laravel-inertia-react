<?php

declare(strict_types=1);

namespace App\Infrastructure\Accounting\Repositories;

use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountQueryRepositoryInterface;
use App\Infrastructure\Accounting\Eloquent\ChartOfAccount as ChartOfAccountModel;
use Illuminate\Pagination\LengthAwarePaginator;

/**
 * Read-side implementation: search/sort/pagination. Tidak menjaga invariant,
 * murni data retrieval — sengaja mengembalikan Eloquent model apa adanya
 * (bukan Domain Entity) karena list view tidak butuh domain behavior,
 * hanya butuh data untuk ditampilkan lewat Resource/Collection.
 */
class ChartOfAccountQueryRepository implements ChartOfAccountQueryRepositoryInterface
{
    public function __construct(
        private readonly ChartOfAccountModel $model,
    ) {}

    public function paginate(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = $this->model->newQuery();

        if (!empty($filters['search'])) {
            $query->where('name', 'like', '%' . $filters['search'] . '%');
        }

        if (!empty($filters['sort']) && !empty($filters['order'])) {
            $allowed = ['id', 'name', 'created_at'];
            $sort    = in_array($filters['sort'], $allowed, true) ? $filters['sort'] : 'created_at';
            $order   = strtolower($filters['order']) === 'asc' ? 'asc' : 'desc';
            $query->orderBy($sort, $order);
        } else {
            $query->latest();
        }

        return $query->paginate(
            perPage:  $perPage,
            columns:  ['*'],
            pageName: 'page',
            page:     $filters['page'] ?? null,
        );
    }

    public function findAll(array $filters = []): array
    {
        return $this->model->newQuery()->get()->all();
    }
}
