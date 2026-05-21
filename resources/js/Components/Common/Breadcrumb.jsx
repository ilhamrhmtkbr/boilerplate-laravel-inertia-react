import { Link, usePage } from '@inertiajs/react'

/**
 * Breadcrumb — navigasi breadcrumb otomatis dari Inertia
 *
 * Usage:
 *   <Breadcrumb />
 *   Edit items di bawah sesuai kebutuhan
 */

const items = [
  { id: 1, label: 'home', href: '/' },
  { id: 2, label: 'product', href: '/product' }
]

export default function Breadcrumb() {
  const { url } = usePage()

  return (
    <div className="flex flex-wrap items-center
                  gap-y-[var(--s)] gap-x-[var(--xxs)]
                  p-[var(--xs)]
                  text-[length:var(--s)]
                  rounded-[var(--radius-s)]
                  border border-line
                  w-max max-w-[85dvw]
                  text-link">
      {items.map((item, i) => (
        <span key={item.id} className="flex items-center gap-x-[var(--xxs)]">
          <Link
            href={item.href}
            className={`px-[var(--xs)] py-[2px] rounded-[var(--radius-s)] text-link capitalize cursor-pointer hover:text-primary hover:bg-transprimary
              ${url === item.href ? 'text-primary bg-transprimary' : ''}`}
          >
            {item.label}
          </Link>
          {i < items.length - 1 && <span>{'>'}</span>}
        </span>
      ))}
    </div>
  )
}
