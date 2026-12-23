import { cvData } from '../data/cvData.js';
import SectionHeading from './SectionHeading.jsx';

/**
 * Kerangka semua section: satu panel berisi judul di kolom kiri, isi di kolom kanan.
 * `stacked` menaruh judul di atas isi (untuk grid selebar container).
 */
export default function Section({ id, stacked = false, children }) {
  const { label } = cvData.sections.find((section) => section.id === id);
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="panel"
    >
      <div
        className={`grid gap-8 ${
          stacked ? '' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16'
        }`}
      >
        <SectionHeading id={headingId} className="self-start text-3xl sm:text-4xl">
          {label}
        </SectionHeading>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
