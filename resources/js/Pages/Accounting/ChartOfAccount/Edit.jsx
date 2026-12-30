import { useForm, Link }    from '@inertiajs/react'
import AppLayout    from '@/Components/layouts/AppLayout'
import CardWrapper  from '@/Components/common/CardWrapper'
import FormField    from '@/Components/common/FormField'
import Button       from '@/Components/common/Button'
import SectionTitle from '@/Components/common/SectionTitle'
import Breadcrumb   from '@/Components/common/Breadcrumb'
import Toast        from '@/Components/common/Toast'
import useFlashToast from '@/Utils/useFlashToast'

export default function Edit({ record }) {
  const { data, setData, put, processing, errors } = useForm({
    name: record?.name ?? '',
  })
  const { toast, showToast, closeToast } = useFlashToast()

  const submit = () => {
    put(route('accounting.chart-of-accounts.update', record.id), {
      preserveScroll: true,
      onError: (errs) => showToast(errs.general ?? 'Please check the form and try again.', 'danger'),
    })
  }

  return (
    <AppLayout>
      <div className="grid gap-[var(--xs)]">
        <SectionTitle text={'Edit Chart Of Account: ' + record.name} />
        <Breadcrumb />
      </div>

      <CardWrapper>
        <h2 className="font-medium text-[length:var(--l)]">Edit Chart Of Account</h2>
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
          <Button text="Update Chart Of Account" loading={processing} onClick={submit} />
          <Link href={route('accounting.chart-of-accounts.show', record.id)}>
            <Button text="View Detail" variant="primary" btnType="outline" />
          </Link>
          <Link href={route('accounting.chart-of-accounts.index')}>
            <Button text="Back to List" variant="primary" btnType="outline" />
          </Link>
        </div>
      </CardWrapper>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={closeToast}
      />
    </AppLayout>
  )
}
