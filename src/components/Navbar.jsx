import { useCallback, useEffect, useState } from 'react';
import { cvData } from '../data/cvData.js';
import { documentGroups } from '../data/documents.js';
import Icon from './Icon.jsx';
import MobileMenu from './MobileMenu.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const { profile, ui } = cvData;

// Sembunyikan menu untuk section yang datanya kosong
const sectionData = { ...cvData, documents: documentGroups };
const sections = cvData.sections.filter(
  ({ id }) => sectionData[id]?.length !== 0,
);

export default function Navbar() {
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
                      className="py-2 text-[0.9375rem] font-medium text-ink transition-colors duration-300 hover:text-accent"
                    >
                      {label}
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
      </header>
      <MobileMenu
        id="mobile-menu"
        isOpen={isOpen}
        sections={sections}
        onClose={closeMenu}
      />
    </>
  );
}
