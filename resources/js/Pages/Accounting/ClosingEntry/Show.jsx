import { useState }      from 'react'
import { router, Link }  from '@inertiajs/react'
import AppLayout     from '@/Components/layouts/AppLayout'
import CardWrapper   from '@/Components/common/CardWrapper'
import DataWrapper   from '@/Components/common/DataWrapper'
import Button        from '@/Components/common/Button'
import SectionTitle  from '@/Components/common/SectionTitle'
import Breadcrumb    from '@/Components/common/Breadcrumb'
import Modal         from '@/Components/common/Modal'
import Toast         from '@/Components/common/Toast'

export default function Show({ closingEntry, flash = {} }) {
  const [deleteModal, setDeleteModal] = useState({ show: false })
  const [toast,       setToast]       = useState({ show: false, message: '', type: 'success' })

  const detailItems = [
    { label: 'ID',         value: closingEntry.id         ?? '-' },
    { label: 'Name',       value: closingEntry.name       ?? '-' },
    // TODO: tambahkan field spesifik entity di sini
    { label: 'Created At', value: closingEntry.created_at ?? '-' },
    { label: 'Updated At', value: closingEntry.updated_at ?? '-' },
  ]

  const executeDelete = () => {
    router.delete(route('accounting.closing-entries.destroy', closingEntry.id), {
      preserveScroll: true,
      onSuccess: () => router.visit(route('accounting.closing-entries.index')),
      onError: (err) => {
        setDeleteModal({ show: false })
        setToast({ show: true, message: err?.message ?? 'Failed to delete.', type: 'danger' })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 4000)
      },
    })
  }

  const downloadPdf = () => window.open(route('accounting.closing-entries.pdf', closingEntry.id), '_blank')

  return (
    <AppLayout>
      <div className="grid gap-[var(--xs)]">
        <SectionTitle text={'Closing Entries: ' + closingEntry.name} />
        <Breadcrumb />
      </div>

      <div className="flex items-center flex-wrap gap-[var(--m)]">
        <Link href={route('accounting.closing-entries.edit', closingEntry.id)}>
          <Button text="Edit" variant="success" />
        </Link>
        <Button text="Download PDF"  variant="primary" btnType="outline" onClick={downloadPdf} />
        <Button text="Delete"        variant="danger"  btnType="outline" onClick={() => setDeleteModal({ show: true })} />
        <Link href={route('accounting.closing-entries.index')}>
          <Button text="Back to List" variant="primary" btnType="outline" />
        </Link>
      </div>

      <CardWrapper>
        <h2 className="font-medium text-[length:var(--l)]">Closing Entries Details</h2>
        <hr className="my-[var(--m)]" />
        <DataWrapper items={detailItems} />
      </CardWrapper>

      <Modal
        isOpen={deleteModal.show}
        title="Confirm Delete"
        onClose={() => setDeleteModal({ show: false })}
      >
        <div className="text-center grid gap-[var(--m)]">
          <div className="text-[length:var(--xx)]">🗑️</div>
          <p className="font-medium">
            Delete <span className="text-danger font-bold">{closingEntry.name}</span>?
          </p>
          <p className="text-[length:var(--s)] text-link">This action cannot be undone.</p>
          <div className="flex justify-center gap-[var(--m)] mt-[var(--m)]">
            <Button text="Cancel"      variant="primary" btnType="outline" onClick={() => setDeleteModal({ show: false })} />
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
