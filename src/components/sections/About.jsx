import { profile } from '../../data/profile';
import { Reveal } from '../ui/Reveal';

const FOCUS_NOTES = [
  {
    index: '01',
    title: 'Frontend Structure',
    detail: 'Readable layouts, semantic HTML, and responsive React interfaces.',
  },
  {
    index: '02',
    title: 'Backend & APIs',
    detail: 'Connecting client views to Node.js, Express, and structured routes.',
  },
  {
    index: '03',
    title: 'Iterative Craft',
    detail: 'Improving projects by revisiting architecture, data flow, and edge cases.',
  },
];

export default function About() {
  const currentDegree = profile.education[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border bg-paper"
    >
      <div className="editorial-container py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Editorial Index & Heading Column */}
          <div className="lg:col-span-4">
            <Reveal>
              <div className="flex items-center gap-2.5 mb-4">
                <span
                  className="w-1.5 h-1.5 bg-accent rounded-[1px]"
                  aria-hidden="true"
                />
                <p className="editorial-label">01 / About</p>
              </div>

              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-ink"
              >
                Learning how systems fit together, one project at a time.
              </h2>

              <dl className="mt-8 pt-6 border-t border-border space-y-2 text-sm">
                <dt className="editorial-label">Current Study</dt>
                <dd className="text-ink font-medium leading-snug">
                  {currentDegree.degree}
                </dd>
                <dd className="text-ink-muted">{currentDegree.institution}</dd>
                <dd className="font-mono text-xs text-forest pt-1">
                  {currentDegree.period} &middot; {currentDegree.score}
                </dd>
              </dl>
            </Reveal>
          </div>

          {/* Right Narrative & Editorial Focus Column */}
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.08}>
              <div className="space-y-5 text-base sm:text-[1.0625rem] text-ink-muted leading-[1.75]">
                <p className="text-ink font-medium text-lg sm:text-xl leading-relaxed">
                  I&apos;m {profile.name}, an undergraduate pursuing a B.Tech in
                  Computer Science and Engineering (Artificial Intelligence &amp;
                  Data Science) at SASTRA Deemed University and an aspiring
                  full-stack developer.
                </p>

                <p>
                  I&apos;m interested in building practical web applications and
                  understanding how the frontend, backend, databases, and APIs
                  work together as a single system. Rather than treating the
                  interface and server as separate worlds, I like tracing how
                  data moves from a user action to storage and back.
                </p>

                <p>
                  I value learning by building and refining projects—writing
                  code, testing how it behaves, and returning to improve
                  structure, responsiveness, and clarity.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-6">
                {FOCUS_NOTES.map((note) => (
                  <div key={note.index} className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {note.index} / {note.title}
                    </p>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {note.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
