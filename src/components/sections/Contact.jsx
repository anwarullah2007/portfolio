import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { Reveal } from '../ui/Reveal';

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-border bg-paper"
    >
      <div className="editorial-container py-20 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Primary Closing Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-2.5 mb-4">
                <span
                  className="w-1.5 h-1.5 bg-accent rounded-[1px]"
                  aria-hidden="true"
                />
                <p className="editorial-label">06 / Contact</p>
              </div>

              <h2
                id="contact-heading"
                className="text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.06] text-ink mb-6"
              >
                Let&apos;s start a conversation.
              </h2>

              <p className="text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed mb-9">
                I&apos;m open to conversations about web development, projects
                I&apos;m building, and new engineering opportunities. The most
                direct way to reach me is by email.
              </p>

              <a
                href={`mailto:${profile.email}`}
                aria-label={`Send an email to ${profile.email}`}
                className="btn btn-primary text-base px-6 py-3.5"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </Reveal>
          </div>

          {/* Editorial Social Profiles List */}
          <div className="lg:col-span-4 lg:col-start-9 lg:border-l lg:border-border lg:pl-8 pt-6 lg:pt-1 border-t lg:border-t-0 border-border">
            <Reveal delay={0.08}>
              <p className="editorial-label mb-4">Profiles</p>

              <ul className="divide-y divide-border border-y border-border list-none m-0 p-0">
                {profile.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} profile (@${social.handle}, opens in a new tab)`}
                      className="group flex items-center justify-between py-4 text-ink hover:text-accent transition-colors"
                    >
                      <div>
                        <p className="text-base font-medium leading-snug">
                          {social.label}
                        </p>
                        <p className="font-mono text-xs text-ink-muted mt-0.5">
                          @{social.handle}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
