import fs from 'node:fs/promises';
import path from 'node:path';

const MAX_BYTES = 20 * 1024 * 1024;
const ALLOWED = ['.jpg', '.jpeg', '.png', '.webp'];
const LOOPBACK = ['127.0.0.1', '::1', '::ffff:127.0.0.1'];

// Nama file aman: huruf, angka, spasi, titik, dan tanda hubung saja
const cleanName = (name) =>
  name
    .normalize('NFKD')
    .replace(/[^\w .-]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^[. ]+/, '')
    .slice(0, 80)
    .trim();

// Tidak menimpa file lama: "Surat.jpg" menjadi "Surat 2.jpg"
async function saveWithoutOverwrite(dir, base, ext, data) {
  for (let copy = 1; ; copy += 1) {
    const file = `${base}${copy > 1 ? ` ${copy}` : ''}${ext}`;
    try {
      await fs.writeFile(path.join(dir, file), data, { flag: 'wx' });
      return file;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
}

/**
 * Menyimpan file dari section Documents ke src/assets/documents/.
 * Hanya aktif saat `npm run dev` dan hanya dari komputer ini.
 * Tidak ikut ke website yang dipublikasikan.
 */
export default function documentUpload() {
  return {
    name: 'document-upload',
    apply: 'serve',
    configureServer(server) {
      const root = path.join(server.config.root, 'src/assets/documents');

      server.middlewares.use('/__upload', async (req, res) => {
        const reply = (status, body) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(body));
        };

        try {
          // Header khusus mencegah situs lain mengirim file ke sini diam-diam
          if (
            req.method !== 'POST' ||
            req.headers['x-cv-upload'] !== '1' ||
            !LOOPBACK.includes(req.socket.remoteAddress)
          ) {
            return reply(403, { error: 'Permintaan ditolak.' });
          }

          const params = new URL(req.url, 'http://localhost').searchParams;
          const folder = params.get('folder') ?? '';
          const folders = await fs.readdir(root);
          if (!folders.includes(folder)) {
            return reply(400, { error: 'Folder tujuan tidak ditemukan.' });
          }

          const name = cleanName(params.get('name') ?? '');
          const ext = path.extname(name).toLowerCase();
          if (!ALLOWED.includes(ext)) {
            return reply(400, { error: 'Pakai gambar JPG, PNG, atau WebP. Ubah PDF menjadi gambar dulu.' });
          }

          const chunks = [];
          let size = 0;
          for await (const chunk of req) {
            size += chunk.length;
            if (size <= MAX_BYTES) chunks.push(chunk);
          }
          if (size > MAX_BYTES) {
            return reply(413, { error: 'Ukuran file lebih dari 20 MB.' });
          }

          const base = path.basename(name, path.extname(name)) || 'Dokumen';
          const file = await saveWithoutOverwrite(
            path.join(root, folder),
            base,
            ext,
            Buffer.concat(chunks),
          );
          return reply(200, { file });
        } catch (error) {
          server.config.logger.error(`[document-upload] ${error.message}`);
          return reply(500, { error: 'File gagal disimpan. Coba lagi.' });
        }
      });
    },
  };
}
