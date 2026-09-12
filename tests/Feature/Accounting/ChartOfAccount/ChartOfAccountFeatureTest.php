<?php

declare(strict_types=1);

namespace Tests\Feature\Accounting\ChartOfAccount;

use App\Infrastructure\Accounting\Eloquent\ChartOfAccount as ChartOfAccountModel;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/**
 * Feature test end-to-end: route asli -> Controller -> Query/Command ->
 * Repository -> Eloquent -> database. RefreshDatabase agar tiap test
 * mulai dari state bersih.
 */
final class ChartOfAccountFeatureTest extends TestCase
{
    use RefreshDatabase;

    private function actingAsUser(): void
    {
        Sanctum::actingAs(User::factory()->create());
    }

    public function test_index_renders_paginated_list(): void
    {
        $this->actingAsUser();
        ChartOfAccountModel::factory()->count(3)->create();

        $response = $this->get(route('accounting.chart-of-accounts.index'));

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Accounting/ChartOfAccount/Index')
            ->has('items.data', 3)
        );
    }

    public function test_store_creates_a_new_record(): void
    {
        $this->actingAsUser();

        $response = $this->post(route('accounting.chart-of-accounts.store'), ['name' => 'Sample ChartOfAccount']);

        $response->assertRedirect(route('accounting.chart-of-accounts.index'));
        $this->assertDatabaseHas('chart_of_accounts', ['name' => 'Sample ChartOfAccount']);
    }

    public function test_store_fails_validation_when_name_is_missing(): void
    {
        $this->actingAsUser();

        $response = $this->post(route('accounting.chart-of-accounts.store'), []);

        $response->assertSessionHasErrors('name');
    }

    public function test_show_renders_the_record(): void
    {
        $this->actingAsUser();
        $record = ChartOfAccountModel::factory()->create(['name' => 'Sample ChartOfAccount']);

        $response = $this->get(route('accounting.chart-of-accounts.show', $record->id));

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Accounting/ChartOfAccount/Show')
            ->where('chartOfAccount.name', 'Sample ChartOfAccount')
        );
    }

    public function test_update_modifies_the_record(): void
    {
        $this->actingAsUser();
        $record = ChartOfAccountModel::factory()->create(['name' => 'Old Name']);

        $response = $this->put(route('accounting.chart-of-accounts.update', $record->id), ['name' => 'New Name']);

        $response->assertRedirect(route('accounting.chart-of-accounts.show', $record->id));
        $this->assertDatabaseHas('chart_of_accounts', ['id' => $record->id, 'name' => 'New Name']);
    }

    public function test_destroy_soft_deletes_the_record(): void
    {
        $this->actingAsUser();
        $record = ChartOfAccountModel::factory()->create();

        $response = $this->delete(route('accounting.chart-of-accounts.destroy', $record->id));

        $response->assertRedirect(route('accounting.chart-of-accounts.index'));
        $this->assertSoftDeleted('chart_of_accounts', ['id' => $record->id]);
    }

    public function test_index_requires_authentication(): void
    {
        $response = $this->getJson(route('accounting.chart-of-accounts.index'));

        $response->assertUnauthorized();
    }
}
