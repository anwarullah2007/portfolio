import { techStack } from '../../data/stack';
import { Reveal } from '../ui/Reveal';

export default function Skills() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-border bg-paper"
    >
      <div className="editorial-container py-16 sm:py-24">
        {/* Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pb-10 sm:pb-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <span
                  className="w-1.5 h-1.5 bg-accent rounded-[1px]"
                  aria-hidden="true"
                />
                <p className="editorial-label">02 / Stack</p>
              </div>

              <h2
                id="stack-heading"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-ink"
              >
                Tools and technologies I work with.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base text-ink-muted leading-relaxed">
                A working index of the languages, frameworks, and tools I use
                across full-stack web projects and coursework.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Ruled Editorial Technology Index */}
        <div className="border-b border-border">
          {techStack.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 0.05}>
              <div className="border-t border-border py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Category Label */}
                <div className="lg:col-span-4 flex items-baseline justify-between lg:flex-col lg:gap-1.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">
                      {String(groupIndex + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-xl font-semibold text-ink tracking-tight">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {group.items.length}{' '}
                    {group.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Technologies List */}
                <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 list-none m-0 p-0">
                  {group.items.map((item) => (
                    <li
                      key={item.id}
                      className="border-l border-border pl-4 py-0.5 hover:border-accent transition-colors"
                    >
                      <p className="text-base font-semibold text-ink leading-snug">
                        {item.name}
                      </p>
                      <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                        {item.context}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
