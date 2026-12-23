import { cvData } from '../data/cvData.js';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Education() {
  return (
    <Section id="education">
      <ol className="divide-y divide-line">
        {cvData.education.map(({ institution, major, period }) => (
          <Reveal
            as="li"
            key={institution}
            className="flex flex-col gap-1 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <div>
              <h3 className="text-xl font-bold">{institution}</h3>
              {major && <p className="mt-1 font-medium text-accent">{major}</p>}
            </div>
            <p className="shrink-0 text-muted">{period}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
