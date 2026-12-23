import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import ScrollText from './ScrollText.jsx';
import Section from './Section.jsx';

export default function About() {
  return (
    <Section id="about">
      <div className="prose-text max-w-2xl space-y-5 text-lg leading-relaxed">
        {cvData.about.map((paragraph) => (
          <ScrollText key={paragraph} text={hyphenate(paragraph)} />
        ))}
      </div>
    </Section>
  );
}
