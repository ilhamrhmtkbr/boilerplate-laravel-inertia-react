import { usePage }    from '@inertiajs/react'
import AppLayout      from '@/Components/layouts/AppLayout'
import CardWrapper    from '@/Components/common/CardWrapper'
import SectionTitle   from '@/Components/common/SectionTitle'

export default function Dashboard() {
  const { auth } = usePage().props

  return (
    <AppLayout>
      <SectionTitle text="Dashboard" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[var(--m)]">
        <CardWrapper>
          <p className="text-[length:var(--s)] text-link">Welcome back,</p>
          <h2 className="font-bold text-[length:var(--xx)]">{auth?.user?.name ?? 'User'}</h2>
          <p className="text-[length:var(--s)] text-link">{auth?.user?.email ?? ''}</p>
        </CardWrapper>
        {/* TODO: stat cards, charts, recent activity widgets */}
      </div>
    </AppLayout>
  )
}
