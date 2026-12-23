import { cvData } from '../data/cvData.js';
import CopyButton from './CopyButton.jsx';
import Icon from './Icon.jsx';

const isExternal = (href) => href.startsWith('http');

// Info cepat: ikon + label + nilai.
export default function ContactList() {
  return (
    <dl className="grid gap-x-8 gap-y-6 md:grid-cols-[1fr_auto]">
      {cvData.contacts.map(({ icon, label, value, href }) => (
        <div key={label} className="flex gap-3">
          <Icon name={icon} className="mt-1 h-5 w-5 text-accent" />
          <div className="min-w-0">
            <dt className="flex items-center gap-3 text-sm text-muted">
              {label}
              {/^(mailto|tel):/.test(href) && <CopyButton value={value} label={label} />}
            </dt>
            <dd className="break-words text-[0.9375rem] font-medium sm:text-[1rem]">
              {href ? (
                <a
                  href={href}
                  {...(isExternal(href) && {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  })}
                  className="underline decoration-line decoration-2 underline-offset-4 transition-colors duration-300 hover:decoration-brand-bright"
                >
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
