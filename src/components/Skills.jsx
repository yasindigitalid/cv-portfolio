import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Skills() {
  return (
    <Section id="skills" tinted>
      <div className="space-y-10">
        {cvData.skills.map(({ group, items }) => (
          <Reveal key={group}>
            <h3 className="text-xl font-bold">{group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {items.map(({ name, icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-2.5 rounded-full border border-line bg-base px-4 py-2 text-[0.9375rem] font-medium"
                >
                  {icon && <Icon name={icon} className="h-4 w-4 text-accent" />}
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
