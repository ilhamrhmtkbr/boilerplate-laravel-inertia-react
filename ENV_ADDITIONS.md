# Required .env Additions — Inertia React + Sanctum Session Auth

```dotenv
# App
APP_URL=http://localhost:8000

# Session (stateful for Sanctum)
SESSION_DRIVER=database        # or 'file' in dev
SESSION_LIFETIME=120
SESSION_SECURE_COOKIE=false    # true in production (HTTPS)
SESSION_SAME_SITE=lax

# Sanctum stateful domains (comma-separated, no https://)
SANCTUM_STATEFUL_DOMAINS=localhost,127.0.0.1,localhost:3000

# Google OAuth (Sign In With Google)
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
VITE_GOOGLE_CLIENT_ID="${GOOGLE_CLIENT_ID}"

# reCAPTCHA v3
RECAPTCHA_SITE_KEY=your_site_key
RECAPTCHA_SECRET_KEY=your_secret_key
RECAPTCHA_MIN_SCORE=0.5
VITE_RECAPTCHA_SITE_KEY="${RECAPTCHA_SITE_KEY}"
```

## config/services.php
```php
'google'    => ['client_id'  => env('GOOGLE_CLIENT_ID')],
'recaptcha' => [
    'secret_key' => env('RECAPTCHA_SECRET_KEY'),
    'min_score'  => env('RECAPTCHA_MIN_SCORE', 0.5),
],
```

## Install commands
```bash
# PHP packages
composer require laravel/sanctum maatwebsite/excel \
                 barryvdh/laravel-dompdf inertiajs/inertia-laravel

# Publish Sanctum config
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# Publish Inertia middleware
php artisan vendor:publish --provider="Inertia\ServiceProvider"

# Run migrations
php artisan migrate

# JS packages — React Inertia
npm install @inertiajs/react react react-dom
npm install @tailwindcss/vite tailwindcss
npm install chart.js react-chartjs-2
npm install react-hook-form yup @hookform/resolvers

# Ziggy (untuk helper route() di React)
composer require tightenco/ziggy
php artisan vendor:publish --provider="Tightenco\Ziggy\ZiggyServiceProvider"

npm run build
```

## vite.config.js — pastikan ada alias @ ke resources/js
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import laravel from 'laravel-vite-plugin'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        laravel({ input: ['resources/css/app.css', 'resources/js/app.jsx'], refresh: true }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: { '@': '/resources/js' },
    },
})
```

## resources/js/app.jsx (entry point React Inertia)
```jsx
import { createRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers'
import '../css/app.css'

createInertiaApp({
    title: (title) => `${title} - ERP System`,
    resolve: (name) => resolvePageComponent(
        `./Pages/${name}.jsx`,
        import.meta.glob('./Pages/**/*.jsx'),
    ),
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />)
    },
    progress: { color: '#4f46e5' },
})
```

## resources/views/app.blade.php
```html
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    @routes
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body>
    @inertia
</body>
</html>
```

## Register ServiceProviders in bootstrap/providers.php
```php
App\Providers\FinanceServiceProvider::class,
App\Providers\HRMServiceProvider::class,
App\Providers\InventoryServiceProvider::class,
App\Providers\SalesServiceProvider::class,
App\Providers\ProcurementServiceProvider::class,
App\Providers\AssetServiceProvider::class,
App\Providers\CRMServiceProvider::class,
App\Providers\ProjectServiceProvider::class,
App\Providers\AccountingServiceProvider::class,
```

## Urutan eksekusi
```bash
1. bash generate-components.sh   ← generate komponen React (.jsx)
2. bash setup-project-react.sh   ← generate pages + PHP layers
```

## Perbedaan utama vs versi Vue
| Vue                              | React                                    |
|----------------------------------|------------------------------------------|
| @inertiajs/vue3                  | @inertiajs/react                         |
| script setup + ref/reactive      | useState / useEffect                     |
| watch()                          | useEffect([dep])                         |
| onMounted()                      | useEffect(fn, [])                        |
| v-model="form.name"              | value={data.name} onChange={setData}     |
| v-if / v-for                     | conditional JSX + .map()                 |
| @/Components/Common/Comp.vue     | @/Components/common/Comp (lowercase)     |
| Button :type="outline"           | Button btnType="outline"                 |
| Table #row slot                  | Table renderRow={(item, i) => <></>}     |
| Pagination @update:currentPage   | Pagination onPageChange                  |
| Pagination @update:perPage       | Pagination onPerPageChange               |
| Modal :is-open + @close          | Modal isOpen + onClose                   |
| sidebarNav to: '/'               | sidebarNav href: '/'                     |
