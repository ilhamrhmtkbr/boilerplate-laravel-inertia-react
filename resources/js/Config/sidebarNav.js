/** sidebarNav.js — auto-generated.
 * Import di AppLayout atau Sidebar component.
 * Gunakan href (bukan to) — sesuai Inertia React Link component.
 */

export const navItems = [
  { type: "link", href: "/", svg: "dashboard", text: "Dashboard" },

  { type: "sublinks", svg: "accounting", text: "Accounting", links: [
    { href: '/accounting/chart-of-accounts', svg: 'chart-of-accounts', text: 'Chart Of Accounts' },
  ]},

]
