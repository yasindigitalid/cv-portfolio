import { useState } from 'react';
import { canUpload, documentGroups } from '../data/documents.js';
import DocumentCard from './DocumentCard.jsx';
import DocumentUploader from './DocumentUploader.jsx';
import ImagePreview from './ImagePreview.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Documents() {
  const [preview, setPreview] = useState(null);

  if (documentGroups.length === 0) return null;

  return (
    <Section id="documents">
      <div className="space-y-14">
        {documentGroups.map(({ folder, title, items }) => (
          <Reveal key={folder}>
            <h3 className="text-xl font-bold">{title}</h3>
            {items.length > 0 && (
              <ul className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => (
                  <li key={item.fileName}>
                    <DocumentCard {...item} onPreview={() => setPreview(item)} />
                  </li>
                ))}
              </ul>
            )}
            {canUpload && (
              <div className="mt-5">
                <DocumentUploader folder={folder} label={title} />
              </div>
            )}
          </Reveal>
        ))}
      </div>
      {preview && (
        <ImagePreview
          title={preview.title}
          url={preview.url}
          onClose={() => setPreview(null)}
        />
      )}
    </Section>
  );
}
