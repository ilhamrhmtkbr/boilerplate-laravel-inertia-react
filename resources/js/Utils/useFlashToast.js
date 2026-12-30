import { useEffect, useState } from 'react'
import { usePage } from '@inertiajs/react'

/** Toast untuk pesan dari server (sudah diterjemahkan) dan pesan dari halaman. */
export default function useFlashToast() {
  const { flash } = usePage().props
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  const showToast = (message, type = 'success') => setToast({ show: true, message, type })
  const closeToast = () => setToast((t) => ({ ...t, show: false }))

  useEffect(() => {
    if (flash?.success) showToast(flash.success)
    else if (flash?.error) showToast(flash.error, 'danger')
  }, [flash])

  useEffect(() => {
    if (!toast.show) return
    const timer = setTimeout(closeToast, 3500)
    return () => clearTimeout(timer)
  }, [toast.show, toast.message])

  return { toast, showToast, closeToast }
}
