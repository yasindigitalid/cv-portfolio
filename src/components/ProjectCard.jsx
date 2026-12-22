import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import Icon from './Icon.jsx';
import SmartImage from './SmartImage.jsx';

const { ui } = cvData;

function ProjectLink({ href, icon, label, projectTitle }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${projectTitle}`}
      className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors duration-300 hover:text-accent"
    >
      <Icon name={icon} className="h-[1.125rem] w-[1.125rem]" />
      {label}
    </a>
  );
}

export default function ProjectCard({ title, image, description, tags, live, github }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="overflow-hidden rounded-xl">
        <SmartImage
          src={image}
          alt={title}
          width="1200"
          height="750"
          loading="lazy"
          className="aspect-[16/10] w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-6 text-xl font-bold">{title}</h3>
      <p className="prose-text mt-2 text-muted">{hyphenate(description)}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="rounded bg-surface px-2.5 py-1 text-sm">
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex gap-6 pt-4">
        {live && (
          <ProjectLink href={live} icon="external" label={ui.live} projectTitle={title} />
        )}
        {github && (
          <ProjectLink href={github} icon="github" label={ui.github} projectTitle={title} />
        )}
      </div>
    </article>
  );
}
