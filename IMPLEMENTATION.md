# IMPLEMENTATION.md — Sinkronisasi Desain Stitch & Arsitektur Web BEM FAST UB 2027 (Kabinet Samasta Aksa)

Dokumen ini menjelaskan secara menyeluruh bagaimana desain terbaru dari folder `stitch_bem_homepage_and_branding/` diterapkan ke seluruh website **BEM FAST UB 2027 — Kabinet Samasta Aksa**, sambil **mempertahankan 100% teks, data, dan fitur interaktif** yang sudah ada sebelumnya.

---

## 1. Tujuan & Prinsip Implementasi

1. **Transformasi Visual 100% ke Stitch Design System**:
   Mengadopsi bahasa visual *Samasta Aksa* yang hangat, editorial, dan tegas di atas kanvas krem (`#FFF9EE`), lengkap dengan **Floating Gold Pill Navbar** (`#d3be51`), **Centerpiece Elevated Hero Card** dengan wordmark kustom *Samasta Aksa*, kartu permukaan putih berelevasi lembut, dan **Royal Navy Footer** (`#2f3c84`) bergaris atas emas.
2. **Nol Penghapusan Konten & Fitur (100% Sinkronisasi Data Riil)**:
   Seluruh teks sementara (*placeholder*) pada prototipe Stitch digantikan dan disinkronkan dengan data asli dari `assets/js/data.js`—tanpa menghapus satu pun konten, pengurus, 13 elemen BPI/Biro/Kementerian, 9 lembaga/UKM/DPM, 5 tahap SOP Media Partner + link SPS Google Sheets, berita acara, kalender, timeline Oprec, *Wall of Stars*, maupun Panel Admin (`kelola.html`).
3. **Tanpa Ketergantungan Runtime Tailwind CDN**:
   Prototipe ekspor Stitch menggunakan `<script src="https://cdn.tailwindcss.com">` dan gambar Base64 berukuran ~980 KB per halaman. Pada implementasi produksi ini:
   - Seluruh token desain dan komponen Stitch dikompilasi menjadi CSS murni yang ringan di `assets/css/styles.css` (~22 KB).
   - Aset gambar Base64 diekstrak menjadi file gambar mandiri yang di-cache browser di `assets/img/`.
   - Tetap kompatibel dibuka via `file://`, `npm run dev` (`localhost:5500`), maupun produksi **Vercel**.

---

## 2. Sistem Desain (Design Tokens)

Mengacu pada `bem_fapet_ub_samasta_aksa_design_system.md` dan *Callor Pallet* resmi kabinet:

### Palet Warna Utama
| Token CSS | Nilai Hex | Peran Visual |
| :--- | :--- | :--- |
| `--brand-crimson` | `#933735` | Warna institusional utama, wordmark *Samasta Aksa*, badge aksen, & CTA primer |
| `--brand-gold` | `#d3be51` | Latar *Floating Pill Navigation Bar*, aksen perayaan, & border atas footer |
| `--brand-navy` | `#2f3c84` | Judul utama, teks pil navigasi aktif, latar footer, & tombol sekunder |
| `--cream-canvas` | `#FFF9EE` | Latar halaman utama yang hangat dan nyaman dibaca |
| `--light-surface-bright` | `#FFFFFF` | Permukaan kartu utama, *Hero Centerpiece Card*, dan pil navigasi aktif |
| `--light-outline-variant` | `#DCC0BE` | Garis tepi hangat 1px pada seluruh kartu dan input formulir |

### Tipografi & Ikonografi
- **Display, Headline, Title & Navigation Label**: `Mulish` (`700`, `800`)
- **Body Copy & Form Controls**: `Instrument Sans` (`400`, `500`, `600`)
- **Metadata, Tanggal, Nomor Tiket & Kode Badge**: `Spline Sans Mono` (`500`)
- **Sistem Ikon**: `Material Symbols Outlined` + aset gambar resmi kabinet:
  - `assets/img/logo-samasta-aksa.png` — Lambang resmi Kabinet Samasta Aksa
  - `assets/img/wordmark-samasta-aksa.png` — Tipografi swash kustom *Samasta Aksa* (diekstrak dari `beranda.../images/image_1.png`)
  - `assets/img/icon-folder-samasta.png` — Ikon folder dokumen 3D emas (diekstrak dari prototipe Beranda & Informasi Stitch)

---

## 3. Pemetaan Sinkronisasi Halaman & Konten

| Halaman | Desain Stitch yang Diterapkan | Data & Fitur Asli yang Disinkronkan (`data.js` / `pages.js`) |
| :--- | :--- | :--- |
| **`index.html`** *(Beranda)* | Centerpiece Elevated Hero Card (`28px` radius), teks vertikal `KABINET` + wordmark `wordmark-samasta-aksa.png`, pita aksen, kartu akses cepat dengan ikon folder 3D, & footer Navy 4 kolom. | Tagline resmi, judul & deskripsi portal, 4 statistik kabinet, sambutan Presiden & Wapres, filosofi logo interaktif (titik 1–3), 5 Budaya Kerja, 4 rumpun dari 13 unit struktur, 3 berita terbaru, sorotan *Wall of Stars*, & strip kontak medsos. |
| **`profil.html`** *(Profile)* | Kartu intro 2 kolom dengan showcase emblem, split card Visi (`visibility`) & Misi (`flag` + `check_circle`), serta 3 kartu filosofi warna bergaris aksen. | Teks lengkap filosofi nama *Samasta Aksa*, Visi & 5 Misi asli kabinet, info program studi FAST UB (Malang, PSDKU Kediri, Industri Peternakan Cerdas), anatomi logo interaktif 1–3, dan 5 Budaya Kerja (*Humanis, Akuntabel, Disiplin, Inklusif, Responsif*). |
| **`struktur.html`** *(Struktur)* | Header kartu putih berelevasi, kartu profil BPI berikon bulat, filter pil Navy, dan grid kartu kementerian/biro 3 kolom. | Data Presiden & Wapres, unsur BPI (Sekretaris, Bendahara, PJMO), **Organigram Interaktif** yang bisa diklik penuh, serta seluruh **13 elemen BPI, Biro Medinfo, & 11 Kementerian** lengkap dengan modal proker & deep-link aplikasi Instagram. |
| **`lembaga.html`** *(Lembaga)* | Kartu intro + grid *Card Action* 2 kolom dengan ikon Material di kanan atas dan footer jadwal/tautan. | Seluruh **9 lembaga asli FAST UB**: 7 UKM (*Teater Cowboy, Mafaterna, Kandang Musik, KIM, BOS, FASCO, EGP*), Komunitas *Boer Mania*, dan Legislatif *DPM* beserta jadwal & tombol Instagram. |
| **`berita.html`** *(Berita Acara)* | Kartu intro, bilah pencarian, pil filter Navy, dan kartu editorial berita dengan tanggal mono, badge kategori, dan tombol *Baca Notulensi*. | Seluruh artikel berita acara asli (*Dialog Kandang 2027, Boer Village Project, Grand Launching*), pencarian langsung, filter kategori, modal baca lengkap, & dukungan tambah/edit dari CMS Admin. |
| **`informasi.html`** *(Informasi)* | Kartu intro dengan showcase ikon folder 3D `icon-folder-samasta.png`, filter pil Navy, grid pengumuman 2 kolom, serta split dokumen publik & kalender ber-badge tanggal warna-warni. | Seluruh pengumuman aktif, akses cepat SOP Media Partner & link SPS Google Sheets, serta kalender agenda 2027 dengan filter per bulan. |
| **`layanan.html`** *(Layanan)* | Kartu intro, katalog 3 kartu layanan berikon Material, serta layout split info sekretariat + formulir pengajuan. | Klik kartu **Media Partner** tetap membuka **SOP 5 Tahap, Ketentuan Umum, Jam Operasional (08.00–21.00 WIB), & Ketentuan Revisi (maks. 1–2x)**; pembuatan tiket `#FAST-xxxx` otomatis mengarahkan ke **SPS Google Sheets**; ditambah tabel **Recap Riwayat Tiket** khusus Admin & ekspor CSV. |
| **`recruitment.html`** *(Oprec)* | Hero split dengan kartu *Persyaratan Umum* di kanan, kartu horizontal *Tahap 01–05*, formulir pendaftaran, dan FAQ. | 5 tahap seleksi asli Oprec Samasta Aksa, pilihan dropdown otomatis seluruh 13 kementerian/biro, pilihan prodi FAST UB, modal kode registrasi `OPREC-xxxxx`, & akordeon FAQ. |
| **`wall-of-star.html`** *(Wall of Stars)* | Header ber-badge emas `workspace_premium`, dual filter pil Navy (bidang & tingkat), dan grid kartu prestasi 3 kolom. | Daftar prestasi mahasiswa FAST UB asli + tombol modal `+ Ajukan Prestasi Mahasiswa` yang tersimpan langsung ke state portal. |
| **`kelola.html`** *(Panel Admin)* | Diselaraskan penuh ke tema Stitch (kanvas krem, kartu form putih 1px `#DCC0BE`, pil tab Navy). | Gate login terhubung ke Vercel Serverless API (`/api/admin-login` + `.env`), 6 tab pengelolaan konten & recap tiket, serta fitur unduh `data.js` / JSON backup. |

---

## 4. Struktur Arsitektur Kode

```text
WEBSITEEE/
├── api/
│   └── admin-login.js                  # Serverless auth endpoint Vercel (membaca .env)
├── assets/
│   ├── css/
│   │   └── styles.css                  # Implementasi penuh Stitch Design System
│   ├── img/
│   │   ├── logo-samasta-aksa.png       # Emblem resmi BEM FAST UB 2027
│   │   ├── wordmark-samasta-aksa.png   # Wordmark kustom Samasta Aksa (Hero Beranda)
│   │   └── icon-folder-samasta.png     # Ikon 3D folder dokumen publik
│   └── js/
│       ├── data.js                     # Single Source of Truth + localStorage CMS merge
│       ├── layout.js                   # Ticker, Gold Pill Navbar, Navy Footer, Search Ctrl+K, Modal
│       └── pages.js                    # Renderer interaktif seluruh 10 halaman
├── index.html                          # Beranda
├── profil.html                         # Profile & Filosofi
├── struktur.html                       # Organigram & 13 Elemen Pengurus
├── lembaga.html                        # Direktori UKM, Boer Mania & DPM
├── berita.html                         # Berita Acara & Dokumentasi
├── informasi.html                      # Informasi, Akses Dokumen & Kalender
├── layanan.html                        # Pelayanan, SOP Medpart, SPS & Recap Tiket
├── recruitment.html                    # Open Recruitment Staf Muda
├── wall-of-star.html                   # Wall of Stars Prestasi Mahasiswa
├── kelola.html                         # Panel Admin Pengelolaan Konten & Tiket
├── IMPLEMENTATION.md                   # Dokumentasi implementasi desain terbaru ini
└── vercel.json                         # Konfigurasi clean URLs & security headers Vercel
```

---

## 5. Cara Menjalankan & Memverifikasi

1. **Pratinjau Lokal Langsung**:
   - Buka `index.html` langsung di browser, atau jalankan:
     ```powershell
     npm run dev
     ```
     lalu akses `http://localhost:5500`.
2. **Mengubah Isi Teks Tanpa Koding**:
   - Buka `/kelola.html`, login sebagai Admin, ubah berita/informasi/elemen/proker/kontak, lalu klik **Unduh `data.js` Terbaru** pada tab *Simpan Permanen & Akun* bila ingin mematenkan perubahan ke repositori GitHub.
3. **Deploy ke Publik (GitHub → Vercel)**:
   ```powershell
   git status
   git add .
   git commit -m "feat: apply Stitch design system across all pages while preserving existing content"
   git push
   ```
   *(File `.env` tetap aman diblokir oleh `.gitignore` dan tidak akan ikut ter-push ke publik.)*
