import { cvData } from '../data/cvData.js';
import ProjectCard from './ProjectCard.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Projects() {
  if (cvData.projects.length === 0) return null;

  return (
    <Section id="projects" stacked>
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {cvData.projects.map((project, index) => (
          <li key={project.title}>
            <Reveal className="h-full" delay={(index % 3) * 0.08}>
              <ProjectCard {...project} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
