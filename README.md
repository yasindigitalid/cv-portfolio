# Website CV / Portofolio

React, Vite, Tailwind CSS v3, Framer Motion, react-icons.

## Menjalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil siap unggah di folder dist/
```

## Website online

https://yasindigitalid.github.io/cv-portfolio/

Setiap `git push` ke `main` memperbarui website lewat
`.github/workflows/deploy.yml` (sekitar satu sampai dua menit).

## Yang perlu diganti

| Apa | Di mana |
| --- | --- |
| Foto profil | Timpa `public/images/profil.jpg` (rasio 4:5, mis. 800x1000) |
| PDF CV | Timpa `public/cv.pdf` |
| Gambar proyek | Timpa `public/images/project-1.jpg` dst. (rasio 16:10) |
| Semua teks & data | `src/data/cvData.js`, cari komentar `GANTI` |
| Dua warna utama | `src/index.css`, cari komentar `GANTI` |
| Font | `index.html` (link Google Fonts) dan `fontFamily` di `tailwind.config.js` |
| Judul & deskripsi untuk Google | `index.html`, bagian `<title>` dan `description` |

Format warna adalah angka RGB dipisah spasi, mis. `#FECB00` ditulis `254 203 0`.
Pilih warna 1 yang gelap (teks di atasnya putih) dan warna 2 yang terang (teks di atasnya memakai warna 1).

## Surat pengalaman kerja dan portofolio

1. Jalankan `npm run dev`, buka section Documents, lalu klik **Unggah file**.
2. File tersimpan di `src/assets/documents/surat-kerja/` atau `portofolio/`.
   Menaruh file langsung di folder itu juga bisa.
3. Nama file menjadi judul. Awali dengan angka untuk mengatur urutan,
   mis. `01-Surat PT Dinamika.jpg`; angkanya tidak ditampilkan.
4. Untuk menghapus, hapus filenya dari folder tersebut.
5. Commit dan `git push` agar pengunjung melihatnya.

Format yang diterima: JPG, PNG, dan WebP. PDF perlu diubah menjadi gambar dulu
karena browser selalu menyediakan tombol unduh untuk PDF. Pengunjung hanya bisa
melihat, tetapi tangkapan layar tetap tidak bisa dicegah.

Tombol unggah hanya ada saat `npm run dev`. Tutupi NIK, alamat, dan data
sensitif lain sebelum mengunggah.

## Kontak dan hobi

Kalimat ajakan, tombol email dan telepon, serta daftar hobi diatur di
`src/data/cvData.js`, bagian `contact` dan `hobbies`.
