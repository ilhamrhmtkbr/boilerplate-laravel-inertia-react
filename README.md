# Laravel Inertia React Boilerplate

Boilerplate Laravel + Inertia + React dengan struktur DDD, session auth, hak akses (Spatie), serta export Excel dan PDF.

## Kebutuhan
- Laravel 11+ (diuji di Laravel 13, PHP 8.3)
- Composer, Node.js 20.19+, bash 4.4+

## Instalasi
Gunakan proyek Laravel baru, tanpa starter kit.

```bash
composer require spatie/laravel-permission maatwebsite/excel barryvdh/laravel-dompdf inertiajs/inertia-laravel tightenco/ziggy
bash setup-project-react.sh --with-components

npm install
npm install @inertiajs/react react react-dom chart.js react-chartjs-2 react-hook-form yup @hookform/resolvers
npm install -D @vitejs/plugin-react
cp vite.config.react.js vite.config.js

php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"
php artisan migrate
php artisan app:make-admin admin@contoh.com
```

## Menjalankan
Buka dua terminal:

```bash
php artisan serve
npm run dev
```

Lalu buka `http://localhost:8000/login`.

## Konfigurasi
Lihat `ENV_ADDITIONS_REACT.md` untuk isi `.env` (bahasa, reCAPTCHA, login Google, email, Slack).

## Struktur
| Folder | Isi |
|---|---|
| `app/Domain` | Aturan bisnis |
| `app/Application` | Action dan DTO |
| `app/Infrastructure` | Database dan export |
| `app/Presentation` | Controller, request, policy |
| `resources/js/Pages` | Halaman React |

## Test
```bash
php artisan test
```