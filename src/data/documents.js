import { cvData } from './cvData.js';

// PDF sengaja tidak didukung karena browser selalu menyediakan tombol unduhnya.
// Semua gambar di src/assets/documents/ terbaca otomatis, tanpa mengubah kode.
const files = import.meta.glob(
  '../assets/documents/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, query: '?url&no-inline', import: 'default' },
);

// "01-surat_kerja.jpg" menjadi "surat kerja"
const toTitle = (fileName) =>
  fileName
    .replace(/\.[^.]+$/, '')
    .replace(/^\d{1,2}[-_. ]+/, '')
    .replace(/[-_]+/g, ' ')
    .trim();

const allDocuments = Object.entries(files).map(([path, url]) => {
  const [folder, fileName] = path.split('/').slice(-2);
  return {
    folder,
    fileName,
    url,
    title: toTitle(fileName) || fileName,
  };
});

// Mode edit = website dibuka lewat `npm run dev` di komputer sendiri
export const canUpload = import.meta.env.DEV;

export const documentGroups = cvData.documents
  .map((group) => ({
    ...group,
    items: allDocuments
      .filter(({ folder }) => folder === group.folder)
      .sort((a, b) =>
        a.fileName.localeCompare(b.fileName, 'id', { numeric: true }),
      )
      // Tanpa judul: nama file diganti nomor urut untuk pratinjau & pembaca layar
      .map((item, index) =>
        group.hideTitles
          ? { ...item, title: `${group.title} ${index + 1}`, hideTitle: true }
          : { ...item, note: group.notes?.[item.title] },
      ),
  }))
  .filter(({ items }) => canUpload || items.length > 0);
