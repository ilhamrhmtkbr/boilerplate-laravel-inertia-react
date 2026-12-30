import { useState, useEffect } from 'react'
import { useForm }             from '@inertiajs/react'
import AuthLayout from '@/Layouts/AuthLayout'
import FormField  from '@/Components/common/FormField'
import Button     from '@/Components/common/Button'
import Toast      from '@/Components/common/Toast'
import { loadRecaptcha, getRecaptchaToken } from '@/Utils/recaptcha.js'

export default function ForgotPassword({ status = '' }) {
  const [recaptchaReady, setRecaptchaReady] = useState(false)
  useEffect(() => {
    loadRecaptcha().then(() => setRecaptchaReady(true))
  }, [])

  const { data, setData, post, processing, errors, transform } = useForm({
    email:           '',
    recaptcha_token: '',
  })
  const [sent,  setSent]  = useState(false)
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  const submit = async () => {
    const token = await getRecaptchaToken('forgot_password')
    // setData baru berlaku di render berikutnya, jadi token disisipkan saat kirim.
    transform((values) => ({ ...values, recaptcha_token: token }))
    post(route('password.email'), {
      onSuccess: () => {
        setSent(true)
        setToast({ show: true, message: 'Reset link sent! Check your email.', type: 'success' })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 5000)
      },
      onError: (errs) => {
        setToast({
          show:    true,
          message: errs?.general ?? errs?.email ?? errs?.recaptcha_token ?? 'Failed to send reset link.',
          type:    'danger',
        })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 4000)
      },
    })
  }

  return (
    <>
      <AuthLayout title="ERP System" subtitle="Reset your password">

        {sent ? (
          <div className="text-center grid gap-[var(--m)] py-[var(--m)]">
            <div className="text-[length:var(--xx)]">&#x1F4E7;</div>
            <p className="font-medium">Check your inbox!</p>
            <p className="text-[length:var(--s)] text-link">
              We sent a reset link to <strong>{data.email}</strong>.
            </p>
            <a href={route('login')} className="text-primary hover:underline text-[length:var(--s)]">
              Back to Sign In
            </a>
          </div>
        ) : (
          <div className="grid gap-[var(--m)]">
            <p className="text-[length:var(--s)] text-link">
              Enter your registered email and we&apos;ll send a reset link.
            </p>

            <FormField
              value={data.email}
              onChange={(val) => setData('email', val)}
              id="email"
              label="Email"
              type="email"
              placeholder="you@company.com"
              error={errors.email}
            />

            <Button
              text="Send Reset Link"
              loading={processing || !recaptchaReady}
              onClick={submit}
            />

            <p className="text-center text-[length:var(--s)] text-link">
              Remember your password?{' '}
              <a href={route('login')} className="text-primary hover:underline font-medium">
                Sign In
              </a>
            </p>
          </div>
        )}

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
