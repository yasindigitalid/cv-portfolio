// Alamat file di folder public/, mis. '/cv.pdf'. Tetap benar walau website
// berada di subfolder seperti GitHub Pages. Alamat https:// tidak diubah.
export default function publicUrl(path) {
  return path?.startsWith('/')
    ? import.meta.env.BASE_URL + path.slice(1)
    : path;
}
