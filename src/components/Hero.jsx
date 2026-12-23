import { Fragment, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cvData } from '../data/cvData.js';
import useCalmMotion from '../hooks/useCalmMotion.js';
import hyphenate from '../utils/hyphenate.js';
import publicUrl from '../utils/publicUrl.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SmartImage from './SmartImage.jsx';

const { profile, ui } = cvData;
const easing = [0.22, 1, 0.36, 1];

const buttonBase =
  'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 font-medium transition duration-300';

export default function Hero() {
  const ref = useRef(null);
  const calm = useCalmMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const shift = calm ? 0 : 1;
  const leftY = useTransform(scrollYProgress, [0, 1], [0, 140 * shift]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -140 * shift]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden">
      {/* Dua bidang warna: tumbuh saat dibuka, bergeser berlawanan saat scroll */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[4.5rem] flex h-44 sm:h-52 lg:bottom-0 lg:left-auto lg:h-auto lg:w-[32%]"
      >
        <motion.div
          style={{ y: leftY }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, ease: easing }}
          className="flex-1 origin-top bg-brand"
        />
        <motion.div
          style={{ y: rightY }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easing }}
          className="flex-1 origin-bottom bg-brand-bright"
        />
      </div>

      <div className="container-page relative grid items-center gap-10 pb-20 pt-32 lg:min-h-[min(100svh,54rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16 lg:pb-24 lg:pt-32">
        <div className="lg:order-last">
          <SmartImage
            src={profile.photo}
            alt={profile.photoAlt}
            name={profile.name}
            width="800"
            height="1000"
            fetchPriority="high"
            className="h-52 w-52 rounded-3xl ring-8 ring-base sm:h-64 sm:w-64 lg:aspect-[4/5] lg:h-auto lg:w-full"
          />
        </div>

        <div>
          <h1 className="text-[clamp(2.75rem,6.5vw,5rem)] font-extrabold leading-[1.02] tracking-tight">
            {profile.name.split(' ').map((word, index) => (
              <Fragment key={word}>
                <span className="inline-block overflow-hidden pb-[0.12em] align-top">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease: easing }}
                  >
                    {word}
                  </motion.span>
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <Reveal delay={0.35}>
            <p className="relative mt-5 inline-block pb-2.5 text-xl font-medium sm:text-2xl">
              {profile.title}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.6, ease: easing }}
                className="absolute inset-x-0 bottom-0 h-1 origin-left bg-brand-bright"
              />
            </p>
            <p className="prose-text mt-6 max-w-lg text-lg text-muted">
              {hyphenate(profile.tagline)}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={publicUrl(profile.cvFile)}
                download
                className={`${buttonBase} bg-brand-bright text-brand hover:bg-brand hover:text-white`}
              >
                <Icon name="download" />
                {ui.downloadCv}
              </a>
              <a
                href="#contact"
                className={`${buttonBase} border border-ink/30 hover:border-brand hover:bg-brand hover:text-white`}
              >
                {ui.contactMe}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
