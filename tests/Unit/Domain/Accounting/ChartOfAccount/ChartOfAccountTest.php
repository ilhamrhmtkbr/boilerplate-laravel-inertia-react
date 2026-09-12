<?php

declare(strict_types=1);

namespace Tests\Unit\Domain\Accounting\ChartOfAccount;

use App\Domain\Accounting\Entities\ChartOfAccount;
use PHPUnit\Framework\TestCase;

/** Pure unit test — tidak boot Laravel, tidak sentuh DB. */
final class ChartOfAccountTest extends TestCase
{
    public function test_it_reconstitutes_from_array(): void
    {
        $entity = ChartOfAccount::reconstitute([
            'id'         => 1,
            'name'       => 'Sample ChartOfAccount',
            'created_at' => '2026-01-01 00:00:00',
            'updated_at' => '2026-01-02 00:00:00',
        ]);

        $this->assertSame(1, $entity->id);
        $this->assertSame('Sample ChartOfAccount', $entity->name);
        $this->assertInstanceOf(\DateTimeImmutable::class, $entity->createdAt);
        $this->assertInstanceOf(\DateTimeImmutable::class, $entity->updatedAt);
    }

    public function test_it_defaults_missing_name_to_empty_string(): void
    {
        $entity = ChartOfAccount::reconstitute(['id' => null]);

        $this->assertSame('', $entity->name);
        $this->assertNull($entity->createdAt);
    }

    public function test_it_converts_back_to_array(): void
    {
        $entity = ChartOfAccount::reconstitute(['id' => 5, 'name' => 'Sample ChartOfAccount']);

        $array = $entity->toArray();

        $this->assertSame(5, $array['id']);
        $this->assertSame('Sample ChartOfAccount', $array['name']);
        $this->assertArrayHasKey('created_at', $array);
    }
}
