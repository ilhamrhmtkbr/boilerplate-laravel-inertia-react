<?php

declare(strict_types=1);

namespace App\Presentation\Http\Controllers\Inertia\Accounting;

use App\Application\Accounting\ChartOfAccount\Queries\GetChartOfAccountListQuery;
use App\Application\Accounting\ChartOfAccount\Queries\GetChartOfAccountByIdQuery;
use App\Application\Accounting\ChartOfAccount\Commands\CreateChartOfAccountAction;
use App\Application\Accounting\ChartOfAccount\Commands\UpdateChartOfAccountAction;
use App\Application\Accounting\ChartOfAccount\Commands\DeleteChartOfAccountAction;
use App\Application\Accounting\ChartOfAccount\DTOs\ChartOfAccountDTO;
use App\Infrastructure\Accounting\Exports\ChartOfAccountExport;
use App\Presentation\Http\Requests\Accounting\StoreChartOfAccountRequest;
use App\Presentation\Http\Requests\Accounting\UpdateChartOfAccountRequest;
use App\Presentation\Http\Resources\Accounting\ChartOfAccountResource;
use App\Presentation\Http\Resources\Accounting\ChartOfAccountCollection;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;
use Maatwebsite\Excel\Facades\Excel;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class ChartOfAccountInertiaController
{
    public function __construct(
        private readonly GetChartOfAccountListQuery   $getListQuery,
        private readonly GetChartOfAccountByIdQuery   $getByIdQuery,
        private readonly CreateChartOfAccountAction   $createAction,
        private readonly UpdateChartOfAccountAction   $updateAction,
        private readonly DeleteChartOfAccountAction   $deleteAction,
    ) {}

    /** INDEX — Accounting/ChartOfAccount/Index.jsx */
    public function index(Request $request): InertiaResponse
    {
        $filters  = $request->only(['search', 'sort', 'order', 'page']);
        $perPage  = (int) $request->get('per_page', 15);
        $paginated = ($this->getListQuery)($filters, $perPage);

        return Inertia::render('Accounting/ChartOfAccount/Index', [
            'items'   => new ChartOfAccountCollection($paginated),
            'filters' => array_merge($filters, ['per_page' => $perPage]),
        ]);
    }

    /** CREATE — Accounting/ChartOfAccount/Create.jsx */
    public function create(): InertiaResponse
    {
        return Inertia::render('Accounting/ChartOfAccount/Create');
    }

    /** STORE */
    public function store(StoreChartOfAccountRequest $request): RedirectResponse
    {
        try {
            ($this->createAction)(ChartOfAccountDTO::fromArray($request->validated()));
            return redirect()
                ->route('accounting.chart-of-accounts.index')
                ->with('success', 'Chart Of Accounts created successfully.');
        } catch (\Throwable $e) {
            return back()->withErrors(['general' => $e->getMessage()])->withInput();
        }
    }

    /** SHOW — Accounting/ChartOfAccount/Show.jsx */
    public function show(int $id): InertiaResponse
    {
        $entity = ($this->getByIdQuery)($id);
        return Inertia::render('Accounting/ChartOfAccount/Show', [
            'chartOfAccount' => new ChartOfAccountResource($entity),
        ]);
    }

    /** EDIT — Accounting/ChartOfAccount/Edit.jsx */
    public function edit(int $id): InertiaResponse
    {
        $entity = ($this->getByIdQuery)($id);
        return Inertia::render('Accounting/ChartOfAccount/Edit', [
            'chartOfAccount' => new ChartOfAccountResource($entity),
        ]);
    }

    /** UPDATE */
    public function update(UpdateChartOfAccountRequest $request, int $id): RedirectResponse
    {
        try {
            ($this->updateAction)($id, ChartOfAccountDTO::fromArray($request->validated()));
            return redirect()
                ->route('accounting.chart-of-accounts.show', $id)
                ->with('success', 'Chart Of Accounts updated successfully.');
        } catch (\Throwable $e) {
            return back()->withErrors(['general' => $e->getMessage()])->withInput();
        }
    }

    /** DESTROY */
    public function destroy(int $id): RedirectResponse
    {
        try {
            ($this->deleteAction)($id);
            return redirect()
                ->route('accounting.chart-of-accounts.index')
                ->with('success', 'Chart Of Accounts deleted successfully.');
        } catch (\Throwable $e) {
            return back()->withErrors(['general' => $e->getMessage()]);
        }
    }

    /** DOWNLOAD PDF — single entity detail */
    public function downloadPdf(int $id): Response
    {
        $entity = ($this->getByIdQuery)($id);
        return Pdf::loadView('pdf.accounting.chart_of_accounts-detail', [
            'entity' => $entity,
            'title'  => 'Chart Of Accounts Report',
        ])->setPaper('a4', 'portrait')->download("chart_of_accounts-{$id}.pdf");
    }

    /** EXPORT PDF — paginated list */
    public function exportPdf(Request $request): Response
    {
        $data = ($this->getListQuery)($request->only(['search']), 9999);
        return Pdf::loadView('pdf.accounting.chart_of_accounts-list', [
            'items' => $data->items(),
            'title' => 'Chart Of Accounts List',
        ])->setPaper('a4', 'landscape')->download("chart_of_accounts-list.pdf");
    }

    /** EXPORT EXCEL */
    public function exportExcel(Request $request): BinaryFileResponse
    {
        return Excel::download(
            new ChartOfAccountExport($request->only(['search'])),
            "chart_of_accounts-export.xlsx"
        );
    }
}
