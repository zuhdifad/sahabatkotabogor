# Sahabat Web App

Aplikasi web statis untuk demo Sahabat Pemerintah Kota Bogor.
Dibangun dengan **HTML**, **Bootstrap 5**, dan **JavaScript** (tanpa backend).

---

## Fitur

- **Halaman Beranda** — Informasi dan navigasi ke login/daftar
- **Daftar Akun** — Form registrasi dengan validasi real-time
- **Masuk** — Form login dengan autentikasi client-side
- **Dashboard** — Halaman setelah login dengan info pengguna
- **LocalStorage** — Simulasi database pengguna di browser

## Perbaikan dari Versi Sebelumnya

1. **Bug keamanan password** — Sekarang password di-hash pakai SHA-256 sebelum disimpan
2. **Validasi email** — Fix logic bug di `check_email`
3. **Typo Bootstrap** — `form-control-`, `form-floatting`, `lead-mb-2` sudah diperbaiki
4. **Duplicate ID** — Setiap input sekarang punya ID unik
5. **Missing files** — `footer.php` dan `process-form.php` sudah diganti dengan JS handler
6. **Session management** — Ditambahkan login/logout session

---

## Cara Deploy ke Vercel

### 1. Push ke GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/sahabat-webapp.git
git push -u origin main
```

### 2. Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com) dan login dengan GitHub
2. Klik **Add New Project**
3. Import repository `sahabat-webapp`
4. Framework Preset pilih **Other**
5. Klik **Deploy**

---

## Struktur Folder

```
sahabat-webapp/
├── index.html          # Halaman beranda
├── login.html          # Halaman masuk
├── signup.html         # Halaman daftar
├── dashboard.html      # Halaman dashboard (butuh login)
├── vercel.json         # Konfigurasi Vercel
├── js/
│   ├── auth.js         # Logika autentikasi & navbar/footer
│   └── utilities.js    # Fungsi validasi form
└── img/
    ├── logo-black.png  # Logo (opsional)
    └── logo-black.svg  # Logo (recommended)
```

---

## Catatan

- Data pengguna tersimpan di **localStorage** browser. Jika browser di-clear, data akan hilang.
- Ini adalah versi demo statis. Untuk production sebenarnya diperlukan backend dan database.
