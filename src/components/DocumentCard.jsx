import ViewOnlyImage from './ViewOnlyImage.jsx';

export default function DocumentCard({ title, note, hideTitle, url, onPreview }) {
  return (
    <button type="button" onClick={onPreview} className="group block w-full text-left">
      <span className="grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-white">
        <ViewOnlyImage
          src={url}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
      </span>
      <span
        className={
          hideTitle
            ? 'sr-only'
            : 'mt-3 block break-words font-medium'
        }
      >
        {title}
      </span>
      {note && <span className="mt-0.5 block text-sm text-muted">{note}</span>}
    </button>
  );
}
