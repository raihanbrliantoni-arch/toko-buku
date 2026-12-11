# Toko Buku

[![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/license-MIT-22c55e)](LICENSE)

Landing page toko buku sederhana: katalog tiga buku, formulir pembelian, dan tampilan responsif. Dibuat murni dengan HTML, CSS, dan JavaScript tanpa build tool.

**Demo:** https://raihanbrliantoni-arch.github.io/toko-buku/

![Preview halaman toko buku](assets/preview.png)

## Fitur

- Navbar sticky dengan navigasi anchor.
- Hero section dengan tombol CTA.
- Katalog buku memakai CSS Grid yang otomatis menyesuaikan lebar layar.
- Formulir pembelian dengan validasi HTML5.
- Konfirmasi pesanan demo (tanpa backend) lewat JavaScript.
- Layout responsif untuk layar kecil.
- Ilustrasi sampul dan logo berupa SVG orisinal.

## Struktur

```
toko-buku/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── logo.svg
│   ├── cover-1.svg
│   ├── cover-2.svg
│   └── cover-3.svg
├── .nojekyll
├── LICENSE
└── README.md
```

## Menjalankan

Cukup buka `index.html` di browser. Untuk server lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Kustomisasi

- **Buku** — edit kartu di `index.html` dan tambahkan file sampul di `assets/`.
- **Warna** — warna utama ada di `#004282` (biru) dan `#fef7f7` (latar).
- **Form** — saat ini hanya demo: `script.js` menampilkan pesan sukses tanpa mengirim data. Sambungkan ke backend/Formspree jika ingin fungsional.

## Catatan Aset

Versi awal project ini memakai nama toko dan gambar sampul milik pihak lain. Agar aman dipublikasikan, branding serta gambar diganti dengan ilustrasi SVG orisinal. Judul buku dipertahankan sebagai isi demo.

## Lisensi

[MIT](LICENSE)
