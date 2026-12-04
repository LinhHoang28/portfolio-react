import { useState } from 'react';
import { series } from '../data/measurements.js';
import LineChart from './LineChart.jsx';

export function MeasurementsSection() {
  const [seriesIndex, setSeriesIndex] = useState(0);
  const [count, setCount] = useState(series[0].points.length);
  const [selectedPoint, setSelectedPoint] = useState(null);

  const currentSeries = series[seriesIndex] ?? series[0];
  const points = currentSeries.points.slice(0, count);
  const avg = (points.reduce((a, b) => a + b, 0) / points.length).toFixed(1);
  const activePoint =
    selectedPoint !== null && selectedPoint < points.length ? selectedPoint : null;

  function handleSeriesChange(idx) {
    setSeriesIndex(idx);
    setCount(series[idx].points.length);
    setSelectedPoint(null);
  }

  return (
    <section id="measurements" className="mt-14 text-center">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        Dữ liệu cảm biến
      </h2>
      <div className="mb-4 flex flex-wrap justify-center gap-2">
        {series.map((item, idx) => {
          const isActive = idx === seriesIndex;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSeriesChange(idx)}
              className={
                isActive
                  ? 'cursor-pointer rounded-full border border-brand-700 bg-brand-700 px-3.5 py-1.5 text-sm font-medium text-white transition'
                  : 'cursor-pointer rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm text-slate-700 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <label className="inline-flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
        <span>Số điểm hiển thị: {count}</span>
        <input
          type="range"
          min="3"
          max={currentSeries.points.length}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          className="accent-brand-700"
        />
      </label>

      <LineChart
        points={points}
        unit={currentSeries.unit}
        selected={activePoint}
        onSelect={setSelectedPoint}
      />

      <p className="text-sm text-slate-600 dark:text-slate-300">
        Trung bình: <strong className="text-slate-900 dark:text-slate-100">{avg} {currentSeries.unit}</strong>
        {activePoint !== null && (
          <>
            {' · '}Điểm #{activePoint + 1}:{' '}
            <strong className="text-slate-900 dark:text-slate-100">
              {points[activePoint]} {currentSeries.unit}
            </strong>
          </>
        )}
      </p>
    </section>
  );
}
