/**
 * AuthLayout — wrapper untuk halaman auth (Login, Register, dll.)
 *
 * Props:
 *   title    — judul halaman (default: 'ERP System')
 *   subtitle — subjudul (default: '')
 *   children — konten form
 */
export default function AuthLayout({ title = 'ERP System', subtitle = '', children }) {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-bg px-[var(--m)]">
      <div className="w-full max-w-[440px] grid gap-[var(--m)]">

        {/* Brand */}
        <div className="text-center grid gap-[var(--xs)]">
          <img
            src="/assets/images/logo.svg"
            alt="Logo"
            className="w-12 h-12 mx-auto"
            onError={e => { e.target.style.display = 'none' }}
          />
          <h1 className="text-[length:var(--xx)] font-bold">{title}</h1>
          {subtitle && (
            <p className="text-[length:var(--s)] text-link">{subtitle}</p>
          )}
        </div>

        {/* Card */}
        <div className="bg-surface rounded-[var(--radius-m)] p-[var(--xx)]
                        shadow-[var(--box-shadow)] border border-line">
          {children}
        </div>

        {/* reCAPTCHA notice */}
        <p className="text-[length:var(--xs)] text-link text-center">
          Protected by reCAPTCHA v3 &mdash;{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >Privacy</a>
          {' '}&amp;{' '}
          <a
            href="https://policies.google.com/terms"
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >Terms</a>
        </p>

      </div>
    </div>
  )
}
