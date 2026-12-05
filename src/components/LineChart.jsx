import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage.js';

const W = 560;
const H = 240;
const PAD_X = 48;
const PAD_Y = 34;

export default function LineChart({
  points = [],
  unit = '',
  label = 'Sensor',
  selected = null,
  onSelect,
}) {
  const [hovered, setHovered] = useState(null);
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

  const x = (i) => {
    if (points.length <= 1) return W / 2;
    return PAD_X + (i / (points.length - 1)) * (W - 2 * PAD_X);
  };

  const y = (v) => {
    if (max === min) return H / 2;
    return H - PAD_Y - ((v - min) / (max - min)) * (H - 2 * PAD_Y);
  };

  const path = points.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const activeIdx = hovered !== null && hovered < points.length ? hovered : selected;
  const gridValues = [max, mid, min];

  function handlePointKeyDown(e, index) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(index);
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-xl">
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
        {gridValues.map((gv, idx) => (
          <g key={`grid-${idx}-${gv}`}>
            <line className="grid-line" x1={PAD_X} y1={y(gv)} x2={W - PAD_X} y2={y(gv)} />
            <text className="label" x={6} y={y(gv) + 4}>
              {gv} {unit}
            </text>
          </g>
        ))}

        <line className="axis" x1={PAD_X} y1={PAD_Y} x2={PAD_X} y2={H - PAD_Y} />
        <line className="axis" x1={PAD_X} y1={H - PAD_Y} x2={W - PAD_X} y2={H - PAD_Y} />
        <polyline className="line" points={path} />

        <text className="label" x={PAD_X} y={H - 10}>
          {t('sensor.sampleLabel', { index: 1 })}
        </text>
        <text className="label" x={W - PAD_X - 54} y={H - 10}>
          {t('sensor.sampleLabel', { index: points.length })}
        </text>

        {points.map((v, i) => (
          <circle
            key={`sample-${i}-${v}`}
            cx={x(i)}
            cy={y(v)}
            r={activeIdx === i ? 6 : 3.5}
            tabIndex={0}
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
        ))}
      </svg>

      {activeIdx !== null && (
        <div
          role="status"
          className="mt-2 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <span>{t('sensor.tooltipPrefix', { index: activeIdx + 1 })}</span>
          <strong>
            {points[activeIdx]} {unit}
          </strong>
        </div>
      )}
    </div>
  );
}
