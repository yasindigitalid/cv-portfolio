import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cvData } from '../data/cvData.js';
import { documentGroups } from '../data/documents.js';
import useActiveSection from '../hooks/useActiveSection.js';
import BackToTop from './BackToTop.jsx';
import Icon from './Icon.jsx';
import MobileMenu from './MobileMenu.jsx';
import ScrollProgress from './ScrollProgress.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const { profile, ui } = cvData;

// Sembunyikan menu untuk section yang datanya kosong
const sectionData = { ...cvData, documents: documentGroups };
const sections = cvData.sections.filter(
  ({ id }) => sectionData[id]?.length !== 0,
);

const sectionIds = sections.map(({ id }) => id);

export default function Navbar() {
  const active = useActiveSection(sectionIds);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);
  const isSolid = isScrolled || isOpen;
  // Tidak tampil di About dan Contact supaya tidak menutupi kontak dan form
  const showBackToTop = !isOpen && ![null, 'about', 'contact'].includes(active);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          isSolid ? 'border-line bg-base' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
          <a
            href="#top"
            onClick={closeMenu}
            className="truncate font-heading text-xl font-extrabold"
          >
            {profile.shortName}
          </a>

          <div className="flex items-center gap-1 lg:gap-6">
            <nav aria-label={ui.mainNav} className="hidden lg:block">
              <ul className="flex gap-8">
                {sections.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={active === id ? 'true' : undefined}
                      className={`relative py-2 text-[0.9375rem] font-medium underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-300 hover:decoration-brand-bright ${
                        active === id ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      {label}
                      {active === id && (
                        <motion.span
                          aria-hidden="true"
                          layoutId="nav-indicator"
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-bright"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? ui.closeMenu : ui.openMenu}
              className="-mr-2.5 grid h-11 w-11 place-items-center lg:hidden"
            >
              <Icon name={isOpen ? 'close' : 'menu'} className="h-6 w-6" />
            </button>
          </div>
        </div>
        <ScrollProgress />
      </header>
      <MobileMenu
        id="mobile-menu"
        isOpen={isOpen}
        sections={sections}
        active={active}
        onClose={closeMenu}
      />
      <BackToTop visible={showBackToTop} />
    </>
  );
}
