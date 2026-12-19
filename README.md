# Panduan Proyek — BEM FAST UB 2027 (Kabinet Samasta Aksa)

Portal Media Informasi Resmi **BEM Fakultas Sains dan Teknologi Peternakan Universitas Brawijaya 2027 — Kabinet Samasta Aksa** (`#SamastaAksa2027`).

Proyek ini menggunakan arsitektur **terpisah (`frontend/` dan `backend/`)** agar website informasi publik benar-benar terisolasi dari Admin Panel, kredensial login, dan data sensitif mahasiswa.

---

## 1. Struktur Folder

```text
WEBSITEEE/
├── frontend/                   # Website publik statis (HTML5 + Stitch CSS + Vanilla JS)
│   ├── index.html              # Beranda
│   ├── profil.html             # Filosofi Kabinet, Logo Interaktif, Visi & Misi
│   ├── struktur.html           # 13 Elemen (BPI, Biro Medinfo & Kementerian)
│   ├── lembaga.html            # 9 UKM, Komunitas (Boer Mania) & DPM
│   ├── berita.html             # Berita Acara & Pencarian
│   ├── informasi.html          # Pengumuman Kampus & Kalender Agenda
│   ├── layanan.html            # SOP Media Partner, SPS & Form Tiket Layanan
│   ├── recruitment.html        # Open Recruitment Staf Muda & Magang
│   ├── wall-of-star.html       # Apresiasi Prestasi Mahasiswa
│   ├── assets/                 # CSS Stitch Design System, JS & Gambar resmi
│   ├── vercel.json             # Konfigurasi hosting statis frontend
│   └── package.json            # Script menjalankan frontend di port 5500
│
├── backend/                    # Backend API & Admin Panel (Next.js App Router + TypeScript)
│   ├── src/
│   │   ├── app/
│   │   │   ├── login/          # Halaman login Admin Panel
│   │   │   ├── admin/          # Dashboard Admin Panel (6 tab manajemen)
│   │   │   └── api/
│   │   │       ├── auth/       # Login, Logout & Cek Sesi (HttpOnly cookie)
│   │   │       ├── public/     # Konten publik (GET) & Kirim form (POST write-only)
│   │   │       └── admin/      # CRUD konten, tiket & oprec (wajib login)
│   │   ├── lib/                # DAL, Auth (scrypt + HMAC), Zod, Rate Limit, CORS, Storage
│   │   └── middleware.ts       # Redirect cepat /admin -> /login jika belum ada cookie
│   ├── data/                   # Penyimpanan lokal JSON (di-ignore Git, berisi data sensitif)
│   ├── .env.example            # Contoh variabel lingkungan (aman di-commit)
│   ├── .env                    # Kredensial & secret lokal (JANGAN di-commit!)
│   ├── .gitignore              # Pengaman Git khusus folder backend
│   └── package.json            # Script dev/build/typecheck backend di port 3001
│
├── package.json                # Script shortcut dari folder root
├── .gitignore                  # Pengaman Git utama
└── README.md                   # Panduan ini
```

> **Catatan:** Folder `frontend/` tidak lagi mengandung halaman admin (`kelola.html`), kode login, maupun data tiket mahasiswa.

---

## 2. Prasyarat (Windows)

Pastikan **Node.js** (dan `npm.cmd`) sudah terpasang. Cek di PowerShell:

```powershell
node -v
npm.cmd -v
```

> **Tip PowerShell:** Jika muncul error `running scripts is disabled on this system` saat mengetik `npm`, gunakan **`npm.cmd`** dan **`npx.cmd`** sebagai gantinya (atau jalankan sekali: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`).

---

## 3. Cara Menjalankan di Lokal

Jalankan **frontend** dan **backend** di **2 terminal PowerShell yang berbeda**.

### Terminal 1 — Backend & Admin Panel (`http://localhost:3001`)

```powershell
cd backend
npm.cmd install
npm.cmd run dev
```

- Halaman Login Admin Panel: **http://localhost:3001/login**
- Dashboard Admin Panel: **http://localhost:3001/admin**
- Akun default lokal tersimpan di `backend/.env`:
  - `ADMIN_USERNAME` (default: `adminfast`)
  - `ADMIN_PASSWORD` (bisa langsung Anda ubah di `backend/.env`, lalu restart server)

### Terminal 2 — Frontend Publik (`http://localhost:5500`)

```powershell
cd frontend
npm.cmd run dev
```

- Website Publik: **http://localhost:5500**
- Saat backend aktif di port `3001`, frontend otomatis mengambil konten terbaru dari `GET http://localhost:3001/api/public/content` dan mengirim formulir Layanan / Open Recruitment / Wall of Stars ke backend.
- Jika backend belum dijalankan, frontend tetap tampil normal memakai data fallback di `frontend/assets/js/data.js`.

### Perintah Shortcut dari Folder Root

Anda juga bisa menjalankan perintah berikut dari folder utama (`WEBSITEEE/`):

| Perintah | Fungsi |
| :--- | :--- |
| `npm.cmd run dev:frontend` | Menjalankan website publik (`localhost:5500`) |
| `npm.cmd run dev:backend` | Menjalankan backend & admin panel (`localhost:3001`) |
| `npm.cmd run typecheck:backend` | Cek error TypeScript di `backend/` |
| `npm.cmd run build:backend` | Build produksi Next.js untuk `backend/` |
| `npm.cmd run format:check` | Cek kerapian format kode `frontend/` |

---

## 4. Fitur Admin Panel (`/admin`)

Setelah login di `/login`, terdapat 6 tab utama:

1. **Tiket Layanan** — Statistik tiket, pencarian, filter jenis layanan, ubah status (`Diterima`, `Diproses`, `Selesai`, `Ditolak`), hapus tiket, tautan SPS Google Sheets, dan **Unduh CSV**.
2. **Pendaftar Oprec** — Daftar pendaftar Open Recruitment, pencarian, tautan Google Drive berkas, hapus data, dan **Unduh CSV**.
3. **Berita Acara** — Tambah, edit, dan hapus berita kegiatan kabinet.
4. **Informasi & Kalender** — Kelola running ticker atas, pengumuman kampus, dan kalender agenda.
5. **Struktur (13 Unit)** — Edit nama unit, pimpinan, tagline, Instagram, dan program kerja untuk 13 BPI/Biro/Kementerian.
6. **Elemen & Backup** — Edit nama kabinet, hashtag, kontak resmi, URL SPS Google Sheets, judul/deskripsi hero, visi kabinet, **Unduh Backup JSON**, dan **Reset Default**.

---

## 5. Daftar Endpoint API (`backend`)

| Method & Path | Akses | Fungsi |
| :--- | :--- | :--- |
| `GET /api/public/content` | Publik (CORS whitelist) | Mengambil seluruh konten portal publik |
| `POST /api/public/tickets` | Publik (Write-only, rate limit) | Kirim tiket layanan / verifikasi prestasi |
| `POST /api/public/applications` | Publik (Write-only, rate limit) | Kirim formulir pendaftaran Oprec |
| `POST /api/auth/login` | Publik (rate limit) | Login admin & set cookie `HttpOnly` |
| `POST /api/auth/logout` | Publik | Hapus cookie sesi admin |
| `GET /api/auth/me` | Admin | Cek status sesi login saat ini |
| `GET / PUT / POST /api/admin/content` | Admin (DAL) | Baca, simpan perubahan, atau reset konten |
| `GET / PATCH / DELETE /api/admin/tickets` | Admin (DAL) | Daftar tiket, ubah status, atau hapus tiket |
| `GET / DELETE /api/admin/applications` | Admin (DAL) | Daftar atau hapus pendaftar Oprec |

---

## 6. Standar Keamanan yang Sudah Diterapkan

- **Isolasi Frontend & Backend**: Data tiket, pendaftar Oprec, dan kode admin tidak pernah ikut ter-bundle ke `frontend/`.
- **Defense-in-Depth (`src/lib/dal.ts`)**: Verifikasi sesi diulang di setiap Server Component `/admin` dan Route Handler `/api/admin/*` (tidak hanya mengandalkan `middleware.ts`).
- **Cookie Sesi Aman**: `HttpOnly`, `SameSite=Lax`, `Secure` (di produksi), ditandatangani HMAC-SHA256 (`SESSION_SECRET`).
- **Verifikasi Password**: Menggunakan `crypto.scryptSync` + `crypto.timingSafeEqual`.
- **Validasi Input & Rate Limiting**: Semua form dan login divalidasi dengan `zod` dan dibatasi per IP (login: 5 percobaan / 15 menit; form publik: 8 kiriman / 15 menit).
- **CORS Ketat**: Hanya origin yang terdaftar di `ALLOWED_ORIGINS` yang diizinkan mengakses `/api/public/*`.
- **Perlindungan Git**: `backend/.env` dan `backend/data/*.json` sudah masuk `.gitignore` sehingga tidak ikut ter-push ke GitHub.

> **Penting:** Jangan pernah meng-commit `backend/.env` atau file di dalam `backend/data/*.json`. Untuk cek sebelum push, jalankan:
> ```powershell
> git status
> ```

---

## 7. Panduan Deploy ke Vercel (2 Project Terpisah)

Dari **1 repository GitHub** yang sama, buat **2 project Vercel terpisah**:

### Project 1 — Frontend Publik
1. Import repo di Vercel.
2. Pada **Root Directory**, pilih **`frontend`**.
3. Framework Preset: **Other** (static site) → Deploy.
4. Catat domain publik frontend (contoh: `https://bemfastub.vercel.app`).

### Project 2 — Backend & Admin Panel
1. Import repo yang sama di Vercel sebagai project baru.
2. Pada **Root Directory**, pilih **`backend`**.
3. Framework Preset: **Next.js**.
4. Tambahkan **Environment Variables** (mengacu pada `backend/.env.example`):
   - `ADMIN_USERNAME` = username admin produksi
   - `ADMIN_PASSWORD` = password kuat (disarankan format hash `scrypt$salt$hex`)
   - `SESSION_SECRET` = 64 karakter hex acak (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - `ALLOWED_ORIGINS` = domain frontend produksi, contoh: `https://bemfastub.vercel.app`
5. Deploy dan catat domain backend (contoh: `https://admin-bemfastub.vercel.app`).
6. Arahkan frontend ke URL backend produksi dengan mengisi `DEFAULT_PROD_API_BASE` di `frontend/assets/js/data.js` (atau menambahkan `<meta name="samasta-api-base" content="https://admin-bemfastub.vercel.app" />` di `<head>` HTML).

> **Catatan Database Produksi:** Karena filesystem serverless Vercel bersifat sementara (ephemeral), sebelum digunakan untuk data nyata di produksi, ganti implementasi `LocalJsonStorageAdapter` di `backend/src/lib/storage.ts` dengan database persisten seperti **Supabase / PostgreSQL**.

---

## 8. Troubleshooting Singkat

- **Frontend tidak berubah setelah di-update di Vercel**: Pastikan URL memuat versi asset terbaru (`?v=2027.5`) atau lakukan hard refresh (`Ctrl + Shift + R`).
- **Error `CORS` di konsol browser**: Pastikan URL frontend (termasuk `http://` atau `https://` dan port, tanpa slash di akhir) sudah tercantum di `ALLOWED_ORIGINS` pada `backend/.env`, lalu restart backend.
- **Error `429 Too Many Requests` saat uji login**: Rate limit aktif (5 percobaan / 15 menit per IP). Tunggu sesuai waktu `Retry-After` atau restart server dev lokal.
- **Build `backend` gagal saat mengubah font**: Gunakan `<link rel="stylesheet">` Google Fonts di `backend/src/app/layout.tsx` (bukan `next/font/google`) agar build tetap berhasil meski offline.
