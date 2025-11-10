🧩 UTS Web Service Engineering — RESTful API Courses

Nama: Ghefira Nur Fatima
NIM: 230104040121
Mata Kuliah: Web Service Engineering
Dosen Pengampu: Muhayat, M.IT
Tanggal: 10 November 2025

1. Deskripsi Proyek
Proyek ini merupakan implementasi RESTful API berbasis Express.js tanpa database, menggunakan data dummy dari file JavaScript.
Resource yang digunakan adalah courses (data mata kuliah) dengan field:
code
title
credits

API ini menerapkan 7 RESTful Principles dan memiliki endpoint dokumentasi /api/info.

2. Cara Menjalankan Aplikasi
Pastikan sudah menginstal Node.js dan npm di laptop.
Buka folder proyek di Visual Studio Code.
Jalankan perintah berikut di terminal VS Code:

npm install
npm run dev

Buka browser atau Postman dan akses:
http://localhost:3000/api/info

3. Struktur Folder
UTS-WSE-230104040121/
├─ src/
│  ├─ app.js
│  ├─ routes/
│  │  └─ courses.routes.js
│  ├─ controllers/
│  │  └─ courses.controller.js
│  ├─ data/
│  │  └─ courses.data.js
│  ├─ middlewares/
│  │  ├─ validateCourse.js
│  │  └─ errorHandler.js
│  └─ utils/
│     └─ apiResponse.js
├─ evidence/
│  ├─ 01_GET_api_info.png
│  ├─ 02_GET_api_courses.png
│  ├─ 03_GET_api_courses_id.png
│  ├─ 04_POST_api_courses_success.png
│  ├─ 05_POST_api_courses_fail.png
│  ├─ 06_PUT_api_courses.png
│  ├─ 07_DELETE_api_courses.png
│  └─ 08_GET_api_courses_crash.png
└─ README.md

4. Endpoint Utama
| Method | Endpoint           | Deskripsi          | Status    |
| ------ | ------------------ | ------------------ | --------- |
| GET    | `/api/info`        | Info API           | 200       |
| GET    | `/api/courses`     | List semua course  | 200       |
| GET    | `/api/courses/:id` | Ambil course by ID | 200 / 404 |
| POST   | `/api/courses`     | Tambah course baru | 201 / 400 |
| PUT    | `/api/courses/:id` | Ubah course        | 200 / 404 |
| DELETE | `/api/courses/:id` | Hapus course       | 204 / 404 |

5. Hasil Uji Singkat
Semua endpoint berhasil diuji di Postman dengan hasil sesuai harapan:
✅ CRUD lengkap
✅ Validasi input aktif
✅ Error handler berfungsi
✅ Status code konsisten

6. Kesimpulan

API courses berjalan dengan baik dan telah menerapkan seluruh prinsip RESTful sesuai instruksi UTS Web Service Engineering 20251.