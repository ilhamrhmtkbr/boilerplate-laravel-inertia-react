<?php

declare(strict_types=1);

namespace App\Domain\Accounting\Exceptions;

/**
 * Dilempar oleh implementasi ChartOfAccountRepositoryInterface ketika aggregate
 * tidak ditemukan. Domain/Application menangkap exception domain ini,
 * bukan Eloquent\ModelNotFoundException — Infrastructure detail tidak
 * boleh bocor ke atas.
 */
class ChartOfAccountNotFoundException extends \DomainException
{
    public static function withId(int $id): self
    {
        return new self("ChartOfAccount with ID {$id} not found.", 404);
    }
}
