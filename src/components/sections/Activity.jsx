import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { useGitHubActivity } from '../../hooks/useGitHubActivity';
import { useLeetCodeStats } from '../../hooks/useLeetCodeStats';
import ContributionHeatmap from '../ui/ContributionHeatmap';
import { EDITORIAL_EASE, Reveal } from '../ui/Reveal';

function DifficultyRow({ label, solved, total, barColorClass }) {
  const hasBar =
    typeof solved === 'number' &&
    solved > 0 &&
    typeof total === 'number' &&
    total > 0;
  const widthPct = hasBar
    ? `${Math.min(100, (solved / total) * 100).toFixed(2)}%`
    : null;

  return (
    <div className="py-3 border-t border-border">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
          {label}
        </span>
        <span className="font-mono text-sm text-ink tabular-nums">
          {solved ?? '—'}
          {typeof total === 'number' && (
            <span className="text-ink-muted text-xs"> / {total}</span>
          )}
        </span>
      </div>
      {widthPct && (
        <div
          aria-hidden="true"
          className="mt-2 h-[2px] w-full bg-border overflow-hidden"
        >
          <motion.div
            className={`h-full origin-left ${barColorClass}`}
            style={{ width: widthPct }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          />
        </div>
      )}
    </div>
  );
}

export default function Activity() {
  const githubSocial = profile.socials.find((s) => s.id === 'github');
  const leetcodeSocial = profile.socials.find((s) => s.id === 'leetcode');

  const github = useGitHubActivity(githubSocial?.handle);
  const leetcode = useLeetCodeStats(leetcodeSocial?.handle);

  return (
    <section
      id="activity"
      aria-labelledby="activity-heading"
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
                <p className="editorial-label">04 / Activity</p>
              </div>

              <h2
                id="activity-heading"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-ink"
              >
                Consistent practice across code &amp; problem solving.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base text-ink-muted leading-relaxed">
                Live public activity pulled directly from GitHub contributions
                and LeetCode problem-solving records.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* GitHub Contributions Panel */}
          <Reveal delay={0.05} className="lg:col-span-8 h-full">
            <div className="h-full flex flex-col justify-between bg-surface border border-border rounded-[var(--radius-sm)] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-6 border-b border-border">
                <div>
                  <p className="editorial-label mb-1">GitHub</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-ink">
                    @{githubSocial?.handle}
                  </h3>
                  {github.status === 'success' &&
                    github.totalContributions !== null && (
                      <p className="text-sm text-ink-muted mt-1">
                        <span className="font-mono text-ink font-medium tabular-nums">
                          {github.totalContributions}
                        </span>{' '}
                        contributions in the last year
                      </p>
                    )}
                </div>

                {githubSocial && (
                  <div className="flex flex-wrap items-center gap-5">
                    <a
                      href={githubSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-sm font-medium py-0.5"
                    >
                      <span>GitHub profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <a
                      href={`${githubSocial.url}?tab=repositories`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-sm font-medium py-0.5"
                    >
                      <span>Repositories</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {github.status === 'loading' && (
                <div
                  role="status"
                  aria-label="Loading GitHub contribution calendar"
                  className="py-10 space-y-3"
                >
                  <div className="h-3 w-48 bg-paper border border-border animate-pulse" />
                  <div className="h-24 w-full bg-paper border border-border animate-pulse" />
                </div>
              )}

              {github.status === 'empty' && (
                <p className="py-8 text-sm text-ink-muted">
                  No public GitHub contribution entries were returned for this
                  period.
                </p>
              )}

              {github.status === 'error' && (
                <div className="py-8 space-y-2">
                  <p className="text-sm text-ink">
                    Live GitHub contribution data is temporarily unavailable.
                  </p>
                  {githubSocial && (
                    <p className="text-sm text-ink-muted">
                      You can view current activity directly on{' '}
                      <a
                        href={githubSocial.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-ink"
                      >
                        GitHub
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}

              {github.status === 'success' && (
                <ContributionHeatmap contributions={github.contributions} />
              )}
              </div>

              <p className="mt-6 pt-4 border-t border-border font-mono text-[11px] text-ink-muted">
                Source: github-contributions-api.jogruber.de
              </p>
            </div>
          </Reveal>

          {/* LeetCode Stats Panel */}
          <Reveal delay={0.1} className="lg:col-span-4 h-full">
            <div className="h-full flex flex-col justify-between bg-surface border border-border rounded-[var(--radius-sm)] p-6 sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-border">
                <div>
                  <p className="editorial-label mb-1">LeetCode</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-ink">
                    @{leetcodeSocial?.handle}
                  </h3>
                </div>

                {leetcodeSocial && (
                  <a
                    href={leetcodeSocial.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm font-medium py-0.5 shrink-0"
                  >
                    <span>Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>

              {leetcode.status === 'loading' && (
                <div
                  role="status"
                  aria-label="Loading LeetCode statistics"
                  className="py-6 space-y-4"
                >
                  <div className="h-10 w-24 bg-paper border border-border animate-pulse" />
                  <div className="h-8 w-full bg-paper border border-border animate-pulse" />
                  <div className="h-8 w-full bg-paper border border-border animate-pulse" />
                  <div className="h-8 w-full bg-paper border border-border animate-pulse" />
                </div>
              )}

              {leetcode.status === 'error' && (
                <div className="py-6 space-y-2">
                  <p className="text-sm text-ink">
                    Live LeetCode statistics are currently unavailable.
                  </p>
                  {leetcodeSocial && (
                    <p className="text-sm text-ink-muted">
                      View verified problem counts directly on{' '}
                      <a
                        href={leetcodeSocial.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-ink"
                      >
                        LeetCode
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}

              {leetcode.status === 'success' && leetcode.stats && (
                <div>
                  <div className="mb-6">
                    <p className="editorial-label mb-1">Total Solved</p>
                    <p className="font-display text-5xl text-ink tabular-nums leading-none">
                      {leetcode.stats.totalSolved}
                      {typeof leetcode.stats.totalQuestions === 'number' && (
                        <span className="font-mono text-xs text-ink-muted ml-2">
                          / {leetcode.stats.totalQuestions}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="border-b border-border">
                    <DifficultyRow
                      label="Easy"
                      solved={leetcode.stats.easySolved}
                      total={leetcode.stats.totalEasy}
                      barColorClass="bg-forest"
                    />
                    <DifficultyRow
                      label="Medium"
                      solved={leetcode.stats.mediumSolved}
                      total={leetcode.stats.totalMedium}
                      barColorClass="bg-accent"
                    />
                    <DifficultyRow
                      label="Hard"
                      solved={leetcode.stats.hardSolved}
                      total={leetcode.stats.totalHard}
                      barColorClass="bg-ink"
                    />
                  </div>
                </div>
              )}
              </div>

              {leetcode.status === 'success' && leetcode.stats && (
                <p className="mt-6 pt-4 border-t border-border font-mono text-[11px] text-ink-muted">
                  Source: {leetcode.stats.source}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
