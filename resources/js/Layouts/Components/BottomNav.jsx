import { useState } from 'react'
import { Link, usePage } from '@inertiajs/react'

/**
 * BottomNav — navigasi bawah untuk mobile
 *
 * Cara pakai: tinggal render <BottomNav /> di AppLayout
 * Edit navItems di bawah sesuai kebutuhan
 *
 * Catatan Inertia: gunakan href (bukan to) untuk Link
 */

const navItems = [
  { type: 'link', href: '/', text: 'Components' },
  { type: 'link', href: '/auth/login', text: 'Login' },
  {
    type: 'dropdown', text: 'Admin',
    links: [
      { href: '/admin/dashboard', text: 'Dashboard' },
      { href: '/admin/profile', text: 'Profile' },
      { href: '/admin/product', text: 'Product' },
    ]
  },
]

const linkClass = 'p-[var(--xxs)_var(--m)] rounded-[var(--radius-s)] box-border hover:bg-primary hover:text-white'
const activeLinkClass = 'bg-primary text-white'

export default function BottomNav() {
  const { url } = usePage()
  const [openDropdown, setOpenDropdown] = useState(null)

  const isActive = (href) => {
    if (url === '/' && href === '/') return true
    if (href === '/') return false
    return url.startsWith(href)
  }

  return (
    <nav className="hidden items-center justify-between flex-wrap h-max gap-[var(--m)]
              fixed left-0 right-0 bottom-0 m-[var(--m)] p-[var(--xs)]
              bg-surface shadow-[var(--box-shadow)]
              border border-line
              rounded-[var(--radius-m)] z-[77] max-[800px]:flex">

      {navItems.map(item => {
        if (item.type === 'link') {
          return (
            <Link
              key={item.text}
              href={item.href}
              className={`${linkClass} ${isActive(item.href) ? activeLinkClass : 'bg-transprimary'}`}
            >
              {item.text}
            </Link>
          )
        }

        if (item.type === 'dropdown') {
          const anyActive = item.links.some(l => isActive(l.href))
          return (
            <div key={item.text}>
              <button
                className={`${linkClass} ${anyActive ? activeLinkClass : 'bg-transprimary'}`}
                onClick={() => setOpenDropdown(openDropdown === item.text ? null : item.text)}
              >
                {item.text}
              </button>

              {openDropdown === item.text && (
                <div className="fixed inset-0 bg-transtext z-[99] flex">
                  <div className="grid m-auto bg-surface shadow-[var(--box-shadow)]
                              border border-line rounded-[var(--radius-m)]
                              min-w-[77dvw] max-w-[77dvw] min-h-[77dvh] max-h-[77dvh]
                              grid-cols-1 auto-rows-max gap-[var(--m)] place-items-center box-border
                              p-[var(--m)] overflow-auto">
                    <button
                      className="bg-danger text-end
                                min-w-[22px] max-w-[22px] min-h-[22px] max-h-[22px]
                                flex align-center justify-center font-['Medium',_sans-serif]
                                text-white rounded-full justify-self-end"
                      onClick={() => setOpenDropdown(null)}
                    >&Cross;</button>
                    {item.links.map(child => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`${linkClass} w-full ${isActive(child.href) ? activeLinkClass : 'bg-transprimary'}`}
                        onClick={() => setOpenDropdown(null)}
                      >
                        {child.text}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        }

        return null
      })}
    </nav>
  )
}
