import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { EDITORIAL_EASE } from '../ui/Reveal';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Activity', href: '#activity' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_IDS = NAV_LINKS.map((item) => item.href.slice(1));

function LinkedInMark({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function Navigation({ activeSection: activeSectionProp }) {
  const detectedSection = useActiveSection(SECTION_IDS);
  const activeSection = activeSectionProp ?? detectedSection;
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef(null);

  const linkedIn = profile.socials.find((s) => s.id === 'linkedin');
  const github = profile.socials.find((s) => s.id === 'github');
  const leetcode = profile.socials.find((s) => s.id === 'leetcode');

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-paper/95 border-b border-border">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="editorial-container h-[var(--nav-height)] flex items-center justify-between gap-6">
        {/* Typographic Wordmark */}
        <a
          href="#top"
          onClick={closeMenu}
          className="font-display text-xl sm:text-2xl tracking-tight text-ink hover:text-accent transition-colors whitespace-nowrap"
        >
          {profile.name}
          <span className="text-accent" aria-hidden="true">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative py-1 text-sm font-medium transition-colors ${
                      isActive ? 'text-accent' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4 pl-6 border-l border-border">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink transition-colors"
              >
                GitHub
              </a>
            )}

            {linkedIn && (
              <a
                href={linkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium bg-ink text-paper border border-ink rounded-[var(--radius-sm)] hover:bg-accent hover:border-accent hover:text-white transition-colors"
              >
                <LinkedInMark className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </nav>

        {/* Mobile Actions: Compact LinkedIn + Menu Toggle */}
        <div className="flex md:hidden items-center gap-2.5">
          {linkedIn && (
            <a
              href={linkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-ink text-paper rounded-[var(--radius-sm)] hover:bg-accent transition-colors"
            >
              <LinkedInMark className="w-3.5 h-3.5 shrink-0" />
              <span>LinkedIn</span>
            </a>
          )}

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? 'mobile-navigation' : undefined}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-10 h-10 border border-border bg-surface text-ink rounded-[var(--radius-sm)] hover:border-ink transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="md:hidden border-t border-border bg-surface"
          >
            <div className="editorial-container py-5 flex flex-col gap-5">
              <ul className="flex flex-col divide-y divide-border list-none m-0 p-0">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'text-accent'
                            : 'text-ink hover:text-accent'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {isActive && (
                            <span
                              className="w-1.5 h-1.5 bg-accent rounded-[1px]"
                              aria-hidden="true"
                            />
                          )}
                          <span>{item.label}</span>
                        </span>
                        <span
                          className="font-mono text-xs text-ink-muted"
                          aria-hidden="true"
                        >
                          &rarr;
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-2 border-t border-border flex flex-wrap items-center gap-3">
                {linkedIn && (
                  <a
                    href={linkedIn.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    aria-label="LinkedIn profile (opens in a new tab)"
                    className="btn btn-primary text-sm flex-1 min-w-[140px]"
                  >
                    <LinkedInMark className="w-4 h-4 shrink-0" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {github && (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    aria-label="GitHub profile (opens in a new tab)"
                    className="btn btn-outline text-sm"
                  >
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {leetcode && (
                  <a
                    href={leetcode.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    aria-label="LeetCode profile (opens in a new tab)"
                    className="btn btn-outline text-sm"
                  >
                    LeetCode
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
