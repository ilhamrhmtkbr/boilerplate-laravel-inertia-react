import { useState, useEffect, useRef } from 'react'
import { router, Link }                from '@inertiajs/react'
import AppLayout      from '@/Components/layouts/AppLayout'
import Table          from '@/Components/common/Table'
import Pagination     from '@/Components/common/Pagination'
import Filter         from '@/Components/common/Filter'
import ExportDocs     from '@/Components/common/ExportDocs'
import Button         from '@/Components/common/Button'
import NoData         from '@/Components/common/NoData'
import Toast          from '@/Components/common/Toast'
import LoadingSpinner from '@/Components/common/LoadingSpinner'
import SectionTitle   from '@/Components/common/SectionTitle'
import Modal          from '@/Components/common/Modal'

const defaultItems = { data: [], meta: { current_page: 1, last_page: 1, per_page: 15, total: 0 } }
const defaultFilters = { search: '', sort: 'created_at', order: 'desc', per_page: 15 }

export default function Index({ items = defaultItems, filters = defaultFilters, flash = {} }) {
  const [search,  setSearch]  = useState(filters.search   ?? '')
  const [sort,    setSort]    = useState(filters.sort     ?? 'created_at')
  const [order,   setOrder]   = useState(filters.order    ?? 'desc')
  const [perPage, setPerPage] = useState(filters.per_page ?? 15)
  const [loading, setLoading] = useState(false)
  const [toast,   setToast]   = useState({ show: false, message: '', type: 'success' })
  const [deleteModal, setDeleteModal] = useState({ show: false, targetId: null, targetName: '' })

  const isFirstRender = useRef(true)

  // Flash messages dari Inertia redirect
  useEffect(() => {
    if (flash?.success) {
      setToast({ show: true, message: flash.success, type: 'success' })
      setTimeout(() => setToast(t => ({ ...t, show: false })), 3500)
    }
    if (flash?.error) {
      setToast({ show: true, message: flash.error, type: 'danger' })
      setTimeout(() => setToast(t => ({ ...t, show: false })), 4000)
    }
  }, [])

  const fetchData = (page = 1) => {
    setLoading(true)
    router.get(route('accounting.chart-of-accounts.index'), {
      search:   search   || undefined,
      sort:     sort     || undefined,
      order:    order    || undefined,
      per_page: perPage  || undefined,
      page,
    }, { preserveState: true, preserveScroll: true, onFinish: () => setLoading(false) })
  }

  // Debounce search — skip initial render
  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return }
    const timer = setTimeout(() => fetchData(1), 450)
    return () => clearTimeout(timer)
  }, [search])

  const handleSortChange = (val) => {
    const [s, o] = val.split(':')
    setSort(s); setOrder(o); fetchData(1)
  }

  const confirmDelete = (id, name) =>
    setDeleteModal({ show: true, targetId: id, targetName: name })

  const closeDeleteModal = () =>
    setDeleteModal({ show: false, targetId: null, targetName: '' })

  const executeDelete = () => {
    if (!deleteModal.targetId) return
    router.delete(route('accounting.chart-of-accounts.destroy', deleteModal.targetId), {
      preserveScroll: true,
      onSuccess: () => {
        closeDeleteModal()
        setToast({ show: true, message: 'Chart Of Accounts deleted.', type: 'success' })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 3000)
      },
      onError: (err) => {
        closeDeleteModal()
        setToast({ show: true, message: err?.message ?? 'Failed to delete.', type: 'danger' })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 4000)
      },
    })
  }

  const headers = ['No.', 'Name', 'Created At', 'Actions']

  return (
    <AppLayout>
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-[var(--m)]">
        <SectionTitle text="Chart Of Accounts" />
        <Link href={route('accounting.chart-of-accounts.create')}>
          <Button text="+ Add Chart Of Accounts" />
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex items-center flex-wrap gap-[var(--m)]">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="search"
          placeholder="Search Chart Of Accounts..."
          className="border border-line rounded-[var(--radius-s)] px-[var(--m)] py-[calc(var(--m)/2)]
                     text-[length:var(--s)] bg-surface outline-none focus:border-primary
                     focus:ring-2 focus:ring-transprimary transition-all w-full max-w-[300px]"
        />

        <Filter
          title="Sort By"
          filters={[
            { label: 'Name A-Z',  value: 'name:asc'        },
            { label: 'Name Z-A',  value: 'name:desc'       },
            { label: 'Newest',    value: 'created_at:desc' },
            { label: 'Oldest',    value: 'created_at:asc'  },
          ]}
          value={sort + ':' + order}
          onChange={handleSortChange}
        />

        <ExportDocs
          exportPdfUrl={route('accounting.chart-of-accounts.export.pdf')}
          exportExcelUrl={route('accounting.chart-of-accounts.export.excel')}
        />

        {loading && <LoadingSpinner size="var(--l)" />}
      </div>

      {/* Table */}
      {items.data?.length > 0 ? (
        <>
          <Table
            headers={headers}
            items={items.data}
            renderRow={(item, index) => (
              <>
                <td className="text-center text-[length:var(--s)]">
                  {(items.meta.current_page - 1) * items.meta.per_page + index + 1}.
                </td>
                <td className="min-w-[175px] font-medium hover:text-primary">
                  <Link href={route('accounting.chart-of-accounts.show', item.id)}>
                    {item.name ?? '-'}
                  </Link>
                </td>
                <td className="text-[length:var(--s)] text-link whitespace-nowrap">
                  {item.created_at ?? '-'}
                </td>
                <td className="whitespace-nowrap">
                  <div className="flex items-center gap-[var(--m)]">
                    <Link
                      href={route('accounting.chart-of-accounts.show', item.id)}
                      className="text-primary hover:underline font-medium text-[length:var(--s)]"
                    >View</Link>
                    <Link
                      href={route('accounting.chart-of-accounts.edit', item.id)}
                      className="text-success hover:underline font-medium text-[length:var(--s)]"
                    >Edit</Link>
                    <button
                      onClick={() => confirmDelete(item.id, item.name)}
                      className="text-danger hover:underline font-medium text-[length:var(--s)] bg-transparent border-none p-0 cursor-pointer"
                    >Delete</button>
                  </div>
                </td>
              </>
            )}
          />
          <Pagination
            currentPage={items.meta.current_page}
            totalPages={items.meta.last_page}
            perPage={items.meta.per_page}
            onPageChange={fetchData}
            onPerPageChange={(val) => { setPerPage(val); fetchData(1) }}
          />
        </>
      ) : !loading ? (
        <div className="flex flex-col items-center justify-center py-[var(--xx)]">
          <NoData />
          <p className="text-link text-[length:var(--s)] mt-[var(--m)]">
            No Chart Of Accounts found{search ? ' matching "' + search + '"' : ''}.
          </p>
        </div>
      ) : null}

      {/* Delete Confirmation Modal */}
      <Modal isOpen={deleteModal.show} title="Confirm Delete" onClose={closeDeleteModal}>
        <div className="text-center grid gap-[var(--m)]">
          <div className="text-[length:var(--xx)]">🗑️</div>
          <p className="font-medium">
            Delete <span className="text-danger font-bold">{deleteModal.targetName}</span>?
          </p>
          <p className="text-[length:var(--s)] text-link">This action cannot be undone.</p>
          <div className="flex justify-center gap-[var(--m)] mt-[var(--m)]">
            <Button text="Cancel"      variant="primary" btnType="outline" onClick={closeDeleteModal} />
            <Button text="Yes, Delete" variant="danger"                    onClick={executeDelete} />
          </div>
        </div>
      </Modal>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(t => ({ ...t, show: false }))}
      />
    </AppLayout>
  )
}
