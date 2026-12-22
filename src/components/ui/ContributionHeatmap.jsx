import { useMemo, useState } from 'react';

const LEVEL_COLORS = [
  'bg-[#EFECE6]',
  'bg-[#CFE1D6]',
  'bg-[#88B89E]',
  'bg-[#498E6B]',
  'bg-forest',
];

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function buildCalendarWeeks(contributions) {
  if (!contributions.length) return { weeks: [], monthLabels: [] };

  const firstDate = new Date(`${contributions[0].date}T00:00:00`);
  const startDayOfWeek = firstDate.getDay();

  const padded = [
    ...Array.from({ length: startDayOfWeek }, () => null),
    ...contributions,
  ];

  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  const monthLabels = [];
  let lastMonth = -1;

  weeks.forEach((week, weekIndex) => {
    const firstValidDay = week.find(Boolean);
    if (!firstValidDay) return;
    const month = new Date(`${firstValidDay.date}T00:00:00`).getMonth();
    if (month !== lastMonth) {
      monthLabels.push({ weekIndex, label: MONTH_NAMES[month] });
      lastMonth = month;
    }
  });

  return { weeks, monthLabels };
}

export default function ContributionHeatmap({ contributions }) {
  const [activeDay, setActiveDay] = useState(null);
  const { weeks, monthLabels } = useMemo(
    () => buildCalendarWeeks(contributions),
    [contributions]
  );

  if (!weeks.length) return null;

  return (
    <div className="space-y-3">
      {/* Interactive Readout + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <p
          aria-live="polite"
          className="font-mono text-ink-muted min-h-[1.25rem]"
        >
          {activeDay ? (
            <>
              <span className="text-ink font-medium">{activeDay.date}</span>
              {' · '}
              <span>
                {activeDay.count}{' '}
                {activeDay.count === 1 ? 'contribution' : 'contributions'}
              </span>
            </>
          ) : (
            'Select or hover a day to inspect activity'
          )}
        </p>

        <div
          className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted"
          aria-label="Contribution intensity scale"
        >
          <span>Less</span>
          {LEVEL_COLORS.map((colorClass, index) => (
            <span
              key={index}
              className={`w-2.5 h-2.5 rounded-[1px] border border-black/5 ${colorClass}`}
              aria-hidden="true"
            />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Scrollable Calendar Grid */}
      <div className="overflow-x-auto pb-1">
        <div className="inline-block min-w-full">
          {/* Month Row */}
          <div className="relative h-4 mb-1.5 text-[10px] font-mono text-ink-muted">
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.weekIndex}`}
                style={{ left: `${m.weekIndex * 13}px` }}
                className="absolute top-0 whitespace-nowrap"
              >
                {m.label}
              </span>
            ))}
          </div>

          {/* 7-Row Week Columns */}
          <div
            role="grid"
            aria-label="GitHub contribution calendar for the past year"
            className="flex gap-[3px]"
          >
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} role="row" className="flex flex-col gap-[3px]">
                {week.map((day, dayIndex) => {
                  if (!day) {
                    return (
                      <span
                        key={`empty-${weekIndex}-${dayIndex}`}
                        className="w-[10px] h-[10px]"
                        aria-hidden="true"
                      />
                    );
                  }

                  const level = Math.min(Math.max(day.level ?? 0, 0), 4);
                  const label = `${day.count} ${
                    day.count === 1 ? 'contribution' : 'contributions'
                  } on ${day.date}`;

                  return (
                    <button
                      key={day.date}
                      type="button"
                      aria-label={label}
                      onMouseEnter={() => setActiveDay(day)}
                      onFocus={() => setActiveDay(day)}
                      onMouseLeave={() => setActiveDay(null)}
                      onBlur={() => setActiveDay(null)}
                      className={`w-[10px] h-[10px] rounded-[1px] border border-black/5 ${LEVEL_COLORS[level]} hover:ring-1 hover:ring-ink focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none transition-shadow`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
