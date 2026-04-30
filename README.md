# Task Manager API - Backend

Sistem backend (REST API) untuk aplikasi **Task Manager** yang dibangun menggunakan Node.js dan Express.js. Proyek ini dikembangkan sebagai pemenuhan tugas Ujian Tengah Semester (UTS) mata kuliah Pemrograman Web 2 di Universitas Teknologi Bandung.

## 🚀 Fitur Utama
- **Operasi CRUD**: Menyediakan endpoint untuk mengambil, menambah, mengubah, dan menghapus tugas.
- **Database PostgreSQL**: Menyimpan data tugas secara permanen.
- **Arsitektur Rapi**: Menggunakan pemisahan folder (`config`, `controllers`, `routes`) untuk kemudahan pemeliharaan kode.
- **Middleware Logging**: Mencatat setiap request HTTP yang masuk beserta waktu aksesnya.
- **Validasi Input & Penanganan Error**: Memberikan respons kode 400 untuk input yang tidak valid dan 404 untuk data yang tidak ditemukan.
- **Dukungan Form-Data**: Mampu menerima input melalui JSON maupun `multipart/form-data` (hanya teks) menggunakan Multer.

## 🛠️ Teknologi yang Digunakan
- **Node.js**
- **Express.js**
- **PostgreSQL** (via package `pg`)
- **Multer**
- **Nodemon** (Dev-dependency)

## 📂 Struktur Folder
```text
├── config/
│   └── db.js              # Pengaturan koneksi database PostgreSQL
├── controllers/
│   └── taskController.js  # Logika utama (CRUD dan validasi)
├── routes/
│   └── taskRoutes.js      # Pengaturan rute URL API
├── task_manager_db.sql    # File backup database (Export dari pgAdmin)
├── index.js               # File utama server
├── package.json           # Informasi project & daftar dependencies
└── README.md              # Dokumentasi proyek ini



