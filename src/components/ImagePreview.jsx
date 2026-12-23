import { useEffect, useRef } from 'react';
import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';
import ViewOnlyImage from './ViewOnlyImage.jsx';

// <dialog> bawaan browser: fokus dan tombol Esc sudah ditangani.
export default function ImagePreview({ title, url, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="m-auto max-h-[94dvh] w-fit max-w-[min(94vw,60rem)] overflow-auto rounded-xl bg-base p-0 text-ink backdrop:bg-black/75"
    >
      <div className="sticky top-0 flex items-center justify-between gap-6 bg-base py-2 pl-5 pr-2">
        <p className="min-w-0 break-words font-medium">{title}</p>
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label={cvData.ui.closePreview}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-brand-bright hover:text-brand focus-visible:outline-offset-0"
        >
          <Icon name="close" />
        </button>
      </div>
      <ViewOnlyImage src={url} alt={title} className="block w-full" />
    </dialog>
  );
}
