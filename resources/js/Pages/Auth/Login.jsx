import { useState, useEffect } from 'react'
import { router, useForm }     from '@inertiajs/react'
import AuthLayout from '@/Layouts/AuthLayout'
import FormField  from '@/Components/common/FormField'
import Button     from '@/Components/common/Button'
import Toast      from '@/Components/common/Toast'
import { loadRecaptcha, getRecaptchaToken } from '@/Utils/recaptcha.js'
import { initGoogleSignIn }                  from '@/Utils/googleSignIn.js'

export default function Login({ flash = {} }) {
  // ── reCAPTCHA v3 ────────────────────────────────────────────────
  const [recaptchaReady, setRecaptchaReady] = useState(false)
  useEffect(() => {
    loadRecaptcha().then(() => setRecaptchaReady(true))
  }, [])

  // ── Google One Tap ───────────────────────────────────────────────
  const [googleLoading, setGoogleLoading] = useState(false)
  useEffect(() => {
    initGoogleSignIn('google-btn', async (idToken) => {
      setGoogleLoading(true)
      const rcToken = await getRecaptchaToken('login_google')
      router.post(route('login.google'), { id_token: idToken, recaptcha_token: rcToken }, {
        onError: (errs) => setToast({
          show: true,
          message: errs.general ?? errs.email ?? errs.id_token ?? errs.recaptcha_token ?? 'Google login failed.',
          type: 'danger',
        }),
        onFinish: () => setGoogleLoading(false),
      })
    })
  }, [])

  // ── Email / Password ─────────────────────────────────────────────
  const { data, setData, post, processing, errors, transform } = useForm({
    email:           '',
    password:        '',
    remember:        false,
    recaptcha_token: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [toast,        setToast]        = useState({ show: false, message: '', type: 'danger' })

  // Pesan dari redirect, misalnya setelah reset password.
  useEffect(() => {
    if (flash?.success) setToast({ show: true, message: flash.success, type: 'success' })
  }, [flash])

  const submit = async () => {
    const token = await getRecaptchaToken('login')
    // setData baru berlaku di render berikutnya, jadi token disisipkan saat kirim.
    transform((values) => ({ ...values, recaptcha_token: token }))
    post(route('login.store'), {
      onError: (errs) => {
        setToast({
          show:    true,
          message: errs?.general ?? errs?.email ?? errs?.password ?? errs?.recaptcha_token ?? 'Login failed.',
          type:    'danger',
        })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 4000)
      },
    })
  }

  return (
    <>
      <AuthLayout title="ERP System" subtitle="Sign in to your account">
        <div className="grid gap-[var(--m)]">

          <FormField
            value={data.email}
            onChange={(val) => setData('email', val)}
            id="email"
            label="Email"
            type="email"
            placeholder="you@company.com"
            error={errors.email}
          />

          <div className="relative">
            <FormField
              value={data.password}
              onChange={(val) => setData('password', val)}
              id="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="&#x2022;&#x2022;&#x2022;&#x2022;&#x2022;&#x2022;&#x2022;&#x2022;"
              error={errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPassword(v => !v)}
              className="absolute right-[var(--m)] top-[calc(var(--l)+var(--s))]
                         text-[length:var(--xs)] text-link hover:text-primary"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          {/* Remember me + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-[var(--xs)] text-[length:var(--s)] text-link cursor-pointer">
              <input
                type="checkbox"
                checked={data.remember}
                onChange={e => setData('remember', e.target.checked)}
                className="rounded border-line"
              />
              Remember me
            </label>
            <a
              href={route('password.request')}
              className="text-[length:var(--s)] text-primary hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <Button
            text="Sign In"
            loading={processing || !recaptchaReady}
            onClick={submit}
          />

          {/* Divider */}
          <div className="flex items-center gap-[var(--m)]">
            <div className="flex-1 h-px bg-line" />
            <span className="text-[length:var(--xs)] text-link">or continue with</span>
            <div className="flex-1 h-px bg-line" />
          </div>

          {/* Google Sign-In (rendered by GSI SDK) */}
          <div
            id="google-btn"
            className={'w-full flex justify-center' + (googleLoading ? ' opacity-50 pointer-events-none' : '')}
          />

          <p className="text-center text-[length:var(--s)] text-link">
            Don&apos;t have an account?{' '}
            <a href={route('register')} className="text-primary hover:underline font-medium">
              Sign Up
            </a>
          </p>

        </div>
      </AuthLayout>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(t => ({ ...t, show: false }))}
      />
    </>
  )
}
