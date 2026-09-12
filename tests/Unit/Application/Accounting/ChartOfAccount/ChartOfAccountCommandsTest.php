<?php

declare(strict_types=1);

namespace Tests\Unit\Application\Accounting\ChartOfAccount;

use App\Application\Accounting\ChartOfAccount\Commands\CreateChartOfAccountAction;
use App\Application\Accounting\ChartOfAccount\Commands\DeleteChartOfAccountAction;
use App\Application\Accounting\ChartOfAccount\Commands\UpdateChartOfAccountAction;
use App\Application\Accounting\ChartOfAccount\DTOs\ChartOfAccountDTO;
use App\Domain\Accounting\Entities\ChartOfAccount;
use App\Domain\Accounting\Repositories\Contracts\ChartOfAccountRepositoryInterface;
use Mockery;
use PHPUnit\Framework\TestCase;

/**
 * Repository di-mock — yang diverifikasi adalah ORCHESTRATION Command
 * (argumen & urutan pemanggilan), bukan business rule (memang belum ada).
 */
final class ChartOfAccountCommandsTest extends TestCase
{
    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_create_action_delegates_to_repository(): void
    {
        $expected = ChartOfAccount::reconstitute(['id' => 1, 'name' => 'Sample']);

        $repository = Mockery::mock(ChartOfAccountRepositoryInterface::class);
        $repository->shouldReceive('create')
            ->once()
            ->with(['name' => 'Sample'])
            ->andReturn($expected);

        $action = new CreateChartOfAccountAction($repository);
        $result = $action(new ChartOfAccountDTO(name: 'Sample'));

        $this->assertSame($expected, $result);
    }

    public function test_update_action_checks_existence_before_updating(): void
    {
        $existing = ChartOfAccount::reconstitute(['id' => 1, 'name' => 'Old']);
        $updated  = ChartOfAccount::reconstitute(['id' => 1, 'name' => 'New']);

        $repository = Mockery::mock(ChartOfAccountRepositoryInterface::class);
        $repository->shouldReceive('findOrFail')->once()->with(1)->andReturn($existing);
        $repository->shouldReceive('update')->once()->with(1, ['name' => 'New'])->andReturn($updated);

        $action = new UpdateChartOfAccountAction($repository);
        $result = $action(1, new ChartOfAccountDTO(name: 'New'));

        $this->assertSame($updated, $result);
    }

    public function test_delete_action_checks_existence_before_deleting(): void
    {
        $existing = ChartOfAccount::reconstitute(['id' => 1, 'name' => 'Sample']);

        $repository = Mockery::mock(ChartOfAccountRepositoryInterface::class);
        $repository->shouldReceive('findOrFail')->once()->with(1)->andReturn($existing);
        $repository->shouldReceive('delete')->once()->with(1)->andReturn(true);

        $action = new DeleteChartOfAccountAction($repository);
        $result = $action(1);

        $this->assertTrue($result);
    }
}
