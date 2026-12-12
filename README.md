# Website Pendaftaran Anggota HIMA Informatika

## 1. Nama Proyek
Website Sistem Pendaftaran Anggota Organisasi Mahasiswa – HIMA Informatika.

## 2. Tujuan
Menyediakan media informasi organisasi dan formulir pendaftaran anggota baru secara online agar calon anggota dapat mengenal organisasi serta mengisi data pendaftaran dengan lebih mudah.

## 3. Fitur
- Beranda berisi pengenalan dan ajakan bergabung.
- Informasi profil, visi, misi, dan tujuan organisasi.
- Informasi kegiatan organisasi.
- Formulir nama lengkap, NIM, email, program studi, dan alasan bergabung.
- Validasi kolom wajib, format email, NIM numerik, dan persetujuan.
- Notifikasi pendaftaran berhasil.
- Penyimpanan demo menggunakan `localStorage` pada browser.
- Navigasi mobile dan desain responsif.

> Catatan: versi ini adalah demo front-end. Data tersimpan pada browser/perangkat yang digunakan dan belum masuk ke database atau dapat dilihat panitia dari perangkat lain. Untuk penggunaan organisasi sungguhan, hubungkan formulir ke backend/database atau layanan formulir.

## 4. Teknologi
- HTML5: struktur halaman dan formulir.
- CSS3: tampilan, layout, animasi sederhana, dan responsive media query.
- JavaScript: validasi, event, notifikasi, navigasi, dan localStorage.
- Google Fonts: Plus Jakarta Sans dan DM Sans.

## 5. Struktur Folder
```text
pendaftaran-organisasi/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 6. Cara Menjalankan
1. Unduh atau clone repository.
2. Pastikan struktur folder tidak berubah.
3. Buka `index.html` menggunakan browser (Chrome, Edge, atau Firefox).
4. Isi formulir untuk mencoba validasi dan notifikasi.

Tidak memerlukan database atau instalasi tambahan untuk menjalankan versi demo.

## 7. Wireframe / Rancangan Halaman
```text
┌──────────────────────────────────────────────────────────┐
│ HEADER: Logo HIMA | Beranda | Tentang | Kegiatan | Daftar│
├──────────────────────────────────────────────────────────┤
│ HERO: Headline + deskripsi + tombol       Ilustrasi kode │
├──────────────────────────────────────────────────────────┤
│ STATISTIK / NILAI ORGANISASI                            │
├──────────────────────────────────────────────────────────┤
│ TENTANG: Profil, visi, misi, dan tujuan                 │
├──────────────────────────────────────────────────────────┤
│ KEGIATAN: Workshop | Gathering | Pengabdian             │
├──────────────────────────────────────────────────────────┤
│ AJAKAN BERGABUNG                                        │
├──────────────────────────────────────────────────────────┤
│ FORM PENDAFTARAN: Nama, NIM, Email, Prodi, Alasan       │
├──────────────────────────────────────────────────────────┤
│ FOOTER                                                  │
└──────────────────────────────────────────────────────────┘
```

## 8. Pengujian
| No. | Skenario | Hasil yang diharapkan |
|---|---|---|
| 1 | Membuka index.html di desktop | Halaman tampil normal |
| 2 | Membuka di tablet/HP | Layout menyesuaikan ukuran layar |
| 3 | Mengirim formulir kosong | Pesan wajib isi muncul |
| 4 | Mengisi email tidak valid | Pesan format email muncul |
| 5 | Mengisi NIM dengan huruf | Pesan NIM harus angka muncul |
| 6 | Tidak mencentang persetujuan | Form tidak dapat dikirim |
| 7 | Mengisi data valid dan mencentang persetujuan | Notifikasi berhasil muncul |
| 8 | Mengirim data valid | Data demo tersimpan di localStorage browser |

## 9. Deployment ke GitHub Pages
1. Login ke GitHub dan buat repository baru, misalnya `pendaftaran-hima-informatika`.
2. Upload seluruh isi folder proyek (`index.html`, `css`, `js`, dan `README.md`) ke root repository.
3. Buka **Settings → Pages**.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. Buka alamat website yang diberikan GitHub Pages.

## 10. Alasan Desain dan Teknologi
Warna biru navy memberi kesan profesional dan tepercaya, sedangkan biru cerah menjadi penekanan pada tombol dan informasi penting. Susunan halaman dibuat berurutan agar pengunjung memahami organisasi sebelum mendaftar. HTML5 dipilih untuk struktur semantik, CSS3 untuk desain responsif, dan JavaScript untuk validasi serta interaksi tanpa perlu memuat ulang halaman.

Website ini mempermudah penyampaian informasi dan pengisian formulir. Namun, agar panitia dapat mengelola seluruh pendaftar secara terpusat, diperlukan pengembangan backend dan database.
