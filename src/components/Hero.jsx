import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import publicUrl from '../utils/publicUrl.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SmartImage from './SmartImage.jsx';

const { profile, ui } = cvData;

const buttonBase =
  'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 font-medium transition duration-300';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Dua bidang warna di belakang foto, mulai dari bawah navbar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[4.5rem] flex h-44 sm:h-52 lg:bottom-0 lg:left-auto lg:h-auto lg:w-[32%]"
      >
        <div className="flex-1 bg-brand" />
        <div className="flex-1 bg-brand-bright" />
      </div>

      <div className="container-page relative grid items-center gap-10 pb-20 pt-32 lg:min-h-[min(100svh,54rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16 lg:pb-24 lg:pt-32">
        <Reveal className="lg:order-last" delay={0.1}>
          <SmartImage
            src={profile.photo}
            alt={profile.photoAlt}
            width="800"
            height="1000"
            fetchPriority="high"
            className="h-52 w-52 rounded-3xl ring-8 ring-base sm:h-64 sm:w-64 lg:aspect-[4/5] lg:h-auto lg:w-full"
          />
        </Reveal>

        <Reveal>
          <h1 className="text-[clamp(2.75rem,6.5vw,5rem)] font-extrabold leading-[1.02] tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-6 inline-block border-b-4 border-accent pb-1.5 text-xl font-medium sm:text-2xl">
            {profile.title}
          </p>
          <p className="prose-text mt-6 max-w-lg text-lg text-muted">{hyphenate(profile.tagline)}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={publicUrl(profile.cvFile)}
              download
              className={`${buttonBase} bg-brand text-white hover:bg-brand-bright`}
            >
              <Icon name="download" />
              {ui.downloadCv}
            </a>
            <a
              href="#contact"
              className={`${buttonBase} border border-ink/30 hover:border-accent hover:text-accent`}
            >
              {ui.contactMe}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
