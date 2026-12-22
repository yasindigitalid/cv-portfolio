import { cvData } from './cvData.js';

// Semua file di src/assets/documents/ terbaca otomatis, tanpa mengubah kode.
const files = import.meta.glob(
  '../assets/documents/*/*.{pdf,jpg,jpeg,png,webp,PDF,JPG,JPEG,PNG,WEBP}',
  { eager: true, query: '?url&no-inline', import: 'default' },
);

// "01-surat_kerja.pdf" menjadi "surat kerja"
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
    isPdf: /\.pdf$/i.test(fileName),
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
      ),
  }))
  .filter(({ items }) => canUpload || items.length > 0);
