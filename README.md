## Yang sudah ada

### Backend
- Project Laravel dan Sanctum sudah tersedia.
- Model `User`, `Post`, dan `Follow` serta migration database sudah dibuat.
- Controller `AuthController`, `PostController`, dan `FollowController` sudah dibuat dan diisi.
- Route dasar untuk auth, post, dan follow tersedia di `backend/routes/api.php`.

### Frontend
- Project React + Vite, routing dasar, CSS, dan konfigurasi Axios tersedia.
- Halaman Login, Register, Newsfeed, dan Profile sudah dibuat.

## Yang belum selesai

### Backend
- Migration users perlu kolom `username` dan `is_private`.
- Migration posts perlu memakai nama kolom `image_path` dan definisi timestamp yang benar.
- Migration follows masih memiliki typo pada `cascadeOnDelete`, `default`, dan kolom `following_id` di unique constraint.
- Relasi model `User` perlu diperbaiki: `posts()` harus terkait ke `Post`, dan `following()` belum tersedia.
- Endpoint logout belum didaftarkan pada routes.
- Endpoint dan migrasi belum diverifikasi melalui pengujian end-to-end.

### Frontend
- Newsfeed masih berupa contoh statis dan belum mengambil post dari API.
- Newsfeed masih memiliki masalah import, pemanggilan API, dan JSX; build perlu diperbaiki dan dijalankan sampai berhasil.
- URL request auth belum mencantumkan prefix `/v1` yang digunakan backend.
- Halaman Create Post dan Following belum dibuat.
- Profile belum terhubung ke API, dan route guard belum tersedia.
- Upload gambar dan pengelolaan token/logout belum teruji dari frontend sampai backend.

## Langkah berikutnya

1. Perbaiki migration dan relasi model backend.
2. Pastikan route serta endpoint auth/post/follow berjalan.
3. Perbaiki Newsfeed agar mengambil data dari API dan lolos build.
4. Buat halaman Create Post dan Following, lalu sambungkan seluruh halaman ke API.
5. Uji alur register, login, upload post, feed, follow, dan logout.