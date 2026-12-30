import { useState, useEffect } from 'react'
import { useForm }             from '@inertiajs/react'
import AuthLayout from '@/Layouts/AuthLayout'
import FormField  from '@/Components/common/FormField'
import Button     from '@/Components/common/Button'
import Toast      from '@/Components/common/Toast'
import { loadRecaptcha, getRecaptchaToken } from '@/Utils/recaptcha.js'

export default function Register() {
  const [recaptchaReady, setRecaptchaReady] = useState(false)
  useEffect(() => {
    loadRecaptcha().then(() => setRecaptchaReady(true))
  }, [])

  const { data, setData, post, processing, errors, transform } = useForm({
    name:                  '',
    email:                 '',
    password:              '',
    password_confirmation: '',
    recaptcha_token:       '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm,  setShowConfirm]  = useState(false)
  const [toast,        setToast]        = useState({ show: false, message: '', type: 'danger' })

  const submit = async () => {
    const token = await getRecaptchaToken('register')
    // setData baru berlaku di render berikutnya, jadi token disisipkan saat kirim.
    transform((values) => ({ ...values, recaptcha_token: token }))
    post(route('register.store'), {
      onError: (errs) => {
        const first = Object.values(errs)[0] ?? 'Registration failed.'
        setToast({ show: true, message: first, type: 'danger' })
        setTimeout(() => setToast(t => ({ ...t, show: false })), 4000)
      },
    })
  }

  return (
    <>
      <AuthLayout title="ERP System" subtitle="Create your account">
        <div className="grid gap-[var(--m)]">

          <FormField
            value={data.name}
            onChange={(val) => setData('name', val)}
            id="name"
            label="Full Name"
            placeholder="John Doe"
            error={errors.name}
          />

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
              label="Confirm Password"
              type={showConfirm ? 'text' : 'password'}
              placeholder="Re-enter password"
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
            text="Create Account"
            loading={processing || !recaptchaReady}
            onClick={submit}
          />

          <p className="text-center text-[length:var(--s)] text-link">
            Already have an account?{' '}
            <a href={route('login')} className="text-primary hover:underline font-medium">
              Sign In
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
