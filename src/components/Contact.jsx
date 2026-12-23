import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import ContactList from './ContactList.jsx';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import SocialLinks from './SocialLinks.jsx';

const { contact, hobbies, sections } = cvData;
const { label } = sections.find(({ id }) => id === 'contact');
const headingClass = 'text-3xl sm:text-4xl';

// Kontak di kiri, hobi di kanan.
export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 lg:py-28">
      <div className="container-page grid gap-16 lg:grid-cols-2 lg:gap-32">
        <div>
          <SectionHeading id="contact-heading" className={headingClass}>
            {label}
          </SectionHeading>
          <Reveal>
            <p className="prose-text mt-6 max-w-md text-lg text-muted">
              {hyphenate(contact.intro)}
            </p>
            <div className="mt-8">
              <ContactList />
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {contact.actions.map(({ icon, label: action, href }, index) => (
                <a
                  key={href}
                  href={href}
                  className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 font-medium transition duration-300 hover:bg-brand hover:text-white ${
                    index === 0
                      ? 'bg-brand-bright text-brand'
                      : 'border border-ink/30 hover:border-brand'
                  }`}
                >
                  <Icon name={icon} />
                  {action}
                </a>
              ))}
            </div>
            <div className="mt-8 empty:hidden">
              <SocialLinks />
            </div>
          </Reveal>
        </div>

        {hobbies.items.length > 0 && (
          <div>
            <SectionHeading id="hobbies-heading" className={headingClass}>
              {hobbies.title}
            </SectionHeading>
            <ul className="mt-6 divide-y divide-line">
              {hobbies.items.map(({ name, icon }, index) => (
                <Reveal
                  as="li"
                  key={name}
                  delay={index * 0.1}
                  className="flex items-center gap-5 py-5 first:pt-0 last:pb-0"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-bright text-brand">
                    <Icon name={icon} className="h-6 w-6" />
                  </span>
                  <span className="text-xl font-medium">{name}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
