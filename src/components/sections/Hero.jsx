import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, FileDown } from 'lucide-react';
import { profile } from '../../data/profile';
import { EDITORIAL_EASE } from '../ui/Reveal';

const heroItem = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export default function Hero() {
  const [portraitError, setPortraitError] = useState(false);
  const showPortrait = profile.portrait.available && !portraitError;

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border bg-paper"
    >
      <div className="editorial-container py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Primary Editorial Column */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.div
              variants={heroItem}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-6 h-px bg-accent" aria-hidden="true" />
              <p className="editorial-label">
                Aspiring Full-Stack Developer &middot; B.Tech CSE (AI &amp; DS)
              </p>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={heroItem}
              initial="hidden"
              animate="visible"
              custom={0.07}
              className="text-5xl sm:text-6xl lg:text-[4.5rem] tracking-[-0.025em] leading-[1.03] text-ink mb-6"
            >
              {profile.name}
              <span className="block text-ink-muted italic text-3xl sm:text-4xl lg:text-[2.75rem] mt-2 leading-[1.15]">
                Practical web software, from interface to database.
              </span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              initial="hidden"
              animate="visible"
              custom={0.14}
              className="text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed mb-9"
            >
              I&apos;m Mohamed Anwaarullah, an aspiring full-stack developer
              interested in building practical web applications and
              understanding how the pieces work together&mdash;across React
              interfaces, Node.js and Express services, and relational databases.
            </motion.p>

            <motion.div
              variants={heroItem}
              initial="hidden"
              animate="visible"
              custom={0.21}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a href="#projects" className="btn btn-primary">
                <span>Explore my work</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={profile.resume.url}
                download={profile.resume.fileName}
                className="btn btn-outline"
              >
                <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download résumé</span>
              </a>

              <a
                href="#contact"
                className="editorial-link text-sm font-medium ml-1 py-1"
              >
                Get in touch
              </a>
            </motion.div>

            {/* Restrained Factual Metadata Strip */}
            <motion.dl
              variants={heroItem}
              initial="hidden"
              animate="visible"
              custom={0.26}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-border max-w-xl"
            >
              <div>
                <dt className="editorial-label mb-1">Education</dt>
                <dd className="text-sm text-ink font-medium">
                  {profile.education[0].institution}
                </dd>
              </div>
              <div>
                <dt className="editorial-label mb-1">Core Focus</dt>
                <dd className="text-sm text-ink font-medium">
                  React, Node.js, Express.js &amp; MySQL
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Offset Editorial Portrait Frame */}
          <motion.div
            variants={heroItem}
            initial="hidden"
            animate="visible"
            custom={0.18}
            className="lg:col-span-4 lg:col-start-9 w-full max-w-sm lg:max-w-none"
          >
            <figure className="m-0">
              <div className="relative aspect-[4/5] w-full bg-surface border border-border rounded-[var(--radius-sm)] overflow-hidden">
                {showPortrait ? (
                  <img
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label="Reserved portrait frame for Mohamed Anwaarullah M"
                    className="w-full h-full flex flex-col justify-between p-5 bg-surface"
                  >
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                        Portrait Reserved
                      </span>
                      <span
                        className="w-2 h-2 bg-forest rounded-[1px]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="my-auto py-8 flex flex-col items-start gap-2">
                      <span className="font-display text-3xl text-ink/25 leading-none select-none">
                        M. A.
                      </span>
                      <p className="text-xs text-ink-muted leading-relaxed max-w-[22ch]">
                        Dedicated frame awaiting final portrait photograph.
                      </p>
                    </div>

                    <div className="border-t border-border pt-3 flex items-center justify-between">
                      <span className="font-mono text-[11px] text-ink-muted truncate">
                        4:5 Editorial Frame
                      </span>
                      <span className="font-mono text-[11px] text-accent">
                        Pending
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-ink-muted">
                <span>{profile.name}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider">
                  2024&ndash;2028
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
