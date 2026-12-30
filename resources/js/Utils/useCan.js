import { usePage } from '@inertiajs/react'

/** const can = useCan('finance.accounts');  can('create') */
export default function useCan(resource) {
  const { auth } = usePage().props

  return (action) => auth.roles.includes('admin') || auth.permissions.includes(`${resource}.${action}`)
}
