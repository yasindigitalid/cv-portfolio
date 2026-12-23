import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';

const { ui } = cvData;

const cardClass = 'group block w-full text-left';
const frameClass =
  'grid aspect-[4/3] place-items-center overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-300 group-hover:border-brand-bright';

// PDF dibuka di tab baru, gambar dibuka sebagai pratinjau.
export default function DocumentCard({ title, url, isPdf, onPreview }) {
  const caption = (
    <span className="mt-3 block break-words font-medium">{title}</span>
  );

  if (isPdf) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={cardClass}>
        <span className={frameClass}>
          <span className="flex flex-col items-center gap-2 text-accent">
            <Icon name="document" className="h-10 w-10" />
            <span className="text-sm font-medium">{ui.openPdf}</span>
          </span>
        </span>
        {caption}
      </a>
    );
  }

  return (
    <button type="button" onClick={onPreview} className={cardClass}>
      <span className={frameClass}>
        <img
          src={url}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
      </span>
      {caption}
    </button>
  );
}
