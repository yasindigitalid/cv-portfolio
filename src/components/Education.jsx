import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Education() {
  return (
    <Section id="education">
      <ul className="divide-y divide-line">
        {cvData.education.map(({ degree, institution, period, description }) => (
          <li key={`${degree}-${period}`} className="py-8 first:pt-0 last:pb-0">
            <Reveal>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-xl font-bold">{degree}</h3>
                <p className="shrink-0 text-[0.9375rem] text-muted">{period}</p>
              </div>
              <p className="mt-1 font-medium text-accent">{institution}</p>
              {description && (
                <p className="prose-text mt-3 max-w-2xl text-muted">
                  {hyphenate(description)}
                </p>
              )}
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
