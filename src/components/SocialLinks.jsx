import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';

export default function SocialLinks() {
  if (cvData.socials.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-3">
      {cvData.socials.map(({ icon, label, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid h-12 w-12 place-items-center rounded-full border border-ink/30 transition-colors duration-300 hover:bg-brand-bright hover:text-brand"
          >
            <Icon name={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
