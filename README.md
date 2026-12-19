# Portofolio Fandi Febrian Wijanarko

Website portofolio satu halaman menggunakan React, Vite, dan Tailwind CSS. Tema gelap aktif secara default; pengunjung dapat mengganti tema dan bahasa (Indonesia/Inggris) melalui navbar.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Untuk membuat dan memeriksa build produksi:

```bash
npm run build
npm run lint
```

## Mengubah konten

- `src/data/portfolioData.js`: nama, lokasi, email, tautan sosial, daftar keahlian, teks terjemahan, proyek, dan sertifikat.
- `public/Proyek 1.png`: gambar preview proyek pertama; atur field `image` pada entri proyeknya di `portfolioData.js`.
- `public/Setifikat/`: dokumen sertifikat yang ditautkan pada data sertifikat. Perbarui `file`, penerbit, dan tahun pada `portfolioData.js` jika mengganti dokumen.
- `public/Foto Diri Formal.jpeg`: foto profil yang digunakan di Hero.

Kartu proyek saat ini merupakan konsep visual contoh; ganti judul, deskripsi, kategori, dan teknologi dengan proyek nyata. Isi field `link` pada setiap proyek di `src/data/portfolioData.js` agar ikon panah membuka demo atau repositori proyek. Ikon untuk proyek tanpa URL tetap nonaktif. Perbarui juga lokasi, email contoh, tautan LinkedIn/GitHub, serta tahun sertifikat sebelum menerbitkan situs.
