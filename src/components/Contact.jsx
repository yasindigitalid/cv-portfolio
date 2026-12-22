import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import ContactForm from './ContactForm.jsx';
import Reveal from './Reveal.jsx';
import SocialLinks from './SocialLinks.jsx';

const { contactForm, sections } = cvData;
const { label } = sections.find(({ id }) => id === 'contact');

// Dua bidang warna: berdampingan di desktop, bertumpuk di layar kecil.
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="grid text-white lg:grid-cols-2"
    >
      <div className="bg-brand py-16 lg:py-28">
        <Reveal className="w-full px-5 sm:px-8 lg:ml-auto lg:max-w-[600px] lg:pr-16">
          <h2
            id="contact-heading"
            className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
          >
            {label}
          </h2>
          <p className="prose-text mt-6 max-w-md text-lg">
            {hyphenate(contactForm.intro)}
          </p>
          <div className="mt-8 empty:hidden">
            <SocialLinks />
          </div>
        </Reveal>
      </div>
      <div className="bg-brand-bright py-16 lg:py-28">
        <Reveal className="w-full px-5 sm:px-8 lg:mr-auto lg:max-w-[600px] lg:pl-16">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
