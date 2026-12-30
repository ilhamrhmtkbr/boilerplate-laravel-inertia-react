import { useForm, Link }    from '@inertiajs/react'
import AppLayout    from '@/Components/layouts/AppLayout'
import CardWrapper  from '@/Components/common/CardWrapper'
import FormField    from '@/Components/common/FormField'
import Button       from '@/Components/common/Button'
import SectionTitle from '@/Components/common/SectionTitle'
import Breadcrumb   from '@/Components/common/Breadcrumb'
import Toast        from '@/Components/common/Toast'
import useFlashToast from '@/Utils/useFlashToast'

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({ name: '' })
  const { toast, showToast, closeToast } = useFlashToast()

  const submit = () => {
    post(route('accounting.chart-of-accounts.store'), {
      preserveScroll: true,
      onError: (errs) => showToast(errs.general ?? 'Please check the form and try again.', 'danger'),
    })
  }

  return (
    <AppLayout>
      <div className="grid gap-[var(--xs)]">
        <SectionTitle text="Create Chart Of Account" />
        <Breadcrumb />
      </div>

      <CardWrapper>
        <h2 className="font-medium text-[length:var(--l)]">New Chart Of Account</h2>
        <p className="text-[length:var(--s)] text-link">Fill in the details to create a new record.</p>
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
          <Button text="Save Chart Of Account" loading={processing} onClick={submit} />
          <Link href={route('accounting.chart-of-accounts.index')}>
            <Button text="Cancel" variant="primary" btnType="outline" />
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
