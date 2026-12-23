# Urutan Pengerjaan Facegram

Dokumen ini menjelaskan urutan pengerjaan yang disarankan agar fondasi aplikasi siap sebelum fitur yang bergantung padanya dibuat.

## Alur utama

```text
Kebutuhan → Database/model → API backend → UI frontend → Integrasi → Pengujian
```

## Tahapan pengerjaan

### 1. Tetapkan kebutuhan dan alur pengguna

- Catat fitur yang akan dibuat dan batasannya.
- Susun alur utama: registrasi, login, melihat newsfeed, membuat postingan, mengikuti akun, dan melihat following.
- Tentukan data yang diperlukan, validasi, serta perilaku saat terjadi kesalahan.
- Pastikan setiap fitur mempunyai kriteria selesai yang dapat diuji.

### 2. Rancang data dan relasi

- Tentukan kolom dan aturan untuk pengguna, postingan, dan hubungan follow.
- Tentukan foreign key, aturan penghapusan, indeks, serta batasan nilai.
- Buat atau perbarui migration sebelum menulis kode yang bergantung pada skema.
- Periksa model dan relasi Eloquent agar sesuai dengan skema.

### 3. Bangun backend secara berurutan

1. **Autentikasi** — registrasi, login, token Sanctum, dan validasi input.
2. **Postingan** — unggah gambar, caption, penyimpanan file, newsfeed, dan penghapusan oleh pemilik.
3. **Follow** — mengikuti atau berhenti mengikuti pengguna dan mengambil daftar following.
4. **Kontrak API** — pastikan rute, format respons, status HTTP, autentikasi, dan pesan validasi konsisten.
5. **Pengujian backend** — uji kasus berhasil, input tidak valid, akses tanpa autentikasi, serta batas kepemilikan data.

Jalankan migration dan test backend sebelum menghubungkan frontend:

```powershell
cd backend
php artisan migrate
php artisan test
```

### 4. Bangun frontend dari fondasi ke fitur

1. Siapkan routing dan struktur halaman.
2. Hubungkan konfigurasi Axios dengan alamat API dan pengiriman token.
3. Buat halaman registrasi dan login; pastikan alur token berjalan.
4. Buat newsfeed setelah autentikasi tersedia.
5. Buat form postingan dan pengiriman gambar.
6. Buat fitur follow dan halaman daftar following.
7. Tambahkan status loading, pesan error, validasi, dan tampilan data kosong pada tiap alur.

### 5. Integrasikan dan uji alur end-to-end

Jalankan backend dan frontend, lalu verifikasi alur dengan urutan berikut:

1. Daftar akun dan login.
2. Buat postingan dengan gambar, lalu periksa postingan tampil di newsfeed.
3. Login menggunakan akun lain dan ikuti akun pertama.
4. Periksa daftar following dan isi newsfeed.
5. Hapus postingan sebagai pemilik; pastikan akun lain tidak dapat menghapusnya.
6. Periksa penanganan token tidak valid, input salah, dan kegagalan unggah gambar.

### 6. Pemeriksaan akhir

Jalankan pemeriksaan proyek sebelum perubahan dianggap selesai:

```powershell
cd frontend
npm run lint
npm run build
```

```powershell
cd backend
php artisan test
```

Perbarui dokumentasi bila rute, konfigurasi, kebutuhan menjalankan aplikasi, atau perilaku fitur berubah.

## Prinsip urutan

- Selesaikan kebutuhan dan kontrak data/API sebelum menghubungkan UI.
- Kerjakan fitur yang menjadi fondasi lebih dahulu: autentikasi sebelum fitur pengguna yang memerlukan akun.
- Uji setiap lapisan sebelum melanjutkan, lalu ulangi pengujian setelah integrasi.
- Jangan menganggap fitur selesai hanya karena tampil di UI; verifikasi respons backend dan izin aksesnya.
