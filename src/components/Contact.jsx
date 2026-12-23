import { motion } from 'framer-motion';
import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import ContactForm from './ContactForm.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import SocialLinks from './SocialLinks.jsx';

const { contactForm, sections } = cvData;
const { label } = sections.find(({ id }) => id === 'contact');

const panel = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// Bidang warna yang melebar dari tepi layar saat section terlihat.
function ColorPanel({ className, colorClass, children }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="relative overflow-hidden py-16 lg:py-28"
    >
      <motion.div
        aria-hidden="true"
        variants={panel}
        className={`absolute inset-0 ${colorClass}`}
      />
      <div className={`relative w-full px-5 sm:px-8 lg:max-w-[600px] ${className}`}>
        {children}
      </div>
    </motion.div>
  );
}

// Dua bidang warna: berdampingan di desktop, bertumpuk di layar kecil.
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="grid text-white lg:grid-cols-2"
    >
      <ColorPanel colorClass="origin-left bg-brand" className="lg:ml-auto lg:pr-16">
        <SectionHeading id="contact-heading" className="text-4xl sm:text-5xl">
          {label}
        </SectionHeading>
        <Reveal delay={0.3}>
          <p className="prose-text mt-6 max-w-md text-lg">{hyphenate(contactForm.intro)}</p>
          <div className="mt-8 empty:hidden">
            <SocialLinks />
          </div>
        </Reveal>
      </ColorPanel>
      <ColorPanel colorClass="origin-right bg-brand-bright" className="text-brand lg:mr-auto lg:pl-16">
        <Reveal delay={0.3}>
          <ContactForm />
        </Reveal>
      </ColorPanel>
    </section>
  );
}
