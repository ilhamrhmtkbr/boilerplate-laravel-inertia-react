import { useState, useEffect } from 'react'
import { useForm }             from '@inertiajs/react'
import AuthLayout from '@/Layouts/AuthLayout'
import FormField  from '@/Components/common/FormField'
import Button     from '@/Components/common/Button'
import Toast      from '@/Components/common/Toast'
import { loadRecaptcha, getRecaptchaToken } from '@/Utils/recaptcha.js'

export default function ResetPassword({ token, email = '' }) {
  const [recaptchaReady, setRecaptchaReady] = useState(false)
  useEffect(() => {
    loadRecaptcha().then(() => setRecaptchaReady(true))
  }, [])

  const { data, setData, post, processing, errors, transform } = useForm({
    token,
    email,
    password:              '',
    password_confirmation: '',
    recaptcha_token:       '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm,  setShowConfirm]  = useState(false)
  const [toast,        setToast]        = useState({ show: false, message: '', type: 'success' })

  const submit = async () => {
    const rcToken = await getRecaptchaToken('reset_password')
    // setData baru berlaku di render berikutnya, jadi token disisipkan saat kirim.
    transform((values) => ({ ...values, recaptcha_token: rcToken }))
    post(route('password.update'), {
      onError: (errs) => {
        const first = errs.general ?? Object.values(errs)[0] ?? 'Failed to reset password.'
        setToast({ show: true, message: first, type: 'danger' })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 4000)
      },
    })
  }

  return (
    <>
      <AuthLayout title="ERP System" subtitle="Set your new password">
        <div className="grid gap-[var(--m)]">

          <FormField
            value={data.email}
            onChange={(val) => setData('email', val)}
            id="email"
            label="Email"
            type="email"
            disabled={!!email}
            error={errors.email}
          />

          <div className="relative">
            <FormField
              value={data.password}
              onChange={(val) => setData('password', val)}
              id="password"
              label="New Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Min. 8 characters"
              error={errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPassword(v => !v)}
              className="absolute right-[var(--m)] top-[calc(var(--l)+var(--s))] text-[length:var(--xs)] text-link hover:text-primary"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <div className="relative">
            <FormField
              value={data.password_confirmation}
              onChange={(val) => setData('password_confirmation', val)}
              id="password_confirmation"
              label="Confirm New Password"
              type={showConfirm ? 'text' : 'password'}
              placeholder="Re-enter new password"
              error={errors.password_confirmation}
            />
            <button
              type="button"
              onClick={() => setShowConfirm(v => !v)}
              className="absolute right-[var(--m)] top-[calc(var(--l)+var(--s))] text-[length:var(--xs)] text-link hover:text-primary"
            >
              {showConfirm ? 'Hide' : 'Show'}
            </button>
          </div>

          <Button
            text="Reset Password"
            loading={processing || !recaptchaReady}
            onClick={submit}
          />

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
