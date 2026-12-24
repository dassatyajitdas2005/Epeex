import React, { useMemo, useState } from 'react';
import { Clock } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { formatMinutesCompact, type WeeklyStudyStats } from '@/lib/studyTime';

interface WeeklyStudyGraphProps {
  stats: WeeklyStudyStats;
}

/**
 * Generates a smooth SVG path through points using Catmull-Rom to Bezier conversion,
 * clamped vertically so curves never dip below the 0 min baseline or above maxY.
 */
function buildSmoothSpline(
  points: Array<{ x: number; y: number }>,
  minY: number,
  maxY: number
): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  const clampY = (val: number) => Math.max(minY, Math.min(maxY, val));
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = clampY(p1.y + (p2.y - p0.y) / 6);
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = clampY(p2.y - (p3.y - p1.y) / 6);

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export const WeeklyStudyGraph: React.FC<WeeklyStudyGraphProps> = ({ stats }) => {
  const { isDark } = useTheme();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const chart = useMemo(() => {
    const maxActual = Math.max(...stats.days.map((d) => d.minutes), 0);
    // Clean nice ceiling divisible by 4 (e.g. 20, 40, 60, 80, 120)
    const rawMax = Math.max(maxActual, 40);
    const step = rawMax <= 40 ? 10 : rawMax <= 60 ? 15 : Math.ceil(rawMax / 4 / 5) * 5;
    const maxTick = step * 4;
    const yTicks = [maxTick, step * 3, step * 2, step, 0];

    const svgW = 360;
    const svgH = 156;
    const padLeft = 46;
    const padRight = 14;
    const padTop = 12;
    const padBottom = 24;
    const plotW = svgW - padLeft - padRight;
    const plotH = svgH - padTop - padBottom;

    const points = stats.days.map((day, idx) => {
      const x = padLeft + (idx * plotW) / (stats.days.length - 1);
      const ratio = maxTick > 0 ? day.minutes / maxTick : 0;
      const y = padTop + plotH - ratio * plotH;
      return { x, y, ...day };
    });

    const linePath = buildSmoothSpline(points, padTop, padTop + plotH);
    const areaPath =
      points.length > 0
        ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
        : '';

    return {
      svgW,
      svgH,
      padLeft,
      padRight,
      padTop,
      plotW,
      plotH,
      maxTick,
      yTicks,
      points,
      linePath,
      areaPath,
    };
  }, [stats.days]);

  const activeDay =
    hoveredIdx !== null ? chart.points[hoveredIdx] : null;

  return (
    <div className="flex flex-col justify-between h-full">
      {/* Header Row */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2
              className={`font-display text-sm sm:text-base font-extrabold leading-tight ${
                isDark ? 'text-white' : 'text-[#0F1E3E]'
              }`}
            >
              This Week
            </h2>
            <span
              className={`text-[11px] font-semibold ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {stats.rangeLabel}
            </span>
          </div>
          <p
            className={`mt-0.5 text-[11px] font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Your time is your future
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              isDark
                ? 'bg-[#FF5A5F]/15 text-[#FDA4AF] border border-[#FF5A5F]/30'
                : 'bg-[#FFF1F1] text-[#FF5A5F] border border-[#FFD6D8]'
            }`}
            title="Total learning time this week"
          >
            <Clock className="h-3 w-3" />
            {activeDay ? `${activeDay.label}: ${formatMinutesCompact(activeDay.minutes)}` : stats.totalFormatted}
          </span>
          <span
            className={`hidden sm:inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold ${
              isDark
                ? 'bg-slate-800 text-slate-300 border border-slate-700'
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            Mon–Sun
          </span>
        </div>
      </div>

      {/* Smooth Spline Chart Box */}
      <div
        className={`mt-3 rounded-xl border px-2 pt-2 pb-1 ${
          isDark
            ? 'border-[#1F2937] bg-[#0B1120]/80'
            : 'border-slate-200/80 bg-[#FAF8F5]'
        }`}
      >
        <svg
          viewBox={`0 0 ${chart.svgW} ${chart.svgH}`}
          className="w-full h-36 sm:h-40 overflow-visible select-none"
          role="img"
          aria-label="Weekly learning time chart from Monday to Sunday"
        >
          <defs>
            <linearGradient id="epeexWeeklyFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines + Y-axis Labels */}
          {chart.yTicks.map((tick) => {
            const ratio = chart.maxTick > 0 ? tick / chart.maxTick : 0;
            const y = chart.padTop + chart.plotH - ratio * chart.plotH;
            return (
              <g key={tick}>
                <line
                  x1={chart.padLeft}
                  y1={y}
                  x2={chart.svgW - chart.padRight}
                  y2={y}
                  stroke={isDark ? '#1F2937' : '#E5E7EB'}
                  strokeWidth="1"
                />
                <text
                  x={chart.padLeft - 6}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="9.5"
                  fontWeight="500"
                  fill={isDark ? '#94A3B8' : '#64748B'}
                >
                  {tick} min
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          {chart.areaPath && (
            <path d={chart.areaPath} fill="url(#epeexWeeklyFill)" />
          )}

          {/* Smooth Spline Curve */}
          {chart.linePath && (
            <path
              d={chart.linePath}
              fill="none"
              stroke="#FF5A5F"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Day Nodes + X-axis Labels */}
          {chart.points.map((pt, idx) => {
            const isActive = hoveredIdx === idx || pt.isToday;
            return (
              <g
                key={pt.key}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setHoveredIdx(hoveredIdx === idx ? null : idx)}
              >
                {/* Invisible wider hit target */}
                <rect
                  x={pt.x - 16}
                  y={chart.padTop - 4}
                  width="32"
                  height={chart.plotH + 28}
                  fill="transparent"
                />

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 5.2 : 4.2}
                  fill={isDark ? '#0B1120' : '#FFFFFF'}
                  stroke="#FF5A5F"
                  strokeWidth={isActive ? 2.6 : 2.2}
                />

                <text
                  x={pt.x}
                  y={chart.svgH - 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight={pt.isToday ? '700' : '500'}
                  fill={
                    pt.isToday
                      ? '#FF5A5F'
                      : isDark
                        ? '#94A3B8'
                        : '#64748B'
                  }
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
