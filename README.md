# Facegram

Facegram adalah aplikasi media sosial sederhana untuk berbagi foto dan caption, mengikuti pengguna lain, serta melihat postingan di newsfeed.

## Fitur

- Registrasi dan login menggunakan username dan password.
- Membuat postingan dengan gambar dan caption opsional.
- Melihat postingan sendiri dan postingan dari akun yang diikuti.
- Menghapus postingan milik sendiri.
- Endpoint API untuk follow, unfollow, dan melihat daftar following.

Halaman Profile dan tampilan Following masih perlu dihubungkan sepenuhnya ke API.

## Screenshot

### Login

![Halaman login Facegram](result/login.png)

### Register

![Halaman registrasi Facegram](result/register.png)

### Newsfeed

![Halaman newsfeed Facegram](result/newsfeed.png)

### Buat Post

![Halaman buat post Facegram](result/createpost.png)

### Following

![Halaman Following Facegram](result/following.png)

### Profile

![Halaman Profile Facegram](result/follower.png)

## Teknologi

- Backend: Laravel 13 dan Laravel Sanctum.
- Frontend: React, Vite, dan Axios.
- Database default: SQLite.

## Persyaratan

- PHP 8.3 atau lebih baru dan Composer.
- Node.js dan npm.

## Menjalankan aplikasi

### Backend

Buka terminal di folder backend:

```powershell
cd backend
composer install
```

Jika file `.env` belum ada, salin dari `.env.example`, lalu jalankan:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
php artisan key:generate
php artisan migrate
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

API akan tersedia di `http://localhost:8000/api`.

### Frontend

Buka terminal baru dari folder project:

```powershell
cd frontend
npm install
npm run dev
```

Buka alamat Vite yang ditampilkan di terminal, biasanya `http://localhost:5173`.

## Endpoint API utama

Semua endpoint menggunakan prefix `/api/v1`. Endpoint selain register dan login membutuhkan token Bearer dari proses login.

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| `POST` | `/auth/register` | Membuat akun baru |
| `POST` | `/auth/login` | Login dan mendapatkan token |
| `GET` | `/posts` | Mengambil newsfeed |
| `POST` | `/posts` | Membuat postingan |
| `DELETE` | `/posts/{id}` | Menghapus postingan sendiri |
| `GET` | `/following` | Melihat daftar akun yang diikuti |
| `POST` | `/users/{username}/follow` | Mengikuti akun |
| `DELETE` | `/users/{username}/unfollow` | Berhenti mengikuti akun |

Untuk membuat postingan, kirim `multipart/form-data` dengan field `image` bertipe file (maksimal 2 MB). Field `caption` bersifat opsional. Biarkan klien HTTP mengatur header `Content-Type` multipart beserta boundary-nya.

## Pemeriksaan

Jalankan perintah berikut untuk memeriksa frontend dan backend:

```powershell
cd frontend
npm run lint
npm run build
```

```powershell
cd backend
php artisan test
```
