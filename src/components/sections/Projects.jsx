import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { EDITORIAL_EASE, Reveal } from '../ui/Reveal';

const scopeListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const scopeItemVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: EDITORIAL_EASE,
    },
  },
};

function ExternalProjectLink({ href, label }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="editorial-link text-sm font-medium py-1"
    >
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}

function TechList({ technologies }) {
  return (
    <ul
      aria-label="Technologies used"
      className="flex flex-wrap gap-2 list-none m-0 p-0"
    >
      {technologies.map((tech) => (
        <li
          key={tech}
          className="font-mono text-xs text-ink bg-paper border border-border px-2.5 py-1 rounded-[var(--radius-xs)]"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const featuredProject = projects.find((p) => p.id === 'kattidam');
  const vehicleCare = projects.find((p) => p.id === 'vehiclecare');
  const portfolioProject = projects.find((p) => p.id === 'portfolio');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
                <p className="editorial-label">03 / Selected Work</p>
              </div>

              <h2
                id="projects-heading"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-ink"
              >
                Projects built to understand the full stack.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base text-ink-muted leading-relaxed">
                Selected applications covering relational e-commerce
                workflows, vehicle care, and this portfolio&apos;s own
                frontend architecture.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Flagship Project: Kattidam */}
        {featuredProject && (
          <Reveal delay={0.05}>
            <article
              aria-labelledby="project-kattidam"
              className="bg-surface border border-border rounded-[var(--radius-sm)] p-6 sm:p-10 lg:p-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-7 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span
                      className="w-2 h-2 bg-forest rounded-[1px]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      01 / Featured Full-Stack Application
                    </span>
                  </div>

                  <h3
                    id="project-kattidam"
                    className="font-display text-4xl sm:text-5xl text-ink tracking-tight mb-4"
                  >
                    {featuredProject.title}
                  </h3>

                  <p className="text-base sm:text-[1.0625rem] text-ink-muted leading-relaxed max-w-xl mb-6">
                    {featuredProject.summary}
                  </p>

                  <div className="mb-8">
                    <TechList technologies={featuredProject.technologies} />
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <ExternalProjectLink
                      href={featuredProject.githubUrl}
                      label="GitHub repository"
                    />
                    <ExternalProjectLink
                      href={featuredProject.liveUrl}
                      label="Live website"
                    />
                  </div>
                </div>

                {featuredProject.features.length > 0 && (
                  <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-border">
                    <p className="editorial-label mb-4">Implemented Scope</p>
                    <motion.ul
                      variants={scopeListVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.25 }}
                      className="space-y-2.5 list-none m-0 p-0"
                    >
                      {featuredProject.features.map((feature, index) => (
                        <motion.li
                          key={feature}
                          variants={scopeItemVariants}
                          className="flex items-baseline gap-3 text-sm text-ink"
                        >
                          <span className="font-mono text-[11px] text-accent shrink-0">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary Projects: Asymmetric Two-Column Editorial Split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {vehicleCare && (
            <Reveal delay={0.08} className="lg:col-span-5">
              <article
                aria-labelledby="project-vehiclecare"
                className="h-full border-t-2 border-ink pt-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-2.5">
                    02 / Web Application
                  </p>
                  <h3
                    id="project-vehiclecare"
                    className="font-display text-3xl text-ink tracking-tight mb-3"
                  >
                    {vehicleCare.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-6">
                    {vehicleCare.summary}
                  </p>
                </div>

                <div className="space-y-5">
                  <TechList technologies={vehicleCare.technologies} />
                  {(vehicleCare.githubUrl || vehicleCare.liveUrl) && (
                    <div className="flex flex-wrap items-center gap-6">
                      <ExternalProjectLink
                        href={vehicleCare.githubUrl}
                        label="GitHub repository"
                      />
                      <ExternalProjectLink
                        href={vehicleCare.liveUrl}
                        label="Live website"
                      />
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          )}

          {portfolioProject && (
            <Reveal delay={0.12} className="lg:col-span-7">
              <article
                aria-labelledby="project-portfolio"
                className="h-full border-t-2 border-accent pt-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-2.5">
                    03 / Portfolio Architecture
                  </p>
                  <h3
                    id="project-portfolio"
                    className="font-display text-3xl text-ink tracking-tight mb-3"
                  >
                    {portfolioProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl mb-6">
                    {portfolioProject.summary}
                  </p>
                </div>

                <div className="space-y-5">
                  <TechList technologies={portfolioProject.technologies} />
                  <div className="flex flex-wrap items-center gap-6">
                    <ExternalProjectLink
                      href={portfolioProject.liveUrl}
                      label="Live website"
                    />
                    <ExternalProjectLink
                      href={portfolioProject.githubUrl}
                      label="GitHub repository"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
