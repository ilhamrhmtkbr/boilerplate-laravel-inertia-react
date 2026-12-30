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
import useFlashToast from '@/Utils/useFlashToast'
import useCan        from '@/Utils/useCan'

export default function Show({ record }) {
  const [deleteModal, setDeleteModal] = useState({ show: false })
  const { toast, showToast, closeToast } = useFlashToast()
  const can = useCan('accounting.chart-of-accounts')

  const detailItems = [
    { label: 'ID',         value: record.id         ?? '-' },
    { label: 'Name',       value: record.name       ?? '-' },
    // TODO: tambahkan field spesifik entity di sini
    { label: 'Created At', value: record.created_at ?? '-' },
    { label: 'Updated At', value: record.updated_at ?? '-' },
  ]

  const executeDelete = () => {
    router.delete(route('accounting.chart-of-accounts.destroy', record.id), {
      preserveScroll: true,
      onError: (errs) => {
        setDeleteModal({ show: false })
        showToast(errs.general ?? 'Failed to delete.', 'danger')
      },
    })
  }

  const downloadPdf = () => window.open(route('accounting.chart-of-accounts.pdf', record.id), '_blank')

  return (
    <AppLayout>
      <div className="grid gap-[var(--xs)]">
        <SectionTitle text={'Chart Of Account: ' + record.name} />
        <Breadcrumb />
      </div>

      <div className="flex items-center flex-wrap gap-[var(--m)]">
        {can('update') && (
          <Link href={route('accounting.chart-of-accounts.edit', record.id)}>
            <Button text="Edit" variant="success" />
          </Link>
        )}
        <Button text="Download PDF"  variant="primary" btnType="outline" onClick={downloadPdf} />
        {can('delete') && (
          <Button text="Delete" variant="danger" btnType="outline" onClick={() => setDeleteModal({ show: true })} />
        )}
        <Link href={route('accounting.chart-of-accounts.index')}>
          <Button text="Back to List" variant="primary" btnType="outline" />
        </Link>
      </div>

      <CardWrapper>
        <h2 className="font-medium text-[length:var(--l)]">Chart Of Account Details</h2>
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
            Delete <span className="text-danger font-bold">{record.name}</span>?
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
        onClose={closeToast}
      />
    </AppLayout>
  )
}
