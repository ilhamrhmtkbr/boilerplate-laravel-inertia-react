<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

/** Accounting Module — DI Bindings */
class AccountingServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(
            \App\Domain\Accounting\Repositories\Contracts\ChartOfAccountRepositoryInterface::class,
            \App\Infrastructure\Accounting\Repositories\ChartOfAccountRepository::class,
        );

        $this->app->bind(
            \App\Domain\Accounting\Repositories\Contracts\ChartOfAccountQueryRepositoryInterface::class,
            \App\Infrastructure\Accounting\Repositories\ChartOfAccountQueryRepository::class,
        );

    }

    public function boot(): void {}
}
