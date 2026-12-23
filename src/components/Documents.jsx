import { useState } from 'react';
import { cvData } from '../data/cvData.js';
import { canUpload, documentGroups } from '../data/documents.js';
import ColorPanel from './ColorPanel.jsx';
import DocumentCard from './DocumentCard.jsx';
import DocumentUploader from './DocumentUploader.jsx';
import ImagePreview from './ImagePreview.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const { label } = cvData.sections.find(({ id }) => id === 'documents');

// Urutan mengikuti `documents` di cvData.js: gelap di kiri, kuning di kanan.
const panels = [
  {
    colorClass: 'origin-left bg-brand',
    toneClass: 'tone-dark',
    className: 'lg:ml-auto lg:max-w-[600px] lg:pr-16',
  },
  {
    colorClass: 'origin-right bg-brand-bright',
    toneClass: 'tone-bright',
    className: 'lg:mr-auto lg:max-w-[600px] lg:pl-16',
  },
];

export default function Documents() {
  const [preview, setPreview] = useState(null);
  const isSplit = documentGroups.length > 1;

  if (documentGroups.length === 0) return null;

  return (
    <section
      id="documents"
      aria-label={label}
      // Hanya untuk dilihat: tanpa menu klik kanan dan tidak ikut tercetak
      onContextMenu={(event) => event.preventDefault()}
      className={`grid print:hidden ${isSplit ? 'lg:grid-cols-2' : ''}`}
    >
      {documentGroups.map(({ folder, title, items }) => {
        const order = cvData.documents.findIndex((group) => group.folder === folder);
        const style = panels[order % panels.length];
        return (
          <ColorPanel
            key={folder}
            {...style}
            // Bila hanya satu kelompok yang terisi, panelnya selebar layar
            className={isSplit ? style.className : 'mx-auto max-w-container'}
          >
            <SectionHeading id={`documents-${folder}`} className="text-3xl sm:text-4xl">
              {title}
            </SectionHeading>
            <Reveal delay={0.3}>
              {items.length > 0 && (
                <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-6">
                  {items.map((item) => (
                    <li key={item.fileName}>
                      <DocumentCard {...item} onPreview={() => setPreview(item)} />
                    </li>
                  ))}
                </ul>
              )}
              {canUpload && (
                <div className="mt-8">
                  <DocumentUploader folder={folder} label={title} />
                </div>
              )}
            </Reveal>
          </ColorPanel>
        );
      })}
      {preview && (
        <ImagePreview
          title={preview.title}
          url={preview.url}
          onClose={() => setPreview(null)}
        />
      )}
    </section>
  );
}
