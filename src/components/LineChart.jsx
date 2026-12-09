import { useId, useRef, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage.js';

const W = 560;
const H = 240;
const PAD_X = 64;
const PAD_RIGHT = 24;
const PAD_Y = 34;

export default function LineChart({
  points = [],
  unit = '',
  label = 'Sensor',
  selected = null,
  onSelect,
}) {
  const [hovered, setHovered] = useState(null);
  const dotRefs = useRef([]);
  const gradientId = useId();
  const { t } = useLanguage();

  if (points.length === 0) {
    return (
      <p className="py-4 text-sm text-slate-500 dark:text-slate-400">
        {t('sensor.emptyPoints')}
      </p>
    );
  }

  const min = Math.min(...points);
  const max = Math.max(...points);
  const avg = (points.reduce((a, b) => a + b, 0) / points.length).toFixed(1);
  const mid = Number(((min + max) / 2).toFixed(1));
  const plotWidth = W - PAD_X - PAD_RIGHT;
  const baselineY = H - PAD_Y;

  const x = (i) => {
    if (points.length <= 1) return PAD_X + plotWidth / 2;
    return PAD_X + (i / (points.length - 1)) * plotWidth;
  };

  const y = (v) => {
    if (max === min) return H / 2;
    return baselineY - ((v - min) / (max - min)) * (H - 2 * PAD_Y);
  };

  const path = points.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const areaPath =
    points.length > 1
      ? `M ${x(0)},${baselineY} ${points.map((v, i) => `L ${x(i)},${y(v)}`).join(' ')} L ${x(points.length - 1)},${baselineY} Z`
      : '';

  const activeIdx = hovered !== null && hovered < points.length ? hovered : selected;
  const rovingFocusIdx = selected !== null && selected < points.length ? selected : 0;
  const gridValues = [max, mid, min];

  function moveFocus(nextIndex) {
    onSelect?.(nextIndex);
    dotRefs.current[nextIndex]?.focus();
  }

  function handlePointKeyDown(e, index) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      moveFocus(Math.min(points.length - 1, index + 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      moveFocus(Math.max(0, index - 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      moveFocus(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      moveFocus(points.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(index);
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <svg
        className="chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={t('sensor.chartAria', {
          label,
          count: points.length,
          min,
          avg,
          max,
          unit,
        })}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {gridValues.map((gv, idx) => (
          <g key={`grid-${idx}-${gv}`}>
            <line className="grid-line" x1={PAD_X} y1={y(gv)} x2={W - PAD_RIGHT} y2={y(gv)} />
            <text className="label" x={PAD_X - 8} y={y(gv) + 4} textAnchor="end">
              {gv} {unit}
            </text>
          </g>
        ))}

        <line className="axis" x1={PAD_X} y1={PAD_Y} x2={PAD_X} y2={baselineY} />
        <line className="axis" x1={PAD_X} y1={baselineY} x2={W - PAD_RIGHT} y2={baselineY} />

        {areaPath && <path d={areaPath} fill={`url(#${gradientId})`} />}

        {activeIdx !== null && (
          <line
            className="crosshair"
            x1={x(activeIdx)}
            y1={PAD_Y}
            x2={x(activeIdx)}
            y2={baselineY}
          />
        )}

        <polyline className="line" points={path} />

        <text className="label" x={PAD_X} y={H - 10} textAnchor="start">
          {t('sensor.sampleLabel', { index: 1 })}
        </text>
        {points.length > 1 && (
          <text className="label" x={W - PAD_RIGHT} y={H - 10} textAnchor="end">
            {t('sensor.sampleLabel', { index: points.length })}
          </text>
        )}

        {points.map((v, i) => (
          <g key={`sample-${i}-${v}`}>
            {activeIdx === i && (
              <circle cx={x(i)} cy={y(v)} r={11} className="dot-halo" aria-hidden="true" />
            )}
            <circle
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              cx={x(i)}
              cy={y(v)}
              r={activeIdx === i ? 6 : 3.5}
              tabIndex={i === rovingFocusIdx ? 0 : -1}
              role="button"
              aria-label={t('sensor.pointAria', { index: i + 1, value: v, unit })}
              aria-pressed={selected === i}
              className={activeIdx === i ? 'dot dot-on' : 'dot'}
              onClick={() => onSelect?.(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              onKeyDown={(e) => handlePointKeyDown(e, i)}
            >
              <title>{`${t('sensor.sampleLabel', { index: i + 1 })}: ${v} ${unit}`}</title>
            </circle>
          </g>
        ))}
      </svg>

      <div className="mt-2 flex min-h-8 items-center justify-center">
        {activeIdx !== null ? (
          <div
            role="status"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <span>{t('sensor.tooltipPrefix', { index: activeIdx + 1 })}</span>
            <strong>
              {points[activeIdx]} {unit}
            </strong>
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t('sensor.tooltipHint')}
          </p>
        )}
      </div>
    </div>
  );
}
