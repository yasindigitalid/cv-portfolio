import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { cvData } from './data/cvData.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Documents from './components/Documents.jsx';
import Contact from './components/Contact.jsx';

const { profile, ui } = cvData;

export default function App() {
  useEffect(() => {
    document.title = `${profile.name} | ${profile.title}`;
  }, []);

  return (
    // reducedMotion="user" mengikuti preferensi aksesibilitas perangkat
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {ui.skipToContent}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        {/* Latar gradasi di belakang panel, diatur di .panels pada index.css */}
        <div className="panels">
          <About />
          <Experience />
          <Education />
          <Skills />
          <Projects />
          <Documents />
        </div>
        <Contact />
      </main>
    </MotionConfig>
  );
}
