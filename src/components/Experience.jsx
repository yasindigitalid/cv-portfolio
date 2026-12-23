import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { cvData } from '../data/cvData.js';
import useCalmMotion from '../hooks/useCalmMotion.js';
import hyphenate from '../utils/hyphenate.js';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

function ExperienceItem({ position, company, period, current, points }) {
  const calm = useCalmMotion();
  return (
    <li className="relative pb-14 pl-8 last:pb-0 sm:pl-10">
      {/* Titik membesar saat garis sampai. Titik terisi = pekerjaan saat ini */}
      <motion.span
        aria-hidden="true"
        initial={{ scale: calm ? 1 : 0.4 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -35% 0px' }}
        transition={{ type: 'spring', stiffness: 320, damping: 14 }}
        className={`absolute -left-[6.5px] top-2 h-[13px] w-[13px] rounded-full border-2 border-brand-bright ${
          current ? 'bg-brand-bright' : 'bg-surface'
        }`}
      />
      <Reveal>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h3 className="text-xl font-bold">{position}</h3>
          <p className="shrink-0 text-[0.9375rem] text-muted">{period}</p>
        </div>
        <p className="mt-1 font-medium text-accent">{company}</p>
      </Reveal>
      <ul className="prose-text mt-4 max-w-2xl list-disc space-y-2 pl-5 text-muted marker:text-brand-bright">
        {points.map((point, index) => (
          <Reveal as="li" key={point} delay={0.1 + index * 0.1}>
            {hyphenate(point)}
          </Reveal>
        ))}
      </ul>
    </li>
  );
}

export default function Experience() {
  const listRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 65%', 'end 65%'],
  });

  return (
    <Section id="experience" tinted>
      <div ref={listRef} className="relative ml-1.5">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-muted/40" />
        {/* Garis waktu yang tergambar mengikuti scroll */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
          className="absolute inset-y-0 -left-px w-[3px] origin-top bg-brand-bright"
        />
        <ol>
          {cvData.experience.map((item) => (
            <ExperienceItem key={`${item.company}-${item.period}`} {...item} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
