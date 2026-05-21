# Laravel ERP Boilerplate — DDD + Inertia React

A scalable **Laravel ERP Boilerplate** built with **Domain-Driven Design (DDD)**, **Clean/Onion Architecture**, and **Inertia.js + React**.

This boilerplate is designed to help developers build **large-scale ERP, admin panel, or business applications** faster with a clean structure, reusable frontend components, and production-ready authentication.

---

## ✨ Features

### 🏛 Architecture
- **Domain-Driven Design (DDD)**
- **Clean / Onion Architecture**
- Clear separation between:
    - Domain
    - Application
    - Infrastructure
    - Presentation
- Scalable for **large business systems / ERP**

### ⚡ Backend
- **Laravel 12+**
- **Laravel Sanctum** (stateful authentication)
- **Session-based Auth**
- CRUD Generator per Entity
- DTO Pattern
- Repository Pattern
- Domain Services
- Form Request Validation
- API Resource & Resource Collection
- PDF Export (DomPDF)
- Excel Export
- Password Reset Flow
- Google One Tap Authentication
- reCAPTCHA v3 Integration

### 🎨 Frontend
- **React + Inertia.js**
- Reusable UI Components included
- Dashboard layout ready
- Sidebar Navigation
- Table Component
- Pagination Component
- Form Components
- Auth Layout
- Chart.js Integration
- React Hook Form + Yup Validation

### 🔐 Authentication
Included auth pages:

- Login
- Register
- Forgot Password
- Reset Password

Authentication stack:
- Laravel Session
- Sanctum (Stateful)
- Google One Tap
- reCAPTCHA v3

---

## 🏗 Architecture Overview

This boilerplate follows **DDD + Clean Architecture**.

```txt
app/
├── Domain/
│   ├── Entities/
│   ├── Repositories/
│   └── Services/
│
├── Application/
│   ├── DTOs/
│   └── Actions/
│
├── Infrastructure/
│   ├── Persistence/
│   ├── Repositories/
│   └── Exports/
│
└── Presentation/
    ├── Controllers/
    ├── Requests/
    ├── Resources/
    └── Collections/
```

### Layer Responsibilities

### ① Domain
Business rules only.

Contains:
- Entities
- Repository Interfaces
- Domain Services

> No framework dependency.

### ② Application
Application use cases.

Contains:
- DTOs
- Actions / Use Cases

Examples:
- GetList
- GetById
- Create
- Update
- Delete

### ③ Infrastructure
Technical implementation layer.

Contains:
- Eloquent Models
- Repository Implementations
- Excel Export

### ④ Presentation
HTTP delivery layer.

Contains:
- Inertia Controllers
- Form Requests
- Json Resources
- Resource Collections
- PDF Blade Templates

### ⑤ Frontend (React)
UI layer powered by Inertia + React.

Includes:
- CRUD Pages
- Dashboard
- Shared Components
- Authentication Pages

---

## 📦 Generated Structure

Each entity generates around **23 files** automatically.

### Per Entity

```txt
① Domain
├── Entity
├── RepositoryInterface
└── DomainService

② Application
├── DTO
├── GetListAction
├── GetByIdAction
├── CreateAction
├── UpdateAction
└── DeleteAction

③ Infrastructure
├── EloquentModel
├── Repository
└── ExcelExport

④ Presentation
├── InertiaController
├── StoreRequest
├── UpdateRequest
├── JsonResource
├── ResourceCollection
├── PDF List Blade
└── PDF Detail Blade

⑤ React Pages
├── Index.jsx
├── Create.jsx
├── Edit.jsx
└── Show.jsx
```

---

## 🧩 Included Frontend Components

This boilerplate already includes reusable frontend components.

Examples:

```txt
resources/js/Components/
├── common/
│   ├── Button
│   ├── Input
│   ├── Select
│   ├── Modal
│   ├── Table
│   ├── Pagination
│   └── Loader
│
├── layouts/
│   ├── AppLayout
│   └── AuthLayout
│
└── dashboard/
```

So you can start building features immediately without rebuilding common UI from scratch.

---

## 🚀 Installation

### 1. Clone project

```bash
git clone your-repository-url
cd your-project
```

### 2. Generate React Components

Run this first:

```bash
bash generate-components.sh
```

### 3. Setup Boilerplate

```bash
bash setup-project-react.sh
```

Force overwrite:

```bash
bash setup-project-react.sh --force
```

---

## 📥 Install Dependencies

### Composer

```bash
composer require laravel/sanctum \
maatwebsite/excel \
barryvdh/laravel-dompdf \
inertiajs/inertia-laravel \
tightenco/ziggy
```

### NPM

```bash
npm install @inertiajs/react react react-dom
```

```bash
npm install @tailwindcss/vite tailwindcss \
chart.js react-chartjs-2 \
react-hook-form yup \
@hookform/resolvers
```

---

## ⚙ Setup

### Publish vendor files

```bash
php artisan vendor:publish
```

Publish:
- Sanctum
- Inertia
- Ziggy

### Run migration

```bash
php artisan migrate
```

### Register Providers

Update:

```txt
bootstrap/providers.php
```

### Configure

Update:

```txt
bootstrap/app.php
vite.config.js
resources/js/app.jsx
```

See:

```txt
ENV_ADDITIONS.md
```

for complete setup instructions.

---

## 🔐 Authentication Flow

This boilerplate uses:

```txt
Laravel Session + Sanctum (Stateful)
```

Flow:

```txt
Login
↓
Auth::attempt()
↓
Session Regenerate
↓
Authenticated via auth:sanctum
```

No JWT.
No token storage in frontend.

---

## 🧠 Why This Boilerplate?

Most Laravel starters only focus on CRUD.

This boilerplate focuses on:

✅ Scalable Architecture  
✅ ERP-ready Structure  
✅ Clean Separation of Concerns  
✅ DDD Principles  
✅ Reusable React Components  
✅ Ready-to-use Authentication  
✅ Faster Development for Enterprise Apps

Suitable for:

- ERP System
- HRIS
- Inventory Management
- POS
- CRM
- Multi-module Admin Panel
- Enterprise Applications

---

## 🛠 Tech Stack

### Backend
- Laravel
- Sanctum
- DomPDF
- Laravel Excel

### Frontend
- React
- Inertia.js
- Tailwind CSS
- React Hook Form
- Yup
- Chart.js

---

## 📌 Notes

Before using the generator:

```bash
bash generate-components.sh
```

must be executed first to generate all reusable React components.

---

## 📄 License

Open-source and available under the **MIT License**.
