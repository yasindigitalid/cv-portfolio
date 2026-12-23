import { motion } from 'framer-motion';
import { cvData } from '../data/cvData.js';
import useCalmMotion from '../hooks/useCalmMotion.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

const list = { visible: { transition: { staggerChildren: 0.07 } } };
const chip = {
  hidden: (calm) => ({ opacity: 0, scale: calm ? 1 : 0.7 }),
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 18 },
  },
};

export default function Skills() {
  const calm = useCalmMotion();
  return (
    <Section id="skills" tinted>
      <div className="space-y-10">
        {cvData.skills.map(({ group, items }) => (
          <div key={group}>
            <Reveal>
              <h3 className="text-xl font-bold">{group}</h3>
            </Reveal>
            <motion.ul
              variants={list}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              className="mt-4 flex flex-wrap gap-2.5"
            >
              {items.map(({ name, icon }) => (
                <motion.li
                  key={name}
                  variants={chip}
                  custom={calm}
                  className="group flex items-center gap-2.5 rounded-full border border-line bg-base px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-300 hover:border-brand-bright hover:bg-brand-bright hover:text-brand"
                >
                  {icon && (
                    <Icon
                      name={icon}
                      className="h-4 w-4 text-accent transition-colors duration-300 group-hover:text-brand"
                    />
                  )}
                  {name}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
