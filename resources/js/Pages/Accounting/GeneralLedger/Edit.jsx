import { useState }         from 'react'
import { useForm, Link }    from '@inertiajs/react'
import AppLayout    from '@/Components/layouts/AppLayout'
import CardWrapper  from '@/Components/common/CardWrapper'
import FormField    from '@/Components/common/FormField'
import Button       from '@/Components/common/Button'
import SectionTitle from '@/Components/common/SectionTitle'
import Breadcrumb   from '@/Components/common/Breadcrumb'
import Toast        from '@/Components/common/Toast'

export default function Edit({ generalLedger }) {
  const { data, setData, put, processing, errors } = useForm({
    name: generalLedger?.name ?? '',
  })
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  const submit = () => {
    put(route('accounting.general-ledgers.update', generalLedger.id), {
      preserveScroll: true,
      onSuccess: () => {
        setToast({ show: true, message: 'General Ledgers updated successfully!', type: 'success' })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 3000)
      },
      onError: () => {
        setToast({ show: true, message: 'Please check the form and try again.', type: 'danger' })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 4000)
      },
    })
  }

  return (
    <AppLayout>
      <div className="grid gap-[var(--xs)]">
        <SectionTitle text={'Edit General Ledgers: ' + generalLedger.name} />
        <Breadcrumb />
      </div>

      <CardWrapper>
        <h2 className="font-medium text-[length:var(--l)]">Edit General Ledgers</h2>
        <p className="text-[length:var(--s)] text-link">Update the information below.</p>
        <hr className="my-[var(--m)]" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--m)]">
          <FormField
            value={data.name}
            onChange={(val) => setData('name', val)}
            id="name"
            label="Name"
            error={errors.name}
          />
          {/* TODO: tambahkan FormField untuk field spesifik entity */}
        </div>
        <div className="flex items-center gap-[var(--m)] mt-[var(--l)]">
          <Button text="Update General Ledgers" loading={processing} onClick={submit} />
          <Link href={route('accounting.general-ledgers.show', generalLedger.id)}>
            <Button text="View Detail" variant="primary" btnType="outline" />
          </Link>
          <Link href={route('accounting.general-ledgers.index')}>
            <Button text="Back to List" variant="primary" btnType="outline" />
          </Link>
        </div>
      </CardWrapper>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(t => ({ ...t, show: false }))}
      />
    </AppLayout>
  )
}
