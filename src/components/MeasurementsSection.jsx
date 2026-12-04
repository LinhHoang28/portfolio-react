import { useState } from 'react';
import { series } from '../data/measurements.js';
import LineChart from './LineChart.jsx';

export function MeasurementsSection() {
  const [seriesIndex, setSeriesIndex] = useState(0);
  const [count, setCount] = useState(series[0]?.points?.length ?? 0);
  const [selectedPoint, setSelectedPoint] = useState(null);

  if (series.length === 0) {
    return (
      <section id="measurements" className="mt-14 text-center">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Dữ liệu cảm biến
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Chưa có chuỗi dữ liệu đo.</p>
      </section>
    );
  }

  const currentSeries = series[seriesIndex] ?? series[0];
  const totalPoints = currentSeries.points?.length ?? 0;
  const minPoints = Math.min(3, Math.max(1, totalPoints));
  const safeCount =
    totalPoints === 0 ? 0 : Math.min(Math.max(count, minPoints), totalPoints);
  const points = (currentSeries.points ?? []).slice(0, safeCount);

  const hasPoints = points.length > 0;
  const avg = hasPoints
    ? (points.reduce((a, b) => a + b, 0) / points.length).toFixed(1)
    : '0.0';
  const minVal = hasPoints ? Math.min(...points) : null;
  const maxVal = hasPoints ? Math.max(...points) : null;
  const activePoint =
    selectedPoint !== null && selectedPoint < points.length ? selectedPoint : null;

  function handleSeriesChange(idx) {
    setSeriesIndex(idx);
    setCount(series[idx]?.points?.length ?? 0);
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

      {totalPoints > 0 && (
        <label className="inline-flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span>Số điểm hiển thị: {safeCount}</span>
          {totalPoints > minPoints && (
            <input
              type="range"
              min={minPoints}
              max={totalPoints}
              value={safeCount}
              onChange={(e) => setCount(Number(e.target.value))}
              className="accent-brand-700"
            />
          )}
        </label>
      )}

      <LineChart
        points={points}
        unit={currentSeries.unit}
        selected={activePoint}
        onSelect={setSelectedPoint}
      />

      {hasPoints && (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Min: <strong className="text-slate-900 dark:text-slate-100">{minVal} {currentSeries.unit}</strong>
          {' · '}Trung bình: <strong className="text-slate-900 dark:text-slate-100">{avg} {currentSeries.unit}</strong>
          {' · '}Max: <strong className="text-slate-900 dark:text-slate-100">{maxVal} {currentSeries.unit}</strong>
          {activePoint !== null && (
            <>
              {' · '}Điểm #{activePoint + 1}:{' '}
              <strong className="text-slate-900 dark:text-slate-100">
                {points[activePoint]} {currentSeries.unit}
              </strong>
            </>
          )}
        </p>
      )}
    </section>
  );
}
