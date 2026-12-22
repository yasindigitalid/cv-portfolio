import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

function ExperienceItem({ position, company, period, current, points }) {
  return (
    <li className="relative pb-14 pl-8 last:pb-0 sm:pl-10">
      {/* Titik terisi = pekerjaan saat ini */}
      <span
        aria-hidden="true"
        className={`absolute -left-[7px] top-2 h-[13px] w-[13px] rounded-full border-2 border-accent ${
          current ? 'bg-accent' : 'bg-surface'
        }`}
      />
      <Reveal>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h3 className="text-xl font-bold">{position}</h3>
          <p className="shrink-0 text-[0.9375rem] text-muted">{period}</p>
        </div>
        <p className="mt-1 font-medium text-accent">{company}</p>
        <ul className="prose-text mt-4 max-w-2xl list-disc space-y-2 pl-5 text-muted marker:text-accent">
          {points.map((point) => (
            <li key={point}>{hyphenate(point)}</li>
          ))}
        </ul>
      </Reveal>
    </li>
  );
}

export default function Experience() {
  return (
    <Section id="experience" tinted>
      <ol className="ml-1.5 border-l border-muted/40">
        {cvData.experience.map((item) => (
          <ExperienceItem key={`${item.company}-${item.period}`} {...item} />
        ))}
      </ol>
    </Section>
  );
}
