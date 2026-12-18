---
description: Panduan arsitektur, standar kode, sistem desain, dan alur kerja pengembangan web BEM FAST UB 2027 (Kabinet Samasta Aksa).
---

# AGENTS.md — Standar Pengembangan Web BEM FAST UB 2027

## 1. Konteks Proyek
- **Organisasi**: BEM Fakultas Sains dan Teknologi Peternakan Universitas Brawijaya (FAST UB) 2027 — **Kabinet Samasta Aksa** (`#PorosSinergiAksa`).
- **Arsitektur**: Multi-page static web app berbasis HTML5 semantik, CSS Design System (`assets/css/styles.css`), dan modular Vanilla JavaScript (`assets/js/data.js`, `layout.js`, `pages.js`) yang kompatibel dibuka langsung via `file://` maupun static hosting (`public_html`, GitHub Pages, Vercel, Cloudflare Pages, Netlify).

## 2. Sistem Desain (Design Tokens)
Selalu gunakan CSS custom properties dari `assets/css/styles.css` dan **jangan pernah** menaruh warna acak di luar palet resmi logo:
- **Primary Crimson**: `--crimson-950` (`#3d040c`), `--crimson-800` (`#7f0919`), `--crimson-700` (`#a80d22`), `--crimson-600` (`#c8102e`)
- **Accent Gold / Champagne**: `--gold-700` (`#8f6b39`), `--gold-500` (`#c9a46b`), `--gold-300` (`#e6d0ac`), `--gold-100` (`#f8f0e2`)
- **Neutral Surface**: `--bg-ivory` (`#fffdf9`), `--bg-cream` (`#faf4ea`), `--ink-900` (`#1e1314`), `--ink-700` (`#4c3537`)
- **Tipografi**: Display menggunakan `Playfair Display`, UI & body menggunakan `Plus Jakarta Sans`.
- **Logo Resmi**: `assets/img/logo-samasta-aksa.png`.

## 3. Aturan Rekayasa Kode (Engineering Standards)
1. **Single Source of Truth**: Seluruh data teks, pengurus, kementerian, berita, agenda, dan prestasi wajib berada di `assets/js/data.js`, bukan di-hardcode berulang di file HTML.
2. **Urutan Skrip Wajib**: Setiap file `.html` harus memiliki mount point `#announcement-bar`, `#site-header`, `#site-footer` dan memuat skrip dengan urutan:
   `assets/js/data.js` → `assets/js/layout.js` → `assets/js/pages.js`.
3. **Keamanan DOM (Anti-XSS)**: Setiap input pengguna yang dirender ke HTML wajib disanitasi menggunakan `window.SamastaUI.escapeHtml(...)`.
4. **Aksesibilitas & Semantik**:
   - Gunakan elemen semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
   - Pastikan kontras warna minimal WCAG AA, setiap tombol ikon memiliki `aria-label`, dan gambar informatif memiliki `alt`.
5. **Responsif Mobile-First**: Uji layout pada breakpoint `1440px`, `1024px`, `768px`, dan `375px`; hindari horizontal overflow.
6. **Performa & Clean Code**:
   - Hindari dependensi berat yang tidak perlu.
   - Ikuti konfigurasi `.editorconfig` dan `.prettierrc.json` (2 spasi, UTF-8, LF).

## 4. Alur Kerja & Verifikasi Sebelum Selesai
Sebelum menyatakan tugas selesai:
1. Periksa tidak ada tautan `.html` atau `#anchor` yang rusak.
2. Pastikan seluruh `getElementById` memiliki elemen target yang valid.
3. Jalankan format check (`npm run format:check` jika Node.js tersedia) dan verifikasi tampilan di browser.
