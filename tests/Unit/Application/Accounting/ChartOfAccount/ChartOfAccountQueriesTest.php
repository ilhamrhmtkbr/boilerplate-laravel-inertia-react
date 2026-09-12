<?php

declare(strict_types=1);

namespace Tests\Unit\Application\Accounting\ChartOfAccount;

use App\Application\Accounting\ChartOfAccount\Queries\GetChartOfAccountByIdQuery;
use App\Application\Accounting\ChartOfAccount\Queries\GetChartOfAccountListQuery;
use App\Domain\Accounting\Entities\ChartOfAccount;
use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountQueryRepositoryInterface;
use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountRepositoryInterface;
use Illuminate\Pagination\LengthAwarePaginator;
use Mockery;
use PHPUnit\Framework\TestCase;

final class ChartOfAccountQueriesTest extends TestCase
{
    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_list_query_delegates_to_query_repository(): void
    {
        $paginator = new LengthAwarePaginator([], 0, 15, 1);

        $queryRepository = Mockery::mock(ChartOfAccountQueryRepositoryInterface::class);
        $queryRepository->shouldReceive('paginate')
            ->once()
            ->with(['search' => 'foo'], 15)
            ->andReturn($paginator);

        $query  = new GetChartOfAccountListQuery($queryRepository);
        $result = $query(['search' => 'foo'], 15);

        $this->assertSame($paginator, $result);
    }

    public function test_by_id_query_delegates_to_aggregate_repository(): void
    {
        $entity = ChartOfAccount::reconstitute(['id' => 1, 'name' => 'Sample']);

        $repository = Mockery::mock(ChartOfAccountRepositoryInterface::class);
        $repository->shouldReceive('findOrFail')->once()->with(1)->andReturn($entity);

        $query  = new GetChartOfAccountByIdQuery($repository);
        $result = $query(1);

        $this->assertSame($entity, $result);
    }
}
