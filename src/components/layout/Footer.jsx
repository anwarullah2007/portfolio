import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Activity', href: '#activity' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-paper text-ink">
      <div className="editorial-container py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Wordmark & Identity */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl tracking-tight text-ink hover:text-accent transition-colors inline-block"
            >
              {profile.name}
              <span className="text-accent" aria-hidden="true">.</span>
            </a>
            <p className="text-sm text-ink-muted mt-1.5">{profile.role}</p>
          </div>

          {/* Section Navigation */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-4"
          >
            <p className="editorial-label mb-3">Sections</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 list-none m-0 p-0">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-muted hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Profiles */}
          <div className="md:col-span-3">
            <p className="editorial-label mb-3">Profiles</p>
            <ul className="space-y-2 list-none m-0 p-0">
              {profile.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-accent transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Row */}
        <div className="mt-10 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs text-ink-muted">
            &copy; {currentYear} {profile.name}
          </p>

          <a
            href="#top"
            aria-label="Back to top of page"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-accent transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
