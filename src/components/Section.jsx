import { cvData } from '../data/cvData.js';
import Reveal from './Reveal.jsx';

/**
 * Kerangka semua section: judul di kolom kiri, isi di kolom kanan.
 * `stacked` menaruh judul di atas isi (untuk grid selebar container).
 */
export default function Section({ id, stacked = false, tinted = false, children }) {
  const { label } = cvData.sections.find((section) => section.id === id);
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-20 lg:py-28 ${tinted ? 'bg-surface' : ''}`}
    >
      <div
        className={`container-page grid gap-10 ${
          stacked ? '' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16'
        }`}
      >
        <Reveal>
          <h2
            id={headingId}
            className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl"
          >
            {label}
          </h2>
        </Reveal>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
