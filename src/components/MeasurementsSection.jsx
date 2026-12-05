import { useMemo, useState } from 'react';
import { sensorSource, series } from '../data/measurements.js';
import { useLanguage } from '../hooks/useLanguage.js';
import LineChart from './LineChart.jsx';

export function MeasurementsSection() {
  const [seriesIndex, setSeriesIndex] = useState(0);
  const [count, setCount] = useState(series[0]?.points?.length ?? 0);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const { t, pick } = useLanguage();

  const currentSeries = series[seriesIndex] ?? series[0];
  const totalPoints = currentSeries?.points?.length ?? 0;
  const minPoints = Math.min(3, Math.max(1, totalPoints));
  const safeCount =
    totalPoints === 0 ? 0 : Math.min(Math.max(count, minPoints), totalPoints);

  // Cắt lát dữ liệu theo số điểm trượt để truyền xuống biểu đồ
  const points = useMemo(
    () => (currentSeries?.points ?? []).slice(0, safeCount),
    [currentSeries, safeCount],
  );

  // Tính Min, Trung bình, Max từ đúng các điểm đang hiển thị
  const stats = useMemo(() => {
    if (points.length === 0) return { min: null, avg: '0.0', max: null };
    const min = Math.min(...points);
    const max = Math.max(...points);
    const avg = (points.reduce((a, b) => a + b, 0) / points.length).toFixed(1);
    return { min, avg, max };
  }, [points]);

  if (series.length === 0) {
    return (
      <section id="measurements" className="mt-14 text-center">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {t('sensor.heading')}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t('sensor.emptySeries')}</p>
      </section>
    );
  }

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
        {t('sensor.heading')}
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
              {pick(item.label)}
            </button>
          );
        })}
      </div>

      {totalPoints > 0 && (
        <label className="mb-2 inline-flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span>{t('sensor.pointsCount', { count: safeCount })}</span>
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
        label={pick(currentSeries.label)}
        selected={activePoint}
        onSelect={setSelectedPoint}
      />

      {points.length > 0 && (
        <div className="mx-auto mt-4 grid max-w-xl grid-cols-3 gap-3">
          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('sensor.min')}</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {stats.min} {currentSeries.unit}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('sensor.avg')}</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {stats.avg} {currentSeries.unit}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('sensor.max')}</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {stats.max} {currentSeries.unit}
            </p>
          </div>
        </div>
      )}

      {sensorSource && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {t('sensor.sourceLabel', { source: pick(sensorSource) })}
        </p>
      )}
    </section>
  );
}
