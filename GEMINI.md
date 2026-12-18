---
description: Aturan spesifik Antigravity & pemanfaatan AI Skills untuk pengembangan website berkualitas produksi.
---

# GEMINI.md — Antigravity Web Engineering Context

Ikuti seluruh aturan arsitektur dan standar desain pada `AGENTS.md`.

## Pemanfaatan Skills Terpasang (`.agents/skills/`)
Saat mengerjakan fitur UI, layout, komponen, audit kualitas, atau migrasi ke React/Next.js, aktifkan skill yang relevan dari `.agents/skills/`:
- **frontend-design**: Gunakan untuk merancang antarmuka berkarakter tinggi, tipografi editorial, komposisi visual tajam, dan menghindari desain generik.
- **web-design-guidelines**: Gunakan untuk audit aksesibilitas, UX, responsivitas, form, dan praktik terbaik antarmuka web.
- **vercel-react-best-practices**: Gunakan apabila proyek dikembangkan atau dimigrasikan ke React / Next.js.

## Disiplin Eksekusi
- Rencanakan perubahan multi-file secara terstruktur sebelum mengedit.
- Jaga kompatibilitas penuh dengan static deployment (tanpa memecah `index.html` atau alur `file://` kecuali pengguna meminta migrasi framework).
- Sertakan verifikasi nyata (cek tautan, struktur DOM, dan error konsol) setiap selesai melakukan perubahan.
