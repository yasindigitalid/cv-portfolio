import { useState } from 'react';
import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';

const { uploader } = cvData;

async function uploadFile(file, folder) {
  const query = new URLSearchParams({ folder, name: file.name });
  const response = await fetch(`/__upload?${query}`, {
    method: 'POST',
    headers: { 'x-cv-upload': '1' },
    body: file,
  });
  if (!response.ok) {
    const { error } = await response.json();
    throw new Error(`${file.name}: ${error}`);
  }
}

// Hanya tampil saat `npm run dev`; pengunjung website tidak melihatnya.
export default function DocumentUploader({ folder, label }) {
  const [status, setStatus] = useState({ busy: false, message: '' });

  const handleChange = async (event) => {
    const input = event.target;
    const files = [...input.files];
    if (files.length === 0) return;

    setStatus({ busy: true, message: uploader.saving });
    try {
      for (const file of files) await uploadFile(file, folder);
      setStatus({ busy: false, message: uploader.saved });
    } catch (error) {
      setStatus({ busy: false, message: error.message });
    }
    input.value = '';
  };

  return (
    <div className="rounded-xl border-2 border-dashed border-muted/40 p-5">
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg bg-brand-bright px-5 font-medium text-brand transition duration-300 focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-accent hover:bg-brand hover:text-white">
        <Icon name="upload" />
        {uploader.button}
        <input
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png,.webp"
          aria-label={`${uploader.button}: ${label}`}
          disabled={status.busy}
          onChange={handleChange}
          className="sr-only"
        />
      </label>
      <p className="mt-3 text-sm text-muted">{uploader.hint}</p>
      <p role="status" className="mt-1 text-sm font-medium empty:hidden">
        {status.message}
      </p>
    </div>
  );
}
