# Changelog

Seluruh perubahan penting pada proyek ini akan didokumentasikan dalam file ini.

Format changelog mengikuti prinsip [Keep a Changelog](https://keepachangelog.com/en/1.1.0), dengan versioning berdasarkan [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-12-30

### Added
- CRUD per entity beserta halaman React (Index, Create, Edit, Show), migration, dan soft delete.
- Login, register, lupa dan reset password, login Google, serta reCAPTCHA v3.
- Hak akses dengan Spatie Permission, termasuk command `app:make-admin` dan `app:sync-permissions`.
- Tombol Add, Edit, Delete, dan Export disembunyikan bila user tidak punya izin.
- Export Excel dan PDF (daftar dan detail).
- Pesan dari server dalam bahasa Indonesia atau Inggris lewat `APP_LOCALE`.
- Feature test untuk web, export, PDF, login, dan hak akses.
- Opsi generator: `--with-components`, `--target`, `--dry-run`, `--config`, dan `--force`.

### Changed
- Script generator disusun ulang: satu function `gen_...` untuk tiap jenis file.
- Command dan Query digabung menjadi Action.
- Dashboard pindah dari `/` ke `/dashboard`.
- File yang sudah ada tidak ditimpa saat generate ulang, kecuali memakai `--force` (migration tetap tidak ditimpa).

### Removed
- Penimpaan `app/Models/User.php` dan `routes/web.php`.
- Unit test, factory, Resource Collection, dan contoh `TransferDomainService`.

### Fixed
- Login Google mengirim data kosong.
- Token reCAPTCHA belum ikut saat form dikirim.
- Route module atau entity baru tidak otomatis terdaftar.

## [1.0.0] - 2026-09-12

### Added
- Rilis awal Laravel API JWT Boilerplate.
- Fondasi struktur aplikasi awal.