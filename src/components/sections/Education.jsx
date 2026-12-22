import { profile } from '../../data/profile';
import { Reveal } from '../ui/Reveal';

export default function Education() {
  const { education, trainingAndCertifications } = profile;

  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="border-b border-border bg-paper"
    >
      <div className="editorial-container py-16 sm:py-24">
        {/* Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pb-10 sm:pb-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span
                  className="w-1.5 h-1.5 bg-accent rounded-[1px]"
                  aria-hidden="true"
                />
                <p className="editorial-label">05 / Background</p>
              </div>

              <h2
                id="background-heading"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-ink"
              >
                Academic foundation &amp; focused training.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-base text-ink-muted leading-relaxed">
                Formal computer science coursework alongside structured
                development and Python training.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Two Distinct Editorial Subsections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Education Timeline */}
          <Reveal delay={0.05} className="lg:col-span-7">
            <div>
              <h3 className="editorial-label mb-6">Education</h3>

              <ol className="relative border-l border-border pl-6 sm:pl-8 space-y-8 list-none m-0">
                {education.map((entry, index) => (
                  <li key={entry.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-[1px] border border-paper ${
                        index === 0 ? 'bg-accent' : 'bg-ink-muted/50'
                      }`}
                    />

                    <p className="font-mono text-xs text-accent mb-1.5">
                      {entry.period}
                    </p>
                    <h4 className="text-lg sm:text-xl font-semibold text-ink leading-snug">
                      {entry.degree}
                    </h4>
                    <p className="text-sm sm:text-base text-ink-muted mt-1">
                      {entry.institution}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Training & Certifications */}
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <div className="bg-surface border border-border rounded-[var(--radius-sm)] p-6 sm:p-8">
              <h3 className="editorial-label mb-5">
                Training &amp; Certifications
              </h3>

              <ul className="divide-y divide-border list-none m-0 p-0">
                {trainingAndCertifications.map((item, index) => (
                  <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-forest shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="space-y-1">
                        <p className="text-base font-semibold text-ink leading-snug">
                          {item.title}
                        </p>
                        <p className="text-sm text-ink-muted">{item.issuer}</p>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted pt-0.5">
                          {item.type}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
